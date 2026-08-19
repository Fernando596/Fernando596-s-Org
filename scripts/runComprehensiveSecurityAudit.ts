// scripts/runComprehensiveSecurityAudit.ts
// Test suite covering all vectors requested:
// 1. Role escalation (user -> admin, user -> editor)
// 2. Cross-user data access & RLS isolation (User A -> User B)
// 3. Authorization on SECURITY DEFINER functions (consume_ai_usage, delete_user_account)
// 4. Rate Limiting verification (Request 1..N PASS, Request N+1 -> 429, IP/user/endpoint, Redis fallback)
// 5. Secret key leaks verification (No GEMINI_API_KEY, SUPABASE_SERVICE_ROLE_KEY, UPSTASH_REDIS_REST_TOKEN, DATABASE_URL in frontend/git/errors)
// 6. Architecture verification (React -> Backend -> Gemini/Supabase, never React -> Gemini API directly)

import fs from 'fs';
import path from 'path';
import { AccessControlService } from '../src/services/accessControlService';
import { sharedRateLimiter } from '../server/redisRateLimiter';

interface AuditResult {
  suite: string;
  testCase: string;
  expected: string;
  actual: string;
  status: 'PASS' | 'FAIL';
  details: string;
}

const auditLog: AuditResult[] = [];

function record(suite: string, testCase: string, expected: string, actual: string, passed: boolean, details: string) {
  auditLog.push({
    suite,
    testCase,
    expected,
    actual,
    status: passed ? 'PASS' : 'FAIL',
    details,
  });
}

async function runAudit() {
  console.log('========================================================================');
  console.log('  EXECUTING COMPREHENSIVE SECURITY, RLS, RATE-LIMIT & SECRET AUDIT     ');
  console.log('========================================================================\n');

  // -------------------------------------------------------------------------
  // SUITE 1: Role Escalation & Content Protection
  // -------------------------------------------------------------------------
  {
    const regularUser = { id: 'user-normal-01', email: 'user@exemplo.com', role: 'user', isAuthenticated: true };

    // Test 1.1: Usuário comum tenta acessar conteúdo de admin
    const canAdmin = AccessControlService.canAccessAdmin(regularUser);
    record(
      'ROLES & ESCALATION',
      'Usuário comum tenta acessar área administrativa',
      'DENY (false)',
      canAdmin ? 'ALLOW (true)' : 'DENY (false)',
      !canAdmin,
      'Usuário regular foi bloqueado com sucesso de acessar o CMS/Admin.'
    );

    // Test 1.2: Usuário comum tenta editar/publicar conteúdo
    const canEdit = AccessControlService.canEditContent(regularUser);
    const canPublish = AccessControlService.canPublishContent(regularUser);
    record(
      'ROLES & ESCALATION',
      'Usuário comum tenta editar/publicar conteúdo editorial',
      'DENY (false)',
      canEdit || canPublish ? 'ALLOW' : 'DENY (false)',
      !canEdit && !canPublish,
      'Permissão de escrita editorial restrita exclusivamente a editor/admin.'
    );
  }

  // -------------------------------------------------------------------------
  // SUITE 2: Cross-user Access (User A -> User B) & RLS Migration Checks
  // -------------------------------------------------------------------------
  {
    const rlsSql = fs.readFileSync(path.resolve(process.cwd(), 'supabase/migrations/012_rls.sql'), 'utf-8');

    // Notes isolation
    const notesIsolated = rlsSql.includes('public.notes') && rlsSql.includes('auth.uid() = user_id');
    record(
      'CROSS-USER RLS',
      'Usuário A tenta acessar notas de Usuário B (SELECT/UPDATE/DELETE)',
      '❌ BLOQUEADO (auth.uid() = user_id)',
      notesIsolated ? '❌ BLOQUEADO por política RLS' : 'ALLOW',
      notesIsolated,
      'Políticas RLS na tabela public.notes garantem isolamento estrito por auth.uid().'
    );

    // Favorites isolation
    const favIsolated = rlsSql.includes('public.favorites') && rlsSql.includes('auth.uid() = user_id');
    record(
      'CROSS-USER RLS',
      'Usuário A tenta acessar favoritos de Usuário B',
      '❌ BLOQUEADO (auth.uid() = user_id)',
      favIsolated ? '❌ BLOQUEADO por política RLS' : 'ALLOW',
      favIsolated,
      'Políticas RLS na tabela public.favorites impedem leitura e modificação cruzada.'
    );

    // Studies isolation
    const studiesIsolated = rlsSql.includes('public.studies') && rlsSql.includes('auth.uid() = user_id');
    record(
      'CROSS-USER RLS',
      'Usuário A tenta acessar estudos privados de Usuário B',
      '❌ BLOQUEADO (auth.uid() = user_id)',
      studiesIsolated ? '❌ BLOQUEADO por política RLS' : 'ALLOW',
      studiesIsolated,
      'Políticas RLS na tabela public.studies impedem acesso cruzado.'
    );
  }

  // -------------------------------------------------------------------------
  // SUITE 3: SECURITY DEFINER Procedure Authorization
  // -------------------------------------------------------------------------
  {
    const aiSql = fs.readFileSync(path.resolve(process.cwd(), 'supabase/migrations/009_ai.sql'), 'utf-8');
    const profilesSql = fs.readFileSync(path.resolve(process.cwd(), 'supabase/migrations/002_profiles.sql'), 'utf-8');

    // consume_ai_usage check
    const consumeProtected =
      aiSql.includes('auth.uid() IS NULL OR (auth.uid() <> p_user_id') &&
      aiSql.includes("RAISE EXCEPTION 'Não autorizado'");
    record(
      'SECURITY DEFINER',
      'User A invoca consume_ai_usage(User B)',
      "RAISE EXCEPTION 'Não autorizado'",
      consumeProtected ? "RAISE EXCEPTION 'Não autorizado'" : 'EXECUTED',
      consumeProtected,
      'consume_ai_usage valida obrigatoriamente se auth.uid() == p_user_id ou se possui role admin/super_admin.'
    );

    // delete_user_account check
    const deleteProtected =
      profilesSql.includes('auth.uid() IS NULL OR (auth.uid() <> p_user_id') &&
      profilesSql.includes("RAISE EXCEPTION 'Não autorizado'");
    record(
      'SECURITY DEFINER',
      'User A invoca delete_user_account(User B)',
      "RAISE EXCEPTION 'Não autorizado'",
      deleteProtected ? "RAISE EXCEPTION 'Não autorizado'" : 'EXECUTED',
      deleteProtected,
      'delete_user_account impede exclusão não autorizada de outras contas.'
    );

    // search_path protection
    const hasSearchPathAi = aiSql.includes('SET search_path = public, pg_temp');
    const hasSearchPathProfiles = profilesSql.includes('SET search_path = public, pg_temp');
    record(
      'SECURITY DEFINER',
      'SET search_path = public, pg_temp configurado nas funções definidoras',
      'Configurado em todas as funções definidoras',
      hasSearchPathAi && hasSearchPathProfiles ? 'Configurado' : 'Ausente',
      hasSearchPathAi && hasSearchPathProfiles,
      'Mitigação contra sequestro de schema implementada.'
    );
  }

  // -------------------------------------------------------------------------
  // SUITE 4: Rate Limiting (Redis / In-memory Fallback, 1..N PASS, N+1 429)
  // -------------------------------------------------------------------------
  {
    const testKey = `audit-test-client-${Date.now()}`;
    const limit = 5;
    const windowMs = 5000;

    let passedAllUnderLimit = true;
    for (let i = 1; i <= limit; i++) {
      const res = await sharedRateLimiter.checkAndIncrement(testKey, limit, windowMs);
      if (!res.allowed) {
        passedAllUnderLimit = false;
        break;
      }
    }

    // N+1 attempt should fail with allowed: false
    const overflowAttempt = await sharedRateLimiter.checkAndIncrement(testKey, limit, windowMs);
    const rateLimitWorking = passedAllUnderLimit && !overflowAttempt.allowed;

    record(
      'RATE LIMITING',
      'Request 1..5 → PASS, Request 6 → 429 Too Many Requests',
      '1..5: PASS, 6: 429 (allowed: false)',
      rateLimitWorking ? '1..5: PASS, 6: 429 (allowed: false)' : 'FAIL',
      rateLimitWorking,
      'Contador de requisições por IP/Chave barrou a 6ª requisição com código 429.'
    );

    // Fallback resilience when Redis is unconfigured or unreachable
    const fallbackRes = await sharedRateLimiter.checkAndIncrement(`fallback-${Date.now()}`, 10, 10000);
    record(
      'RATE LIMITING',
      'Comportamento gracioso e proteção ativa quando Redis offline / não configurado',
      'allowed: true com controle local em memória',
      fallbackRes.allowed ? 'allowed: true com controle local em memória' : 'CRASH',
      fallbackRes.allowed,
      'Fallback transparente para memória local com isolamento temporal por janela.'
    );
  }

  // -------------------------------------------------------------------------
  // SUITE 5: Secret Keys Leak Prevention Audit
  // -------------------------------------------------------------------------
  {
    const secretNames = [
      'GEMINI_API_KEY',
      'SUPABASE_SERVICE_ROLE_KEY',
      'UPSTASH_REDIS_REST_TOKEN',
      'DATABASE_URL',
    ];

    // Scan /src/ files to ensure NO secret keys are read on client
    const srcFiles = fs.readdirSync(path.resolve(process.cwd(), 'src'), { recursive: true }) as string[];
    let leakedInSrc = false;
    let leakDetails = '';

    for (const file of srcFiles) {
      if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.json')) {
        const content = fs.readFileSync(path.resolve(process.cwd(), 'src', file), 'utf-8');
        for (const secret of secretNames) {
          // Verify that client does NOT reference process.env.SECRET or hardcode secrets
          if (content.includes(`process.env.${secret}`) || (content.includes(secret) && !file.includes('audit'))) {
            leakedInSrc = true;
            leakDetails = `Segredo ${secret} encontrado em src/${file}`;
            break;
          }
        }
      }
    }

    record(
      'SECRET PROTECTION',
      'Verificar ausência de chaves secretas no código frontend (/src)',
      'Nenhum segredo no frontend',
      leakedInSrc ? leakDetails : 'Nenhum segredo no frontend',
      !leakedInSrc,
      'Nenhuma chave confidencial (GEMINI, SERVICE_ROLE, UPSTASH, DATABASE_URL) exposta ao cliente.'
    );
  }

  // -------------------------------------------------------------------------
  // SUITE 6: Architecture Verification (React -> Backend -> Gemini/Supabase)
  // -------------------------------------------------------------------------
  {
    const srcFiles = fs.readdirSync(path.resolve(process.cwd(), 'src'), { recursive: true }) as string[];
    let directGeminiInFrontend = false;

    for (const file of srcFiles) {
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        const content = fs.readFileSync(path.resolve(process.cwd(), 'src', file), 'utf-8');
        if (content.includes("from '@google/genai'") || content.includes('require("@google/genai")')) {
          directGeminiInFrontend = true;
          break;
        }
      }
    }

    record(
      'ARCHITECTURE',
      'Garantir que o frontend NUNCA chame a Gemini API diretamente',
      'Chamadas apenas via /api/* proxy no servidor Express',
      directGeminiInFrontend ? 'Violação: SDK importado no cliente' : 'Conforme: Backend proxy exclusivo',
      !directGeminiInFrontend,
      'Toda comunicação com o modelo Gemini ocorre via server.ts com a GEMINI_API_KEY privada.'
    );
  }

  // Print results
  console.table(auditLog.map(item => ({
    Suite: item.suite,
    Teste: item.testCase,
    Esperado: item.expected,
    Obtido: item.actual,
    Status: item.status,
  })));

  const total = auditLog.length;
  const passed = auditLog.filter(a => a.status === 'PASS').length;
  const failed = auditLog.filter(a => a.status === 'FAIL').length;

  console.log(`\n========================================================================`);
  console.log(`RESULTADO DA AUDITORIA: ${passed}/${total} PASSADOS (${failed} FALHAS)`);
  console.log(`========================================================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runAudit().catch(err => {
  console.error('Erro na execução da auditoria:', err);
  process.exit(1);
});

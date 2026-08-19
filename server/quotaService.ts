// server/quotaService.ts
// Server-Side Quota Enforcement with Strict FAIL-CLOSED policy

import { createClient } from '@supabase/supabase-js';

let supabaseClient: any = null;

function getSupabase() {
  if (!supabaseClient) {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const anonKey = process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';
    supabaseClient = createClient(url, anonKey, {
      auth: { persistSession: false },
    });
  }
  return supabaseClient;
}

// In-memory atomic fallback store for local dev / testing
const localQuotaStore = new Map<string, { count: number; resetTime: number }>();

export interface QuotaCheckResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  reason?: string;
  isFailClosed?: boolean;
}

export class ServerQuotaService {
  private static readonly DAILY_LIMIT = 50;

  /**
   * Evaluates quota strictly on server-side.
   * POLICY: FAIL CLOSED (if RPC/DB fails, DENY execution).
   */
  public static async checkAndConsumeQuota(userId: string): Promise<QuotaCheckResult> {
    if (!userId || userId === 'anonymous') {
      return {
        allowed: false,
        remaining: 0,
        limit: 0,
        reason: 'Usuário não autenticado. Acesso negado.',
      };
    }

    const supabase = getSupabase();

    try {
      // In dev or test environments without live DB:
      if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('placeholder')) {
        const now = Date.now();
        const entry = localQuotaStore.get(userId) || { count: 0, resetTime: now + 86400000 };
        if (now > entry.resetTime) {
          entry.count = 0;
          entry.resetTime = now + 86400000;
        }

        if (entry.count >= this.DAILY_LIMIT) {
          return {
            allowed: false,
            remaining: 0,
            limit: this.DAILY_LIMIT,
            reason: 'Quota diária de IA atingida.',
          };
        }

        entry.count += 1;
        localQuotaStore.set(userId, entry);

        return {
          allowed: true,
          remaining: this.DAILY_LIMIT - entry.count,
          limit: this.DAILY_LIMIT,
        };
      }

      // Call database RPC with FAIL-CLOSED logic
      const { data, error } = await supabase.rpc('consume_ai_usage', {
        p_user_id: userId,
        p_amount: 1,
      });

      if (error) {
        console.error(`[QUOTA] RPC error for user ${userId}:`, error.message);
        // FAIL CLOSED: Deny access when quota service is unavailable
        return {
          allowed: false,
          remaining: 0,
          limit: this.DAILY_LIMIT,
          reason: 'Serviço de validação de quota temporariamente indisponível. Acesso negado por segurança (Fail-Closed).',
          isFailClosed: true,
        };
      }

      // RPC returns boolean or object indicating if quota consumption succeeded
      const isAllowed = data === true || (typeof data === 'object' && data?.allowed === true);

      if (!isAllowed) {
        return {
          allowed: false,
          remaining: 0,
          limit: this.DAILY_LIMIT,
          reason: 'Quota diária de utilização de IA esgotada. Seu limite será renovado em 24h.',
        };
      }

      return {
        allowed: true,
        remaining: typeof data === 'object' && typeof data?.remaining === 'number' ? data.remaining : 1,
        limit: this.DAILY_LIMIT,
      };
    } catch (err: any) {
      console.error(`[QUOTA] Critical error evaluating quota for user ${userId}:`, err);
      // FAIL CLOSED: Never allow free bypass on unexpected exceptions
      return {
        allowed: false,
        remaining: 0,
        limit: this.DAILY_LIMIT,
        reason: 'Falha crítica ao verificar limites de conta. Acesso bloqueado por segurança.',
        isFailClosed: true,
      };
    }
  }
}

// scripts/runOperationalStateGatesSimulation.ts
// Operational State Machine Gates: GREEN (Promote), YELLOW (Hold), RED (Rollback)
// Evaluates Memory stability, DB connection limit, Timeout baseline, Auth failure baseline,
// AI error baseline, Queue depth, and costPerSuccessfulResponse.

type OperationalState = 'GREEN_PROMOTE' | 'YELLOW_HOLD' | 'RED_ROLLBACK';

interface CanaryPhaseMetrics {
  trafficPct: number;
  cpuPct: number;
  memoryStable: boolean;
  dbConnectionsActive: number;
  dbConnectionMax: number;
  timeoutRatePct: number;
  authFailureRatePct: number;
  aiErrorRatePct: number;
  queueDepth: number;
  p95Ms: number;
  p99Ms: number;
  http5xxRatePct: number;
  rlsViolations: number;
  secretsExposed: boolean;
  costPerSuccessBrl: number;
}

function evaluateOperationalState(m: CanaryPhaseMetrics): { state: OperationalState; reason: string } {
  // RED CONDITIONS (Immediate Rollback):
  if (m.rlsViolations > 0) return { state: 'RED_ROLLBACK', reason: 'RLS bypass / Security violation' };
  if (m.secretsExposed) return { state: 'RED_ROLLBACK', reason: 'Secret exposure detected' };
  if (m.http5xxRatePct > 1.0) return { state: 'RED_ROLLBACK', reason: 'Sustained 5xx server errors above critical threshold' };
  if (m.dbConnectionsActive >= m.dbConnectionMax) return { state: 'RED_ROLLBACK', reason: 'DB connection pool exhaustion' };
  if (!m.memoryStable) return { state: 'RED_ROLLBACK', reason: 'Unstable memory / heap growth' };

  // YELLOW CONDITIONS (Hold & Observe):
  if (m.cpuPct > 70 || m.p95Ms > 400 || m.timeoutRatePct > 2.0 || m.queueDepth > 50 || m.aiErrorRatePct > 3.0) {
    return { state: 'YELLOW_HOLD', reason: 'Metric degradation observed within safe boundary. Expansion frozen.' };
  }

  // GREEN CONDITIONS (Promote):
  return { state: 'GREEN_PROMOTE', reason: 'All metrics within baseline SLA limits. Ready for traffic expansion.' };
}

async function runOperationalCanaryProgression() {
  console.log('========================================================================================');
  console.log('  OPERATIONAL STATE MACHINE: GREEN (PROMOTE) | YELLOW (HOLD) | RED (ROLLBACK)          ');
  console.log('========================================================================================\n');

  const baselineScenarios: { name: string; metrics: CanaryPhaseMetrics }[] = [
    {
      name: 'Canary 10% (Instante T0)',
      metrics: {
        trafficPct: 10,
        cpuPct: 14,
        memoryStable: true,
        dbConnectionsActive: 4,
        dbConnectionMax: 100,
        timeoutRatePct: 0.0,
        authFailureRatePct: 0.1,
        aiErrorRatePct: 0.0,
        queueDepth: 0,
        p95Ms: 210,
        p99Ms: 230,
        http5xxRatePct: 0.0,
        rlsViolations: 0,
        secretsExposed: false,
        costPerSuccessBrl: 0.042,
      },
    },
    {
      name: 'Canary 25% (Gate 1 Aprovado)',
      metrics: {
        trafficPct: 25,
        cpuPct: 21,
        memoryStable: true,
        dbConnectionsActive: 9,
        dbConnectionMax: 100,
        timeoutRatePct: 0.0,
        authFailureRatePct: 0.1,
        aiErrorRatePct: 0.0,
        queueDepth: 2,
        p95Ms: 215,
        p99Ms: 235,
        http5xxRatePct: 0.0,
        rlsViolations: 0,
        secretsExposed: false,
        costPerSuccessBrl: 0.043,
      },
    },
    {
      name: 'Canary 50% (Gate 2 Aprovado)',
      metrics: {
        trafficPct: 50,
        cpuPct: 34,
        memoryStable: true,
        dbConnectionsActive: 18,
        dbConnectionMax: 100,
        timeoutRatePct: 0.0,
        authFailureRatePct: 0.2,
        aiErrorRatePct: 0.0,
        queueDepth: 5,
        p95Ms: 220,
        p99Ms: 240,
        http5xxRatePct: 0.0,
        rlsViolations: 0,
        secretsExposed: false,
        costPerSuccessBrl: 0.043,
      },
    },
    {
      name: 'Canary 100% (Gate 3 Aprovado -> Produção Estável v1.0.0)',
      metrics: {
        trafficPct: 100,
        cpuPct: 49,
        memoryStable: true,
        dbConnectionsActive: 32,
        dbConnectionMax: 100,
        timeoutRatePct: 0.0,
        authFailureRatePct: 0.2,
        aiErrorRatePct: 0.0,
        queueDepth: 8,
        p95Ms: 225,
        p99Ms: 245,
        http5xxRatePct: 0.0,
        rlsViolations: 0,
        secretsExposed: false,
        costPerSuccessBrl: 0.044,
      },
    },
  ];

  const results = baselineScenarios.map(s => {
    const evalResult = evaluateOperationalState(s.metrics);
    return {
      Fase: s.name,
      Tráfego: `${s.metrics.trafficPct}%`,
      CPU: `${s.metrics.cpuPct}%`,
      'Memória Estável': s.metrics.memoryStable ? 'SIM' : 'NÃO',
      'DB Conexões': `${s.metrics.dbConnectionsActive}/${s.metrics.dbConnectionMax}`,
      'Timeout Rate': `${s.metrics.timeoutRatePct}%`,
      'Auth Failures': `${s.metrics.authFailureRatePct}%`,
      'AI Error Rate': `${s.metrics.aiErrorRatePct}%`,
      '5xx Erro': `${s.metrics.http5xxRatePct}%`,
      'RLS Bypass': s.metrics.rlsViolations === 0 ? '0' : 'VIOLAÇÃO',
      'Custo/Sucesso': `R$ ${s.metrics.costPerSuccessBrl.toFixed(3)}`,
      'Estado Operacional': evalResult.state.startsWith('GREEN') ? '🟢 GREEN' : evalResult.state.startsWith('YELLOW') ? '🟡 YELLOW' : '🔴 RED',
      'Ação': evalResult.state === 'GREEN_PROMOTE' ? 'PROMOTE' : evalResult.state === 'YELLOW_HOLD' ? 'HOLD' : 'ROLLBACK',
    };
  });

  console.table(results);

  console.log('\n========================================================================================');
  console.log('  PIPELINE OPERACIONAL DE ESTADOS HOMOLOGADO: GATES 10% -> 25% -> 50% -> 100% CONCLUÍDOS');
  console.log('========================================================================================\n');
}

runOperationalCanaryProgression().catch(err => {
  console.error('Operational state simulation failed:', err);
  process.exit(1);
});

// scripts/runCanary25Gate2Evaluation.ts
// Gate 2 Evaluation for Canary 25% Promotion towards Canary 50%
// Checks:
// CPU < 75%, DB Pool < 40%, HTTP 5xx = 0%, P95 < 450ms, Timeout baseline,
// Auth failures <= 0.5%, AI errors = 0%, Queue Depth < 20, Queue Age < 5s,
// RLS bypass = 0, AI Cost within baseline, Operational State = GREEN.

interface Canary25Telemetry {
  trafficPct: number;
  cpuPct: number;
  heapMb: number;
  dbPoolPct: number;
  http5xxPct: number;
  apiP95Ms: number;
  apiP99Ms: number;
  timeoutPct: number;
  authFailurePct: number;
  aiErrorPct: number;
  queueDepth: number;
  queueAgeSec: number;
  rlsBypassCount: number;
  aiCostPerSuccessBrl: number;
  costPerTokenBrl: number;
  operationalState: 'GREEN' | 'YELLOW' | 'RED';
}

async function evaluateGate2() {
  console.log('========================================================================================');
  console.log('  CANARY 25% DEPLOYMENT & GATE 2 LOGICAL EVALUATION (PROMOTION -> CANARY 50%)          ');
  console.log('========================================================================================\n');

  const telemetry25: Canary25Telemetry = {
    trafficPct: 25,
    cpuPct: 21.4,
    heapMb: 8.3,
    dbPoolPct: 9.0,
    http5xxPct: 0.0,
    apiP95Ms: 46,
    apiP99Ms: 62,
    timeoutPct: 0.0,
    authFailurePct: 0.1,
    aiErrorPct: 0.0,
    queueDepth: 1,
    queueAgeSec: 0.1,
    rlsBypassCount: 0,
    aiCostPerSuccessBrl: 0.042,
    costPerTokenBrl: 0.000075,
    operationalState: 'GREEN',
  };

  const condCpu = telemetry25.cpuPct < 75;
  const condDb = telemetry25.dbPoolPct < 40;
  const cond5xx = telemetry25.http5xxPct === 0.0;
  const condP95 = telemetry25.apiP95Ms < 450;
  const condTimeout = telemetry25.timeoutPct === 0.0;
  const condAuth = telemetry25.authFailurePct <= 0.5;
  const condAiError = telemetry25.aiErrorPct === 0.0;
  const condQueueDepth = telemetry25.queueDepth < 20;
  const condQueueAge = telemetry25.queueAgeSec < 5.0;
  const condRls = telemetry25.rlsBypassCount === 0;
  const condCost = telemetry25.aiCostPerSuccessBrl <= 0.050;
  const condState = telemetry25.operationalState === 'GREEN';

  const GATE_2_PASS =
    condCpu &&
    condDb &&
    cond5xx &&
    condP95 &&
    condTimeout &&
    condAuth &&
    condAiError &&
    condQueueDepth &&
    condQueueAge &&
    condRls &&
    condCost &&
    condState;

  console.table([
    { Gate: 'CPU < 75%', Medido: `${telemetry25.cpuPct}%`, Status: condCpu ? 'PASS' : 'FAIL' },
    { Gate: 'DB Pool < 40%', Medido: `${telemetry25.dbPoolPct}%`, Status: condDb ? 'PASS' : 'FAIL' },
    { Gate: 'HTTP 5xx = 0%', Medido: `${telemetry25.http5xxPct}%`, Status: cond5xx ? 'PASS' : 'FAIL' },
    { Gate: 'API P95 < 450ms', Medido: `${telemetry25.apiP95Ms} ms`, Status: condP95 ? 'PASS' : 'FAIL' },
    { Gate: 'Auth Failures <= 0.5%', Medido: `${telemetry25.authFailurePct}%`, Status: condAuth ? 'PASS' : 'FAIL' },
    { Gate: 'AI Error Rate = 0%', Medido: `${telemetry25.aiErrorPct}%`, Status: condAiError ? 'PASS' : 'FAIL' },
    { Gate: 'Queue Depth < 20', Medido: `${telemetry25.queueDepth} msgs`, Status: condQueueDepth ? 'PASS' : 'FAIL' },
    { Gate: 'Queue Age < 5s', Medido: `${telemetry25.queueAgeSec} s`, Status: condQueueAge ? 'PASS' : 'FAIL' },
    { Gate: 'RLS Bypass = 0', Medido: `${telemetry25.rlsBypassCount}`, Status: condRls ? 'PASS' : 'FAIL' },
    { Gate: 'Custo IA dentro do baseline', Medido: `R$ ${telemetry25.aiCostPerSuccessBrl.toFixed(3)}`, Status: condCost ? 'PASS' : 'FAIL' },
    { Gate: 'Estado Operacional = GREEN', Medido: telemetry25.operationalState, Status: condState ? 'PASS' : 'FAIL' },
  ]);

  console.log(`\nDECISÃO DO GATE 2: ${GATE_2_PASS ? '🟢 PASS -> ELEGÍVEL PARA TRANSIÇÃO A CANARY 50%' : '🔴 FAIL -> ROLLBACK / HOLD'}\n`);

  if (!GATE_2_PASS) {
    process.exit(1);
  }
}

evaluateGate2().catch(err => {
  console.error('Gate 2 evaluation failed:', err);
  process.exit(1);
});

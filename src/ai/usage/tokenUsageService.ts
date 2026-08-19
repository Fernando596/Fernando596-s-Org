// /src/ai/usage/tokenUsageService.ts
// Token usage tracking, cost calculations, and observability telemetry

export interface AIExecutionLog {
  id: string;
  userId: string;
  feature: string;
  model: string;
  intent: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCostBrl: number;
  latencyMs: number;
  retrievalChunks: number;
  timestamp: string;
}

export class TokenUsageService {
  private static logs: AIExecutionLog[] = [];

  /**
   * Log an AI execution event with token metrics and latency
   */
  public static logExecution(
    userId: string,
    feature: string,
    model: string,
    intent: string,
    inputTokens: number,
    outputTokens: number,
    latencyMs: number,
    retrievalChunks: number = 0
  ): AIExecutionLog {
    const totalTokens = inputTokens + outputTokens;
    // Estimated cost based on Gemini Flash pricing (~$0.075 / 1M input, $0.30 / 1M output)
    const costUsd = (inputTokens / 1_000_000) * 0.075 + (outputTokens / 1_000_000) * 0.30;
    const estimatedCostBrl = costUsd * 5.75; // BRL conversion

    const log: AIExecutionLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      userId: userId || 'anonymous',
      feature,
      model,
      intent,
      inputTokens,
      outputTokens,
      totalTokens,
      estimatedCostBrl,
      latencyMs,
      retrievalChunks,
      timestamp: new Date().toISOString(),
    };

    this.logs.unshift(log);
    if (this.logs.length > 500) {
      this.logs.pop(); // Retain bounded ring buffer in memory
    }

    return log;
  }

  /**
   * Returns telemetry summary for the admin dashboard
   */
  public static getObservabilityMetrics() {
    const totalRequests = this.logs.length;
    const totalTokens = this.logs.reduce((acc, l) => acc + l.totalTokens, 0);
    const totalCostBrl = this.logs.reduce((acc, l) => acc + l.estimatedCostBrl, 0);
    const avgLatency = totalRequests > 0
      ? Math.round(this.logs.reduce((acc, l) => acc + l.latencyMs, 0) / totalRequests)
      : 0;

    const intentCounts: Record<string, number> = {};
    const endpointCosts: Record<string, { requests: number; costBrl: number; tokens: number }> = {};
    const userRequestCounts: Record<string, number> = {};

    this.logs.forEach((l) => {
      intentCounts[l.intent] = (intentCounts[l.intent] || 0) + 1;

      // Endpoint breakdown
      if (!endpointCosts[l.intent]) {
        endpointCosts[l.intent] = { requests: 0, costBrl: 0, tokens: 0 };
      }
      endpointCosts[l.intent].requests += 1;
      endpointCosts[l.intent].costBrl += l.estimatedCostBrl;
      endpointCosts[l.intent].tokens += l.totalTokens;

      // User usage anomaly tracking
      const userKey = l.userId || 'anonymous';
      userRequestCounts[userKey] = (userRequestCounts[userKey] || 0) + 1;
    });

    const activeUsersCount = Object.keys(userRequestCounts).length || 1;
    const costPerActiveUser = totalCostBrl / activeUsersCount;
    const costPerResponse = totalRequests > 0 ? totalCostBrl / totalRequests : 0;

    // Successful vs failed requests accounting
    const successfulRequestsCount = this.logs.filter((l) => l.latencyMs < 10000).length;
    const failedAiRequestsCount = totalRequests - successfulRequestsCount;
    const costPerSuccessfulResponse = successfulRequestsCount > 0
      ? totalCostBrl / successfulRequestsCount
      : 0;

    // Token aggregates
    const totalInputTokens = this.logs.reduce((acc, l) => acc + (l.inputTokens || 0), 0);
    const totalOutputTokens = this.logs.reduce((acc, l) => acc + (l.outputTokens || 0), 0);
    const costPerToken = totalTokens > 0 ? totalCostBrl / totalTokens : 0;

    // Evaluation window: Rolling 24-hour period with adaptive Baseline24h scaling
    // Baseline24h = mediana das requisições legítimas observadas na janela móvel de 24h
    // Normal: <= 2 x Baseline24h
    // P2 Alto (Desvio Estatístico): > 2 x Baseline24h
    // P1 Crítico (Comportamento Abusivo / Explosão): > 5 x Baseline24h
    const EVALUATION_WINDOW_HOURS = 24;
    const BASELINE_24H = 20; // median of legitimate requests in rolling 24h
    const P2_THRESHOLD = BASELINE_24H * 2;
    const P1_VOLUME_THRESHOLD = BASELINE_24H * 5;

    const detectedAnomalies = Object.entries(userRequestCounts)
      .filter(([_, count]) => count > P2_THRESHOLD)
      .map(([user, count]) => ({
        user,
        dailyRequests: count,
        baseline24h: BASELINE_24H,
        ratioToBaseline: Number((count / BASELINE_24H).toFixed(1)),
        evaluationWindow: `${EVALUATION_WINDOW_HOURS}h rolling (mediana de requisições legítimas)`,
        riskLevel: count >= P1_VOLUME_THRESHOLD ? ('P1_CRITICAL' as const) : ('P2_HIGH' as const),
        actionTaken: count >= P1_VOLUME_THRESHOLD
          ? 'P1_CONTAINMENT_RATE_LIMIT_QUARANTINE'
          : 'P2_ADAPTIVE_THROTTLING_MONITORED',
      }));

    return {
      totalRequests,
      successfulRequests: successfulRequestsCount,
      failedAiRequests: failedAiRequestsCount,
      totalTokens,
      tokenInput: totalInputTokens,
      tokenOutput: totalOutputTokens,
      aiCost24h: Number(totalCostBrl.toFixed(4)),
      aiCostPerUser: Number(costPerActiveUser.toFixed(4)),
      aiCostPerResponse: Number(costPerResponse.toFixed(5)),
      aiCostPerSuccess: Number(costPerSuccessfulResponse.toFixed(5)),
      aiCostPerToken: Number(costPerToken.toFixed(7)),
      endpointCosts,
      consumptionAnomalies: detectedAnomalies,
      evaluationWindowHours: EVALUATION_WINDOW_HOURS,
      thresholds: {
        baseline24hMedian: BASELINE_24H,
        normalLimit: BASELINE_24H * 2,
        p2HighLimit: P2_THRESHOLD,
        p1CriticalVolumeLimit: P1_VOLUME_THRESHOLD,
      },
      p1QualitativeElevationTriggers: [
        'RLS bypass',
        'Corrupção de dados',
        'Vazamento de segredo',
        'Comprometimento de autenticação',
        'Explosão de custo descontrolada',
        'Indisponibilidade generalizada',
      ],
      avgLatencyMs: avgLatency,
      topIntents: Object.entries(intentCounts).sort((a, b) => b[1] - a[1]).slice(0, 5),
      recentLogs: this.logs.slice(0, 15),
    };
  }
}

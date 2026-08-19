/**
 * aiUsageConfig.ts
 * Configuração centralizada de quotas técnicas e proteção contra abuso.
 * Plataforma 100% Gratuita (sem restrições comerciais ou paywalls).
 */

export interface AIUsageConfig {
  dailyQuestionsLimit: number;
  dailyStudyGenerationLimit: number;
  dailyQuizGenerationLimit: number;
  monthlyTokenLimit: number;
  rateLimitPerMinute: number;
  maxPromptCharacters: number;
  technicalCooldownMessage: string;
}

export const AI_USAGE_CONFIG: AIUsageConfig = {
  dailyQuestionsLimit: 100,
  dailyStudyGenerationLimit: 30,
  dailyQuizGenerationLimit: 50,
  monthlyTokenLimit: 1000000,
  rateLimitPerMinute: 20,
  maxPromptCharacters: 4000,
  technicalCooldownMessage: 'Você atingiu temporariamente o limite técnico de utilização. O limite diário será renovado à meia-noite.'
};

/**
 * Retorna os limites técnicos padrão para qualquer usuário (autenticado ou local)
 */
export function getDefaultTechnicalLimits() {
  const now = new Date();
  const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).toISOString();

  return {
    planSlug: 'FREE' as const,
    planName: 'Plataforma Gratuita',
    aiQuestionsLimit: AI_USAGE_CONFIG.dailyQuestionsLimit,
    studyGenerationLimit: AI_USAGE_CONFIG.dailyStudyGenerationLimit,
    quizGenerationLimit: AI_USAGE_CONFIG.dailyQuizGenerationLimit,
    currentUsage: {
      aiQuestions: 0,
      studyGenerations: 0,
      quizGenerations: 0,
    },
    remaining: {
      aiQuestions: AI_USAGE_CONFIG.dailyQuestionsLimit,
      studyGenerations: AI_USAGE_CONFIG.dailyStudyGenerationLimit,
      quizGenerations: AI_USAGE_CONFIG.dailyQuizGenerationLimit,
    },
    periodEnd,
    isLimitReached: false,
  };
}

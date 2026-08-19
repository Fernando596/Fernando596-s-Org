import { getSupabase } from './supabaseClient';
import { PlanLimits } from '../types';
import { AI_USAGE_CONFIG } from './aiUsageConfig';

const LOCAL_USAGE_KEY = 'biblia_ia_usage_metrics';

export const usageService = {
  /**
   * Retorna limites técnicos e consumo atual para o período
   * Plataforma 100% Gratuita (sem paywall comercial)
   */
  async getPlanLimits(userId?: string): Promise<PlanLimits> {
    const now = new Date();
    const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).toISOString();

    const maxQuestions = AI_USAGE_CONFIG.dailyQuestionsLimit;
    const maxStudies = AI_USAGE_CONFIG.dailyStudyGenerationLimit;
    const maxQuizzes = AI_USAGE_CONFIG.dailyQuizGenerationLimit;

    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      try {
        const stored = localStorage.getItem(LOCAL_USAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : { questions: 0, studies: 0, quizzes: 0 };
        const questionsUsed = parsed.questions || 0;
        const studiesUsed = parsed.studies || 0;
        const quizzesUsed = parsed.quizzes || 0;

        return {
          planSlug: 'FREE',
          planName: 'Plataforma Gratuita',
          aiQuestionsLimit: maxQuestions,
          studyGenerationLimit: maxStudies,
          quizGenerationLimit: maxQuizzes,
          currentUsage: {
            aiQuestions: questionsUsed,
            studyGenerations: studiesUsed,
            quizGenerations: quizzesUsed,
          },
          remaining: {
            aiQuestions: Math.max(0, maxQuestions - questionsUsed),
            studyGenerations: Math.max(0, maxStudies - studiesUsed),
            quizGenerations: Math.max(0, maxQuizzes - quizzesUsed),
          },
          periodEnd,
          isLimitReached: questionsUsed >= maxQuestions,
        };
      } catch {
        return {
          planSlug: 'FREE',
          planName: 'Plataforma Gratuita',
          aiQuestionsLimit: maxQuestions,
          studyGenerationLimit: maxStudies,
          quizGenerationLimit: maxQuizzes,
          currentUsage: { aiQuestions: 0, studyGenerations: 0, quizGenerations: 0 },
          remaining: { aiQuestions: maxQuestions, studyGenerations: maxStudies, quizGenerations: maxQuizzes },
          periodEnd,
          isLimitReached: false,
        };
      }
    }

    try {
      const periodStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

      const { data: usageRows, error } = await client
        .from('ai_usage')
        .select('feature, request_count')
        .eq('user_id', userId)
        .gte('created_at', periodStart);

      if (error || !usageRows) {
        throw error;
      }

      let questionsUsed = 0;
      let studiesUsed = 0;
      let quizzesUsed = 0;

      usageRows.forEach((r: any) => {
        if (r.feature === 'chat' || r.feature === 'summary' || r.feature === 'deep_analysis') {
          questionsUsed += r.request_count || 1;
        } else if (r.feature === 'study') {
          studiesUsed += r.request_count || 1;
        } else if (r.feature === 'quiz') {
          quizzesUsed += r.request_count || 1;
        }
      });

      return {
        planSlug: 'FREE',
        planName: 'Plataforma Gratuita',
        aiQuestionsLimit: maxQuestions,
        studyGenerationLimit: maxStudies,
        quizGenerationLimit: maxQuizzes,
        currentUsage: {
          aiQuestions: questionsUsed,
          studyGenerations: studiesUsed,
          quizGenerations: quizzesUsed,
        },
        remaining: {
          aiQuestions: Math.max(0, maxQuestions - questionsUsed),
          studyGenerations: Math.max(0, maxStudies - studiesUsed),
          quizGenerations: Math.max(0, maxQuizzes - quizzesUsed),
        },
        periodEnd,
        isLimitReached: questionsUsed >= maxQuestions,
      };
    } catch {
      return {
        planSlug: 'FREE',
        planName: 'Plataforma Gratuita',
        aiQuestionsLimit: maxQuestions,
        studyGenerationLimit: maxStudies,
        quizGenerationLimit: maxQuizzes,
        currentUsage: { aiQuestions: 0, studyGenerations: 0, quizGenerations: 0 },
        remaining: {
          aiQuestions: maxQuestions,
          studyGenerations: maxStudies,
          quizGenerations: maxQuizzes,
        },
        periodEnd,
        isLimitReached: false,
      };
    }
  },

  /**
   * Check if a feature can be used
   */
  async canUseFeature(feature: 'chat' | 'study' | 'quiz', userId?: string): Promise<boolean> {
    const limits = await usageService.getPlanLimits(userId);
    if (feature === 'chat') {
      return limits.remaining.aiQuestions > 0;
    }
    if (feature === 'study') {
      return limits.remaining.studyGenerations > 0;
    }
    if (feature === 'quiz') {
      return limits.remaining.quizGenerations > 0;
    }
    return true;
  },

  /**
   * Record consumption of AI usage
   */
  async consumeUsage(
    feature: 'chat' | 'study' | 'quiz' | 'summary' | 'deep_analysis',
    userId?: string,
    model: string = 'gemini-2.5-flash',
    tokensInput: number = 0,
    tokensOutput: number = 0
  ): Promise<{ allowed: boolean; remaining?: number; message?: string }> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      try {
        const stored = localStorage.getItem(LOCAL_USAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : { questions: 0, studies: 0, quizzes: 0 };
        if (feature === 'study') parsed.studies = (parsed.studies || 0) + 1;
        else if (feature === 'quiz') parsed.quizzes = (parsed.quizzes || 0) + 1;
        else parsed.questions = (parsed.questions || 0) + 1;
        localStorage.setItem(LOCAL_USAGE_KEY, JSON.stringify(parsed));
        return { allowed: true };
      } catch {
        return { allowed: true };
      }
    }

    try {
      const { data, error } = await client.rpc('consume_ai_usage', {
        p_user_id: userId,
        p_feature: feature,
        p_model: model,
        p_tokens_input: tokensInput,
        p_tokens_output: tokensOutput,
      });

      if (error) {
        console.warn('Erro ao registrar consumo RPC:', error);
        return { allowed: true };
      }

      return data as { allowed: boolean; remaining?: number; message?: string };
    } catch {
      return { allowed: true };
    }
  },
};

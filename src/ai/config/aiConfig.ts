// /src/ai/config/aiConfig.ts
// Centralized configuration for AI models, parameters, timeouts, and fallback policies

export interface AIModelConfig {
  defaultModel: string;
  fastModel: string;
  reasoningModel: string;
  embeddingModel: string;
  maxOutputTokens: number;
  temperature: number;
  topP: number;
  topK: number;
  timeouts: {
    classifierMs: number;
    retrievalMs: number;
    generationMs: number;
    totalMs: number;
  };
  retryPolicy: {
    maxRetries: number;
    backoffMs: number;
    retryableStatusCodes: number[];
  };
  limits: {
    freeMonthlyQuestions: number;
    freeMonthlyStudies: number;
    freeMonthlyQuizzes: number;
    premiumMonthlyQuestions: number;
    premiumMonthlyStudies: number;
    premiumMonthlyQuizzes: number;
  };
}

export const AI_CONFIG: AIModelConfig = {
  // Using valid modern models according to the Gemini API specification
  defaultModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  fastModel: process.env.GEMINI_FAST_MODEL || 'gemini-2.5-flash',
  reasoningModel: process.env.GEMINI_REASONING_MODEL || 'gemini-2.5-flash',
  embeddingModel: process.env.GEMINI_EMBEDDING_MODEL || 'gemini-embedding-2-preview',
  maxOutputTokens: 3072,
  temperature: 0.25, // Lower temperature for high theological precision and reduced hallucinations
  topP: 0.85,
  topK: 40,
  timeouts: {
    classifierMs: 4000,
    retrievalMs: 3000,
    generationMs: 25000,
    totalMs: 30000,
  },
  retryPolicy: {
    maxRetries: 2,
    backoffMs: 800,
    retryableStatusCodes: [429, 500, 503, 504],
  },
  limits: {
    freeMonthlyQuestions: 20,
    freeMonthlyStudies: 5,
    freeMonthlyQuizzes: 10,
    premiumMonthlyQuestions: 500,
    premiumMonthlyStudies: 100,
    premiumMonthlyQuizzes: 200,
  },
};

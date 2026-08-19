// /src/ai/validators/responseValidator.ts
// AIResponseValidator: Structured response validation, hallucination filtering, and fallback repair

import { StructuredAIResponse, AIConfidence } from '../schemas/aiSchemas';
import { ReferenceValidator } from './referenceValidator';

export class AIResponseValidator {
  /**
   * Validates and sanitizes a structured AI response
   */
  public static validateAndSanitize(
    rawResponse: any,
    fallbackTitle: string = 'Estudo Bíblico',
    fallbackQuery: string = ''
  ): StructuredAIResponse {
    if (!rawResponse || typeof rawResponse !== 'object') {
      return this.generateSafeFallback(fallbackTitle, fallbackQuery, 'Resposta vazia ou inválida da IA.');
    }

    // 1. Title & Direct Answer
    const title = typeof rawResponse.title === 'string' && rawResponse.title.trim()
      ? rawResponse.title.trim()
      : fallbackTitle;

    const directAnswer = typeof rawResponse.direct_answer === 'string' && rawResponse.direct_answer.trim()
      ? rawResponse.direct_answer.trim()
      : typeof rawResponse.summary === 'string'
      ? rawResponse.summary
      : 'Análise teológica concluída com sucesso.';

    const summary = typeof rawResponse.summary === 'string' && rawResponse.summary.trim()
      ? rawResponse.summary.trim()
      : directAnswer.slice(0, 160) + '...';

    // 2. Confidence Level
    let confidence: AIConfidence = 'high';
    if (rawResponse.confidence === 'medium' || rawResponse.confidence === 'low') {
      confidence = rawResponse.confidence;
    }

    // 3. Sections
    const sections = Array.isArray(rawResponse.sections)
      ? rawResponse.sections.filter((s: any) => s && typeof s.heading === 'string' && typeof s.content === 'string')
      : [{ heading: 'Análise Principal', content: directAnswer }];

    // 4. Validate and filter Biblical References against Canon
    let biblicalReferences = Array.isArray(rawResponse.biblical_references)
      ? rawResponse.biblical_references
      : [];

    biblicalReferences = ReferenceValidator.filterValidReferences(biblicalReferences);

    // 5. Practical Applications & Uncertainties
    const practicalApplication = Array.isArray(rawResponse.practical_application)
      ? rawResponse.practical_application.filter((p: any) => typeof p === 'string')
      : [];

    const uncertainties = Array.isArray(rawResponse.uncertainties)
      ? rawResponse.uncertainties.filter((u: any) => typeof u === 'string')
      : [];

    const followUpQuestions = Array.isArray(rawResponse.follow_up_questions)
      ? rawResponse.follow_up_questions.filter((q: any) => typeof q === 'string')
      : ['Como aprofundar no contexto histórico?', 'Quais os termos no grego e hebraico?'];

    return {
      title,
      direct_answer: directAnswer,
      summary,
      confidence,
      confidence_reason: rawResponse.confidence_reason,
      mode_used: rawResponse.mode_used || 'study',
      complexity: rawResponse.complexity || 'moderate',
      sections,
      biblical_references: biblicalReferences,
      historical_context: Array.isArray(rawResponse.historical_context) ? rawResponse.historical_context : undefined,
      jewish_context: Array.isArray(rawResponse.jewish_context) ? rawResponse.jewish_context : undefined,
      original_languages: Array.isArray(rawResponse.original_languages) ? rawResponse.original_languages : undefined,
      archaeological_findings: Array.isArray(rawResponse.archaeological_findings) ? rawResponse.archaeological_findings : undefined,
      cross_references: Array.isArray(rawResponse.cross_references) ? rawResponse.cross_references : [],
      interpretations: Array.isArray(rawResponse.interpretations) ? rawResponse.interpretations : undefined,
      uncertainties,
      practical_application: practicalApplication,
      follow_up_questions: followUpQuestions,
      metadata: {
        model: rawResponse.metadata?.model || 'gemini-2.5-flash',
        intent: rawResponse.metadata?.intent || 'GENERAL_BIBLICAL_QUESTION',
        tokens_input: rawResponse.metadata?.tokens_input || 0,
        tokens_output: rawResponse.metadata?.tokens_output || 0,
        latency_ms: rawResponse.metadata?.latency_ms || 0,
        retrieval_chunks_used: rawResponse.metadata?.retrieval_chunks_used || 0,
      }
    };
  }

  /**
   * Generates a safe fallback when structured output parsing completely fails
   */
  public static generateSafeFallback(
    title: string,
    query: string,
    rawText: string
  ): StructuredAIResponse {
    return {
      title: title || 'Consulta Bíblica',
      direct_answer: rawText || `Estudo teológico sobre: ${query}`,
      summary: (rawText || query).slice(0, 160) + '...',
      confidence: 'medium',
      mode_used: 'quick',
      complexity: 'simple',
      sections: [
        {
          heading: 'Resposta',
          content: rawText || 'Não foi possível estruturar a resposta. Por favor, reformule sua pergunta.'
        }
      ],
      biblical_references: [],
      cross_references: [],
      uncertainties: ['A IA gerou uma resposta simplificada devido a erro de estruturação.'],
      practical_application: ['Reflita sobre os ensinamentos bíblicos aplicados ao seu dia a dia.'],
      follow_up_questions: ['Deseja gerar um estudo completo sobre este tema?'],
      metadata: {
        model: 'gemini-2.5-flash',
        intent: 'GENERAL_BIBLICAL_QUESTION',
      }
    };
  }
}

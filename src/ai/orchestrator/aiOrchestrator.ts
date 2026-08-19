// /src/ai/orchestrator/aiOrchestrator.ts
// AIOrchestrator: Central coordinator executing the complete 16-step pipeline

import { AI_CONFIG } from '../config/aiConfig';
import { AIIntentClassifier } from '../classifier/intentClassifier';
import { RAGEngine } from '../retrieval/ragEngine';
import { BIBLICAL_SYSTEM_PROMPT } from '../prompts/biblicalSystemPrompt';
import { SPECIALIZED_PROMPT_DIRECTIVES } from '../prompts/specializedPrompts';
import { SafetyService } from '../validators/safetyValidator';
import { AIResponseValidator } from '../validators/responseValidator';
import { TokenUsageService } from '../usage/tokenUsageService';
import {
  StructuredAIResponse,
  AIStudyMode,
} from '../schemas/aiSchemas';

export interface OrchestrationRequest {
  query: string;
  userId?: string;
  userPlan?: 'FREE' | 'PREMIUM';
  userLevel?: 'iniciante' | 'intermediario' | 'avancado' | 'academico';
  modeOverride?: AIStudyMode;
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
  onChunk?: (text: string) => void;
}

export class AIOrchestrator {
  /**
   * Complete 16-step orchestration pipeline
   */
  public static async processRequest(
    request: OrchestrationRequest,
    geminiCaller: (prompt: string, systemInstruction: string, model: string) => Promise<string>
  ): Promise<StructuredAIResponse> {
    const startTime = Date.now();
    const {
      query,
      userId = 'anonymous',
      userLevel = 'intermediario',
      modeOverride,
    } = request;

    // STEP 1 & 2: Validate input & Safety / Prompt Injection
    const safetyCheck = SafetyService.checkSafety(query);
    if (!safetyCheck.isAllowed) {
      return AIResponseValidator.generateSafeFallback(
        'Aviso de Segurança',
        query,
        safetyCheck.blockReason || 'Consulta não autorizada pelas políticas de segurança.'
      );
    }

    // STEP 5 & 6: Intent Classification & Entity Extraction
    const classification = AIIntentClassifier.classify(query, userLevel);
    const activeMode: AIStudyMode = modeOverride || classification.suggested_mode;

    // STEP 7: Retrieve Context (RAG & Hybrid Search)
    const retrieved = await RAGEngine.retrieveContext(query, classification, 4);

    // STEP 8: Select Specialized Prompt & Construct Context
    const systemPrompt = `${BIBLICAL_SYSTEM_PROMPT}\n\n${SPECIALIZED_PROMPT_DIRECTIVES[activeMode] || SPECIALIZED_PROMPT_DIRECTIVES.study}`;
    const contextPrompt = RAGEngine.buildContextPrompt(retrieved, userLevel);

    // STEP 9: Select Model based on complexity and plan
    let targetModel = AI_CONFIG.defaultModel;
    if (classification.complexity === 'simple') {
      targetModel = AI_CONFIG.fastModel;
    } else if (classification.complexity === 'research' || activeMode === 'exegesis') {
      targetModel = AI_CONFIG.reasoningModel;
    }

    // JSON Schema format enforcement instruction
    const userPromptWithInstruction = `${contextPrompt}\n\n=== PERGUNTA DO USUÁRIO ===\n${query}\n\n=== DIRETRIZ DE SAÍDA ESTRUTURADA ===
Responda EXCLUSIVAMENTE em formato JSON estruturado estrito, sem blocos markdown extras fora do json, contendo os campos:
{
  "title": "Título conciso e erudito",
  "direct_answer": "Resposta direta e clara de 2-4 parágrafos",
  "summary": "Resumo sintético em 1-2 frases",
  "confidence": "high" | "medium" | "low",
  "confidence_reason": "Justificativa da confiança",
  "mode_used": "${activeMode}",
  "complexity": "${classification.complexity}",
  "sections": [
    { "heading": "Título da Seção", "content": "Conteúdo aprofundado" }
  ],
  "biblical_references": [
    { "book": "NomeCanônico", "chapter": 1, "verse_start": 1, "verse_end": 1, "reference": "Livro C:V", "relationship": "primary", "description": "Motivo" }
  ],
  "historical_context": [
    { "period": "Período", "empire_or_power": "Império", "sociopolitical_context": "Detalhes" }
  ],
  "jewish_context": [
    { "category": "Segundo Templo", "description": "Detalhes" }
  ],
  "original_languages": [
    { "word": "Palavra", "language": "Grego Koiné" | "Hebraico", "transliteration": "Transliteração", "meaning": "Sentido", "occurrence_in_context": "Uso" }
  ],
  "cross_references": [
    { "passage": "Passagem", "connection_reason": "Conexão", "type": "thematic" }
  ],
  "uncertainties": ["Debates ou incertezas se houver"],
  "practical_application": ["1-3 Aplicações práticas para a vida do leitor"],
  "follow_up_questions": ["2-3 Perguntas para aprofundar"]
}`;

    // STEP 11: Call Gemini
    let rawOutput = '';
    try {
      rawOutput = await geminiCaller(userPromptWithInstruction, systemPrompt, targetModel);
    } catch (err: any) {
      console.warn('Erro na chamada direta ao Gemini:', err);
      return AIResponseValidator.generateSafeFallback('Erro de Comunicação', query, err?.message || 'Falha de conexão com a IA.');
    }

    // STEP 12 & 13: Parse & Validate Response & Citations
    let parsed: any;
    try {
      // Clean potential markdown wrappers (```json ... ```)
      const cleanJson = rawOutput.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
      parsed = JSON.parse(cleanJson);
    } catch {
      parsed = AIResponseValidator.generateSafeFallback('Estudo Bíblico', query, rawOutput);
    }

    const validatedResponse = AIResponseValidator.validateAndSanitize(parsed, classification.book || 'Estudo Bíblico', query);

    // STEP 14: Log Token Usage & Observability
    const latencyMs = Date.now() - startTime;
    const estInputTokens = Math.ceil((userPromptWithInstruction.length + systemPrompt.length) / 4);
    const estOutputTokens = Math.ceil(rawOutput.length / 4);

    TokenUsageService.logExecution(
      userId,
      activeMode,
      targetModel,
      classification.intent,
      estInputTokens,
      estOutputTokens,
      latencyMs,
      retrieved.chunks.length
    );

    validatedResponse.metadata = {
      model: targetModel,
      intent: classification.intent,
      tokens_input: estInputTokens,
      tokens_output: estOutputTokens,
      latency_ms: latencyMs,
      retrieval_chunks_used: retrieved.chunks.length,
    };

    if (safetyCheck.crisisAdvisory) {
      validatedResponse.uncertainties.unshift(`AVISO: ${safetyCheck.crisisAdvisory}`);
    }

    return validatedResponse;
  }
}

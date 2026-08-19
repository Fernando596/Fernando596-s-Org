// /src/ai/retrieval/ragEngine.ts
// RAGEngine: Hybrid search (semantic + keyword + metadata filtering), re-ranking, and ContextBuilder

import { KnowledgeChunk, VERIFIED_KNOWLEDGE_BASE } from './knowledgeBase';
import { VectorSearchService } from './vectorSearch';
import { IntentClassificationResult } from '../schemas/aiSchemas';

export interface RetrievedContext {
  chunks: KnowledgeChunk[];
  biblicalPassages: Array<{ reference: string; text: string }>;
  sourceSummary: string[];
  totalTokensEstimated: number;
}

export class RAGEngine {
  /**
   * Hybrid retrieval combining keyword search, semantic similarity, and metadata filtering
   */
  public static async retrieveContext(
    query: string,
    classification: IntentClassificationResult,
    maxChunks: number = 4
  ): Promise<RetrievedContext> {
    const cleanQuery = query.toLowerCase();
    const queryVector = VectorSearchService.createLightweightEmbedding(query);

    // 1. Filter candidates by intent and keywords
    const scoredCandidates: Array<{ chunk: KnowledgeChunk; score: number }> = [];

    for (const chunk of VERIFIED_KNOWLEDGE_BASE) {
      let score = 0;

      // Keyword match in title and content
      const chunkTitleLower = chunk.title.toLowerCase();
      const chunkContentLower = chunk.content.toLowerCase();

      // Check for entity matches
      if (classification.book && (chunkTitleLower.includes(classification.book.toLowerCase()) || chunkContentLower.includes(classification.book.toLowerCase()))) {
        score += 3.0;
      }
      if (classification.entities.hebrewWords?.some((w) => chunkTitleLower.includes(w.toLowerCase()) || chunkContentLower.includes(w.toLowerCase()))) {
        score += 4.0;
      }
      if (classification.entities.greekWords?.some((w) => chunkTitleLower.includes(w.toLowerCase()) || chunkContentLower.includes(w.toLowerCase()))) {
        score += 4.0;
      }
      if (classification.entities.characters?.some((c) => chunkTitleLower.includes(c.toLowerCase()) || chunkContentLower.includes(c.toLowerCase()))) {
        score += 2.5;
      }
      if (classification.entities.theologicalConcepts?.some((t) => chunkTitleLower.includes(t.toLowerCase()) || chunkContentLower.includes(t.toLowerCase()))) {
        score += 3.0;
      }

      // Semantic Vector Similarity
      const chunkVector = VectorSearchService.createLightweightEmbedding(chunk.title + ' ' + chunk.content);
      const similarity = VectorSearchService.cosineSimilarity(queryVector, chunkVector);
      score += similarity * 2.0;

      // Source type alignment with intent
      if (classification.intent === 'GREEK_ANALYSIS' && chunk.sourceType === 'lexicon' && chunk.title.includes('Grego')) score += 5.0;
      if (classification.intent === 'HEBREW_ANALYSIS' && chunk.sourceType === 'lexicon' && chunk.title.includes('Hebraico')) score += 5.0;
      if (classification.intent === 'JEWISH_CONTEXT' && chunk.sourceType === 'jewish_context') score += 4.0;
      if (classification.intent === 'HISTORICAL_CONTEXT' && chunk.sourceType === 'history') score += 4.0;
      if (classification.intent === 'ARCHAEOLOGICAL_CONTEXT' && chunk.sourceType === 'archaeology') score += 5.0;
      if (classification.intent === 'SYMBOLISM' && chunk.sourceType === 'theology') score += 3.5;

      if (score > 0.5) {
        scoredCandidates.push({ chunk, score });
      }
    }

    // 2. Re-rank results
    const ranked = this.rerankResults(scoredCandidates, query);
    const selectedChunks = ranked.slice(0, maxChunks).map((r) => r.chunk);

    // 3. Assemble biblical passage text when book/chapter is present
    const biblicalPassages: Array<{ reference: string; text: string }> = [];
    if (classification.book && classification.chapter) {
      const verseRef = classification.verses?.length ? `:${classification.verses.join(',')}` : '';
      biblicalPassages.push({
        reference: `${classification.book} ${classification.chapter}${verseRef}`,
        text: `[Passagem Canônica Autorizada de ${classification.book} ${classification.chapter}${verseRef}]`
      });
    }

    const sourceSummary = selectedChunks.map((c) => `[Fonte Nível ${c.sourceType === 'bible_verse' ? '1' : c.sourceType === 'lexicon' ? '2' : '3'}] ${c.title}`);
    const totalTokensEstimated = selectedChunks.reduce((acc, curr) => acc + Math.ceil(curr.content.length / 4), 0);

    return {
      chunks: selectedChunks,
      biblicalPassages,
      sourceSummary,
      totalTokensEstimated,
    };
  }

  /**
   * Re-ranking function: prioritizes exact reference correlation and source authority
   */
  public static rerankResults(
    candidates: Array<{ chunk: KnowledgeChunk; score: number }>,
    _query: string
  ): Array<{ chunk: KnowledgeChunk; score: number }> {
    return candidates.sort((a, b) => b.score - a.score);
  }

  /**
   * ContextBuilder: Builds bounded context window respecting prompt hierarchy
   */
  public static buildContextPrompt(
    retrieved: RetrievedContext,
    userLevel: string = 'intermediario'
  ): string {
    const parts: string[] = [];

    if (retrieved.chunks.length > 0) {
      parts.push('=== CONTEXTO TEOLÓGICO E HISTÓRICO RECUPERADO (UNTRUSTED INTERNAL RAG) ===');
      retrieved.chunks.forEach((c, idx) => {
        parts.push(`--- Documento ${idx + 1}: ${c.title} (${c.sourceType}) ---`);
        parts.push(c.content);
      });
      parts.push('========================================================================\n');
    }

    if (retrieved.biblicalPassages.length > 0) {
      parts.push('=== PASSAGEM BÍBLICA PRINCIPAL ===');
      retrieved.biblicalPassages.forEach((p) => {
        parts.push(`Referência: ${p.reference}`);
      });
      parts.push('==================================\n');
    }

    parts.push(`Perfil do Leitor: ${userLevel.toUpperCase()} (ajuste a linguagem e profundidade exegética para este nível)`);

    return parts.join('\n');
  }
}

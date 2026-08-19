// /src/knowledge/knowledgeService.ts
// KnowledgeService: Comprehensive Hybrid Search (Text + Semantic + Filter + Tier Ranking), Entity Retrievers & Graph Connectors

import {
  HybridSearchParams,
  HybridSearchResult,
  KnowledgeChunkItem,
  BibleCharacterEntity,
  BiblePlaceEntity,
  HistoricalPeriodEntity,
  TheologicalConceptEntity,
  BiblicalFestivalEntity,
  ReligiousGroupEntity,
} from './types';
import {
  SEED_CHUNKS,
  SEED_CHARACTERS,
  SEED_PLACES,
  SEED_PERIODS,
  SEED_THEOLOGICAL_CONCEPTS,
  SEED_FESTIVALS,
  SEED_RELIGIOUS_GROUPS,
  SEED_ORIGINAL_TERMS,
} from './seedData';
import { EmbeddingService } from './embeddingService';
import { QueryRewriter } from './queryRewriter';

export class KnowledgeService {
  private static chunks: KnowledgeChunkItem[] = [...SEED_CHUNKS];

  /**
   * Hybrid Search: text matching + semantic vector similarity + tier ranking + metadata filtering
   */
  public static async searchKnowledgeHybrid(params: HybridSearchParams): Promise<HybridSearchResult[]> {
    const { query, entityType, sourceTierMax = 7, period, limit = 6, threshold = 0.3 } = params;
    const queryRewrite = QueryRewriter.rewriteQuery(query);
    const queryVector = EmbeddingService.generateEmbedding(query);

    const scoredResults: HybridSearchResult[] = [];

    for (const chunk of this.chunks) {
      // 1. Check Filters
      if (entityType && chunk.entity_type !== entityType) continue;
      if (chunk.source_tier > sourceTierMax) continue;
      if (period && chunk.metadata.period && chunk.metadata.period !== period) continue;

      // 2. Keyword & Text Scoring across rewritten sub-queries
      let keywordScore = 0;
      const lowerTitle = chunk.title.toLowerCase();
      const lowerContent = chunk.content.toLowerCase();
      const lowerSummary = chunk.summary.toLowerCase();

      for (const subQ of queryRewrite.subQueries) {
        const subLower = subQ.toLowerCase();
        if (lowerTitle.includes(subLower)) keywordScore += 3.0;
        if (lowerSummary.includes(subLower)) keywordScore += 2.0;
        if (lowerContent.includes(subLower)) keywordScore += 1.0;
      }

      // Check entity matches
      for (const char of queryRewrite.entityTargets.characters) {
        if (lowerTitle.includes(char.toLowerCase()) || lowerContent.includes(char.toLowerCase())) {
          keywordScore += 2.5;
        }
      }
      for (const place of queryRewrite.entityTargets.places) {
        if (lowerTitle.includes(place.toLowerCase()) || lowerContent.includes(place.toLowerCase())) {
          keywordScore += 2.5;
        }
      }

      // 3. Semantic Similarity
      const chunkVector = chunk.embedding || EmbeddingService.generateEmbedding(`${chunk.title} ${chunk.content}`);
      const similarityScore = EmbeddingService.cosineSimilarity(queryVector, chunkVector);

      // 4. Source Tier Weighting (Tier 1 & 2 get higher weight than Tier 5-7)
      const tierWeight = (8 - chunk.source_tier) * 0.2; // Tier 1: +1.4, Tier 4: +0.8

      // 5. Final Combined Score
      const finalScore = keywordScore * 0.45 + similarityScore * 0.35 + tierWeight;

      if (finalScore >= threshold || keywordScore > 0) {
        scoredResults.push({
          chunk,
          similarityScore,
          keywordScore,
          finalScore,
          sourceTier: chunk.source_tier,
        });
      }
    }

    // Sort by Final Score descending
    return scoredResults.sort((a, b) => b.finalScore - a.finalScore).slice(0, limit);
  }

  /**
   * Retrieves all characters or filter by name/role
   */
  public static getCharacters(search?: string, role?: string): BibleCharacterEntity[] {
    let list = SEED_CHARACTERS;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    if (role && role !== 'all') {
      list = list.filter((c) => c.role.toLowerCase().includes(role.toLowerCase()));
    }
    return list;
  }

  /**
   * Retrieves single character details
   */
  public static getCharacterById(id: string): BibleCharacterEntity | undefined {
    return SEED_CHARACTERS.find((c) => c.id === id);
  }

  /**
   * Retrieves all places or filter
   */
  public static getPlaces(search?: string, placeType?: string): BiblePlaceEntity[] {
    let list = SEED_PLACES;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (placeType && placeType !== 'all') {
      list = list.filter((p) => p.place_type === placeType);
    }
    return list;
  }

  /**
   * Retrieves single place details
   */
  public static getPlaceById(id: string): BiblePlaceEntity | undefined {
    return SEED_PLACES.find((p) => p.id === id);
  }

  /**
   * Retrieves historical periods & timeline
   */
  public static getPeriods(): HistoricalPeriodEntity[] {
    return SEED_PERIODS.sort((a, b) => a.period_order - b.period_order);
  }

  /**
   * Retrieves religious groups of Second Temple
   */
  public static getReligiousGroups(): ReligiousGroupEntity[] {
    return SEED_RELIGIOUS_GROUPS;
  }

  /**
   * Retrieves biblical festivals
   */
  public static getFestivals(): BiblicalFestivalEntity[] {
    return SEED_FESTIVALS;
  }

  /**
   * Retrieves theological concepts
   */
  public static getTheologicalConcepts(): TheologicalConceptEntity[] {
    return SEED_THEOLOGICAL_CONCEPTS;
  }

  /**
   * Retrieves original language lexicon terms
   */
  public static getLexiconTerms(language?: 'hebrew' | 'greek') {
    if (language) {
      return SEED_ORIGINAL_TERMS.filter((t) => t.language === language);
    }
    return SEED_ORIGINAL_TERMS;
  }
}

// /src/knowledge/types.ts
// Comprehensive TypeScript Types for the Biblical Knowledge Base & Structured Corpus

export type SourceTier = 1 | 2 | 3 | 4 | 5 | 6 | 7;
// TIER 1: Texto bíblico autorizado/licenciado
// TIER 2: Dados estruturados diretamente derivados do texto bíblico
// TIER 3: Fontes históricas e acadêmicas confiáveis
// TIER 4: Dados arqueológicos documentados
// TIER 5: Interpretações acadêmicas
// TIER 6: Tradições interpretativas
// TIER 7: Hipóteses ou interpretações controversas

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'debated';

export type InterpretiveStatus = 'consensus' | 'widely_accepted' | 'minority_view' | 'debated' | 'speculative' | 'unknown';

export type KnowledgeStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived';

export interface BibleBookEntity {
  id: string; // e.g. 'GEN', 'MAT'
  name: string;
  abbreviation: string;
  testament: 'Antigo Testamento' | 'Novo Testamento';
  book_order: number;
  genre: string;
  chapter_count: number;
  author_traditional?: string;
  author_academic?: string;
  date_range?: string;
  description: string;
}

export interface BibleCharacterEntity {
  id: string;
  name: string;
  alternative_names?: string[];
  gender: 'male' | 'female' | 'other';
  role: string;
  tribe?: string;
  family?: {
    father?: string;
    mother?: string;
    spouse?: string;
    children?: string[];
    siblings?: string[];
  };
  description: string;
  historical_period?: string;
  birth_info?: string;
  death_info?: string;
  major_events?: string[];
  avatar_url?: string;
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface BiblePlaceEntity {
  id: string;
  name: string;
  alternative_names?: string[];
  place_type: 'city' | 'village' | 'region' | 'mountain' | 'river' | 'sea' | 'desert' | 'country' | 'province' | 'valley' | 'island';
  modern_location?: string;
  latitude?: number;
  longitude?: number;
  description: string;
  historical_period?: string;
  archaeological_status?: 'identificado_comprovado' | 'sítio_provável' | 'debate_acadêmico' | 'não_identificado';
  key_events?: string[];
  biblical_references?: string[];
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface BibleEventEntity {
  id: string;
  name: string;
  description: string;
  event_type: 'creation' | 'flood' | 'patriarchal' | 'exodus' | 'conquest' | 'judges' | 'kingdom' | 'exile' | 'return' | 'birth' | 'ministry' | 'miracle' | 'crucifixion' | 'resurrection' | 'pentecost' | 'mission' | 'persecution';
  approximate_date_start?: string;
  approximate_date_end?: string;
  date_precision?: 'exata' | 'aproximada' | 'estimada' | 'debatida';
  historical_period?: string;
  location_id?: string;
  theological_significance?: string;
  biblical_passages?: string[];
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface HistoricalPeriodEntity {
  id: string;
  name: string;
  era: string;
  period_order: number;
  approximate_start: string;
  approximate_end: string;
  date_precision?: 'exata' | 'aproximada' | 'estimada' | 'debatida';
  description: string;
  key_figures?: string[];
  dominant_empire?: string;
  sociopolitical_context?: string;
  religious_context?: string;
  biblical_books?: string[];
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface HistoricalEntity {
  id: string;
  name: string;
  entity_type: 'empire' | 'kingdom' | 'people' | 'tribe' | 'nation' | 'dynasty' | 'religious_group';
  description: string;
  period: string;
  political_structure?: string;
  religious_context?: string;
  biblical_references?: string[];
  historical_sources?: string[];
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface ReligiousGroupEntity {
  id: string;
  name: string;
  period: 'ancient_israel' | 'second_temple' | 'first_century' | 'rabbinic_period';
  description: string;
  beliefs: string[];
  practices: string[];
  social_role?: string;
  biblical_references?: string[];
  historical_context?: string;
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface JewishContextEntity {
  id: string;
  topic: string;
  period: 'ancient_israel' | 'second_temple' | 'first_century' | 'rabbinic_period' | 'medieval' | 'modern';
  description: string;
  practice?: string;
  biblical_references?: string[];
  historical_sources?: string[];
  rabbinic_sources?: string[];
  second_temple_relevance?: string;
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface BiblicalFestivalEntity {
  id: string;
  name: string;
  hebrew_name: string;
  transliteration: string;
  description: string;
  calendar_position: string;
  rituals?: string[];
  temple_connection?: string;
  christological_fulfillment?: string;
  historical_context?: string;
  biblical_references?: string[];
}

export interface TheologicalConceptEntity {
  id: string;
  name: string;
  definition: string;
  old_testament_context: string;
  new_testament_context: string;
  christological_focus?: string;
  major_references?: string[];
  related_concepts?: string[];
  interpretive_notes?: string;
  source_tier: SourceTier;
}

export interface OriginalLanguageTerm {
  id: string;
  term: string;
  transliteration: string;
  lemma: string;
  strong_number: string;
  language: 'hebrew' | 'greek' | 'aramaic';
  part_of_speech: string;
  morphology?: string;
  basic_meaning: string;
  theological_notes?: string;
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
}

export interface KnowledgeRelationship {
  id: string;
  source_entity_type: string; // 'character', 'place', 'event', 'period', 'passage', 'topic'
  source_entity_id: string;
  relationship: string; // 'ruled', 'taught_at', 'traveled_to', 'born_in', 'prophesied_about', 'fulfilled_in', 'symbolizes'
  target_entity_type: string;
  target_entity_id: string;
  confidence: number;
  description?: string;
}

export interface KnowledgeChunkItem {
  id: string;
  source_id?: string;
  entity_type: string;
  entity_id?: string;
  title: string;
  content: string;
  summary: string;
  metadata: {
    source_type?: string;
    entity_type?: string;
    entity_id?: string;
    period?: string;
    book?: string;
    chapter?: number;
    topics?: string[];
    language?: string;
    confidence?: ConfidenceLevel;
    source_tier?: SourceTier;
  };
  embedding?: number[];
  source_tier: SourceTier;
  confidence_level: ConfidenceLevel;
  interpretive_status: InterpretiveStatus;
  status: KnowledgeStatus;
}

export interface HybridSearchParams {
  query: string;
  entityType?: string;
  sourceTierMax?: SourceTier;
  period?: string;
  book?: string;
  limit?: number;
  threshold?: number;
}

export interface HybridSearchResult {
  chunk: KnowledgeChunkItem;
  similarityScore: number;
  keywordScore: number;
  finalScore: number;
  sourceTier: SourceTier;
}

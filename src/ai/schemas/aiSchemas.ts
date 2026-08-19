// /src/ai/schemas/aiSchemas.ts
// Comprehensive TypeScript schemas & structured JSON types for the Biblical AI Engine

export type AIIntentCategory =
  | 'BIBLE_LOOKUP'
  | 'VERSE_EXPLANATION'
  | 'CHAPTER_EXPLANATION'
  | 'THEME_STUDY'
  | 'HISTORICAL_CONTEXT'
  | 'JEWISH_CONTEXT'
  | 'CULTURAL_CONTEXT'
  | 'GEOGRAPHICAL_CONTEXT'
  | 'ARCHAEOLOGICAL_CONTEXT'
  | 'EXEGETICAL_ANALYSIS'
  | 'THEOLOGICAL_ANALYSIS'
  | 'HEBREW_ANALYSIS'
  | 'GREEK_ANALYSIS'
  | 'SYMBOLISM'
  | 'CHARACTER'
  | 'PROPHECY'
  | 'CHRONOLOGY'
  | 'COMPARISON'
  | 'CROSS_REFERENCE'
  | 'DEVOTIONAL'
  | 'SERMON'
  | 'BIBLE_LESSON'
  | 'VIDEO_SCRIPT'
  | 'QUIZ_GENERATION'
  | 'READING_PLAN'
  | 'SUMMARY'
  | 'GENERAL_BIBLICAL_QUESTION'
  | 'OUT_OF_SCOPE';

export type AIStudyMode =
  | 'quick'
  | 'study'
  | 'exegesis'
  | 'history'
  | 'jewish'
  | 'theology'
  | 'greek'
  | 'hebrew'
  | 'archaeology'
  | 'sermon'
  | 'devotional'
  | 'youtube';

export type AIComplexity = 'simple' | 'moderate' | 'complex' | 'research';

export type AIConfidence = 'high' | 'medium' | 'low';

export interface ExtractedEntities {
  book?: string | null;
  chapter?: number | null;
  verses?: string[] | null;
  characters?: string[];
  places?: string[];
  events?: string[];
  topics?: string[];
  theologicalConcepts?: string[];
  hebrewWords?: string[];
  greekWords?: string[];
  historicalPeriods?: string[];
}

export interface IntentClassificationResult {
  intent: AIIntentCategory;
  confidence: number;
  book?: string | null;
  chapter?: number | null;
  verses: string[];
  topics: string[];
  entities: ExtractedEntities;
  requested_depth: 'basic' | 'intermediate' | 'advanced' | 'academic';
  complexity: AIComplexity;
  suggested_mode: AIStudyMode;
  needs_retrieval: boolean;
  needs_web: boolean;
  needs_tool: boolean;
  direct_passage_only?: boolean;
}

export interface BiblicalReferenceItem {
  book: string;
  chapter: number;
  verse_start?: number;
  verse_end?: number;
  reference: string;
  relationship: 'primary' | 'thematic' | 'lexical' | 'historical' | 'typological' | 'prophetic' | 'contextual';
  description?: string;
}

export interface OriginalLanguageItem {
  word: string;
  language: 'Hebraico' | 'Aramaico' | 'Grego Koiné';
  transliteration: string;
  strong_number?: string;
  grammatical_class?: string;
  morphology?: string;
  root_or_lemma?: string;
  meaning: string;
  occurrence_in_context: string;
  theological_significance?: string;
}

export interface InterpretationPosition {
  position: string;
  summary: string;
  supporting_arguments: string[];
  limitations: string[];
  tradition_or_scholars?: string;
}

export interface ArchaeologicalEvidenceItem {
  site_or_artifact: string;
  discovery_period?: string;
  evidence_type: 'evidência direta' | 'evidência indireta' | 'hipótese' | 'debate acadêmico';
  description: string;
  biblical_correlation: string;
  academic_caution?: string;
}

export interface StructuredAIResponse {
  title: string;
  direct_answer: string;
  summary: string;
  confidence: AIConfidence;
  confidence_reason?: string;
  mode_used: AIStudyMode;
  complexity: AIComplexity;
  sections: Array<{
    heading: string;
    content: string;
    subsections?: Array<{ title: string; text: string }>;
  }>;
  biblical_references: BiblicalReferenceItem[];
  historical_context?: Array<{
    period: string;
    empire_or_power?: string;
    rulers?: string;
    sociopolitical_context: string;
  }>;
  jewish_context?: Array<{
    category: 'Segundo Templo' | 'Festas' | 'Sinagoga & Templo' | 'Seitas e Grupos' | 'Pureza Ritual' | 'Tradições';
    description: string;
    distinction_from_later_rabbinic?: string;
  }>;
  original_languages?: OriginalLanguageItem[];
  archaeological_findings?: ArchaeologicalEvidenceItem[];
  cross_references: Array<{
    passage: string;
    connection_reason: string;
    type: 'direct' | 'thematic' | 'lexical' | 'historical' | 'typological' | 'prophetic';
  }>;
  interpretations?: InterpretationPosition[];
  uncertainties: string[];
  practical_application: string[];
  follow_up_questions: string[];
  metadata: {
    model: string;
    intent: AIIntentCategory;
    tokens_input?: number;
    tokens_output?: number;
    latency_ms?: number;
    retrieval_chunks_used?: number;
  };
}

export interface VideoScriptStructured {
  title: string;
  hook: string;
  intro: string;
  format: 'Shorts' | 'YouTube' | 'Documentário' | 'Estudo Bíblico' | 'Devocional';
  estimated_duration_min: number;
  sections: Array<{
    timecode?: string;
    title: string;
    narration: string;
    visual_suggestions: string;
    biblical_reference?: string;
  }>;
  references: string[];
  cta: string;
}

export interface HomileticalSermonStructured {
  title: string;
  base_text: string;
  central_theme: string;
  proposition: string;
  introduction: {
    hook: string;
    context: string;
    main_problem: string;
  };
  main_points: Array<{
    number: number;
    title: string;
    exegetical_foundation: string;
    subpoints: string[];
    illustration?: string;
    practical_application: string;
  }>;
  conclusion: {
    summary: string;
    call_to_action: string;
    final_prayer: string;
  };
  references: string[];
}

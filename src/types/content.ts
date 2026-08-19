// Content Engine & Editorial Types

export type ContentType =
  | 'bible_study'
  | 'devotional'
  | 'article'
  | 'character_profile'
  | 'place_guide'
  | 'historical_context'
  | 'jewish_context'
  | 'archaeological_context'
  | 'theological_concept'
  | 'biblical_topic'
  | 'cross_reference'
  | 'timeline'
  | 'glossary'
  | 'hebrew_term'
  | 'greek_term'
  | 'aramaic_term'
  | 'quiz'
  | 'quiz_question'
  | 'faq'
  | 'sermon_outline'
  | 'study_series'
  | 'course'
  | 'lesson'
  | 'resource';

export type ContentStatus =
  | 'draft'
  | 'ai_generated'
  | 'in_review'
  | 'fact_check'
  | 'approved'
  | 'scheduled'
  | 'published'
  | 'rejected'
  | 'archived';

export type ContentVisibility = 'public' | 'free' | 'premium' | 'private' | 'unlisted';

export type UserRole = 'user' | 'editor' | 'reviewer' | 'admin' | 'super_admin';

export type ContentDifficulty = 'iniciante' | 'intermediario' | 'avancado' | 'academico';

export type FactCheckStatus =
  | 'verified'
  | 'supported'
  | 'uncertain'
  | 'conflicting'
  | 'unsupported'
  | 'needs_review';

export interface ContentCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
  icon?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContentTag {
  id: string;
  name: string;
  slug: string;
  category?: string;
}

export interface ContentBibleReference {
  id?: string;
  contentId?: string;
  bookId: string;
  bookName: string;
  chapterStart: number;
  verseStart: number;
  chapterEnd?: number;
  verseEnd?: number;
  referenceType: 'primary' | 'secondary' | 'parallel' | 'prophecy' | 'fulfillment' | 'allusion' | 'typology';
  contextNote?: string;
}

export interface ContentSourceItem {
  id?: string;
  contentId?: string;
  sourceName: string;
  author?: string;
  publication?: string;
  year?: number;
  url?: string;
  doi?: string;
  isbn?: string;
  sourceTier: number; // 1 to 7
  sourceType: 'primary' | 'secondary' | 'academic' | 'biblical' | 'historical' | 'archaeological' | 'reference';
  confidenceLevel: 'high' | 'medium' | 'low';
  notes?: string;
}

export interface ContentKnowledgeEntityRef {
  id?: string;
  contentId?: string;
  entityType: 'character' | 'place' | 'event' | 'period' | 'theological_concept' | 'hebrew_term' | 'greek_term';
  entityId: string;
  entityName: string;
  relevanceScore?: number;
}

export interface ContentItem {
  id: string;
  contentType: ContentType;
  title: string;
  slug: string;
  subtitle?: string;
  summary?: string;
  excerpt?: string;
  content: string;
  
  // Status & Visibilidade
  status: ContentStatus;
  visibility: ContentVisibility;
  isPremium: boolean;
  featured: boolean;
  
  // Autoria e Associação
  authorId?: string;
  authorName?: string;
  editorId?: string;
  reviewerId?: string;
  categoryId?: string;
  categoryName?: string;
  seriesId?: string;
  seriesTitle?: string;
  seriesOrder?: number;
  
  // Nível e Leitura
  difficultyLevel: ContentDifficulty;
  readingTimeMinutes: number;
  
  // Métricas de Qualidade e Revisão
  qualityScore: number;
  aiQualityScore: number;
  humanReviewScore: number;
  factCheckStatus: FactCheckStatus;
  
  // Metadados & SEO
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
  bibleReferences?: ContentBibleReference[];
  sources?: ContentSourceItem[];
  entities?: ContentKnowledgeEntityRef[];
  metadata?: Record<string, any>;
  
  // Ciclo de Vida
  publishedAt?: string;
  scheduledAt?: string;
  archivedAt?: string;
  lastReviewedAt?: string;
  reviewDueAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentVersion {
  id: string;
  contentId: string;
  versionNumber: number;
  title: string;
  subtitle?: string;
  summary?: string;
  content: string;
  metadata?: Record<string, any>;
  createdBy?: string;
  changeReason?: string;
  createdAt: string;
}

export interface ContentEditorialComment {
  id: string;
  contentId: string;
  authorId?: string;
  authorName?: string;
  comment: string;
  severity: 'info' | 'minor' | 'major' | 'critical';
  status: 'open' | 'resolved' | 'wontfix';
  isResolved: boolean;
  resolvedBy?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface ContentAuditLog {
  id: string;
  contentId?: string;
  userId?: string;
  userName?: string;
  action: string;
  previousStatus?: string;
  newStatus?: string;
  changes?: Record<string, any>;
  createdAt: string;
}

export interface ContentSeries {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  seriesType: 'study_series' | 'course' | 'sermon_series' | 'devotional_plan';
  categoryId?: string;
  featuredImage?: string;
  difficulty: ContentDifficulty;
  isPremium: boolean;
  status: 'draft' | 'published' | 'archived';
  totalLessons: number;
  estimatedHours: number;
  items?: ContentItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ContentJob {
  id: string;
  jobType: 'generate_draft' | 'fact_check' | 'chunk' | 'embed' | 'index_rag' | 'publish_scheduled' | 'unpublish' | 'reindex_all';
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'retrying' | 'cancelled';
  contentId?: string;
  payload?: Record<string, any>;
  result?: Record<string, any>;
  attempts: number;
  maxAttempts: number;
  errorMessage?: string;
  scheduledFor: string;
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentGap {
  id: string;
  queryTerm: string;
  searchCount: number;
  failureCount: number;
  category: string;
  topicSuggestion?: string;
  priority: 'baixa' | 'media' | 'alta' | 'critica';
  status: 'open' | 'draft_created' | 'resolved' | 'ignored';
  suggestedOutline?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface ContentAnalyticsData {
  contentId: string;
  viewsCount: number;
  readsCount: number;
  completionsCount: number;
  favoritesCount: number;
  sharesCount: number;
  quizAttemptsCount: number;
  aiQuestionsCount: number;
  avgReadTimeSeconds: number;
}

export interface ContentFilterParams {
  type?: ContentType;
  status?: ContentStatus;
  category?: string;
  difficulty?: ContentDifficulty;
  visibility?: ContentVisibility;
  isPremium?: boolean;
  search?: string;
  tag?: string;
  page?: number;
  limit?: number;
}

export type Testament = 'AT' | 'NT';

export type BookCategory = 
  | 'Pentateuco'
  | 'Históricos'
  | 'Poéticos e Sapienciais'
  | 'Profetas Maiores'
  | 'Profetas Menores'
  | 'Evangelhos'
  | 'Histórico NT'
  | 'Epístolas Paulinas'
  | 'Epístolas Gerais'
  | 'Profético / Revelação';

export interface BibleBook {
  id: string;
  name: string;
  abbreviation: string;
  testament: Testament;
  category: BookCategory;
  chaptersCount: number;
  author: string;
  approximateDate: string;
  keyTheme: string;
  summary: string;
  keyVerses: string[];
}

export interface HebrewGreekKey {
  word: string;
  original: string;
  transliteration: string;
  strong: string;
  meaning: string;
  grammaticalNote?: string;
}

export interface BibleVerse {
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  version: string;
  keywords?: string[];
  hebrewGreekKeys?: HebrewGreekKey[];
  crossReferences?: string[];
  historicalNotes?: string;
}

export interface BibleChapter {
  bookId: string;
  bookName: string;
  chapterNumber: number;
  verses: BibleVerse[];
  summary: string;
  historicalContext: string;
  literaryContext?: string;
  keyThemes: string[];
  keyVersesNumbers: number[];
}

export type StudyLevel = 'iniciante' | 'intermediario' | 'avancado' | 'academico';

export type StudyFormat = 
  | 'pessoal'
  | 'aula'
  | 'pregacao'
  | 'devocional'
  | 'video'
  | 'grupo'
  | 'ebd';

export interface GeneratedStudy {
  id: string;
  title: string;
  theme: string;
  book?: string;
  chapter?: number;
  level: StudyLevel;
  format: StudyFormat;
  depth: string;
  objective: string;
  audience: string;
  createdAt: string;
  content: {
    title: string;
    objective: string;
    baseText: string;
    introduction: string;
    historicalContext: string;
    geographicalContext?: string;
    politicalContext?: string;
    socialContext?: string;
    jewishContext?: string;
    literaryContext?: string;
    textAnalysis: string;
    exegesis: string;
    keywords: string[];
    originalLanguages?: string;
    symbolism?: string;
    theology: string;
    crossReferences: string[];
    practicalApplications: string[];
    reflectionQuestions: string[];
    conclusion: string;
    summary: string;
  };
}

export type CharacterCategory = 
  | 'Patriarcas'
  | 'Profetas'
  | 'Reis'
  | 'Sacerdotes'
  | 'Apóstolos'
  | 'Discípulos'
  | 'Mulheres da Bíblia'
  | 'Juízes'
  | 'Líderes e Governantes'
  | 'Personagens do Novo Testamento';

export interface BiblicalCharacter {
  id: string;
  name: string;
  hebrewOrGreekName?: string;
  nameMeaning: string;
  category: CharacterCategory;
  role: string;
  period: string;
  approximateDate: string;
  family: string;
  genealogy?: string;
  biography: string;
  majorEvents: string[];
  relationships: { relation: string; name: string }[];
  biblicalReferences: string[];
  places: string[];
  lessons: string[];
  theologicalSignificance: string;
  controversiesOrDebates?: string;
  keyVerses: string[];
}

export type PlaceCategory = 
  | 'Israel'
  | 'Jerusalém'
  | 'Galileia'
  | 'Judeia'
  | 'Samaria'
  | 'Êxodo e Deserto'
  | 'Conquistas de Canaã'
  | 'Impérios e Exílio'
  | 'Viagens de Paulo'
  | 'Ministério de Jesus';

export interface BiblicalPlace {
  id: string;
  name: string;
  ancientName?: string;
  category: PlaceCategory;
  region: string;
  modernLocation: string;
  description: string;
  biblicalReferences: string[];
  historicalContext: string;
  associatedEvents: string[];
  coordinates: { x: number; y: number }; // percentage on map canvas
  significance: string;
}

export interface TimelinePeriod {
  id: string;
  title: string;
  range: string;
  era: 'Antigo Testamento' | 'Intertestamentário' | 'Novo Testamento' | 'Igreja Primitiva';
  summary: string;
  keyFigures: string[];
  mainEvents: string[];
  biblicalBooks: string[];
  historicalContext: string;
  theologicalTheme: string;
}

export type TabernacleZone = 'atrio' | 'santo' | 'santissimo';

export interface TabernacleElement {
  id: string;
  name: string;
  hebrewName: string;
  zone: TabernacleZone;
  description: string;
  biblicalReferences: string[];
  function: string;
  dimensions: string;
  materials: string[];
  historicalContext: string;
  symbolism: string;
  christianInterpretations: string;
  coordinates?: { x: number; y: number };
}

export interface TempleInfo {
  id: string;
  name: string;
  period: string;
  builder: string;
  dedicationYear: string;
  destructionYear?: string;
  dimensions: string;
  description: string;
  keyFeatures: string[];
  historicalEvents: string[];
  theologicalSignificance: string;
}

export type QuizQuestionType = 
  | 'multiple_choice'
  | 'true_false'
  | 'fill_in_the_blank'
  | 'who_am_i'
  | 'match'
  | 'chronology'
  | 'reference';

export interface QuizQuestion {
  id: string;
  question: string;
  type: QuizQuestionType;
  difficulty: 'facil' | 'medio' | 'dificil' | 'avancado';
  category: string;
  options?: string[];
  correctAnswer: string | number | string[];
  explanation: string;
  biblicalReference: string;
  hint?: string;
}

export interface QuizSession {
  id: string;
  title: string;
  topic: string;
  difficulty: 'facil' | 'medio' | 'dificil' | 'avancado';
  questions: QuizQuestion[];
  score: number;
  totalQuestions: number;
  completed: boolean;
  date: string;
  streakCount?: number;
}

export interface FavoriteItem {
  id: string;
  type: 'verse' | 'study' | 'character' | 'ai_response' | 'quiz' | 'place';
  title: string;
  subtitle?: string;
  snippet: string;
  reference?: string;
  data: any;
  createdAt: string;
}

export interface UserNote {
  id: string;
  title: string;
  text: string;
  biblicalReference?: string;
  tags: string[];
  color?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReadingProgress {
  completedChapters: string[]; // e.g. "GEN-1", "MAT-5"
  currentStreak: number;
  lastReadDate: string;
  dailyGoalMinutes: number;
  totalMinutesRead: number;
  readHistory: { date: string; reference: string; title: string }[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  studyLevel: StudyLevel;
  preferredTheme: 'light' | 'dark' | 'sepia';
  fontSize: 'small' | 'normal' | 'large' | 'xlarge';
  studyGoal: string;
  plan: 'FREE' | 'PREMIUM';
  dailyVerseNotification: boolean;
}

export interface AIMessageSection {
  title: string;
  content: string;
  icon?: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  level?: StudyLevel;
  references?: string[];
  suggestedActions?: string[];
  structuredSections?: AIMessageSection[];
  actionTriggers?: string[];
  tokensUsed?: number;
}

export interface PlanFeature {
  name: string;
  included: boolean;
  limit?: number | string;
}

export interface Plan {
  id: string;
  name: string;
  slug: 'FREE' | 'PREMIUM';
  description: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  aiQuestionsLimit: number;
  studyGenerationLimit: number;
  quizGenerationLimit: number;
  features: string[];
  isActive: boolean;
}

export interface UserSubscription {
  id: string;
  userId: string;
  planId: string;
  planSlug: 'FREE' | 'PREMIUM';
  status: 'active' | 'trialing' | 'past_due' | 'canceled' | 'expired' | 'incomplete';
  provider: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface PlanLimits {
  planSlug: 'FREE' | 'PREMIUM';
  planName: string;
  aiQuestionsLimit: number;
  studyGenerationLimit: number;
  quizGenerationLimit: number;
  currentUsage: {
    aiQuestions: number;
    studyGenerations: number;
    quizGenerations: number;
  };
  remaining: {
    aiQuestions: number;
    studyGenerations: number;
    quizGenerations: number;
  };
  periodEnd: string;
  isLimitReached: boolean;
}

export interface AIUsageMetrics {
  aiQuestionsCount: number;
  studyGenerationsCount: number;
  quizGenerationsCount: number;
  lastResetDate: string;
}

export interface SupabaseAuthUser {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  role: 'user' | 'content_creator' | 'editor' | 'reviewer' | 'admin' | 'super_admin';
  studyLevel: StudyLevel;
  preferredTheme: 'light' | 'dark' | 'sepia';
  fontSize: 'small' | 'normal' | 'large' | 'xlarge';
  onboardingCompleted: boolean;
}

export * from './content';

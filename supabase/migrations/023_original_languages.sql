-- 023_original_languages.sql
-- Lexical data: Biblical Hebrew, Aramaic, and Koine Greek dictionaries, Strong numbers, and contextual occurrences

-- Hebrew Lexicon
CREATE TABLE IF NOT EXISTS public.hebrew_terms (
  id TEXT PRIMARY KEY,
  term TEXT NOT NULL,
  transliteration TEXT NOT NULL,
  lemma TEXT NOT NULL,
  strong_number TEXT NOT NULL UNIQUE,
  part_of_speech TEXT NOT NULL,
  basic_meaning TEXT NOT NULL,
  semantic_range TEXT[] DEFAULT '{}',
  occurrences_count INT,
  theological_notes TEXT,
  source TEXT DEFAULT 'Strong / Brown-Driver-Briggs',
  source_tier INT DEFAULT 2 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_hebrew_strong ON public.hebrew_terms(strong_number);
CREATE INDEX IF NOT EXISTS idx_hebrew_lemma ON public.hebrew_terms(lemma);

-- Greek Lexicon
CREATE TABLE IF NOT EXISTS public.greek_terms (
  id TEXT PRIMARY KEY,
  term TEXT NOT NULL,
  transliteration TEXT NOT NULL,
  lemma TEXT NOT NULL,
  strong_number TEXT NOT NULL UNIQUE,
  part_of_speech TEXT NOT NULL,
  morphology TEXT,
  basic_meaning TEXT NOT NULL,
  semantic_range TEXT[] DEFAULT '{}',
  occurrences_count INT,
  theological_notes TEXT,
  source TEXT DEFAULT 'Strong / BDAG / Thayer',
  source_tier INT DEFAULT 2 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_greek_strong ON public.greek_terms(strong_number);
CREATE INDEX IF NOT EXISTS idx_greek_lemma ON public.greek_terms(lemma);

-- Aramaic Lexicon
CREATE TABLE IF NOT EXISTS public.aramaic_terms (
  id TEXT PRIMARY KEY,
  term TEXT NOT NULL,
  transliteration TEXT NOT NULL,
  lemma TEXT NOT NULL,
  strong_number TEXT NOT NULL UNIQUE,
  part_of_speech TEXT NOT NULL,
  basic_meaning TEXT NOT NULL,
  theological_notes TEXT,
  source_tier INT DEFAULT 2 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Term References to Verses (distinguishing lexical vs contextual meaning)
CREATE TABLE IF NOT EXISTS public.term_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  term_id TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('hebrew', 'greek', 'aramaic')),
  book TEXT NOT NULL,
  chapter INT NOT NULL,
  verse INT NOT NULL,
  usage TEXT NOT NULL,
  meaning_in_context TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_term_refs_passage ON public.term_references(book, chapter, verse);

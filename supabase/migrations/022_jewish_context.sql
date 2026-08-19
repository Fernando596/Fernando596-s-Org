-- 022_jewish_context.sql
-- Jewish Context, Second Temple traditions, Biblical Feasts, Customs, Objects, and Theological Concepts

CREATE TABLE IF NOT EXISTS public.jewish_context (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  period TEXT NOT NULL CHECK (period IN ('ancient_israel', 'second_temple', 'first_century', 'rabbinic_period', 'medieval', 'modern')),
  description TEXT NOT NULL,
  practice TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  historical_sources TEXT[] DEFAULT '{}',
  rabbinic_sources TEXT[] DEFAULT '{}',
  second_temple_relevance TEXT,
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Biblical Festivals
CREATE TABLE IF NOT EXISTS public.biblical_festivals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  hebrew_name TEXT NOT NULL,
  transliteration TEXT NOT NULL,
  description TEXT NOT NULL,
  calendar_position TEXT NOT NULL, -- e.g. '14 de Nisã', '15-22 de Tishrei'
  rituals TEXT[] DEFAULT '{}',
  temple_connection TEXT,
  christological_fulfillment TEXT,
  historical_context TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Biblical Customs and Practices
CREATE TABLE IF NOT EXISTS public.biblical_customs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- hospitalidade, casamento, pureza_ritual, sepultamento, vestimentas, alimentacao, luto
  description TEXT NOT NULL,
  period TEXT NOT NULL,
  social_context TEXT,
  religious_context TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  historical_sources TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Biblical Objects
CREATE TABLE IF NOT EXISTS public.biblical_objects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  hebrew_or_greek_name TEXT,
  category TEXT NOT NULL, -- tabernaculo_templo, sacerdotal, guerra, cotidiano, realeza
  description TEXT NOT NULL,
  theological_symbolism TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Theological Concepts & Doctrines
CREATE TABLE IF NOT EXISTS public.theological_concepts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  definition TEXT NOT NULL,
  old_testament_context TEXT NOT NULL,
  new_testament_context TEXT NOT NULL,
  christological_focus TEXT,
  major_references TEXT[] DEFAULT '{}',
  related_concepts TEXT[] DEFAULT '{}',
  interpretive_notes TEXT,
  source_tier INT DEFAULT 2 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Archaeological Evidence Entries
CREATE TABLE IF NOT EXISTS public.archaeological_entries (
  id TEXT PRIMARY KEY,
  site TEXT NOT NULL,
  period TEXT NOT NULL,
  discovery TEXT NOT NULL,
  description TEXT NOT NULL,
  evidence_type TEXT NOT NULL CHECK (evidence_type IN ('direct', 'indirect', 'debated', 'hypothetical')),
  dating TEXT NOT NULL,
  biblical_connection TEXT NOT NULL,
  academic_status TEXT NOT NULL,
  sources TEXT[] DEFAULT '{}',
  source_tier INT DEFAULT 4 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

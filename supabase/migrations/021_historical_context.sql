-- 021_historical_context.sql
-- Empires, Kingdoms, People groups, Religious Sects, and Geopolitical Context Entries

CREATE TABLE IF NOT EXISTS public.historical_entities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('empire', 'kingdom', 'people', 'tribe', 'nation', 'dynasty', 'religious_group')),
  description TEXT NOT NULL,
  period TEXT NOT NULL,
  political_structure TEXT,
  religious_context TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  historical_sources TEXT[] DEFAULT '{}',
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- First Century / Second Temple Religious Groups
CREATE TABLE IF NOT EXISTS public.religious_groups (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  period TEXT NOT NULL, -- ancient_israel, second_temple, first_century, rabbinic_period
  description TEXT NOT NULL,
  beliefs TEXT[] DEFAULT '{}',
  practices TEXT[] DEFAULT '{}',
  social_role TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  historical_context TEXT,
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Historical Context Detailed Entries
CREATE TABLE IF NOT EXISTS public.historical_context_entries (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  period TEXT NOT NULL,
  location TEXT,
  description TEXT NOT NULL,
  political_context TEXT,
  economic_context TEXT,
  social_context TEXT,
  religious_context TEXT,
  biblical_references TEXT[] DEFAULT '{}',
  sources TEXT[] DEFAULT '{}',
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

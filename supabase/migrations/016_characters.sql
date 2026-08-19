-- 016_characters.sql
-- Characters, genealogical lineage, biblical roles, character references and character locations

CREATE TABLE IF NOT EXISTS public.bible_characters (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  alternative_names TEXT[] DEFAULT '{}',
  gender TEXT DEFAULT 'male',
  role TEXT NOT NULL, -- Patriarca, Profeta, Rei, Apóstolo, Sacerdote, Juiz, Líder, Discípulo
  tribe TEXT,
  family JSONB DEFAULT '{}'::jsonb, -- { father, mother, spouse, children, siblings }
  description TEXT NOT NULL,
  historical_period TEXT,
  birth_info TEXT,
  death_info TEXT,
  major_events TEXT[] DEFAULT '{}',
  avatar_url TEXT,
  source_tier INT DEFAULT 2 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_characters_name ON public.bible_characters(name);
CREATE INDEX IF NOT EXISTS idx_bible_characters_role ON public.bible_characters(role);
CREATE INDEX IF NOT EXISTS idx_bible_characters_period ON public.bible_characters(historical_period);

-- Character References to Bible verses/passages
CREATE TABLE IF NOT EXISTS public.character_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  character_id TEXT NOT NULL REFERENCES public.bible_characters(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES public.bible_books(id) ON DELETE CASCADE,
  chapter INT NOT NULL,
  verse_start INT,
  verse_end INT,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN ('mentioned', 'speaks', 'acts', 'prophesies', 'appears', 'related_to')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_character_refs_char ON public.character_references(character_id);
CREATE INDEX IF NOT EXISTS idx_character_refs_passage ON public.character_references(book_id, chapter);

-- 017_places.sql
-- Biblical Places, Geography, Archaeological status, and Character-Place links

CREATE TABLE IF NOT EXISTS public.bible_places (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  alternative_names TEXT[] DEFAULT '{}',
  place_type TEXT NOT NULL CHECK (place_type IN ('city', 'village', 'region', 'mountain', 'river', 'sea', 'desert', 'country', 'province', 'valley', 'island')),
  modern_location TEXT,
  latitude FLOAT8,
  longitude FLOAT8,
  description TEXT NOT NULL,
  historical_period TEXT,
  archaeological_status TEXT CHECK (archaeological_status IN ('identificado_comprovado', 'sítio_provável', 'debate_acadêmico', 'não_identificado')),
  key_events TEXT[] DEFAULT '{}',
  biblical_references TEXT[] DEFAULT '{}',
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_places_name ON public.bible_places(name);
CREATE INDEX IF NOT EXISTS idx_bible_places_type ON public.bible_places(place_type);

-- Character-Place Relationships
CREATE TABLE IF NOT EXISTS public.character_places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  character_id TEXT NOT NULL REFERENCES public.bible_characters(id) ON DELETE CASCADE,
  place_id TEXT NOT NULL REFERENCES public.bible_places(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN ('birthplace', 'residence', 'travel', 'death', 'ministry', 'battle', 'exile')),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_char_places_char ON public.character_places(character_id);
CREATE INDEX IF NOT EXISTS idx_char_places_place ON public.character_places(place_id);

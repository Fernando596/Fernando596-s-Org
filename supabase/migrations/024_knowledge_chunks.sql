-- 024_knowledge_chunks.sql
-- Sources provenance and Semantic Knowledge Chunks for RAG

-- 1. Knowledge Sources & Provenance Registry
CREATE TABLE IF NOT EXISTS public.knowledge_sources (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('biblical', 'historical', 'archaeological', 'academic', 'linguistic', 'theological', 'public_domain', 'licensed', 'internal')),
  author TEXT,
  publication TEXT,
  year INT,
  url TEXT,
  license TEXT DEFAULT 'Internal / Curated Open Scholar' NOT NULL,
  copyright_status TEXT DEFAULT 'licensed' NOT NULL,
  authority_level INT DEFAULT 1 NOT NULL, -- 1 to 5 (5 highest)
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Semantic Knowledge Chunks
CREATE TABLE IF NOT EXISTS public.knowledge_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id TEXT REFERENCES public.knowledge_sources(id) ON DELETE SET NULL,
  entity_type TEXT NOT NULL, -- 'bible_verse', 'character', 'place', 'event', 'period', 'jewish_context', 'history', 'archaeology', 'theology', 'lexicon'
  entity_id TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  summary TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb NOT NULL,
  search_vector tsvector,
  embedding FLOAT8[], -- Vector embedding representation
  source_tier INT DEFAULT 2 NOT NULL CHECK (source_tier BETWEEN 1 AND 7),
  confidence_level TEXT DEFAULT 'high' NOT NULL CHECK (confidence_level IN ('high', 'medium', 'low', 'debated')),
  interpretive_status TEXT DEFAULT 'consensus' NOT NULL CHECK (interpretive_status IN ('consensus', 'widely_accepted', 'minority_view', 'debated', 'speculative', 'unknown')),
  status TEXT DEFAULT 'published' NOT NULL CHECK (status IN ('draft', 'review', 'approved', 'published', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chunks_entity ON public.knowledge_chunks(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_chunks_tier ON public.knowledge_chunks(source_tier);
CREATE INDEX IF NOT EXISTS idx_chunks_status ON public.knowledge_chunks(status);
CREATE INDEX IF NOT EXISTS idx_chunks_search ON public.knowledge_chunks USING GIN (search_vector);
CREATE INDEX IF NOT EXISTS idx_chunks_metadata ON public.knowledge_chunks USING GIN (metadata);

-- Trigger to auto-update full text search vector
CREATE OR REPLACE FUNCTION public.knowledge_chunks_tsvector_trigger() RETURNS trigger AS $$
BEGIN
  new.search_vector :=
    setweight(to_tsvector('portuguese', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('portuguese', coalesce(new.summary, '')), 'B') ||
    setweight(to_tsvector('portuguese', coalesce(new.content, '')), 'C');
  RETURN new;
END
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_knowledge_chunks_search ON public.knowledge_chunks;
CREATE TRIGGER trg_knowledge_chunks_search
BEFORE INSERT OR UPDATE ON public.knowledge_chunks
FOR EACH ROW EXECUTE PROCEDURE public.knowledge_chunks_tsvector_trigger();

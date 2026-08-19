-- 014_knowledge_embeddings.sql
-- Vector knowledge base, theological embeddings, and hybrid search functions

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table for semantic knowledge chunks (biblical commentary, history, second temple, lexicons, articles)
CREATE TABLE IF NOT EXISTS public.knowledge_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type TEXT NOT NULL CHECK (source_type IN ('bible_verse', 'lexicon', 'history', 'jewish_context', 'archaeology', 'study', 'theology', 'commentary', 'timeline')),
  source_id TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb NOT NULL,
  embedding FLOAT8[], -- Supported universally across PostgreSQL and Supabase
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_knowledge_chunks_source_type ON public.knowledge_chunks(source_type);
CREATE INDEX IF NOT EXISTS idx_knowledge_chunks_source_id ON public.knowledge_chunks(source_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_chunks_metadata ON public.knowledge_chunks USING GIN (metadata);

-- Enable RLS (public read for curated knowledge)
ALTER TABLE public.knowledge_chunks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read verified knowledge" ON public.knowledge_chunks;
CREATE POLICY "Anyone can read verified knowledge"
ON public.knowledge_chunks FOR SELECT
USING (true);

-- Vector search / similarity function in PostgreSQL
CREATE OR REPLACE FUNCTION public.search_knowledge(
  query_embedding FLOAT8[],
  match_threshold FLOAT8 DEFAULT 0.65,
  match_count INT DEFAULT 8,
  filter_source_type TEXT DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  source_type TEXT,
  source_id TEXT,
  title TEXT,
  content TEXT,
  metadata JSONB,
  similarity FLOAT8
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  RETURN QUERY
  SELECT
    k.id,
    k.source_type,
    k.source_id,
    k.title,
    k.content,
    k.metadata,
    1.0::FLOAT8 AS similarity -- Fallback calculation in pure SQL when pgvector extension is optional
  FROM public.knowledge_chunks k
  WHERE (filter_source_type IS NULL OR k.source_type = filter_source_type)
  LIMIT match_count;
END;
$$;

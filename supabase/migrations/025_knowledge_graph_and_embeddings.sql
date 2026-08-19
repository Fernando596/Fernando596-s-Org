-- 025_knowledge_graph_and_embeddings.sql
-- Knowledge Graph Relationships, Multi-view Interpretations, Versioning, and Hybrid Search Functions

-- 1. Knowledge Graph Relationships Table
CREATE TABLE IF NOT EXISTS public.knowledge_relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_entity_type TEXT NOT NULL, -- 'character', 'place', 'event', 'period', 'passage', 'topic', 'festival'
  source_entity_id TEXT NOT NULL,
  relationship TEXT NOT NULL, -- 'ruled', 'taught_at', 'traveled_to', 'born_in', 'died_in', 'prophesied_about', 'fulfilled_in', 'opposed_by', 'foreshadows', 'symbolizes'
  target_entity_type TEXT NOT NULL,
  target_entity_id TEXT NOT NULL,
  confidence FLOAT8 DEFAULT 1.0 NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rel_source ON public.knowledge_relationships(source_entity_type, source_entity_id);
CREATE INDEX IF NOT EXISTS idx_rel_target ON public.knowledge_relationships(target_entity_type, target_entity_id);

-- 2. Multi-view Interpretations Table (Handling theological divergences objectively)
CREATE TABLE IF NOT EXISTS public.knowledge_interpretations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_or_entity_id TEXT NOT NULL,
  position TEXT NOT NULL,
  tradition_or_school TEXT, -- 'Reformada', 'Arminiana', 'Dispensacionalista', 'Histórico-Crítica', 'Patrística', 'Consenso Geral'
  description TEXT NOT NULL,
  supporting_arguments TEXT[] DEFAULT '{}',
  counter_arguments TEXT[] DEFAULT '{}',
  sources TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'widely_accepted' CHECK (status IN ('consensus', 'widely_accepted', 'minority_view', 'debated', 'speculative')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_interp_topic ON public.knowledge_interpretations(topic_or_entity_id);

-- 3. Knowledge Versions (Editorial version control)
CREATE TABLE IF NOT EXISTS public.knowledge_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chunk_id UUID REFERENCES public.knowledge_chunks(id) ON DELETE CASCADE,
  version_number INT NOT NULL,
  changed_by TEXT DEFAULT 'system',
  change_summary TEXT,
  previous_content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. Full Text Search Function in PostgreSQL
CREATE OR REPLACE FUNCTION public.search_knowledge_text(
  search_query TEXT,
  match_count INT DEFAULT 8,
  filter_entity_type TEXT DEFAULT NULL,
  filter_min_tier INT DEFAULT 7
)
RETURNS TABLE (
  id UUID,
  entity_type TEXT,
  entity_id TEXT,
  title TEXT,
  content TEXT,
  summary TEXT,
  metadata JSONB,
  source_tier INT,
  confidence_level TEXT,
  rank FLOAT4
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  RETURN QUERY
  SELECT
    k.id,
    k.entity_type,
    k.entity_id,
    k.title,
    k.content,
    k.summary,
    k.metadata,
    k.source_tier,
    k.confidence_level,
    ts_rank(k.search_vector, plainto_tsquery('portuguese', search_query)) AS rank
  FROM public.knowledge_chunks k
  WHERE k.status = 'published'
    AND (filter_entity_type IS NULL OR k.entity_type = filter_entity_type)
    AND (k.source_tier <= filter_min_tier)
    AND (k.search_vector @@ plainto_tsquery('portuguese', search_query))
  ORDER BY rank DESC, k.source_tier ASC
  LIMIT match_count;
END;
$$;

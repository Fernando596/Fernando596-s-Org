-- 020_cross_references.sql
-- Canonical and Thematic Cross-References (OT -> NT, prophecy -> fulfillment, typology, etc.)

CREATE TABLE IF NOT EXISTS public.cross_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_book TEXT NOT NULL,
  source_chapter INT NOT NULL,
  source_verse_start INT,
  source_verse_end INT,
  target_book TEXT NOT NULL,
  target_chapter INT NOT NULL,
  target_verse_start INT,
  target_verse_end INT,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN ('direct_quote', 'allusion', 'parallel', 'theme', 'prophecy', 'fulfillment', 'typology', 'lexical', 'historical')),
  confidence TEXT DEFAULT 'high' CHECK (confidence IN ('high', 'medium', 'low', 'debated')),
  explanation TEXT NOT NULL,
  source_tier INT DEFAULT 2 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cross_refs_source ON public.cross_references(source_book, source_chapter);
CREATE INDEX IF NOT EXISTS idx_cross_refs_target ON public.cross_references(target_book, target_chapter);
CREATE INDEX IF NOT EXISTS idx_cross_refs_type ON public.cross_references(relationship_type);

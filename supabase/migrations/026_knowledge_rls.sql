-- 026_knowledge_rls.sql
-- Row Level Security for Biblical Knowledge Base tables (Public Read, Controlled Editorial Writes)

-- Enable RLS across all knowledge base tables
ALTER TABLE public.bible_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.character_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.character_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.historical_periods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biblical_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cross_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.historical_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.religious_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.historical_context_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jewish_context ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biblical_festivals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biblical_customs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biblical_objects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.theological_concepts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.archaeological_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hebrew_terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.greek_terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aramaic_terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.term_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_interpretations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_versions ENABLE ROW LEVEL SECURITY;

-- Create Public Read Policies for authenticated and anonymous users
DO $$
DECLARE
  tbl TEXT;
  tables TEXT[] := ARRAY[
    'bible_versions', 'bible_books', 'bible_chapters', 'bible_verses',
    'bible_characters', 'character_references', 'bible_places', 'character_places',
    'bible_events', 'event_references', 'historical_periods', 'biblical_timeline',
    'cross_references', 'historical_entities', 'religious_groups', 'historical_context_entries',
    'jewish_context', 'biblical_festivals', 'biblical_customs', 'biblical_objects',
    'theological_concepts', 'archaeological_entries', 'hebrew_terms', 'greek_terms',
    'aramaic_terms', 'term_references', 'knowledge_sources', 'knowledge_relationships',
    'knowledge_interpretations', 'knowledge_versions'
  ];
BEGIN
  FOREACH tbl IN ARRAY tables LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Public read access" ON public.%I', tbl);
    EXECUTE format('CREATE POLICY "Public read access" ON public.%I FOR SELECT USING (true)', tbl);
  END LOOP;
END $$;

-- Only published chunks are readable by the public
DROP POLICY IF EXISTS "Public read published chunks" ON public.knowledge_chunks;
CREATE POLICY "Public read published chunks" ON public.knowledge_chunks
FOR SELECT USING (status = 'published');

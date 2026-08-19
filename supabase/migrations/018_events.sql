-- 018_events.sql
-- Major Biblical Events, Divine Interventions, and Event References

CREATE TABLE IF NOT EXISTS public.bible_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('creation', 'flood', 'patriarchal', 'exodus', 'conquest', 'judges', 'kingdom', 'exile', 'return', 'birth', 'ministry', 'miracle', 'crucifixion', 'resurrection', 'pentecost', 'mission', 'persecution')),
  approximate_date_start TEXT,
  approximate_date_end TEXT,
  date_precision TEXT DEFAULT 'aproximada' CHECK (date_precision IN ('exata', 'aproximada', 'estimada', 'debatida')),
  historical_period TEXT,
  location_id TEXT REFERENCES public.bible_places(id) ON DELETE SET NULL,
  theological_significance TEXT,
  source_tier INT DEFAULT 2 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_events_type ON public.bible_events(event_type);
CREATE INDEX IF NOT EXISTS idx_bible_events_period ON public.bible_events(historical_period);

-- Event References to Passages
CREATE TABLE IF NOT EXISTS public.event_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id TEXT NOT NULL REFERENCES public.bible_events(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES public.bible_books(id) ON DELETE CASCADE,
  chapter INT NOT NULL,
  verse_start INT,
  verse_end INT,
  relationship_type TEXT DEFAULT 'primary' CHECK (relationship_type IN ('primary', 'parallel', 'prophecy', 'reflection', 'fulfillment')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_event_refs_event ON public.event_references(event_id);
CREATE INDEX IF NOT EXISTS idx_event_refs_passage ON public.event_references(book_id, chapter);

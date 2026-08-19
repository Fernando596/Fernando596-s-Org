-- 019_timelines.sql
-- Historical Periods and Chronological Timeline of Biblical History

CREATE TABLE IF NOT EXISTS public.historical_periods (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  era TEXT NOT NULL, -- Antigo Testamento, Intertestamentário, Novo Testamento, Pós-Apostólico
  period_order INT NOT NULL,
  approximate_start TEXT NOT NULL,
  approximate_end TEXT NOT NULL,
  date_precision TEXT DEFAULT 'aproximada' CHECK (date_precision IN ('exata', 'aproximada', 'estimada', 'debatida')),
  description TEXT NOT NULL,
  key_figures TEXT[] DEFAULT '{}',
  dominant_empire TEXT,
  sociopolitical_context TEXT,
  religious_context TEXT,
  biblical_books TEXT[] DEFAULT '{}',
  source_tier INT DEFAULT 3 NOT NULL,
  confidence_level TEXT DEFAULT 'high' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_hist_periods_order ON public.historical_periods(period_order);

-- Timeline Milestone Entries
CREATE TABLE IF NOT EXISTS public.biblical_timeline (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  period_id TEXT REFERENCES public.historical_periods(id) ON DELETE SET NULL,
  approximate_year INT, -- Negative for BCE, positive for CE
  display_date TEXT NOT NULL,
  description TEXT NOT NULL,
  major_events TEXT[] DEFAULT '{}',
  key_characters TEXT[] DEFAULT '{}',
  political_context TEXT,
  religious_context TEXT,
  sources TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_timeline_year ON public.biblical_timeline(approximate_year);

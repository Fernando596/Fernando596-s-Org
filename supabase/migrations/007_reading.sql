-- 007_reading.sql
-- Reading plans, reading progress, and reading history

CREATE TABLE IF NOT EXISTS public.reading_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  duration_days INT DEFAULT 30 NOT NULL,
  difficulty TEXT DEFAULT 'intermediario',
  content JSONB DEFAULT '[]'::jsonb NOT NULL,
  is_public BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_reading_plans_is_public ON public.reading_plans(is_public);

CREATE TABLE IF NOT EXISTS public.reading_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  plan_name TEXT NOT NULL,
  book TEXT NOT NULL,
  chapter INT NOT NULL,
  completed BOOLEAN DEFAULT true NOT NULL,
  progress_percentage NUMERIC(5, 2) DEFAULT 0.00,
  started_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT uq_user_plan_book_chapter UNIQUE (user_id, plan_name, book, chapter)
);

CREATE INDEX IF NOT EXISTS idx_reading_progress_user ON public.reading_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_reading_progress_user_plan ON public.reading_progress(user_id, plan_name);

DROP TRIGGER IF EXISTS trg_reading_progress_updated_at ON public.reading_progress;
CREATE TRIGGER trg_reading_progress_updated_at
BEFORE UPDATE ON public.reading_progress
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE IF NOT EXISTS public.reading_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  book TEXT NOT NULL,
  chapter INT NOT NULL,
  verse INT,
  progress NUMERIC(5, 2) DEFAULT 100.00,
  last_position INT,
  started_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_reading_history_user ON public.reading_history(user_id);
CREATE INDEX IF NOT EXISTS idx_reading_history_user_book ON public.reading_history(user_id, book, chapter);

DROP TRIGGER IF EXISTS trg_reading_history_updated_at ON public.reading_history;
CREATE TRIGGER trg_reading_history_updated_at
BEFORE UPDATE ON public.reading_history
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 008_studies.sql
-- Saved and generated biblical studies

CREATE TABLE IF NOT EXISTS public.studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  topic TEXT,
  book TEXT,
  chapter INT,
  level study_level_type DEFAULT 'intermediario' NOT NULL,
  study_type study_type_enum DEFAULT 'personal' NOT NULL,
  content JSONB NOT NULL,
  is_saved BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_studies_user_id ON public.studies(user_id);
CREATE INDEX IF NOT EXISTS idx_studies_topic ON public.studies(topic);
CREATE INDEX IF NOT EXISTS idx_studies_created_at ON public.studies(created_at DESC);

DROP TRIGGER IF EXISTS trg_studies_updated_at ON public.studies;
CREATE TRIGGER trg_studies_updated_at
BEFORE UPDATE ON public.studies
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

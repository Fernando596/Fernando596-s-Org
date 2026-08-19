-- 006_notes.sql
-- Notes table with tags, biblical references, and search capabilities

CREATE TABLE IF NOT EXISTS public.notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  reference TEXT,
  book TEXT,
  chapter INT,
  verse INT,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[] NOT NULL,
  color TEXT DEFAULT '#C5A059',
  is_private BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notes_user_id ON public.notes(user_id);
CREATE INDEX IF NOT EXISTS idx_notes_book_chapter ON public.notes(book, chapter);
CREATE INDEX IF NOT EXISTS idx_notes_tags ON public.notes USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_notes_updated_at ON public.notes(updated_at DESC);

DROP TRIGGER IF EXISTS trg_notes_updated_at ON public.notes;
CREATE TRIGGER trg_notes_updated_at
BEFORE UPDATE ON public.notes
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

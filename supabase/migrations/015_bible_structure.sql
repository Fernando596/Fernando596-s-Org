-- 015_bible_structure.sql
-- Canonical Biblical Structure, Versions, Books, Chapters and Verses metadata

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Bible Versions table
CREATE TABLE IF NOT EXISTS public.bible_versions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  abbreviation TEXT NOT NULL,
  language TEXT DEFAULT 'pt-BR' NOT NULL,
  copyright_status TEXT DEFAULT 'licensed' NOT NULL, -- licensed, public_domain, copyrighted
  license_type TEXT DEFAULT 'NAA' NOT NULL,
  is_default BOOLEAN DEFAULT false NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Bible Books table (66 canonical books)
CREATE TABLE IF NOT EXISTS public.bible_books (
  id TEXT PRIMARY KEY, -- e.g. 'GEN', 'EXO', 'MAT', 'REV'
  version_id TEXT REFERENCES public.bible_versions(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  abbreviation TEXT NOT NULL,
  testament TEXT NOT NULL CHECK (testament IN ('Antigo Testamento', 'Novo Testamento')),
  book_order INT NOT NULL,
  genre TEXT NOT NULL, -- Pentateuco, Histórico, Poético, Sabedoria, Profetas Maiores, Profetas Menores, Evangelho, Paulina, Epístola Geral, Apocalíptico
  chapter_count INT NOT NULL,
  author_traditional TEXT,
  author_academic TEXT,
  date_range TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_books_order ON public.bible_books(book_order);
CREATE INDEX IF NOT EXISTS idx_bible_books_testament ON public.bible_books(testament);
CREATE INDEX IF NOT EXISTS idx_bible_books_genre ON public.bible_books(genre);

-- 3. Bible Chapters table
CREATE TABLE IF NOT EXISTS public.bible_chapters (
  id TEXT PRIMARY KEY, -- e.g. 'GEN-1', 'MAT-13'
  book_id TEXT NOT NULL REFERENCES public.bible_books(id) ON DELETE CASCADE,
  chapter_number INT NOT NULL,
  title TEXT,
  summary TEXT,
  themes TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT uq_book_chapter UNIQUE (book_id, chapter_number)
);

CREATE INDEX IF NOT EXISTS idx_bible_chapters_book_num ON public.bible_chapters(book_id, chapter_number);

-- 4. Bible Verses metadata & text reference
CREATE TABLE IF NOT EXISTS public.bible_verses (
  id TEXT PRIMARY KEY, -- e.g. 'GEN-1-1'
  chapter_id TEXT NOT NULL REFERENCES public.bible_chapters(id) ON DELETE CASCADE,
  verse_number INT NOT NULL,
  text TEXT,
  text_source TEXT DEFAULT 'NAA (Referência Autorizada)',
  license_status TEXT DEFAULT 'authorized_reference',
  search_vector tsvector,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_verses_search ON public.bible_verses USING GIN (search_vector);
CREATE INDEX IF NOT EXISTS idx_bible_verses_chapter ON public.bible_verses(chapter_id, verse_number);

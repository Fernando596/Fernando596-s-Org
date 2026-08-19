-- 001_initial_schema.sql
-- Base extensions, utility functions, and triggers

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Custom types & enums
DO $$ BEGIN
  CREATE TYPE app_role AS ENUM ('user', 'content_creator', 'reviewer', 'editor', 'admin', 'super_admin');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE subscription_status AS ENUM ('active', 'trialing', 'past_due', 'canceled', 'expired', 'incomplete');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE study_level_type AS ENUM ('iniciante', 'intermediario', 'avancado', 'academico');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE study_type_enum AS ENUM ('personal', 'lesson', 'sermon', 'devotional', 'video_script', 'group_study');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE ai_feature_type AS ENUM ('chat', 'study', 'quiz', 'summary', 'deep_analysis');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

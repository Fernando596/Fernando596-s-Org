-- 003_plans.sql
-- Plans table defining SaaS tiers (FREE / PREMIUM)

CREATE TABLE IF NOT EXISTS public.plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price_monthly NUMERIC(10, 2) DEFAULT 0.00 NOT NULL,
  price_yearly NUMERIC(10, 2) DEFAULT 0.00 NOT NULL,
  currency TEXT DEFAULT 'BRL' NOT NULL,
  ai_questions_limit INT DEFAULT 20 NOT NULL,
  study_generation_limit INT DEFAULT 5 NOT NULL,
  quiz_generation_limit INT DEFAULT 5 NOT NULL,
  features JSONB DEFAULT '[]'::jsonb NOT NULL,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_plans_slug ON public.plans(slug);
CREATE INDEX IF NOT EXISTS idx_plans_is_active ON public.plans(is_active);

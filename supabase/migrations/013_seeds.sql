-- 013_seeds.sql
-- Initial Seed Data: Plans, Reading Plans, Sample Quizzes

-- Seed Plans: FREE and PREMIUM
INSERT INTO public.plans (
  id,
  name,
  slug,
  description,
  price_monthly,
  price_yearly,
  currency,
  ai_questions_limit,
  study_generation_limit,
  quiz_generation_limit,
  features,
  is_active
) VALUES 
(
  'a0000000-0000-0000-0000-000000000001',
  'Gratuito',
  'FREE',
  'Acesso básico à Bíblia Sagrada, anotações, favoritos e assistente teológico essencial.',
  0.00,
  0.00,
  'BRL',
  20,
  5,
  10,
  '["Leitor Bíblico Completo", "Dicionário Strong & Léxico Básico", "Até 20 perguntas à IA / mês", "5 estudos bíblicos gerados / mês", "Anotações e Favoritos Locais / Nuvem", "Quizzes Temáticos"]'::jsonb,
  true
),
(
  'a0000000-0000-0000-0000-000000000002',
  'Teólogo Premium',
  'PREMIUM',
  'Acesso ilimitado à exegese com IA, grego/hebraico aprofundado, mapas históricos interativos e estudos avançados.',
  29.90,
  299.00,
  'BRL',
  500,
  100,
  200,
  '["Tudo do Plano Gratuito", "500 perguntas mensais com IA teológica", "Estudos Exegéticos e Sermões Ilimitados", "Atlas Cartográfico 3D e Arqueologia", "Análise de Variantes Textuais e Manuscritos", "Exportação em PDF e Markdown de Estudos", "Acesso Prioritário a Novos Modelos"]'::jsonb,
  true
)
ON CONFLICT (slug) DO UPDATE
SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price_monthly = EXCLUDED.price_monthly,
  price_yearly = EXCLUDED.price_yearly,
  ai_questions_limit = EXCLUDED.ai_questions_limit,
  study_generation_limit = EXCLUDED.study_generation_limit,
  quiz_generation_limit = EXCLUDED.quiz_generation_limit,
  features = EXCLUDED.features;

-- Seed Reading Plans
INSERT INTO public.reading_plans (
  id,
  title,
  description,
  duration_days,
  difficulty,
  content,
  is_public
) VALUES
(
  'b0000000-0000-0000-0000-000000000001',
  'Bíblia em 1 Ano',
  'Jornada completa de Gênesis ao Apocalipse com leituras diárias balanceadas.',
  365,
  'avancado',
  '[{"day": 1, "readings": ["GEN 1", "GEN 2", "MAT 1"]}]'::jsonb,
  true
),
(
  'b0000000-0000-0000-0000-000000000002',
  'Novo Testamento em 90 Dias',
  'Uma imersão rápida e transformadora nos Evangelhos, Atos e Epístolas.',
  90,
  'intermediario',
  '[{"day": 1, "readings": ["MAT 1", "MAT 2"]}]'::jsonb,
  true
),
(
  'b0000000-0000-0000-0000-000000000003',
  'Salmos & Provérbios em 30 Dias',
  'Devocionais diários de adoração, sabedoria prática e oração para a sua caminhada.',
  30,
  'iniciante',
  '[{"day": 1, "readings": ["PSA 1", "PSA 2", "PRO 1"]}]'::jsonb,
  true
)
ON CONFLICT (id) DO NOTHING;

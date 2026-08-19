-- ==============================================================================
-- 031_free_platform.sql: CONVERSÃO PARA PLATAFORMA 100% GRATUITA
-- Neutralização de restrições comerciais, liberação total de conteúdos
-- e preservação de integridade referencial com políticas de RLS públicas.
-- ==============================================================================

-- 1. Desativar paywall nos itens de conteúdo existentes e atualizar visibilidade
UPDATE content_items
SET is_premium = false,
    visibility = 'public'
WHERE is_premium = true OR visibility = 'premium';

-- 2. Atualizar tabela de planos para defaults técnicos generosos (sem paywall comercial)
UPDATE plans
SET ai_questions_limit = 100,
    study_generation_limit = 30,
    quiz_generation_limit = 50,
    price_cents = 0,
    features = jsonb_build_array(
      'Acesso 100% gratuito e irrestrito a todos os 66 livros da Bíblia',
      'Consultas ilimitadas ao Grafo de Conhecimento e Enciclopédia RAG',
      'Estudos bíblicos exegéticos e devocionais completos',
      'Inteligência Artificial Bíblica Gemini 2.5 Flash',
      'Histórico de leituras, anotações e favoritos sincronizados',
      'Quizzes bíblicos e trilhas de aprendizado',
      'Sem anúncios, sem paywall e sem assinaturas'
    )
WHERE slug IN ('FREE', 'PREMIUM');

-- 3. Inserir ou atualizar configuração centralizada de sistema para limites técnicos
CREATE TABLE IF NOT EXISTS system_settings (
  key VARCHAR(64) PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO system_settings (key, value, description)
VALUES 
  ('access_model', '{"type": "FREE_FOR_ALL", "version": "5.1"}'::jsonb, 'Modelo de acesso global 100% gratuito'),
  ('ai_technical_quotas', '{
    "daily_questions_limit": 100,
    "daily_study_generation_limit": 30,
    "daily_quiz_generation_limit": 50,
    "monthly_token_limit": 1000000,
    "rate_limit_per_minute": 20,
    "max_prompt_characters": 4000
  }'::jsonb, 'Cotas técnicas de proteção contra abuso e bots')
ON CONFLICT (key) DO UPDATE
SET value = EXCLUDED.value, updated_at = NOW();

-- 4. Atualizar políticas RLS de content_items para leitura livre a todos
DROP POLICY IF EXISTS "content_public_read_published" ON content_items;
CREATE POLICY "content_public_read_published"
ON content_items FOR SELECT
USING (status = 'published');

-- 5. Atualizar políticas RLS de content_series para leitura pública
DROP POLICY IF EXISTS "series_public_read" ON content_series;
CREATE POLICY "series_public_read"
ON content_series FOR SELECT
USING (true);

-- 6. Atualizar políticas RLS de categorias e tags para leitura pública
DROP POLICY IF EXISTS "categories_public_read" ON content_categories;
CREATE POLICY "categories_public_read"
ON content_categories FOR SELECT
USING (true);

DROP POLICY IF EXISTS "tags_public_read" ON content_tags;
CREATE POLICY "tags_public_read"
ON content_tags FOR SELECT
USING (true);

-- 7. Garantir que todas as anotações, favoritos e progressos continuem isolados por usuário
-- (RLS mantido estritamente para segurança e privacidade dos dados dos usuários)

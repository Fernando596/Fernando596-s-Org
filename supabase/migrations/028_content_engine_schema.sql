-- ============================================================================
-- MIGRATION 028: CONTENT ENGINE & CMS SCHEMA
-- ============================================================================

-- 1. Categorias Hierárquicas de Conteúdo
CREATE TABLE IF NOT EXISTS content_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES content_categories(id) ON DELETE SET NULL,
    icon VARCHAR(60) DEFAULT 'Folder',
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_categories_parent ON content_categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_content_categories_slug ON content_categories(slug);

-- 2. Tags de Conteúdo
CREATE TABLE IF NOT EXISTS content_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(80) NOT NULL UNIQUE,
    slug VARCHAR(80) NOT NULL UNIQUE,
    category VARCHAR(60) DEFAULT 'geral',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_tags_slug ON content_tags(slug);

-- 3. Séries de Estudo / Cursos / Currículos
CREATE TABLE IF NOT EXISTS content_series (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    subtitle VARCHAR(255),
    description TEXT,
    series_type VARCHAR(50) DEFAULT 'study_series', -- 'study_series', 'course', 'sermon_series', 'devotional_plan'
    category_id UUID REFERENCES content_categories(id) ON DELETE SET NULL,
    featured_image TEXT,
    difficulty VARCHAR(30) DEFAULT 'intermediario',
    is_premium BOOLEAN DEFAULT FALSE,
    status VARCHAR(30) DEFAULT 'draft',
    total_lessons INT DEFAULT 0,
    estimated_hours NUMERIC(4,1) DEFAULT 1.0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabela Principal de Itens Editoriais (Content Items)
CREATE TABLE IF NOT EXISTS content_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_type VARCHAR(60) NOT NULL, -- 'bible_study', 'devotional', 'article', 'character_profile', 'place_guide', 'historical_context', 'theological_concept', 'quiz', 'faq', 'lesson', etc.
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    subtitle VARCHAR(255),
    summary TEXT,
    excerpt TEXT,
    content TEXT NOT NULL,
    
    -- Status & Visibilidade
    status VARCHAR(40) NOT NULL DEFAULT 'draft', -- 'draft', 'ai_generated', 'in_review', 'fact_check', 'approved', 'scheduled', 'published', 'rejected', 'archived'
    visibility VARCHAR(30) NOT NULL DEFAULT 'public', -- 'public', 'free', 'premium', 'private', 'unlisted'
    is_premium BOOLEAN DEFAULT FALSE,
    featured BOOLEAN DEFAULT FALSE,
    
    -- Autoria e Revisão
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    author_name VARCHAR(150),
    editor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    category_id UUID REFERENCES content_categories(id) ON DELETE SET NULL,
    series_id UUID REFERENCES content_series(id) ON DELETE SET NULL,
    series_order INT DEFAULT 0,
    
    -- Nível & Duração
    difficulty_level VARCHAR(30) DEFAULT 'intermediario', -- 'iniciante', 'intermediario', 'avancado', 'academico'
    reading_time_minutes INT DEFAULT 5,
    
    -- Métricas de Qualidade e IA
    quality_score INT DEFAULT 0, -- 0 a 100
    ai_quality_score INT DEFAULT 0,
    human_review_score INT DEFAULT 0,
    fact_check_status VARCHAR(40) DEFAULT 'needs_review', -- 'verified', 'supported', 'uncertain', 'conflicting', 'unsupported', 'needs_review'
    
    -- Metadados, SEO e Mídia
    featured_image TEXT,
    seo_title VARCHAR(200),
    seo_description VARCHAR(300),
    metadata JSONB DEFAULT '{}'::jsonb,
    
    -- Agendamento e Ciclo de Vida
    published_at TIMESTAMPTZ,
    scheduled_at TIMESTAMPTZ,
    archived_at TIMESTAMPTZ,
    last_reviewed_at TIMESTAMPTZ,
    review_due_at TIMESTAMPTZ,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    
    -- Vetor de Busca Textual
    search_vector TSVECTOR,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices de performance para busca e filtros
CREATE INDEX IF NOT EXISTS idx_content_items_status ON content_items(status);
CREATE INDEX IF NOT EXISTS idx_content_items_type ON content_items(content_type);
CREATE INDEX IF NOT EXISTS idx_content_items_category ON content_items(category_id);
CREATE INDEX IF NOT EXISTS idx_content_items_series ON content_items(series_id, series_order);
CREATE INDEX IF NOT EXISTS idx_content_items_published ON content_items(published_at DESC) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_content_items_search ON content_items USING GIN(search_vector);

-- Trigger de atualização de search_vector
CREATE OR REPLACE FUNCTION update_content_item_search_vector() RETURNS TRIGGER AS $$
BEGIN
    NEW.search_vector := 
        setweight(to_tsvector('portuguese', COALESCE(NEW.title, '')), 'A') ||
        setweight(to_tsvector('portuguese', COALESCE(NEW.subtitle, '')), 'B') ||
        setweight(to_tsvector('portuguese', COALESCE(NEW.summary, '')), 'B') ||
        setweight(to_tsvector('portuguese', COALESCE(NEW.content, '')), 'C');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_content_item_search_vector ON content_items;
CREATE TRIGGER trg_content_item_search_vector
BEFORE INSERT OR UPDATE OF title, subtitle, summary, content ON content_items
FOR EACH ROW EXECUTE FUNCTION update_content_item_search_vector();

-- 5. Relação N:N Itens <-> Tags
CREATE TABLE IF NOT EXISTS content_item_tags (
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES content_tags(id) ON DELETE CASCADE,
    PRIMARY KEY (content_id, tag_id)
);

-- 6. Referências Bíblicas Estruturadas
CREATE TABLE IF NOT EXISTS content_bible_references (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    book_id VARCHAR(20) NOT NULL,
    book_name VARCHAR(100) NOT NULL,
    chapter_start INT NOT NULL,
    verse_start INT NOT NULL,
    chapter_end INT,
    verse_end INT,
    reference_type VARCHAR(40) DEFAULT 'primary', -- 'primary', 'secondary', 'parallel', 'prophecy', 'fulfillment', 'allusion', 'typology'
    context_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_refs_book ON content_bible_references(book_id, chapter_start);
CREATE INDEX IF NOT EXISTS idx_content_refs_content ON content_bible_references(content_id);

-- 7. Relações com Entidades da Knowledge Base (Personagem, Local, Evento, etc)
CREATE TABLE IF NOT EXISTS content_knowledge_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    entity_type VARCHAR(50) NOT NULL, -- 'character', 'place', 'event', 'period', 'theological_concept', 'hebrew_term', 'greek_term'
    entity_id VARCHAR(100) NOT NULL,
    entity_name VARCHAR(150) NOT NULL,
    relevance_score NUMERIC(3,2) DEFAULT 1.0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_entities ON content_knowledge_entities(entity_type, entity_id);

-- 8. Fontes e Citações Acadêmicas/Históricas (Provenance)
CREATE TABLE IF NOT EXISTS content_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    source_name VARCHAR(255) NOT NULL,
    author VARCHAR(200),
    publication VARCHAR(255),
    year INT,
    url TEXT,
    doi VARCHAR(100),
    isbn VARCHAR(50),
    source_tier INT DEFAULT 3, -- Tier 1 (Bíblia), 2 (Derivado), 3 (Acadêmico/Histórico), 4 (Arqueologia), 5 (Hermenêutica), 6 (Tradição), 7 (Hipótese)
    source_type VARCHAR(50) DEFAULT 'academic', -- 'primary', 'secondary', 'academic', 'biblical', 'historical', 'archaeological', 'reference'
    confidence_level VARCHAR(30) DEFAULT 'high',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Versionamento Histórico Completo
CREATE TABLE IF NOT EXISTS content_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    version_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    summary TEXT,
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    change_reason VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_versions_item ON content_versions(content_id, version_number DESC);

-- 10. Comentários Editoriais Internos e Auditoria
CREATE TABLE IF NOT EXISTS content_editorial_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    author_name VARCHAR(150),
    comment TEXT NOT NULL,
    severity VARCHAR(30) DEFAULT 'info', -- 'info', 'minor', 'major', 'critical'
    status VARCHAR(30) DEFAULT 'open', -- 'open', 'resolved', 'wontfix'
    is_resolved BOOLEAN DEFAULT FALSE,
    resolved_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS content_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID REFERENCES content_items(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    user_name VARCHAR(150),
    action VARCHAR(50) NOT NULL, -- 'create', 'edit', 'submit_review', 'approve', 'reject', 'publish', 'unpublish', 'schedule', 'archive', 'restore', 'delete'
    previous_status VARCHAR(40),
    new_status VARCHAR(40),
    changes JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_audit_item ON content_audit_logs(content_id, created_at DESC);

-- 11. Fila de Processamento de Background Jobs
CREATE TABLE IF NOT EXISTS content_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_type VARCHAR(50) NOT NULL, -- 'generate_draft', 'fact_check', 'chunk', 'embed', 'index_rag', 'publish_scheduled', 'unpublish', 'reindex_all'
    status VARCHAR(30) DEFAULT 'queued', -- 'queued', 'processing', 'completed', 'failed', 'retrying', 'cancelled'
    content_id UUID REFERENCES content_items(id) ON DELETE CASCADE,
    payload JSONB DEFAULT '{}'::jsonb,
    result JSONB,
    attempts INT DEFAULT 0,
    max_attempts INT DEFAULT 3,
    error_message TEXT,
    scheduled_for TIMESTAMPTZ DEFAULT NOW(),
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_jobs_status ON content_jobs(status, scheduled_for);

-- 12. Detector de Lacunas de Conteúdo (Content Gap Engine)
CREATE TABLE IF NOT EXISTS content_gaps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    query_term VARCHAR(255) NOT NULL,
    search_count INT DEFAULT 1,
    failure_count INT DEFAULT 1,
    category VARCHAR(100) DEFAULT 'geral',
    topic_suggestion VARCHAR(255),
    priority VARCHAR(30) DEFAULT 'media', -- 'baixa', 'media', 'alta', 'critica'
    status VARCHAR(30) DEFAULT 'open', -- 'open', 'draft_created', 'resolved', 'ignored'
    suggested_outline JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Métricas e Analytics de Conteúdo
CREATE TABLE IF NOT EXISTS content_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID UNIQUE NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    views_count INT DEFAULT 0,
    reads_count INT DEFAULT 0,
    completions_count INT DEFAULT 0,
    favorites_count INT DEFAULT 0,
    shares_count INT DEFAULT 0,
    quiz_attempts_count INT DEFAULT 0,
    ai_questions_count INT DEFAULT 0,
    avg_read_time_seconds INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Biblioteca de Mídia (Media Library)
CREATE TABLE IF NOT EXISTS content_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_size_bytes BIGINT DEFAULT 0,
    alt_text VARCHAR(255),
    caption TEXT,
    author VARCHAR(150),
    origin VARCHAR(150),
    copyright VARCHAR(255),
    license VARCHAR(100) DEFAULT 'public_domain',
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

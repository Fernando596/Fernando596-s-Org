-- ============================================================================
-- MIGRATION 029: CONTENT ENGINE RLS & EDITORIAL PERMISSIONS
-- ============================================================================

-- Ativar RLS em todas as novas tabelas
ALTER TABLE content_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_series ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_item_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_bible_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_knowledge_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_editorial_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_gaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_media ENABLE ROW LEVEL SECURITY;

-- 1. Políticas para Categorias, Tags, Séries e Mídia (Leitura Pública)
CREATE POLICY "Public read active categories" ON content_categories
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read tags" ON content_tags
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read published series" ON content_series
    FOR SELECT USING (status = 'published');

CREATE POLICY "Public read media" ON content_media
    FOR SELECT USING (TRUE);

-- 2. Políticas de Acesso aos Itens de Conteúdo (content_items)
-- Usuários não autenticados ou Free podem ler conteúdos publicados e gratuitos
CREATE POLICY "Public read free published content" ON content_items
    FOR SELECT USING (
        status = 'published' AND 
        deleted_at IS NULL AND
        (is_premium = FALSE OR visibility = 'free' OR visibility = 'public')
    );

-- Membros Premium podem ler conteúdos publicados Premium
CREATE POLICY "Premium read published premium content" ON content_items
    FOR SELECT USING (
        status = 'published' AND
        deleted_at IS NULL AND
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.plan = 'PREMIUM'
        )
    );

-- Editores, Reviewers e Admins podem visualizar todos os itens (rascunhos, revisões, etc)
CREATE POLICY "Staff read all content" ON content_items
    FOR SELECT USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'reviewer', 'admin', 'super_admin')
        )
    );

-- Autores podem ler seus próprios rascunhos
CREATE POLICY "Authors read own drafts" ON content_items
    FOR SELECT USING (
        auth.role() = 'authenticated' AND 
        author_id = auth.uid()
    );

-- 3. Permissões de Escrita (Staff e Autores)
CREATE POLICY "Staff create content" ON content_items
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('content_creator', 'editor', 'reviewer', 'admin', 'super_admin')
        )
    );

CREATE POLICY "Staff update content" ON content_items
    FOR UPDATE USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'reviewer', 'admin', 'super_admin')
        )
    );

-- 4. Políticas para Tabelas Relacionadas aos Itens (Leitura para itens publicados)
CREATE POLICY "Public read refs for published items" ON content_bible_references
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM content_items 
            WHERE content_items.id = content_bible_references.content_id 
            AND content_items.status = 'published'
        )
    );

CREATE POLICY "Public read entities for published items" ON content_knowledge_entities
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM content_items 
            WHERE content_items.id = content_knowledge_entities.content_id 
            AND content_items.status = 'published'
        )
    );

CREATE POLICY "Public read sources for published items" ON content_sources
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM content_items 
            WHERE content_items.id = content_sources.content_id 
            AND content_items.status = 'published'
        )
    );

CREATE POLICY "Public read item tags for published items" ON content_item_tags
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM content_items 
            WHERE content_items.id = content_item_tags.content_id 
            AND content_items.status = 'published'
        )
    );

-- 5. Comentários Editoriais & Auditoria (Apenas Staff)
CREATE POLICY "Staff read comments" ON content_editorial_comments
    FOR SELECT USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'reviewer', 'admin', 'super_admin')
        )
    );

CREATE POLICY "Staff manage comments" ON content_editorial_comments
    FOR ALL USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'reviewer', 'admin', 'super_admin')
        )
    );

CREATE POLICY "Staff read audit logs" ON content_audit_logs
    FOR SELECT USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'reviewer', 'admin', 'super_admin')
        )
    );

-- 6. Jobs & Content Gaps (Apenas Staff)
CREATE POLICY "Staff manage jobs" ON content_jobs
    FOR ALL USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('admin', 'super_admin')
        )
    );

CREATE POLICY "Staff manage content gaps" ON content_gaps
    FOR ALL USING (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('editor', 'admin', 'super_admin')
        )
    );

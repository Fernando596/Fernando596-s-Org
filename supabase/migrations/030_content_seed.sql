-- ============================================================================
-- MIGRATION 030: CONTENT ENGINE SEED DATA
-- ============================================================================

-- Categorias Iniciais
INSERT INTO content_categories (id, name, slug, description, sort_order, icon) VALUES
('11111111-1111-1111-1111-111111111001', 'Antigo Testamento', 'antigo-testamento', 'Estudos e artigos sobre o cânon do AT, exegese e contexto hebraico', 1, 'Scroll'),
('11111111-1111-1111-1111-111111111002', 'Novo Testamento', 'novo-testamento', 'Estudos sobre os Evangelhos, epístolas e teologia apostólica', 2, 'BookOpen'),
('11111111-1111-1111-1111-111111111003', 'História & Arqueologia', 'historia-arqueologia', 'Contexto do Antigo Oriente Próximo, Segundo Templo e Império Romano', 3, 'Landmark'),
('11111111-1111-1111-1111-111111111004', 'Teologia Sistemática', 'teologia-sistematica', 'Doutrinas bíblicas fundamentais examinadas com rigor exegético', 4, 'GraduationCap'),
('11111111-1111-1111-1111-111111111005', 'Contexto Judaico & Festas', 'contexto-judaico', 'Costumes, festas bíblicas, instituições e literatura intertestamentária', 5, 'Flame'),
('11111111-1111-1111-1111-111111111006', 'Devocionais & Aplicação', 'devocionais', 'Reflexões cristocêntricas para a vida diária e edificação espiritual', 6, 'Heart')
ON CONFLICT (slug) DO NOTHING;

-- Tags Iniciais
INSERT INTO content_tags (name, slug, category) VALUES
('Páscoa', 'pascoa', 'festas'),
('Segundo Templo', 'segundo-templo', 'historia'),
('Exegese', 'exegese', 'teologia'),
('Profecia', 'profecia', 'teologia'),
('Jerusalém', 'jerusalem', 'geografia'),
('Aliança', 'alianca', 'doutrina'),
('Cristologia', 'cristologia', 'doutrina'),
('Hebraico Bíblico', 'hebraico', 'linguistica'),
('Grego Koiné', 'grego', 'linguistica')
ON CONFLICT (slug) DO NOTHING;

-- Série de Estudo Inicial
INSERT INTO content_series (id, title, slug, subtitle, description, series_type, difficulty, is_premium, status, total_lessons, estimated_hours) VALUES
('22222222-2222-2222-2222-222222222001', 'O Evangelho no Templo: Sombras e Realidade', 'o-evangelho-no-templo', 'Uma jornada cristológica pelos rituais e arquitetura do Tabernáculo e Templo', 'study_series', 'intermediario', FALSE, 'published', 4, 3.5),
('22222222-2222-2222-2222-222222222002', 'Jerusalém no Século I: Fé, Política e o Ministério de Jesus', 'jerusalem-seculo-i', 'Compreenda a geopolítica judaica sob ocupação romana nos dias dos Evangelhos', 'course', 'avancado', TRUE, 'published', 6, 5.0)
ON CONFLICT (slug) DO NOTHING;

-- Conteúdo 1: Estudo Exegético sobre a Aliança Abraâmica
INSERT INTO content_items (
    id, content_type, title, slug, subtitle, summary, excerpt, content,
    status, visibility, is_premium, featured, difficulty_level, reading_time_minutes,
    quality_score, ai_quality_score, human_review_score, fact_check_status,
    published_at
) VALUES (
    '33333333-3333-3333-3333-333333333001',
    'bible_study',
    'A Aliança Abraâmica em Gênesis 15: Promessa, Rito de Sangue e Cumprimento em Cristo',
    'alianca-abraamica-genesis-15',
    'Uma análise histórico-gramatical do pacto unilateral da graça',
    'Estudo aprofundado sobre o ritual das metades dos animais em Bereshit 15, o termo hebraico Berit e sua teologia da justificação pela fé retomada por Paulo em Romanos 4.',
    'Em Gênesis 15, Deus passa sozinho entre os animais partidos, assumindo a maldição do pacto e garantindo a justificação gratuita.',
    '# A Aliança Abraâmica: A Promessa Incondicional da Graça

## 1. Introdução e Texto-Base
**Texto Bíblico:** Gênesis 15:1-21  
A passagem de Gênesis 15 é um dos pontos nodais de toda a revelação bíblica. É aqui que encontramos a primeira menção explícita da palavra **crer** (*aman*) e da imputação de **justiça** (*tsedaqah*) no Antigo Testamento.

## 2. Contexto Histórico e Práticas do Antigo Oriente Próximo
No segundo milênio a.C., tratados entre soberanos e vassalos ou alianças de sangue envolviam o costume de partir animais ao meio (*karat berit* = literalmente "cortar uma aliança"). Os participantes caminhavam entre os pedaços, declarando: *"Que aconteça a mim o mesmo que a estes animais se eu quebrar este pacto"*.

## 3. O Mistério Teofânico: Deus Passa Sozinho
O aspecto revolucionário de Gênesis 15:17 é que Abraão não atravessa as metades. Apenas o **fogareiro fumegante** e a **tocha de fogo** (representações da Shekinah divina) passam entre os animais.
- Deus compromete Sua própria divindade com o cumprimento da promessa.
- A aliança não dependia da força moral de Abraão, mas da fidelidade soberana do Criador.

## 4. Análise Lexical dos Termos Originais
- **Berit (בְּרִית):** Aliança vinculante com obrigações solenes.
- **Aman (אָמַן):** Raiz hebraica da palavra "Amém". Significa apoiar-se com firmeza, confiar irrestritamente.
- **Tsedaqah (צְדָקָה):** Conformidade com o padrão divino; justiça imputada por graça.

## 5. Aplicação Teológica no Novo Testamento
O apóstolo Paulo cita Gênesis 15:6 como a coluna vertebral da doutrina da justificação pela fé em Romanos 4:3 e Gálatas 3:6. No Gólgota, Cristo tomou sobre Si a maldição estipulada pela quebra da aliança por parte da humanidade.

## 6. Fontes e Referências Acadêmicas
- VAUX, Roland de. *Instituições de Israel no Antigo Testamento*.
- BRUCE, F. F. *Comentário Bíblico Paulino*.
- KITCHEN, K. A. *Ancient Orient and Old Testament*.',
    'published', 'public', FALSE, TRUE, 'intermediario', 8,
    95, 92, 98, 'verified',
    NOW()
) ON CONFLICT (slug) DO NOTHING;

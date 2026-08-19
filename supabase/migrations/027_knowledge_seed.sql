-- 027_knowledge_seed.sql
-- Curated canonical and historical seed data for the Biblical Knowledge Base

-- 1. Bible Versions
INSERT INTO public.bible_versions (id, name, abbreviation, language, copyright_status, license_type, is_default, description)
VALUES
  ('ver-naa', 'Nova Almeida Atualizada', 'NAA', 'pt-BR', 'licensed', 'NAA', true, 'Tradução contemporânea precisa utilizada como referência padrão de estudos.'),
  ('ver-arc', 'Almeida Revista e Corrigida', 'ARC', 'pt-BR', 'public_domain', 'Domínio Público', false, 'Tradução tradicional clássica em língua portuguesa.')
ON CONFLICT (id) DO NOTHING;

-- 2. Canon 66 Books (Sample Representative Seed)
INSERT INTO public.bible_books (id, version_id, name, abbreviation, testament, book_order, genre, chapter_count, author_traditional, date_range, description)
VALUES
  ('GEN', 'ver-naa', 'Gênesis', 'Gn', 'Antigo Testamento', 1, 'Pentateuco', 50, 'Moisés', 'c. 1440-1400 a.C.', 'Livro das origens: criação, queda, aliança abraâmica e patriarcas.'),
  ('EXO', 'ver-naa', 'Êxodo', 'Ex', 'Antigo Testamento', 2, 'Pentateuco', 40, 'Moisés', 'c. 1440-1400 a.C.', 'A libertação da escravidão no Egito, a Aliança no Sinai e o Tabernáculo.'),
  ('LEV', 'ver-naa', 'Levítico', 'Lv', 'Antigo Testamento', 3, 'Pentateuco', 27, 'Moisés', 'c. 1440-1400 a.C.', 'Manual de santidade, sacrifícios e pureza ritual sacerdotal.'),
  ('NUM', 'ver-naa', 'Números', 'Nm', 'Antigo Testamento', 4, 'Pentateuco', 36, 'Moisés', 'c. 1400 a.C.', 'A peregrinação dos israelitas pelo deserto rumo à Terra Prometida.'),
  ('DEU', 'ver-naa', 'Deuteronômio', 'Dt', 'Antigo Testamento', 5, 'Pentateuco', 34, 'Moisés', 'c. 1406 a.C.', 'Revisão da Lei e renovação da aliança nas campinas de Moabe.'),
  ('PSA', 'ver-naa', 'Salmos', 'Sl', 'Antigo Testamento', 19, 'Poético', 150, 'Davi, Asafe, Filhos de Corá', 'c. 1000-450 a.C.', 'Coletânea inspirada de orações, louvores e cânticos do povo de Deus.'),
  ('PRO', 'ver-naa', 'Provérbios', 'Pv', 'Antigo Testamento', 20, 'Sabedoria', 31, 'Salomão', 'c. 950-700 a.C.', 'Sabedoria prática para a vida diária baseada no temor do Senhor.'),
  ('ISA', 'ver-naa', 'Isaías', 'Is', 'Antigo Testamento', 23, 'Profetas Maiores', 66, 'Isaías', 'c. 740-680 a.C.', 'O profeta evangélico: julgamento, consolo e o Servo Sofredor messiânico.'),
  ('DAN', 'ver-naa', 'Daniel', 'Dn', 'Antigo Testamento', 27, 'Profetas Maiores', 12, 'Daniel', 'c. 605-530 a.C.', 'A soberania de Deus sobre os impérios humanos e visões escatológicas.'),
  ('MAT', 'ver-naa', 'Mateus', 'Mt', 'Novo Testamento', 40, 'Evangelho', 28, 'Mateus (Levi)', 'c. 60-70 d.C.', 'Jesus como o Rei Messiânico e cumprimento das profecias do Antigo Testamento.'),
  ('JHN', 'ver-naa', 'João', 'Jo', 'Novo Testamento', 43, 'Evangelho', 21, 'Apóstolo João', 'c. 85-95 d.C.', 'O Verbo divino encarnado, revelando a glória e a vida eterna.'),
  ('ACT', 'ver-naa', 'Atos', 'At', 'Novo Testamento', 44, 'Histórico', 28, 'Lucas', 'c. 62-64 d.C.', 'O nascimento e expansão da Igreja pelo poder do Espírito Santo.'),
  ('ROM', 'ver-naa', 'Romanos', 'Rm', 'Novo Testamento', 45, 'Paulina', 16, 'Apóstolo Paulo', 'c. 57 d.C.', 'Tratado teológico sobre justificação pela fé, graça e santificação.'),
  ('REV', 'ver-naa', 'Apocalipse', 'Ap', 'Novo Testamento', 66, 'Apocalíptico', 22, 'Apóstolo João', 'c. 95 d.C.', 'A vitória final do Cordeiro sobre o mal e a consumação do Reino eterno.')
ON CONFLICT (id) DO NOTHING;

-- 3. Characters
INSERT INTO public.bible_characters (id, name, alternative_names, gender, role, tribe, description, historical_period, birth_info, death_info, major_events, source_tier, confidence_level)
VALUES
  ('char-abraham', 'Abraão', ARRAY['Abrão'], 'male', 'Patriarca', 'Semita', 'Pai da fé e receptor da promessa da Aliança Divina para todas as famílias da terra.', 'Patriarcal (c. 2000 a.C.)', 'Ur dos Caldeus', 'Macpela em Hebrom aos 175 anos', ARRAY['Chamado de Ur', 'Pacto da Aliança', 'Nascimento de Isaque', 'Sacrifício no Monte Moriá'], 2, 'high'),
  ('char-moses', 'Moisés', ARRAY['Moshe'], 'male', 'Líder e Profeta', 'Levi', 'Libertador de Israel do Egito, mediador da Aliança Mosaica e autor do Pentateuco.', 'Êxodo e Deserto (c. 1440-1400 a.C.)', 'Egito', 'Monte Nebo aos 120 anos', ARRAY['Praga do Egito', 'Passagem do Mar Vermelho', 'Outorga da Lei no Sinai', 'Construção do Tabernáculo'], 2, 'high'),
  ('char-david', 'Davi', ARRAY['David'], 'male', 'Rei e Salmista', 'Judá', 'Segundo rei de Israel unificado, homem segundo o coração de Deus e receptor do pacto davídico.', 'Monarquia Unida (c. 1010-970 a.C.)', 'Belém', 'Jerusalém aos 70 anos', ARRAY['Unção por Samuel', 'Vitória sobre Golias', 'Conquista de Jerusalém', 'Aliança Davídica (2Sm 7)'], 2, 'high'),
  ('char-jesus', 'Jesus Cristo', ARRAY['Yeshua', 'Emanuel', 'Filho de Davi'], 'male', 'Messias e Salvador', 'Judá', 'Filho de Deus encarnado, Salvador do mundo e consumador da Nova Aliança.', 'Século I (c. 4 a.C. - 30/33 d.C.)', 'Belém da Judeia', 'Ressuscitou ao 3º dia em Jerusalém', ARRAY['Encarnação', 'Batismo no Jordão', 'Ministério na Galileia', 'Crucificação e Ressurreição', 'Ascensão'], 1, 'high'),
  ('char-paul', 'Apóstolo Paulo', ARRAY['Saulo de Tarso', 'Paulus'], 'male', 'Apóstolo dos Gentios', 'Benjamim', 'Fariseu convertido no caminho de Damasco, teólogo e pioneiro missionário.', 'Século I (c. 5 - 67 d.C.)', 'Tarso da Cilícia', 'Martírio em Roma sob Nero', ARRAY['Conversão em Damasco', 'Três Viagens Missionárias', 'Cartas Paulinas', 'Prisão em Roma'], 2, 'high')
ON CONFLICT (id) DO NOTHING;

-- 4. Places
INSERT INTO public.bible_places (id, name, alternative_names, place_type, modern_location, latitude, longitude, description, historical_period, archaeological_status, source_tier, confidence_level)
VALUES
  ('place-jerusalem', 'Jerusalém', ARRAY['Sião', 'Salem', 'Cidade de Davi', 'Aelia Capitolina'], 'city', 'Jerusalém, Israel/Palestina', 31.7683, 35.2137, 'Centro espiritual, político e religioso de Israel, sede dos dois Templos e local da crucificação e ressurreição de Cristo.', 'Contínuo', 'identificado_comprovado', 3, 'high'),
  ('place-bethlehem', 'Belém', ARRAY['Efrata', 'Beit Lehem'], 'city', 'Cisjordânia', 31.7054, 35.2024, 'Cidade natal do Rei Davi e local profetizado do nascimento do Messias Jesus.', 'Monarquia / Século I', 'identificado_comprovado', 3, 'high'),
  ('place-nazareth', 'Nazaré', ARRAY['En Nasira'], 'city', 'Baixa Galileia, Israel', 32.7019, 35.3033, 'Cidadezinha da Galileia onde Jesus cresceu e residiu até o início de Seu ministério público.', 'Século I', 'identificado_comprovado', 3, 'high'),
  ('place-capernaum', 'Cafarnaum', ARRAY['Kfar Nahum', 'Aldeia de Naum'], 'village', 'Margem norte do Mar da Galileia', 32.8808, 35.5753, 'Base do ministério galileu de Jesus, local da sinagoga do século I e da casa tradicional do apóstolo Pedro.', 'Século I', 'identificado_comprovado', 4, 'high')
ON CONFLICT (id) DO NOTHING;

-- 5. Historical Periods
INSERT INTO public.historical_periods (id, name, era, period_order, approximate_start, approximate_end, description, key_figures, dominant_empire, sociopolitical_context, source_tier, confidence_level)
VALUES
  ('per-patriarchal', 'Período Patriarcal', 'Antigo Testamento', 1, 'c. 2000 a.C.', 'c. 1700 a.C.', 'A era de Abraão, Isaque e Jacó como chefes tribais nômades no Levante.', ARRAY['Abraão', 'Sara', 'Isaque', 'Jacó', 'José'], 'Cidades-Estado Cananeias / Egito Médio', 'Pastoreio seminômade e clãs familiares.', 3, 'high'),
  ('per-exodus', 'Êxodo e Peregrinação', 'Antigo Testamento', 2, 'c. 1446 a.C.', 'c. 1406 a.C.', 'A saída dos hebreus do Egito, outorga da Torá no Sinai e jornada no deserto.', ARRAY['Moisés', 'Arão', 'Miriã', 'Josué'], 'Novo Império Egípcio (18ª Dinastia)', 'Transição de povo escravizado para nação pactual.', 3, 'high'),
  ('per-second-temple', 'Judaísmo do Segundo Templo', 'Intertestamentário e NT', 6, '516 a.C.', '70 d.C.', 'Da reconstrução do Templo sob Zorobabel até sua destruição final pelos romanos em 70 d.C.', ARRAY['Esdras', 'Judas Macabeu', 'Herodes o Grande', 'Jesus', 'Paulo'], 'Persa, Ptolomaico, Selêucida e Romano', 'Tensões religiosas, surgimento das sinagogas e seitas judaicas.', 3, 'high'),
  ('per-first-century', 'Século I e Igreja Primitiva', 'Novo Testamento', 7, 'c. 4 a.C.', 'c. 100 d.C.', 'O ministério terreno de Jesus, derramamento do Pentecostes e missão apostólica no Império Romano.', ARRAY['Jesus Cristo', 'Pedro', 'Paulo', 'João', 'Tiago'], 'Império Romano (Dinastia Júlio-Claudiana e Flávia)', 'Pax Romana, estradas imperiais, intensa perseguição e rápido crescimento cristão.', 3, 'high')
ON CONFLICT (id) DO NOTHING;

-- 6. Religious Groups (Second Temple)
INSERT INTO public.religious_groups (id, name, period, description, beliefs, practices, social_role, source_tier, confidence_level)
VALUES
  ('grp-pharisees', 'Fariseus', 'second_temple', 'Movimento popular focado na obediência estrita da Torá e nas tradições orais dos anciãos.', ARRAY['Torá Escrita e Torá Oral', 'Ressurreição dos mortos', 'Existência de anjos e espíritos', 'Soberania divina e livre-arbítrio'], ARRAY['Dízimos rigorosos', 'Pureza ritual diária', 'Estudo nas sinagogas'], 'Líderes religiosos populares influentes entre o povo comum.', 3, 'high'),
  ('grp-sadducees', 'Saduceus', 'second_temple', 'Aristocracia sacerdotal helenizada que controlava o Templo de Jerusalém e o Sinédrio.', ARRAY['Apenas o Pentateuco Escrito', 'Negavam a ressurreição física', 'Negavam anjos e espíritos'], ARRAY['Administração dos sacrifícios do Templo', 'Cooperação pragmática com o poder romano'], 'Elite política e sacerdotal rica de Jerusalém.', 3, 'high'),
  ('grp-essenes', 'Essênios', 'second_temple', 'Comunidade monástica e ascética retirada no deserto (Qumran), mantenedores dos Manuscritos do Mar Morto.', ARRAY['Visão apocalíptica de guerra da Luz contra as Trevas', 'Rejeição do sacerdócio corrompido de Jerusalém'], ARRAY['Banhos rituais frequentes', 'Bens comunitários', 'Cópia sagrada de textos'], 'Monges do deserto afastados da sociedade urbana.', 3, 'high')
ON CONFLICT (id) DO NOTHING;

-- 7. Biblical Festivals
INSERT INTO public.biblical_festivals (id, name, hebrew_name, transliteration, description, calendar_position, rituals, christological_fulfillment)
VALUES
  ('fest-passover', 'Páscoa', 'פֶּסַח', 'Pessach', 'Celebração memorial da libertação do povo de Israel do cativeiro no Egito pelo sangue do cordeiro.', '14 de Nisã', ARRAY['Imolação do cordeiro pascal', 'Ervas amargas', 'Pão ázimo'], 'Cristo, nosso Cordeiro Pascal, foi sacrificado por nós (1Co 5:7, Jo 1:29).'),
  ('fest-shavuot', 'Pentecostes / Semanas', 'שָׁבוּעוֹת', 'Shavuot', 'Festa das primícias da colheita do trigo e memorial da outorga da Lei no Monte Sinai.', '6 de Sivã (50 dias após a Páscoa)', ARRAY['Oferta de dois pães levedados', 'Ação de graças pelas primícias'], 'Derramamento do Espírito Santo e a colheita espiritual da Igreja (Atos 2).'),
  ('fest-sukkot', 'Tabernáculos / Cabanas', 'סֻכּוֹת', 'Sukkot', 'Festa da colheita final e memorial da habitação em tendas durante os 40 anos no deserto.', '15-22 de Tishrei', ARRAY['Habitar em cabanas (sucás)', 'Quatro espécies de ramos', 'Cerimônia de libação de água'], 'O Verbo se fez carne e habitou (tabernaculou) entre nós (Jo 1:14, Jo 7:37-39).')
ON CONFLICT (id) DO NOTHING;

-- 8. Hebrew & Greek Terms
INSERT INTO public.hebrew_terms (id, term, transliteration, lemma, strong_number, part_of_speech, basic_meaning, theological_notes)
VALUES
  ('heb-h2617', 'חֶסֶד', 'Hesed', 'חֶסֶד', 'H2617', 'Substantivo Masculino', 'Amor leal, misericórdia infalível, fidelidade pactual.', 'Expressa a natureza do compromisso pactual incondicional de Yahweh com Seu povo.'),
  ('heb-h7965', 'שָׁלוֹם', 'Shalom', 'שָׁלוֹם', 'H7965', 'Substantivo Masculino', 'Paz, integridade, bem-estar total, reconciliação.', 'Não é apenas ausência de conflito, mas presença de integridade e harmonia divina.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.greek_terms (id, term, transliteration, lemma, strong_number, part_of_speech, basic_meaning, theological_notes)
VALUES
  ('grk-g26', 'ἀγάπη', 'Agapé', 'ἀγάπη', 'G26', 'Substantivo Feminino', 'Amor sacrificial, voluntário e incondicional.', 'Amor revelado no sacrifício vicário de Cristo na cruz (Jo 3:16, 1Jo 4:8).'),
  ('grk-g3341', 'μετάνοια', 'Metanoia', 'μετάνοια', 'G3341', 'Substantivo Feminino', 'Mudança radical de mente, conversão moral interior.', 'Transformação do coração e cosmovisão que reorienta a vida para o Reino de Deus.'),
  ('grk-g3056', 'λόγος', 'Logos', 'λόγος', 'G3056', 'Substantivo Masculino', 'Palavra, Verbo, Razão Cósmica, Comunicação Divina.', 'A Segunda Pessoa da Trindade encarnada em Jesus Cristo (João 1:1-14).')
ON CONFLICT (id) DO NOTHING;

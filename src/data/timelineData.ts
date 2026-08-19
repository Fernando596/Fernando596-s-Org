import { TimelinePeriod } from '../types';

export const TIMELINE_PERIODS: TimelinePeriod[] = [
  {
    id: 'criacao',
    title: 'Criação e Origens',
    range: 'Início dos tempos – c. 2100 a.C.',
    era: 'Antigo Testamento',
    summary: 'A criação do cosmos, o Éden, a Queda humana, o Dilúvio de Noé e a dispersão dos povos na Torre de Babel.',
    keyFigures: ['Adão', 'Eva', 'Abel', 'Enoque', 'Noé'],
    mainEvents: ['Criação do universo em ordem perfeita', 'A Queda e a primeira promessa messiânica (Protoevangelho em Gn 3:15)', 'O Dilúvio universal e a Aliança do Arco-Íris', 'A Torre de Babel e a confusão das línguas'],
    biblicalBooks: ['Gênesis 1–11'],
    historicalContext: 'Contexto primordial das primeiras civilizações mesopotâmicas entre o Tigre e o Eufrates.',
    theologicalTheme: 'A soberania do Criador e o início do plano eterno de redenção cósmica.'
  },
  {
    id: 'patriarcas',
    title: 'A Era dos Patriarcas',
    range: 'c. 2166 – 1876 a.C.',
    era: 'Antigo Testamento',
    summary: 'A eleição de Abraão, a aliança incondicional com a semente da promessa e a formação dos doze ramos de Israel.',
    keyFigures: ['Abraão', 'Sara', 'Isaque', 'Rebeca', 'Jacó (Israel)', 'José'],
    mainEvents: ['Chamado de Abraão e partida para Canaã', 'Aliança no Monte Moriá (Gn 22)', 'A luta de Jacó em Peniel e mudança de nome', 'José vendido ao Egito e preservação da família durante a fome'],
    biblicalBooks: ['Gênesis 12–50', 'Jó'],
    historicalContext: 'Período da Idade do Bronze Médio no Levante e Oriente Próximo, com vida seminômade.',
    theologicalTheme: 'Eleição soberana da graça e fidelidade incondicional de Deus às Suas promessas pactuais.'
  },
  {
    id: 'exodo_deserto',
    title: 'O Êxodo e Peregrinação no Deserto',
    range: 'c. 1446 – 1406 a.C.',
    era: 'Antigo Testamento',
    summary: 'A libertação miraculosa do Egito, a outorga da Lei no Monte Sinai e 40 anos de provação e disciplina no deserto.',
    keyFigures: ['Moisés', 'Arão', 'Miriã', 'Josué', 'Calebe'],
    mainEvents: ['As Dez Pragas sobre o Egito e a Páscoa', 'Abertura do Mar Vermelho', 'A Lei Moral (Dez Mandamentos) no Sinai', 'Construção do Tabernáculo e a Coluna de Nuvem e Fogo', 'O relatório dos doze espias e 40 anos em Cades-Barneia'],
    biblicalBooks: ['Êxodo', 'Levítico', 'Números', 'Deuteronômio'],
    historicalContext: 'Império Novo do Egito (18ª Dinastia) e rotas caravaneiras da península do Sinai.',
    theologicalTheme: 'Redenção pelo sangue do cordeiro, santidade comunitária e habitação de Deus no meio do Seu povo.'
  },
  {
    id: 'conquista_juizes',
    title: 'Conquista de Canaã e Época dos Juízes',
    range: 'c. 1406 – 1050 a.C.',
    era: 'Antigo Testamento',
    summary: 'A entrada na Terra Prometida sob Josué seguida por mais de três séculos de ciclos de opressão e libertadores carismáticos.',
    keyFigures: ['Josué', 'Débora', 'Gideão', 'Sansão', 'Rute', 'Samuel'],
    mainEvents: ['A queda das muralhas de Jericó', 'Divisão das terras entre as doze tribos', 'Ciclos sucessivos de apostasia, clamor e libertação', 'A fidelidade de Rute e Boaz em Belém'],
    biblicalBooks: ['Josué', 'Juízes', 'Rute', '1 Samuel 1–7'],
    historicalContext: 'Colapso da Idade do Bronze no Mediterrâneo oriental e invasões dos Povos do Mar (Filisteus).',
    theologicalTheme: 'A necessidade de um Rei santo que governe o coração do povo em fidelidade a Deus.'
  },
  {
    id: 'monarquia_unida',
    title: 'A Monarquia Unida',
    range: 'c. 1050 – 931 a.C.',
    era: 'Antigo Testamento',
    summary: 'O apogeu político, militar e cultural de Israel sob os reinados de Saul, Davi e Salomão.',
    keyFigures: ['Saul', 'Davi', 'Salomão', 'Natã', 'Mardoqueu', 'Boaz'],
    mainEvents: ['A unção e fracasso trágico de Saul', 'A vitória de Davi sobre Golias e unificação das 12 tribos', 'A Aliança Davídica (2Sm 7) e conquista de Jerusalém', 'A construção e consagração do Primeiro Templo por Salomão', 'A sabedoria de Salomão e posterior decadência com a idolatria'],
    biblicalBooks: ['1 e 2 Samuel', '1 Reis 1–11', '1 Crônicas', '2 Crônicas 1–9', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cantares'],
    historicalContext: 'Idade do Ferro IIA, expansão comercial marítima fenícia e ausência temporária de grandes impérios mesopotâmicos agressivos.',
    theologicalTheme: 'O Reino de Deus prefigurado na monarquia de Sião e a Aliança Eterna com a linhagem do Messias.'
  },
  {
    id: 'reino_dividido',
    title: 'O Reino Dividido e os Profetas',
    range: '931 – 586 a.C.',
    era: 'Antigo Testamento',
    summary: 'O cisma trágico entre o Reino do Norte (Israel/Efraim) e o Reino do Sul (Judá), acompanhado pela advertência ardente dos profetas.',
    keyFigures: ['Roboão', 'Jeroboão', 'Elias', 'Eliseu', 'Isaías', 'Jeremias', 'Ezequias', 'Josias'],
    mainEvents: ['A divisão das dez tribos do Norte (capital Samaria) e duas do Sul (capital Jerusalém)', 'O confronto no Monte Carmelo entre Elias e os profetas de Baal', 'A destruição e cativeiro de Samaria pelos Assírios (722 a.C.)', 'A reforma religiosa do rei Josias ao redescobrir o Livro da Lei', 'O cerco e destruição de Jerusalém e do Templo por Nabucodonosor (586 a.C.)'],
    biblicalBooks: ['1 e 2 Reis', '2 Crônicas 10–36', 'Isaías', 'Jeremias', 'Lamentações', 'Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miqueias', 'Naum', 'Habacuque', 'Sofonias'],
    historicalContext: 'Ascensão imperial da Assíria (Tiglate-Pileser III, Senaqueribe) seguida pelo Império Neobabilônico de Nabucodonosor.',
    theologicalTheme: 'A santidade e justiça do julgamento de Deus contra o pecado, aliadas à misericórdia de guardar um Remanescente fiel.'
  },
  {
    id: 'exilio_retorno',
    title: 'Exílio Babilônico e Retorno Sob a Pérsia',
    range: '586 – 400 a.C.',
    era: 'Antigo Testamento',
    summary: '70 anos de cativeiro na Babilônia seguidos pelo decreto de Ciro, reconstrução do Segundo Templo e dos muros de Jerusalém.',
    keyFigures: ['Daniel', 'Ezequiel', 'Ester', 'Mardoqueu', 'Zorobabel', 'Esdras', 'Neemias', 'Ageu', 'Zacarias', 'Malaquias'],
    mainEvents: ['Daniel na corte da Babilônia e a cova dos leões', 'Ezequiel profetizando a visão dos ossos secos no rio Quebar', 'O decreto de Ciro o Grande da Pérsia permitindo o retorno (538 a.C.)', 'A reconstrução do Segundo Templo sob Zorobabel (516 a.C.)', 'A salvação dos judeus através da rainha Ester na corte persa de Susã', 'A reconstrução dos muros em 52 dias por Neemias e o avivamento com Esdras'],
    biblicalBooks: ['Ezequiel', 'Daniel', 'Esdras', 'Neemias', 'Ester', 'Ageu', 'Zacarias', 'Malaquias'],
    historicalContext: 'Queda de Babilônia ante o Império Aquemênida da Pérsia (Ciro, Dario, Xerxes, Artaxerxes).',
    theologicalTheme: 'A soberania universal de Deus sobre todos os impérios terrenos e a restauração fiel do Seu povo.'
  },
  {
    id: 'periodo_intertestamentario',
    title: 'Período Intertestamentário (400 Anos de Silêncio Profético)',
    range: 'c. 400 – 4 a.C.',
    era: 'Intertestamentário',
    summary: 'Transição do domínio persa para o império helênico de Alexandre o Grande, a Revolta dos Macabeus e o surgimento do domínio de Roma.',
    keyFigures: ['Alexandre o Grande', 'Ptolomeus e Selêucidas', 'Antíoco IV Epifânio', 'Judas Macabeu', 'Herodes o Grande'],
    mainEvents: ['Tradução da Bíblia Hebraica para o Grego (a Septuaginta / LXX em Alexandria)', 'A profanação do Templo por Antíoco Epifânio e a Revolta dos Macabeus (167 a.C.)', 'A purificação do Templo e a festa de Hanuká', 'A conquista da Judeia pelo general romano Pompeu (63 a.C.)', 'Herodes o Grande nomeado rei da Judeia e a monumental reconstrução do Templo'],
    biblicalBooks: ['1 e 2 Macabeus (apócrifos/históricos)', 'Alusões proféticas em Daniel 11'],
    historicalContext: 'Difusão da cultura helenística (língua grega koiné como língua franca mundial) e a Pax Romana preparando o cenário providencial para o Evangelho.',
    theologicalTheme: 'A preparação da "plenitude dos tempos" (Gl 4:4) para a chegada do Messias.'
  },
  {
    id: 'ministerio_jesus',
    title: 'Encarnação, Ministério, Morte e Ressurreição de Jesus',
    range: 'c. 4 a.C. – 30/33 d.C.',
    era: 'Novo Testamento',
    summary: 'O ápice supremo da Revelação divina: a vinda do Filho de Deus em carne humana, Seu ministério, sacrifício na cruz e vitória sobre a morte.',
    keyFigures: ['Jesus Cristo', 'João Batista', 'Maria', 'Os Doze Apóstolos', 'Pôncio Pilatos', 'Caifás', 'Maria Madalena'],
    mainEvents: ['Nascimento virginal em Belém e infância em Nazaré', 'Batismo no Jordão e 40 dias de jejum no deserto', 'O Sermão do Monte e a proclamação das Boas-Novas do Reino', 'Milagres inumeráveis (curas, ressurreições, multiplicação dos pães)', 'A Entrada Triunfal em Jerusalém e a Última Ceia', 'A crucificação redentora no Calvário (Gólgota)', 'A Ressurreição corporal ao terceiro dia e a Grande Comissão'],
    biblicalBooks: ['Mateus', 'Marcos', 'Lucas', 'João'],
    historicalContext: 'Judeia sob procuradores romanos (Pôncio Pilatos) e dinastia herodiana durante os reinados de Augusto e Tibério César.',
    theologicalTheme: 'A Nova Aliança selada pelo sangue do Cordeiro, consumando a expiação dos pecados e concedendo a vida eterna.'
  },
  {
    id: 'igreja_primitiva',
    title: 'A Igreja Primitiva, Viagens Missionárias e Consumação',
    range: 'c. 30 – 95 d.C.',
    era: 'Igreja Primitiva',
    summary: 'A descida do Espírito Santo em Pentecostes, a expansão explosiva do Evangelho pelo Império Romano, a redação das Epístolas e a visão apocalíptica final.',
    keyFigures: ['Pedro', 'Paulo', 'Estêvão', 'Filipe', 'Barnabé', 'Tiago', 'Timóteo', 'Lucas', 'João'],
    mainEvents: ['O derramamento do Espírito Santo no dia de Pentecostes (At 2)', 'O martírio de Estêvão e dispersão dos crentes (At 7-8)', 'A conversão de Saulo de Tarso no caminho de Damasco (At 9)', 'O Evangelho aberto aos gentios na casa de Cornélio (At 10)', 'As três grandes viagens missionárias de Paulo e o Concílio de Jerusalém (At 15)', 'Destruição de Jerusalém e do Segundo Templo pelos romanos sob Tito (70 d.C.)', 'As visões apocalípticas de João na Ilha de Patmos e a revelação dos Novos Céus e Nova Terra (Ap 21-22)'],
    biblicalBooks: ['Atos', 'Romanos a Judas', 'Apocalipse'],
    historicalContext: 'Perseguição imperial sob Nero e Domiciano e disseminação das comunidades cristãs pelas principais cidades romanas.',
    theologicalTheme: 'A edificação invencível da Noiva de Cristo e a certeza do Seu retorno glorioso como Rei dos reis e Senhor dos senhores.'
  }
];

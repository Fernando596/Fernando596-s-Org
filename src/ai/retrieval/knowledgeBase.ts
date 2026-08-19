// /src/ai/retrieval/knowledgeBase.ts
// Verified internal knowledge base for RAG (Level 1: Biblical canon, Level 2: Internal structured data, Level 3: Historical & Archaeological records)

export interface KnowledgeChunk {
  id: string;
  sourceType: 'bible_verse' | 'lexicon' | 'history' | 'jewish_context' | 'archaeology' | 'study' | 'theology' | 'timeline';
  title: string;
  content: string;
  metadata: {
    book?: string;
    chapter?: number;
    verses?: string;
    period?: string;
    strongNumber?: string;
    tags?: string[];
    confidenceLevel?: 'high' | 'medium';
  };
}

export const VERIFIED_KNOWLEDGE_BASE: KnowledgeChunk[] = [
  // 1. Lexical / Strong's Data
  {
    id: 'kb-lex-h2617',
    sourceType: 'lexicon',
    title: 'Hebraico H2617 - Hesed (חֶסֶד)',
    content: 'Hesed (חֶסֶד): Amor leal, fidelidade pactual, misericórdia infalível. Não é apenas uma emoção, mas um compromisso pactual firme e inabalável demonstrado em ações. Usado mais de 240 vezes no AT, frequentemente associado à verdade (Emet) e ao pacto (Berit) de Yahweh com Seu povo.',
    metadata: { strongNumber: 'H2617', tags: ['hebraico', 'aliança', 'amor leal', 'atributos de deus'] }
  },
  {
    id: 'kb-lex-g3341',
    sourceType: 'lexicon',
    title: 'Grego G3341 - Metanoia (μετάνοια)',
    content: 'Metanoia (μετάνοια): Mudança radical de mente, transformação interior profunda da cosmovisão e propósito moral que conduz a uma conversão de comportamento e fidelidade a Deus. No NT (ex: Mt 3:2, Mc 1:15, At 2:38), não é mera penitência externa ou remorso, mas reorientação existencial completa para o Reino de Deus.',
    metadata: { strongNumber: 'G3341', tags: ['grego', 'arrependimento', 'conversão', 'novo testamento'] }
  },
  {
    id: 'kb-lex-g26',
    sourceType: 'lexicon',
    title: 'Grego G26 - Agapé (ἀγάπη)',
    content: 'Agapé (ἀγάπη): Amor sacrificial, voluntário, altruísta e incondicional. Amor baseado na escolha e compromisso deliberado pelo bem do outro, característico do amor divino revelado na cruz de Cristo (Jo 3:16, 1Jo 4:8, 1Co 13). Diferencia-se de Eros (amor romântico/passional) e Phileo (afeto fraterno).',
    metadata: { strongNumber: 'G26', tags: ['grego', 'amor sacrificial', 'cruz', 'teologia'] }
  },
  {
    id: 'kb-lex-g3056',
    sourceType: 'lexicon',
    title: 'Grego G3056 - Logos (λόγος)',
    content: 'Logos (λόγος): Palavra, Verbo, Razão Cósmica Divina, Comunicação Viva de Deus. Em João 1:1-14, o apóstolo João funde a revelação do Dabar de Yahweh (a Palavra Criadora do AT) com a Razão que sustenta a realidade, identificando o Logos eterno como a Segunda Pessoa da Trindade encarnada em Jesus Cristo.',
    metadata: { strongNumber: 'G3056', tags: ['grego', 'cristologia', 'joão', 'trindade'] }
  },

  // 2. Second Temple Jewish Context
  {
    id: 'kb-jewish-second-temple',
    sourceType: 'jewish_context',
    title: 'Judaísmo do Segundo Templo e Seitas no Século I',
    content: 'No século I na Judeia e Galileia, o judaísmo era multifacetado: Fariseus (enfatizavam a Torá oral, pureza ritual diária, ressurreição dos mortos e sinagogas comunitárias); Saduceus (aristocracia sacerdotal do Templo de Jerusalém, apegados estritamente à Torá escrita, negavam anjos e a ressurreição física); Essênios (comunidade ascética no deserto de Qumran, esperavam uma guerra apocalíptica e mantinham os Manuscritos do Mar Morto); Zelotes (nacionalistas revolucionários anti-Roma).',
    metadata: { period: 'Segundo Templo', tags: ['judaísmo', 'fariseus', 'saduceus', 'essênios', 'qumran'] }
  },
  {
    id: 'kb-jewish-mikveh-purity',
    sourceType: 'jewish_context',
    title: 'Pureza Ritual, Mikveh e Banquete Pactual',
    content: 'No contexto do século I, a pureza ritual (Tahara) envolvia banhos de imersão (Mikvaot) antes de entrar no complexo do Templo ou em celebrações de festas. A mesa e as refeições comunais eram extensões da santidade; compartilhar a mesa com pecadores e cobradores de impostos (como Jesus fez) comunicava aceitação e perdão pactual chocante para a época.',
    metadata: { period: 'Segundo Templo', tags: ['mikveh', 'pureza', 'comunhão de mesa', 'evangelhos'] }
  },

  // 3. Historical Context
  {
    id: 'kb-hist-roman-galilee',
    sourceType: 'history',
    title: 'Galileia e Judeia sob a Pax Romana',
    content: 'No tempo do ministério de Jesus, a Galileia era governada por Herodes Antipas (tetrarca dependente de Roma) e a Judeia diretamente por governadores romanos como Pôncio Pilatos. A sociedade vivia sob pesada tributação romana (tributum soli, capitis) somada aos dízimos religiosos, criando intensa tensão social, messiânica e econômica.',
    metadata: { period: 'Império Romano Século I', tags: ['roma', 'pilatos', 'herodes', 'galileia', 'judeia'] }
  },
  {
    id: 'kb-hist-babylon-exile',
    sourceType: 'history',
    title: 'O Exílio Babilônico e a Destruição do Primeiro Templo (586 a.C.)',
    content: 'Nabucodonosor II sitiou e destruiu Jerusalém e o Templo de Salomão em 586 a.C., deportando as elites judaicas para a Babilônia. O exílio foi o catalisador para a compilação de textos sagrados, a consolidação da oração sem templo sacrificial e o nascimento das instituições sinagogais.',
    metadata: { period: 'Exílio Babilônico (586 a.C.)', tags: ['babilônia', 'templo', 'exílio', 'jeremias', 'daniel'] }
  },

  // 4. Archaeological Records
  {
    id: 'kb-arch-tel-dan',
    sourceType: 'archaeology',
    title: 'Estela de Tel Dan e a "Casa de Davi" (Beit David)',
    content: 'Descoberta em 1993 em Tel Dan no norte de Israel, a inscrição em basalto datada do século IX a.C. em aramaico antigo contém a menção explícita à "Casa de Davi" (BYTDWD) e ao "Rei de Israel", constituindo evidência epigráfica direta da dinastia histórica fundada pelo Rei Davi fora do registro bíblico.',
    metadata: { period: 'Século IX a.C.', tags: ['arqueologia', 'casa de davi', 'tel dan', 'epigrafia'] }
  },
  {
    id: 'kb-arch-pilate-stone',
    sourceType: 'archaeology',
    title: 'A Pedra de Pilatos em Cesareia Marítima',
    content: 'Encontrada em 1961 no teatro romano de Cesareia Marítima, a inscrição monumental em latim do século I traz o nome de "Pôncio Pilatos, Prefeito da Judeia" (Pontius Pilatus, Praefectus Iudaeae), confirmando seu título administrativo oficial contemporâneo aos Evangelhos.',
    metadata: { period: 'Século I d.C.', tags: ['arqueologia', 'pilatos', 'cesareia', 'evangelhos'] }
  },
  {
    id: 'kb-arch-dead-sea-scrolls',
    sourceType: 'archaeology',
    title: 'Manuscritos do Mar Morto (Qumran)',
    content: 'Descobertos entre 1947 e 1956 nas cavernas de Qumran, os pergaminhos incluem manuscritos bíblicos hebraicos de mais de mil anos mais antigos que o Texto Massorético tradicional (como o Grande Rolo de Isaías - 1QIsª), demonstrando a extraordinária fidelidade de transmissão do texto bíblico hebraico ao longo dos séculos.',
    metadata: { period: 'Séculos III a.C. - I d.C.', tags: ['qumran', 'manuscritos do mar morto', 'isaías', 'crítica textual'] }
  },

  // 5. Theological & Typological Foundations
  {
    id: 'kb-theo-tabernacle-typology',
    sourceType: 'theology',
    title: 'Tipologia do Tabernáculo e Cumprimento Cristológico',
    content: 'O Tabernáculo no deserto (Êxodo 25-40) espelha a habitação de Deus no meio do Seu povo e antecipa a Encarnação: O Altar do Holocausto (o sacrifício vicário de Cristo), a Pia de Cobre (a purificação e lavamento regenerador), o Candelabro/Menorá (Cristo a Luz do Mundo), a Mesa dos Pães da Proposição (Cristo o Pão da Vida), o Altar de Incenso (a intercessão contínua de Cristo e as orações dos santos), e o Santo dos Santos com a Arca e o Propiciatório (a presença imediata de Deus acessada pelo véu rasgado na cruz - Hb 9-10).',
    metadata: { tags: ['tipologia', 'tabernáculo', 'hebreus', 'expiação', 'cristologia'] }
  },
  {
    id: 'kb-theo-covenant-theology',
    sourceType: 'theology',
    title: 'Alianças Bíblicas no Desdobramento da História da Redenção',
    content: 'As Alianças Divinas estruturam a revelação progressiva: 1) Aliança Adâmica (criação e promessa protoevangélica em Gn 3:15); 2) Aliança Noética (preservação da terra em Gn 9); 3) Aliança Abraâmica (promessa de descendência, terra e bênção a todas as nações em Gn 12, 15, 17); 4) Aliança Mosaica/Sinaítica (lei, santidade e sacerdócio em Êx 19-24); 5) Aliança Davídica (trono e reino eterno em 2Sm 7); 6) Nova Aliança (perdão definitivo, lei gravada no coração e Espírito Santo em Jr 31:31-34, consumada no sangue de Jesus - Lc 22:20, Hb 8).',
    metadata: { tags: ['alianças', 'pactos', 'teologia bíblica', 'história da redenção'] }
  }
];

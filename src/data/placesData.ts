import { BiblicalPlace } from '../types';

export const BIBLICAL_PLACES: BiblicalPlace[] = [
  {
    id: 'jerusalem',
    name: 'Jerusalém',
    ancientName: 'Salém / Jebus / Sião / Cidade de Davi',
    category: 'Jerusalém',
    region: 'Montanhas de Judá',
    modernLocation: 'Jerusalém, Israel / Territórios',
    coordinates: { x: 52, y: 65 },
    description: 'O epicentro espiritual, histórico e teológico da narrativa bíblica. Cidade conquistada por Davi dos jebuseus, local do Monte Moriá, dos Templos de Salomão e Herodes, da crucificação e ressurreição de Jesus Cristo e do nascimento da Igreja no Pentecostes.',
    biblicalReferences: ['Gn 14:18', '2Sm 5:6-9', '1Rs 8', 'Sl 122', 'Mt 21:1-11', 'Jo 19:16-20', 'At 2:1-4', 'Ap 21:2'],
    historicalContext: 'Situada a cerca de 750 metros de altitude entre os vales de Cedrom, Hinom e Tiropoeon, proporcionando defesa natural estratégica e acesso à fonte de Giom.',
    associatedEvents: [
      'Encontro de Abraão com Melquisedeque (Gn 14)',
      'Conquista por Davi e transferência da Arca (2Sm 5; 6)',
      'Construção e consagração do Primeiro Templo por Salomão (1Rs 6-8)',
      'Destruição por Nabucodonosor em 586 a.C. (2Rs 25)',
      'Entrada Triunfal, Última Ceia, Crucificação e Ressurreição de Jesus (Mt 21; 26-28)',
      'Descida do Espírito Santo em Pentecostes (At 2)'
    ],
    significance: 'Representa a habitação da glória de Deus na terra e a prefiguração da Nova Jerusalém celestial descendo do céu.'
  },
  {
    id: 'cafarnaum',
    name: 'Cafarnaum',
    ancientName: 'Kfar Nahum (Aldeia de Naum)',
    category: 'Galileia',
    region: 'Costa Norte do Mar da Galileia',
    modernLocation: 'Kfar Nahum, norte de Israel',
    coordinates: { x: 62, y: 32 },
    description: 'A "sua própria cidade" (Mt 9:1), onde Jesus estabeleceu o quartel-general de seu ministério terreno na Galileia após deixar Nazaré. Lar dos irmãos Pedro e André, e local de dezenas de milagres e ensinamentos.',
    biblicalReferences: ['Mt 4:13', 'Mt 8:5-13', 'Mt 9:1-8', 'Mc 1:21-28', 'Jo 6:24-59'],
    historicalContext: 'Próspera vila pesqueira e entreposto alfandegário na rota comercial internacional Via Maris, com guarnição romana de centuriões.',
    associatedEvents: [
      'Cura do servo do centurião romano (Mt 8:5-13)',
      'Cura da sogra de Pedro e multidões ao pôr do sol (Mc 1:29-34)',
      'O paralítico descido pelo telhado (Mc 2:1-12)',
      'Discurso monumental do Pão da Vida na sinagoga de basalto (Jo 6)'
    ],
    significance: 'Palco de milagres prodigiosos que demonstraram a autoridade divina do Messias sobre demônios, doenças, natureza e o pecado.'
  },
  {
    id: 'nazare',
    name: 'Nazaré',
    ancientName: 'Natsrat (do ramo / renovo "Netser")',
    category: 'Galileia',
    region: 'Baixa Galileia',
    modernLocation: 'Nazaré, Distrito Norte, Israel',
    coordinates: { x: 50, y: 35 },
    description: 'Pequena aldeia aninhada nas colinas da Galileia onde Maria recebeu a Anunciação do anjo Gabriel e onde o menino Jesus cresceu em sabedoria, estatura e graça diante de Deus e dos homens.',
    biblicalReferences: ['Mt 2:23', 'Lc 1:26-38', 'Lc 2:39-52', 'Lc 4:16-30', 'Jo 1:46'],
    historicalContext: 'No 1º século, era uma humilde aldeia de cerca de 200 a 400 habitantes, frequentemente desprezada pelos cosmopolitas ("Pode vir alguma coisa boa de Nazaré?").',
    associatedEvents: [
      'A Anunciação pelo anjo Gabriel a Maria (Lc 1:26)',
      'A infância e juventude laboriosa de Jesus como carpinteiro (tekton)',
      'A leitura profética de Isaías 61 e a rejeição de Jesus em sua sinagoga de origem (Lc 4:16-30)'
    ],
    significance: 'Cumprimento profético de que o Messias seria chamado Nazareno (associado a Isaías 11:1, o rebento de Jessé).'
  },
  {
    id: 'belem',
    name: 'Belém de Judá (Belém Efrata)',
    ancientName: 'Beit Lehem (Casa do Pão)',
    category: 'Judeia',
    region: 'Montanhas de Judá (8 km ao sul de Jerusalém)',
    modernLocation: 'Belém, Cisjordânia',
    coordinates: { x: 52, y: 68 },
    description: 'Cidade natal do rei Davi e berço predestinado onde nasceu o Messias Jesus Cristo, cumprindo com exatidão a profecia de Miqueias 5:2.',
    biblicalReferences: ['Gn 35:19', 'Rt 1:1-2', '1Sm 16:1-13', 'Mq 5:2', 'Mt 2:1-12', 'Lc 2:1-20'],
    historicalContext: 'Cercada por campos de pastagem onde os cordeiros destinados aos sacrifícios do Templo em Jerusalém eram tradicionalmente criados.',
    associatedEvents: [
      'Sepultamento da matriarca Raquel (Gn 35:19)',
      'O romance pactual de Rute e Boaz nos campos de cevada (Rute 2-4)',
      'A unção do jovem pastor Davi por Samuel (1Sm 16)',
      'O nascimento de Jesus na manjedoura e a visita dos anjos aos pastores (Lc 2)',
      'A adoração dos magos do Oriente com ouro, incenso e mirra (Mt 2)'
    ],
    significance: 'O "Pão da Vida" (Jesus) nasceu na "Casa do Pão" (Belém), unindo a linhagem davídica à salvação eterna.'
  },
  {
    id: 'mar_galileia',
    name: 'Mar da Galileia (Lago de Tiberíades / Genesaré)',
    ancientName: 'Yam Kinneret (mar em formato de harpa)',
    category: 'Galileia',
    region: 'Vale do Jordão / Norte de Israel',
    modernLocation: 'Lago Kinneret, Israel',
    coordinates: { x: 64, y: 34 },
    description: 'Lago de água doce a cerca de 210 metros abaixo do nível do mar. Cenário central de grande parte das parábolas, curas, caminhada sobre as águas e aparições pós-ressurreição de Jesus.',
    biblicalReferences: ['Mt 8:23-27', 'Mt 14:22-33', 'Mc 4:35-41', 'Lc 5:1-11', 'Jo 21:1-14'],
    historicalContext: 'Cercado por colinas íngremes que canalizam ventos repentinos, gerando tempestades violentas no lago raso.',
    associatedEvents: [
      'O chamado dos discípulos pescadores (Mt 4:18-22)',
      'Jesus acalmando a tempestade furiosa com a voz: "Aquieta-te!" (Mc 4:39)',
      'Jesus e Pedro caminhando sobre as águas agitadas (Mt 14:22-33)',
      'A pesca milagrosa dos 153 grandes peixes e restauração de Pedro (Jo 21)'
    ],
    significance: 'Simboliza a soberania de Cristo sobre as forças da criação e o chamado missionário de "pescar homens" para o Reino.'
  },
  {
    id: 'monte_sinai',
    name: 'Monte Sinai (Monte Horebe)',
    ancientName: 'Jebel Musa / Montanha de Deus',
    category: 'Êxodo e Deserto',
    region: 'Península do Sinai',
    modernLocation: 'Sul da Península do Sinai, Egito',
    coordinates: { x: 25, y: 88 },
    description: 'O monte sagrado onde Deus se revelou a Moisés na sarça ardente, concedeu os Dez Mandamentos gravados em tábuas de pedra, entregou o padrão do Tabernáculo e onde o profeta Elias ouviu a voz mansa e suave do Senhor.',
    biblicalReferences: ['Êx 3:1-12', 'Êx 19-20', 'Êx 32-34', '1Rs 19:8-18', 'Gl 4:24-25', 'Hb 12:18-24'],
    historicalContext: 'Pico granítico imponente no deserto, desprovido de vegetação densa, enfatizando a santidade e majestade inacessível de Deus.',
    associatedEvents: [
      'A teofania da sarça ardente (Êx 3)',
      'A manifestação com trovões, fumaça, relâmpagos e trombetas (Êx 19)',
      'A entrega da Torá e das Leis da Aliança (Êx 20-23)',
      'Moisés em jejum de 40 dias na presença divina (Êx 24; 34)',
      'O refúgio de Elias e o sussurro de Deus (1Rs 19)'
    ],
    significance: 'O monte da Lei e da Antiga Aliança, que contrasta com o Monte Sião da graça inabalável em Cristo (Hebreus 12:18-24).'
  },
  {
    id: 'rio_jordao',
    name: 'Rio Jordão',
    ancientName: 'Yarden (Aquele que desce)',
    category: 'Israel',
    region: 'Vale da Fenda do Jordão (da nascente no Hermom ao Mar Morto)',
    modernLocation: 'Fronteira Israel-Jordânia-Cisjordânia',
    coordinates: { x: 60, y: 55 },
    description: 'O principal rio da Terra Santa. Local da travessia milagrosa dos hebreus sob Josué para entrar em Canaã, das curas de Naamã por Eliseu e do Batismo de Jesus por João Batista.',
    biblicalReferences: ['Js 3:1-17', '2Rs 2:6-14', '2Rs 5:1-14', 'Mt 3:13-17', 'Mc 1:9-11', 'Jo 1:28'],
    historicalContext: 'Corre por uma profunda fossa tectônica, descendo desde as encostas nevadas do Monte Hermom até desembocar nas águas hiper-salinas do Mar Morto.',
    associatedEvents: [
      'Abertura milagrosa das águas na entrada da Terra Prometida (Js 3)',
      'Elias e Eliseu dividindo as águas com o manto profético (2Rs 2)',
      'A cura da lepra do general sírio Naamã após 7 mergulhos (2Rs 5)',
      'O Batismo de Jesus e a descida do Espírito Santo em forma corpórea de pomba (Mt 3)'
    ],
    significance: 'Fronteira espiritual de transição: da escravidão para a promessa, da Antiga Aliança para a unção messiânica de Cristo.'
  },
  {
    id: 'antioquia',
    name: 'Antioquia da Síria',
    ancientName: 'Antiochia ad Orontem',
    category: 'Viagens de Paulo',
    region: 'Norte da Síria / Atual Turquia',
    modernLocation: 'Antáquia (Antakya), Turquia',
    coordinates: { x: 75, y: 15 },
    description: 'A terceira maior metrópole do Império Romano e o principal berço missionário gentílico da Igreja Primitiva. Local onde os discípulos foram pela primeira vez chamados de "cristãos".',
    biblicalReferences: ['At 11:19-26', 'At 13:1-3', 'At 14:26-28', 'At 15:1-35', 'Gl 2:11-14'],
    historicalContext: 'Cidade cosmopolita e estratégica às margens do rio Orontes, com grande comunidade judaica e influência helênica.',
    associatedEvents: [
      'Primeira grande conversão em massa de gentios gregos (At 11:20-21)',
      'Barnabé e Paulo ensinando a igreja por um ano inteiro (At 11:26)',
      'Envio apostólico de Paulo e Barnabé pelo Espírito Santo (At 13:1-3)',
      'O incidente entre Paulo e Pedro sobre a comunhão à mesa com gentios (Gl 2:11-14)'
    ],
    significance: 'Centro irradiador das três grandes viagens missionárias do Apóstolo Paulo para a evangelização do mundo greco-romano.'
  }
];

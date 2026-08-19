import { TempleInfo } from '../types';

export const TEMPLE_COMPARISON: TempleInfo[] = [
  {
    id: 'templo_salomao',
    name: 'O Primeiro Templo (Templo de Salomão)',
    period: 'c. 960 a.C. – 586 a.C. (Monarquia de Judá)',
    builder: 'Rei Salomão (com planos entregues por Davi e auxílio fenício de Tiro)',
    dedicationYear: 'c. 959 a.C.',
    destructionYear: '586 a.C. (Destruído pelo rei babilônico Nabucodonosor II)',
    dimensions: '60 côvados de comprimento x 20 de largura x 30 de altura (c. 30m x 10m x 15m), com pórtico frontal de 120 côvados de altura.',
    description: 'Edificado sobre a rocha do Monte Moriá em Jerusalém. Construído com pedras lavradas na pedreira (sem som de martelo no canteiro), madeiras nobres de cedro do Líbano e cipreste, e inteiramente revestido internamente de folhas de ouro puro esculpidas com querubins, palmeiras e flores abertas.',
    keyFeatures: [
      'Duas monumentais colunas de bronze na entrada: Jaquim ("Ele estabelecerá") e Boaz ("Nela está a força")',
      'O monumental Mar de Bronze sobre doze bois de bronze para purificação sacerdotal',
      'Dez candelabros de ouro e dez mesas de ouro no Lugar Santo',
      'Dois imensos Querubins de madeira de oliveira cobertos de ouro com 10 côvados de altura no Santo dos Santos',
      'Descida gloriosa da Nuvem Shekinah que encheu o templo de tal forma que os sacerdotes não puderam ministrar (1Rs 8:10-11)'
    ],
    historicalEvents: [
      'Construção em 7 anos por mais de 180.000 trabalhadores e artesãos (1Rs 5-6)',
      'Oração e dedicação solene com fogo descendo do céu (2Cr 7:1)',
      'Saques sucessivos por Sisaque do Egito e reis invasores',
      'Purificação e reforma espiritual sob os reis Ezequias e Josias',
      'Destruição trágica e incêndio total por Nabucodonosor em 586 a.C.'
    ],
    theologicalSignificance: 'Representava a presença fixa da glória de Yahweh no coração da nação pactual e o cumprimento da promessa davídica.'
  },
  {
    id: 'segundo_templo_zorobabel',
    name: 'O Segundo Templo (Templo de Zorobabel)',
    period: '516 a.C. – 20 a.C. (Período Persa e Helenístico)',
    builder: 'Zorobabel (governador davídico) e Josué (o Sumo Sacerdote), incentivados pelos profetas Ageu e Zacarias',
    dedicationYear: '516 a.C. (exatamente 70 anos após a destruição)',
    destructionYear: 'Substituído pela suntuosa ampliação de Herodes a partir de 20 a.C.',
    dimensions: '60 côvados de altura x 60 côvados de largura (conforme decreto persa de Ciro)',
    description: 'Construído pelos judeus retornados do exílio sob escassez de recursos e feroz oposição das nações vizinhas. Ao verem seus alicerces modestos, os sacerdotes idosos que haviam conhecido o esplendor do Primeiro Templo choraram em alta voz, enquanto os jovens bradavam de júbilo.',
    keyFeatures: [
      'Estrutura arquitetônica mais humilde e sóbria que a de Salomão',
      'Ausência física da Arca da Aliança (desaparecida no cativeiro babilônico; o Santo dos Santos continha apenas a pedra fundamental / Even Shetiya)',
      'Ausência do Fogo Sagrado contínuo primordial e da manifestação visível da Shekinah',
      'Incentivo profético de Ageu: "A glória desta última casa será maior do que a da primeira" (Ag 2:9)'
    ],
    historicalEvents: [
      'Retorno inicial sob o decreto de Ciro (538 a.C.)',
      'Paralisação das obras por intrigas samaritanas durante os reinados de Cambises e Pseudo-Esmerdis',
      'Retomada poderosa com as profecias de Ageu e Zacarias sob Dario I',
      'Profanação abjeta pelo rei selêucida Antíoco IV Epifânio (167 a.C., oferecendo porco no altar)',
      'Purificação pelos Macabeus em 164 a.C. e instituição da festa de Hanuká'
    ],
    theologicalSignificance: 'Demonstrou que a fidelidade de Deus não depende de opulência material exterior e preparou o caminho para a visita do próprio Deus Encarnado.'
  },
  {
    id: 'templo_herodes',
    name: 'O Templo Reformado por Herodes o Grande',
    period: '20 a.C. – 70 d.C. (Período Romano e Era de Jesus e dos Apóstolos)',
    builder: 'Herodes o Grande (e seus sucessores ao longo de 46 anos de expansão)',
    dedicationYear: 'c. 10 a.C. (o santuário principal) / obras anexas até 64 d.C.',
    destructionYear: '70 d.C. (Incendiado e demolido pedra sobre pedra pelas legiões romanas de Tito)',
    dimensions: 'O complexo da esplanada foi expandido para cerca de 144.000 m² (o maior recinto sagrado do mundo antigo).',
    description: 'Uma das maiores maravilhas arquitetônicas da Antiguidade greco-romana. Feito com gigantescos blocos de calcário branco brilhante ("Pedra de Jerusalém") e placas frontais de ouro maciço que ao sol do meio-dia ofuscavam a visão de quem olhava do Monte das Oliveiras.',
    keyFeatures: [
      'O vasto Pátio dos Gentios aberto a todas as nações, cercado pelos imensos pórticos reais e de Salomão',
      'O muro de separação (Soreg) com avisos em grego e latim proibindo gentios de entrarem sob pena de morte',
      'O Pátio das Mulheres, Pátio de Israel e Pátio dos Sacerdotes',
      'A majestosa Porta Formosa (Nicanor) em bronze coríntio brilhante',
      'O Véu interior tecido com dezenas de fios de linho e corantes reais que se rasgou na morte de Jesus'
    ],
    historicalEvents: [
      'Apresentação do menino Jesus nos braços do profeta Simeão (Lc 2)',
      'O jovem Jesus aos 12 anos entre os mestres da Lei (Lc 2)',
      'A purificação do templo por Jesus expulsando os cambistas (Jo 2; Mt 21)',
      'A profecia de Jesus de que "não ficará pedra sobre pedra" (Mt 24:1-2)',
      'O rasgar sobrenatural do véu de alto a baixo na crucificação (Mt 27:51)',
      'Os apóstolos reunidos diariamente no Pórtico de Salomão (At 3; 5)',
      'O cerco e destruição devastadora no ano 70 d.C. pelas legiões do general romano Tito'
    ],
    theologicalSignificance: 'A glória profetizada por Ageu cumpriu-se literalmente quando Jesus Cristo — o próprio Verbo encarnado e verdadeiro Templo — entrou e ensinou em seus átrios. Hoje, o verdadeiro Templo do Espírito Santo são os crentes redimidos (1Co 6:19; Ef 2:20-22).'
  }
];

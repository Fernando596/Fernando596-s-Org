import { QuizQuestion, QuizSession } from '../types';

export const DEMO_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Qual é o tema central e primeiro livro da Bíblia que narra as origens do universo e a aliança com os patriarcas?',
    type: 'multiple_choice',
    difficulty: 'facil',
    category: 'Antigo Testamento',
    options: ['Êxodo', 'Gênesis', 'Levítico', 'Deuteronômio'],
    correctAnswer: 'Gênesis',
    explanation: 'Gênesis (Bereshit em hebraico, "No princípio") narra a criação, a queda, o dilúvio e a história de Abraão, Isaque, Jacó e José.',
    biblicalReference: 'Gn 1:1; 12:1-3',
    hint: 'Significa "origem" ou "começo".'
  },
  {
    id: 'q2',
    question: 'Quem sou eu? "Fui salvo das águas do Nilo, vi a sarça ardente no Sinai e liderei a saída de Israel do Egito após as dez pragas."',
    type: 'who_am_i',
    difficulty: 'facil',
    category: 'Personagens Bíblicos',
    options: ['Josué', 'Moisés', 'Arão', 'Gideão'],
    correctAnswer: 'Moisés',
    explanation: 'Moisés foi o grande profeta e legislador através de quem Deus tirou o povo da escravidão egípcia e entregou a Lei no Sinai.',
    biblicalReference: 'Êx 2:10; 3:1-14; Dt 34:10',
    hint: 'Meu nome significa "tirado das águas".'
  },
  {
    id: 'q3',
    question: 'Complete o versículo: "O SENHOR é o meu pastor; __________."',
    type: 'fill_in_the_blank',
    difficulty: 'facil',
    category: 'Salmos e Sabedoria',
    options: [
      'tudo posso nele',
      'nada me faltará',
      'Ele me guarda para sempre',
      'Ele me livrará do mal'
    ],
    correctAnswer: 'nada me faltará',
    explanation: 'O célebre Salmo 23:1 composto por Davi expressa a suficiência e providência amorosa de Yahweh Rohi (o Senhor meu Pastor).',
    biblicalReference: 'Sl 23:1'
  },
  {
    id: 'q4',
    question: 'Verdadeiro ou Falso: No Tabernáculo do deserto, a Arca da Aliança ficava localizada no Lugar Santo, junto com o Candelabro e a Mesa dos Pães.',
    type: 'true_false',
    difficulty: 'medio',
    category: 'Tabernáculo e Templo',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'A Arca da Aliança ficava no Santo dos Santos (Lugar Santíssimo), atrás do Véu. No Lugar Santo ficavam o Candelabro (Menorá), a Mesa dos Pães e o Altar do Incenso.',
    biblicalReference: 'Êx 26:33-35; Hb 9:2-5'
  },
  {
    id: 'q5',
    question: 'Qual profeta do Antigo Testamento registrou a monumental profecia do Servo Sofredor que "foi traspassado por causa das nossas transgressões"?',
    type: 'multiple_choice',
    difficulty: 'medio',
    category: 'Profecias Messiânicas',
    options: ['Jeremias', 'Ezequiel', 'Isaías', 'Daniel'],
    correctAnswer: 'Isaías',
    explanation: 'Isaías capítulo 53 contém a profecia mais clara e detalhada sobre o sacrifício substitutivo e expiatório de Jesus na cruz.',
    biblicalReference: 'Is 53:5; 1Pe 2:24'
  },
  {
    id: 'q6',
    question: 'Qual palavra grega utilizada pelo apóstolo João em João 3:16 define o amor sacrificial, incondicional e perfeito de Deus pela humanidade?',
    type: 'multiple_choice',
    difficulty: 'avancado',
    category: 'Línguas Originais e Teologia',
    options: ['Philos', 'Eros', 'Agape (ἠγάπησεν)', 'Storge'],
    correctAnswer: 'Agape (ἠγάπησεν)',
    explanation: 'Agape representa o amor divino desinteressado, deliberado e doador, contrastando com afeições meramente humanas ou emotivas.',
    biblicalReference: 'Jo 3:16; 1Jo 4:8-10'
  },
  {
    id: 'q7',
    question: 'Qual apóstolo era conhecido como o "doutor dos gentios" e escreveu 13 epístolas canônicas após seu encontro na estrada de Damasco?',
    type: 'who_am_i',
    difficulty: 'facil',
    category: 'Novo Testamento',
    options: ['Pedro', 'João', 'Paulo (Saulo de Tarso)', 'Tiago'],
    correctAnswer: 'Paulo (Saulo de Tarso)',
    explanation: 'Paulo foi o grande apóstolo comissionado por Cristo para proclamar a graça e a justificação pela fé entre os povos gentios.',
    biblicalReference: 'At 9:1-19; Rm 1:1; 11:13'
  },
  {
    id: 'q8',
    question: 'Qual é a referência bíblica onde encontramos: "Agora, pois, já não há nenhuma condenação para os que estão em Cristo Jesus"?',
    type: 'reference',
    difficulty: 'medio',
    category: 'Epístolas Paulinas',
    options: ['Gálatas 2:20', 'Romanos 8:1', 'Efésios 2:8', 'Filipenses 4:13'],
    correctAnswer: 'Romanos 8:1',
    explanation: 'Romanos 8:1 abre a magna declaração da segurança da justificação e da vida no poder santificador do Espírito Santo.',
    biblicalReference: 'Rm 8:1'
  }
];

export const DEMO_PRESET_QUIZZES: QuizSession[] = [
  {
    id: 'quiz-fundamentos',
    title: 'Fundamentos da Fé e Antigo Testamento',
    topic: 'História, Patriarcas e Aliança',
    difficulty: 'facil',
    questions: DEMO_QUIZ_QUESTIONS.slice(0, 4),
    score: 0,
    totalQuestions: 4,
    completed: false,
    date: '2026-08-17'
  },
  {
    id: 'quiz-messias',
    title: 'Profecias Messiânicas e Evangelhos',
    topic: 'Cristologia, Cumprimento e Teologia Bíblica',
    difficulty: 'medio',
    questions: DEMO_QUIZ_QUESTIONS.slice(4, 8),
    score: 0,
    totalQuestions: 4,
    completed: false,
    date: '2026-08-17'
  }
];

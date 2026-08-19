// /src/ai/classifier/intentClassifier.ts
// AIIntentClassifier: Intent classification, entity extraction, and complexity analysis

import {
  AIIntentCategory,
  AIStudyMode,
  AIComplexity,
  ExtractedEntities,
  IntentClassificationResult,
} from '../schemas/aiSchemas';

// Canonical Book List for Entity Extraction
const BIBLE_CANON_NAMES = [
  'Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio',
  'Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis',
  '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Ester',
  'Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cantares',
  'Isaías', 'Jeremias', 'Lamentações', 'Ezequiel', 'Daniel',
  'Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miquéias',
  'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias',
  'Mateus', 'Marcos', 'Lucas', 'João', 'Atos', 'Romanos',
  '1 Coríntios', '2 Coríntios', 'Gálatas', 'Efésios', 'Filipenses', 'Colossenses',
  '1 Tessalonicenses', '2 Tessalonicenses', '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom',
  'Hebreus', 'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas', 'Apocalipse'
];

const BIBLE_ALIASES: Record<string, string> = {
  'gen': 'Gênesis', 'genesis': 'Gênesis', 'gn': 'Gênesis',
  'exo': 'Êxodo', 'exodo': 'Êxodo', 'ex': 'Êxodo',
  'lev': 'Levítico', 'levitico': 'Levítico', 'lv': 'Levítico',
  'num': 'Números', 'numeros': 'Números', 'nm': 'Números',
  'deu': 'Deuteronômio', 'deuteronomio': 'Deuteronômio', 'dt': 'Deuteronômio',
  'jos': 'Josué', 'josue': 'Josué', 'js': 'Josué',
  'sl': 'Salmos', 'salmo': 'Salmos', 'salmos': 'Salmos', 'ps': 'Salmos',
  'pv': 'Provérbios', 'proverbios': 'Provérbios', 'pr': 'Provérbios',
  'is': 'Isaías', 'isaias': 'Isaías',
  'jr': 'Jeremias', 'jeremias': 'Jeremias',
  'dn': 'Daniel', 'daniel': 'Daniel',
  'mt': 'Mateus', 'mateus': 'Mateus', 'mat': 'Mateus',
  'mc': 'Marcos', 'marcos': 'Marcos', 'mr': 'Marcos',
  'lc': 'Lucas', 'lucas': 'Lucas', 'lu': 'Lucas',
  'jo': 'João', 'joao': 'João', 'jn': 'João',
  'at': 'Atos', 'atos': 'Atos', 'act': 'Atos',
  'rm': 'Romanos', 'romanos': 'Romanos', 'ro': 'Romanos',
  '1co': '1 Coríntios', '1 corintios': '1 Coríntios', '1cor': '1 Coríntios',
  '2co': '2 Coríntios', '2 corintios': '2 Coríntios', '2cor': '2 Coríntios',
  'gl': 'Gálatas', 'galatas': 'Gálatas', 'gal': 'Gálatas',
  'ef': 'Efésios', 'efesios': 'Efésios', 'eph': 'Efésios',
  'fp': 'Filipenses', 'filipenses': 'Filipenses', 'phil': 'Filipenses',
  'cl': 'Colossenses', 'colossenses': 'Colossenses', 'col': 'Colossenses',
  'hb': 'Hebreus', 'hebreus': 'Hebreus', 'heb': 'Hebreus',
  'tg': 'Tiago', 'tiago': 'Tiago', 'jas': 'Tiago',
  'ap': 'Apocalipse', 'apocalipse': 'Apocalipse', 'rev': 'Apocalipse'
};

export class AIIntentClassifier {
  /**
   * Fast rule-based + heuristic entity extraction and classification
   */
  public static classify(query: string, userLevel: string = 'intermediario'): IntentClassificationResult {
    const cleanQuery = query.trim();
    const lower = cleanQuery.toLowerCase();

    // 1. Extract Bible Entities (Book, Chapter, Verses)
    const entities = this.extractEntities(cleanQuery);

    // 2. Check for Direct Bible Lookup (e.g., "João 3:16" or "Salmo 23")
    const isExactReference = /^([1-3]?\s?[a-záàâãéêíóôõúç]+)\s+(\d+)(?::(\d+(?:-\d+)?))?$/i.test(cleanQuery);
    if (isExactReference && entities.book && entities.chapter) {
      return {
        intent: 'BIBLE_LOOKUP',
        confidence: 0.98,
        book: entities.book,
        chapter: entities.chapter,
        verses: entities.verses || [],
        topics: ['texto bíblico'],
        entities,
        requested_depth: 'basic',
        complexity: 'simple',
        suggested_mode: 'quick',
        needs_retrieval: true,
        needs_web: false,
        needs_tool: true,
        direct_passage_only: true,
      };
    }

    // 3. Determine Intent Categories via Heuristic Rules
    let intent: AIIntentCategory = 'GENERAL_BIBLICAL_QUESTION';
    let suggestedMode: AIStudyMode = 'quick';
    let complexity: AIComplexity = 'moderate';
    let confidence = 0.85;

    // Check specific theological domains
    if (lower.includes('roteiro') || lower.includes('youtube') || lower.includes('shorts') || lower.includes('vídeo') || lower.includes('video')) {
      intent = 'VIDEO_SCRIPT';
      suggestedMode = 'youtube';
      complexity = 'complex';
    } else if (lower.includes('sermão') || lower.includes('sermao') || lower.includes('pregação') || lower.includes('esboço')) {
      intent = 'SERMON';
      suggestedMode = 'sermon';
      complexity = 'complex';
    } else if (lower.includes('devocional') || lower.includes('oração') || lower.includes('reflexão diária')) {
      intent = 'DEVOTIONAL';
      suggestedMode = 'devotional';
      complexity = 'moderate';
    } else if (lower.includes('quiz') || lower.includes('perguntas e respostas') || lower.includes('questionário') || lower.includes('desafio')) {
      intent = 'QUIZ_GENERATION';
      suggestedMode = 'quick';
      complexity = 'moderate';
    } else if (lower.includes('exegese') || lower.includes('exegética') || lower.includes('análise textual') || lower.includes('variante textual') || lower.includes('manuscrito')) {
      intent = 'EXEGETICAL_ANALYSIS';
      suggestedMode = 'exegesis';
      complexity = 'research';
    } else if (lower.includes('grego') || lower.includes('koiné') || lower.includes('koine') || lower.includes('lema') || lower.includes('morfologia')) {
      intent = 'GREEK_ANALYSIS';
      suggestedMode = 'greek';
      complexity = 'complex';
    } else if (lower.includes('hebraico') || lower.includes('aramaico') || lower.includes('raiz') || lower.includes('strong')) {
      intent = 'HEBREW_ANALYSIS';
      suggestedMode = 'hebrew';
      complexity = 'complex';
    } else if (lower.includes('judaico') || lower.includes('segundo templo') || lower.includes('fariseu') || lower.includes('saduceu') || lower.includes('mikveh') || lower.includes('sinagoga') || lower.includes('talmude') || lower.includes('mishná')) {
      intent = 'JEWISH_CONTEXT';
      suggestedMode = 'jewish';
      complexity = 'complex';
    } else if (lower.includes('arqueologia') || lower.includes('arqueológico') || lower.includes('escavação') || lower.includes('inscrição') || lower.includes('artefato')) {
      intent = 'ARCHAEOLOGICAL_CONTEXT';
      suggestedMode = 'archaeology';
      complexity = 'complex';
    } else if (lower.includes('histórico') || lower.includes('historia') || lower.includes('império romano') || lower.includes('babilônia') || lower.includes('pérsia') || lower.includes('grécia')) {
      intent = 'HISTORICAL_CONTEXT';
      suggestedMode = 'history';
      complexity = 'moderate';
    } else if (lower.includes('símbolo') || lower.includes('simbolismo') || lower.includes('tipologia') || lower.includes('tipo de cristo') || lower.includes('tabernáculo')) {
      intent = 'SYMBOLISM';
      suggestedMode = 'theology';
      complexity = 'complex';
    } else if (lower.includes('profecia') || lower.includes('messiânica') || lower.includes('escatologia') || lower.includes('apocalíptico') || lower.includes('milênio')) {
      intent = 'PROPHECY';
      suggestedMode = 'theology';
      complexity = 'complex';
    } else if (lower.includes('estudo completo') || lower.includes('estudo detalhado') || lower.includes('estudo aprofundado') || lower.includes('estudo sobre')) {
      intent = 'THEME_STUDY';
      suggestedMode = 'study';
      complexity = 'complex';
    } else if (entities.book && entities.chapter && entities.verses && entities.verses.length > 0) {
      intent = 'VERSE_EXPLANATION';
      suggestedMode = userLevel === 'avancado' ? 'exegesis' : 'study';
      complexity = 'moderate';
    } else if (entities.book && entities.chapter) {
      intent = 'CHAPTER_EXPLANATION';
      suggestedMode = 'study';
      complexity = 'moderate';
    } else if (entities.characters && entities.characters.length > 0 && (lower.includes('quem foi') || lower.includes('vida de') || lower.includes('biografia'))) {
      intent = 'CHARACTER';
      suggestedMode = 'history';
      complexity = 'simple';
    } else if (lower.startsWith('quem foi') || lower.startsWith('o que é') || lower.startsWith('o que significa') || cleanQuery.length < 35) {
      intent = 'GENERAL_BIBLICAL_QUESTION';
      suggestedMode = 'quick';
      complexity = 'simple';
    }

    // Depth mapped from userLevel or query keywords
    let requestedDepth: 'basic' | 'intermediate' | 'advanced' | 'academic' = 'intermediate';
    if (userLevel === 'iniciante' || complexity === 'simple') requestedDepth = 'basic';
    else if (userLevel === 'avancado' || complexity === 'complex') requestedDepth = 'advanced';
    else if (userLevel === 'academico' || complexity === 'research') requestedDepth = 'academic';

    return {
      intent,
      confidence,
      book: entities.book,
      chapter: entities.chapter,
      verses: entities.verses || [],
      topics: entities.topics || [],
      entities,
      requested_depth: requestedDepth,
      complexity,
      suggested_mode: suggestedMode,
      needs_retrieval: complexity !== 'simple' || !!entities.book,
      needs_web: false,
      needs_tool: (intent as AIIntentCategory) === 'BIBLE_LOOKUP' || intent === 'QUIZ_GENERATION',
    };
  }

  /**
   * Entity extraction using regex patterns and biblical dictionaries
   */
  public static extractEntities(text: string): ExtractedEntities {
    const entities: ExtractedEntities = {
      characters: [],
      places: [],
      events: [],
      topics: [],
      theologicalConcepts: [],
      hebrewWords: [],
      greekWords: [],
      historicalPeriods: [],
    };

    // 1. Detect Book, Chapter, Verse references (e.g., "João 3:16", "Mateus 13:1-23", "1Co 13")
    const refRegex = /\b(?:([1-3]?\s?[A-Za-zÀ-ÿ]+))\s+(\d+)(?::(\d+(?:-\d+)?))?\b/g;
    let match;
    while ((match = refRegex.exec(text)) !== null) {
      const rawBook = match[1].trim().toLowerCase();
      const chapter = parseInt(match[2], 10);
      const verseStr = match[3];

      let normalizedBook: string | null = null;
      if (BIBLE_ALIASES[rawBook]) {
        normalizedBook = BIBLE_ALIASES[rawBook];
      } else {
        const found = BIBLE_CANON_NAMES.find(
          (b) => b.toLowerCase() === rawBook || b.toLowerCase().startsWith(rawBook)
        );
        if (found) normalizedBook = found;
      }

      if (normalizedBook && !isNaN(chapter)) {
        entities.book = normalizedBook;
        entities.chapter = chapter;
        if (verseStr) {
          entities.verses = [verseStr];
        }
        break; // capture the primary target reference
      }
    }

    // 2. Detect Famous Characters
    const commonCharacters = [
      'Jesus', 'Cristo', 'Moisés', 'Moises', 'Abraão', 'Abraao', 'Davi', 'Paulo', 'Pedro',
      'João', 'Elias', 'Eliseu', 'Salomão', 'Salomao', 'José', 'Jose', 'Noé', 'Noe',
      'Daniel', 'Isaías', 'Jeremias', 'Ezequiel', 'Maria', 'Marta', 'Lázaro', 'Timóteo'
    ];
    for (const char of commonCharacters) {
      const regex = new RegExp(`\\b${char}\\b`, 'i');
      if (regex.test(text)) {
        entities.characters?.push(char);
      }
    }

    // 3. Detect Places
    const commonPlaces = [
      'Jerusalém', 'Jerusalem', 'Belém', 'Belem', 'Nazaré', 'Nazare', 'Galileia',
      'Samaria', 'Babilônia', 'Babilonia', 'Egito', 'Roma', 'Antioquia', 'Corinto', 'Éfeso'
    ];
    for (const place of commonPlaces) {
      if (new RegExp(`\\b${place}\\b`, 'i').test(text)) {
        entities.places?.push(place);
      }
    }

    // 4. Detect Theological Concepts
    const concepts = [
      'Justificação', 'Graça', 'Santificação', 'Aliança', 'Expiação', 'Redenção',
      'Pacto', 'Eleição', 'Ressurreição', 'Encarnação', 'Reconciliação', 'Escatologia'
    ];
    for (const concept of concepts) {
      if (new RegExp(`\\b${concept}\\b`, 'i').test(text)) {
        entities.theologicalConcepts?.push(concept);
        entities.topics?.push(concept);
      }
    }

    // 5. Detect Hebrew / Greek key terms
    const originalTerms = [
      { term: 'Hesed', lang: 'hebrew' },
      { term: 'Shalom', lang: 'hebrew' },
      { term: 'Ruach', lang: 'hebrew' },
      { term: 'Berit', lang: 'hebrew' },
      { term: 'Elohim', lang: 'hebrew' },
      { term: 'Yahweh', lang: 'hebrew' },
      { term: 'Agapé', lang: 'greek' },
      { term: 'Agape', lang: 'greek' },
      { term: 'Logos', lang: 'greek' },
      { term: 'Metanoia', lang: 'greek' },
      { term: 'Koinonia', lang: 'greek' },
      { term: 'Charis', lang: 'greek' },
      { term: 'Pneuma', lang: 'greek' }
    ];
    for (const ot of originalTerms) {
      if (new RegExp(`\\b${ot.term}\\b`, 'i').test(text)) {
        if (ot.lang === 'hebrew') entities.hebrewWords?.push(ot.term);
        if (ot.lang === 'greek') entities.greekWords?.push(ot.term);
      }
    }

    return entities;
  }
}

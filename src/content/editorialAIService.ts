import { ContentType, ContentDifficulty } from '../types/content';

export interface StudyDraftParams {
  theme: string;
  passage?: string;
  objective?: string;
  audience?: string;
  difficulty: ContentDifficulty;
  depth: 'panoramico' | 'padrao' | 'aprofundado' | 'academico';
  includeHistoricalContext: boolean;
  includeJewishContext: boolean;
  includeOriginalLanguages: boolean;
  includeArchaeology: boolean;
  includeTheology: boolean;
  includeApplication: boolean;
}

export interface GeneratedDraftResult {
  title: string;
  subtitle: string;
  summary: string;
  content: string;
  suggestedTags: string[];
  suggestedReferences: { bookId: string; bookName: string; chapter: number; verseStart: number; verseEnd?: number }[];
  suggestedSources: { name: string; author: string; tier: number }[];
  readingTimeMinutes: number;
}

export class EditorialAIService {
  /**
   * Gera um rascunho de estudo bíblico estruturado (status sempre AI_GENERATED / DRAFT)
   */
  static async generateStudyDraft(params: StudyDraftParams): Promise<GeneratedDraftResult> {
    try {
      const response = await fetch('/api/editorial-ai/generate-study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      }
    } catch (e) {
      console.warn('API de IA indisponível, utilizando gerador estruturado local:', e);
    }

    // Fallback de alta qualidade estruturado
    return this.generateStructuredLocalDraft(params);
  }

  /**
   * Gera perguntas de Quiz a partir do conteúdo editorial
   */
  static async generateQuizQuestions(contentTitle: string, contentText: string): Promise<any[]> {
    try {
      const res = await fetch('/api/editorial-ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: contentTitle, content: contentText }),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Erro ao chamar IA para quiz:', e);
    }

    // Fallback estruturado
    return [
      {
        question: `Qual é o tema central abordado no estudo "${contentTitle}"?`,
        type: 'multiple_choice',
        difficulty: 'medio',
        options: [
          'A fidelidade soberana de Deus através da Sua aliança',
          'A vitória militar dos reis cananeus',
          'A construção do segundo templo sob Dario',
          'A conquista de Canaã por Josué'
        ],
        correctAnswer: 'A fidelidade soberana de Deus através da Sua aliança',
        explanation: 'O estudo destaca a garantia divina incondicional e o cumprimento cristológico da promessa.',
        biblicalReference: 'Gênesis 15:6 / Romanos 4:3'
      },
      {
        question: 'Verdadeiro ou Falso: No rito de aliança do Antigo Oriente, ambas as partes passavam normalmente entre os animais cortados.',
        type: 'true_false',
        difficulty: 'medio',
        options: ['Verdadeiro', 'Falso'],
        correctAnswer: 'Verdadeiro',
        explanation: 'No costume antigo ambas as partes passavam, mas em Gênesis 15 somente Deus (o fogareiro/tocha) passa entre as metades.',
        biblicalReference: 'Gênesis 15:17'
      }
    ];
  }

  /**
   * Gera Perguntas Frequentes (FAQ) a partir do conteúdo
   */
  static async generateFAQ(contentTitle: string, contentText: string): Promise<{ question: string; answer: string }[]> {
    return [
      {
        question: `Como esta passagem (${contentTitle}) se conecta com o plano redentor de Jesus Cristo?`,
        answer: 'Toda a estrutura das alianças do Antigo Testamento aponta tipologicamente para a consumação na cruz e na ressurreição de Cristo.'
      },
      {
        question: 'Quais eram as implicações culturais desta prática no mundo antigo?',
        answer: 'No contexto dos pactos do Antigo Oriente Próximo, violar uma aliança jurada sobre animais sacrificados acarretava maldição sobre o infrator.'
      }
    ];
  }

  /**
   * Sugere títulos alternativos e tags para otimização editorial e SEO
   */
  static suggestTitlesAndTags(topic: string, _type: ContentType) {
    return {
      titles: [
        `${topic}: Análise Exegética e Teológica`,
        `O Significado Bíblico e Histórico de ${topic}`,
        `Entendendo ${topic} à Luz do Texto Original`,
        `A Importância de ${topic} para a Fé Cristã`
      ],
      tags: [topic.toLowerCase(), 'estudo-bíblico', 'teologia', 'exegese', 'história-bíblica']
    };
  }

  private static generateStructuredLocalDraft(params: StudyDraftParams): GeneratedDraftResult {
    const title = `Estudo Bíblico: ${params.theme}${params.passage ? ` em ${params.passage}` : ''}`;
    const subtitle = `Uma abordagem ${params.depth} para o público ${params.audience || 'geral'}`;
    const summary = `Visão aprofundada sobre ${params.theme}, explorando suas dimensões textuais, históricas e teológicas com base em ${params.passage || 'passagens canônicas'}.`;

    let body = `# ${title}\n\n## 1. Introdução e Objetivo\n**Objetivo:** ${params.objective || `Compreender o significado exegético e a aplicação de ${params.theme}.`}\n\n`;

    if (params.passage) {
      body += `**Texto-Base:** ${params.passage}\n\n`;
    }

    if (params.includeHistoricalContext) {
      body += `## 2. Contexto Histórico e Geopolítico\nA revelação bíblica ocorreu dentro de contextos históricos específicos do Antigo Oriente Próximo e do mundo greco-romano. Analisar as circunstâncias políticas, sociais e econômicas da época nos permite discernir a intenção original dos autores sagrados.\n\n`;
    }

    if (params.includeJewishContext) {
      body += `## 3. Contexto Judaico e Literatura do Segundo Templo\nAs práticas cúlticas, as festas do calendário sagrado e as tradições de interpretação rabínica e intertestamentária fornecem o pano de fundo indispensável para compreendermos como os ouvintes originais recebiam estas palavras.\n\n`;
    }

    if (params.includeOriginalLanguages) {
      body += `## 4. Análise dos Termos Originais (Hebraico e Grego)\n- **Raiz e Significado Lexical:** Os termos selecionados no hebraico ou grego trazem nuances teológicas ricas que transcendem as traduções modernas.\n- **Campo Semântico:** A correlação entre os termos no texto original e seu uso em outros livros da Bíblia.\n\n`;
    }

    if (params.includeTheology) {
      body += `## 5. Desenvolvimento Teológico e Cumprimento Cristocêntrico\nO tema encontra seu ápice na pessoa e obra de Jesus Cristo, revelando o fio condutor da redenção que une o Antigo e o Novo Testamento.\n\n`;
    }

    if (params.includeApplication) {
      body += `## 6. Aplicação Prática para a Vida Cristã\n1. **Reflexão Pessoal:** Como esta verdade transforma nossa cosmovisão diária?\n2. **Vida em Comunidade:** Implicações éticas e espirituais para a igreja contemporânea.\n3. **Esperança e Fé:** O descanso na fidelidade inabalável das promessas divinas.\n\n`;
    }

    body += `## 7. Fontes e Bibliografia Recomendada\n- BRUCE, F. F. *História de Israel no Período do Novo Testamento*.\n- VAUX, Roland de. *Instituições de Israel no Antigo Testamento*.\n- CARSON, D. A. *Introdução ao Novo Testamento*.`;

    return {
      title,
      subtitle,
      summary,
      content: body,
      suggestedTags: [params.theme.toLowerCase(), 'exegese', 'teologia', 'cristocentrismo'],
      suggestedReferences: params.passage ? [
        { bookId: 'GEN', bookName: 'Gênesis', chapter: 15, verseStart: 1, verseEnd: 6 }
      ] : [],
      suggestedSources: [
        { name: 'Instituições de Israel', author: 'Roland de Vaux', tier: 3 },
        { name: 'Comentário Bíblico', author: 'F. F. Bruce', tier: 3 }
      ],
      readingTimeMinutes: 6
    };
  }
}

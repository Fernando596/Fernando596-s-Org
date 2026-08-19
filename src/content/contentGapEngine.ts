import { ContentGap } from '../types/content';

const GAPS_STORAGE_KEY = 'biblia_cms_content_gaps';

const INITIAL_GAPS: ContentGap[] = [
  {
    id: 'gap-1',
    queryTerm: 'Arqueologia e o Palácio de Davi em Jerusalém',
    searchCount: 42,
    failureCount: 18,
    category: 'História & Arqueologia',
    topicSuggestion: 'As Descobertas Arqueológicas da Cidade de Davi: Ophel e Estrutura Escalonada de Pedra',
    priority: 'alta',
    status: 'open',
    suggestedOutline: {
      keyThemes: ['Eilat Mazar', 'Estrutura de Pedra', 'Século X a.C.', 'Debate Minimalista vs Maximalista'],
      targetAudience: 'Estudantes e Pastores'
    },
    createdAt: '2026-03-01T12:00:00Z',
    updatedAt: '2026-03-01T12:00:00Z'
  },
  {
    id: 'gap-2',
    queryTerm: 'Significado de Metanoia vs Penitência',
    searchCount: 35,
    failureCount: 12,
    category: 'Linguística & Teologia',
    topicSuggestion: 'Metanoia no Grego do Novo Testamento: Mudança de Mente e Conversão Autêntica',
    priority: 'alta',
    status: 'open',
    suggestedOutline: {
      keyThemes: ['Léxico Strong G3341', 'João Batista', 'Jesus na Galileia', 'Vulgata Latina vs Grego'],
      targetAudience: 'Geral'
    },
    createdAt: '2026-03-03T09:00:00Z',
    updatedAt: '2026-03-03T09:00:00Z'
  },
  {
    id: 'gap-3',
    queryTerm: 'O Significado do Yom Kippur para a Igreja',
    searchCount: 28,
    failureCount: 8,
    category: 'Contexto Judaico & Festas',
    topicSuggestion: 'Yom Kippur e a Epístola aos Hebreus: O Sumo Sacerdote Perfeito e o Sangue da Aliança',
    priority: 'media',
    status: 'open',
    suggestedOutline: {
      keyThemes: ['Levítico 16', 'Bode Emissário', 'Santo dos Santos', 'Hebreus 9 e 10'],
      targetAudience: 'Geral'
    },
    createdAt: '2026-03-05T15:00:00Z',
    updatedAt: '2026-03-05T15:00:00Z'
  }
];

export class ContentGapEngine {
  private static getStoredGaps(): ContentGap[] {
    try {
      const data = localStorage.getItem(GAPS_STORAGE_KEY);
      if (!data) return INITIAL_GAPS;
      return JSON.parse(data);
    } catch {
      return INITIAL_GAPS;
    }
  }

  private static setStoredGaps(gaps: ContentGap[]): void {
    try {
      localStorage.setItem(GAPS_STORAGE_KEY, JSON.stringify(gaps));
    } catch (e) {
      console.warn('Erro ao salvar gaps no localStorage:', e);
    }
  }

  static getGaps(): ContentGap[] {
    return this.getStoredGaps();
  }

  static logSearchQuery(query: string, resultCount: number): void {
    if (resultCount > 1 || !query || query.trim().length < 4) return;

    const gaps = this.getStoredGaps();
    const clean = query.trim().toLowerCase();
    const existing = gaps.find(g => g.queryTerm.toLowerCase() === clean);

    if (existing) {
      existing.searchCount += 1;
      existing.failureCount += 1;
      existing.updatedAt = new Date().toISOString();
    } else {
      const newGap: ContentGap = {
        id: `gap-${Date.now()}`,
        queryTerm: query.trim(),
        searchCount: 1,
        failureCount: 1,
        category: 'Geral',
        topicSuggestion: `Estudo Temático: ${query.trim()}`,
        priority: 'media',
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      gaps.unshift(newGap);
    }

    this.setStoredGaps(gaps.slice(0, 50));
  }

  static resolveGap(gapId: string): void {
    const gaps = this.getStoredGaps();
    const item = gaps.find(g => g.id === gapId);
    if (item) {
      item.status = 'resolved';
      item.updatedAt = new Date().toISOString();
      this.setStoredGaps(gaps);
    }
  }
}

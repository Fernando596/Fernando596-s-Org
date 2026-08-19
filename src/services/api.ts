import { GeneratedStudy, StudyFormat, StudyLevel } from '../types';

export interface ChatResponse {
  reply: string;
  level?: StudyLevel;
  references?: string[];
  suggestedActions?: string[];
}

export interface ActionResponse {
  result: string;
  actionType: string;
}

export interface QuizApiResponse {
  title: string;
  topic: string;
  difficulty: string;
  questions: any[];
}

export const ApiService = {
  // Check health and Gemini key availability
  checkHealth: async (): Promise<{ status: string; hasGeminiKey: boolean }> => {
    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error('Health check failed');
      return await res.json();
    } catch (e) {
      console.warn('API health check error:', e);
      return { status: 'fallback', hasGeminiKey: false };
    }
  },

  // Send message to Biblical AI
  sendChatMessage: async (
    message: string,
    level: StudyLevel = 'intermediario',
    context: string = '',
    history: { role: string; content: string }[] = []
  ): Promise<ChatResponse> => {
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, level, context, history }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erro ao consultar IA Bíblica');
      }

      return await res.json();
    } catch (error: any) {
      console.error('Chat API Error:', error);
      throw error;
    }
  },

  // Generate structured biblical study
  generateStudy: async (params: {
    theme: string;
    book?: string;
    chapter?: number | string;
    level: StudyLevel;
    format: StudyFormat;
    depth?: string;
    objective?: string;
    audience?: string;
  }): Promise<GeneratedStudy> => {
    try {
      const res = await fetch('/api/ai/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erro ao gerar estudo bíblico');
      }

      return await res.json();
    } catch (error: any) {
      console.error('Study API Error:', error);
      throw error;
    }
  },

  // Perform specialized biblical action (deep dive, historical context, greek/hebrew, etc.)
  executeAction: async (
    actionType:
      | 'deep_dive'
      | 'historical_context'
      | 'jewish_context'
      | 'greek_hebrew'
      | 'sermon_outline'
      | 'script'
      | 'quiz',
    sourceContent: string,
    reference: string = '',
    level: StudyLevel = 'intermediario'
  ): Promise<ActionResponse> => {
    try {
      const res = await fetch('/api/ai/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType, sourceContent, reference, level }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erro ao executar ação');
      }

      return await res.json();
    } catch (error: any) {
      console.error('Action API Error:', error);
      throw error;
    }
  },

  // Generate AI quiz
  generateQuiz: async (topic: string, difficulty: string = 'medio', count: number = 4): Promise<QuizApiResponse> => {
    try {
      const res = await fetch('/api/ai/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, difficulty, count }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erro ao gerar quiz com IA');
      }

      return await res.json();
    } catch (error: any) {
      console.error('Quiz API Error:', error);
      throw error;
    }
  },

  // 5. Query Full 16-Step Biblical AI Engine (Structured Output)
  askAIEngine: async (params: {
    query: string;
    userId?: string;
    userPlan?: 'FREE' | 'PREMIUM';
    userLevel?: StudyLevel;
    modeOverride?: string;
    conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
  }) => {
    try {
      const res = await fetch('/api/ai/engine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Erro ao consultar o Motor de IA Bíblica');
      }

      return await res.json();
    } catch (error: any) {
      console.error('AI Engine Error:', error);
      throw error;
    }
  },

  // 6. Fast Intent Classification & Entity Extraction
  classifyQuery: async (query: string, userLevel: StudyLevel = 'intermediario') => {
    try {
      const res = await fetch('/api/ai/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, userLevel }),
      });
      return await res.json();
    } catch (error: any) {
      console.warn('Classify API Error:', error);
      return null;
    }
  },

  // 7. Observability Analytics
  getAIAnalytics: async () => {
    try {
      const res = await fetch('/api/ai/analytics');
      if (!res.ok) throw new Error('Falha ao carregar métricas');
      return await res.json();
    } catch (e) {
      console.warn('Analytics Error:', e);
      return null;
    }
  },

  // 8. Base de Conhecimento: Busca Híbrida
  searchKnowledge: async (params: {
    query: string;
    entityType?: string;
    sourceTierMax?: number;
    period?: string;
    limit?: number;
    threshold?: number;
  }) => {
    try {
      const res = await fetch('/api/knowledge/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (!res.ok) throw new Error('Falha na busca híbrida');
      return await res.json();
    } catch (e) {
      console.warn('Knowledge Search Error:', e);
      return { count: 0, results: [] };
    }
  },

  // 9. Personagens Bíblicos
  getKnowledgeCharacters: async (search?: string, role?: string) => {
    try {
      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (role) queryParams.append('role', role);
      const res = await fetch(`/api/knowledge/characters?${queryParams.toString()}`);
      if (!res.ok) throw new Error('Falha ao obter personagens');
      return await res.json();
    } catch (e) {
      console.warn('Get Characters Error:', e);
      return [];
    }
  },

  getKnowledgeCharacterById: async (id: string) => {
    try {
      const res = await fetch(`/api/knowledge/characters/${id}`);
      if (!res.ok) throw new Error('Personagem não encontrado');
      return await res.json();
    } catch (e) {
      console.warn('Get Character Error:', e);
      return null;
    }
  },

  // 10. Lugares Bíblicos
  getKnowledgePlaces: async (search?: string, type?: string) => {
    try {
      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (type) queryParams.append('type', type);
      const res = await fetch(`/api/knowledge/places?${queryParams.toString()}`);
      if (!res.ok) throw new Error('Falha ao obter lugares');
      return await res.json();
    } catch (e) {
      console.warn('Get Places Error:', e);
      return [];
    }
  },

  getKnowledgePlaceById: async (id: string) => {
    try {
      const res = await fetch(`/api/knowledge/places/${id}`);
      if (!res.ok) throw new Error('Lugar não encontrado');
      return await res.json();
    } catch (e) {
      console.warn('Get Place Error:', e);
      return null;
    }
  },

  // 11. Períodos e Linha do Tempo
  getKnowledgePeriods: async () => {
    try {
      const res = await fetch('/api/knowledge/periods');
      if (!res.ok) throw new Error('Falha ao obter períodos');
      return await res.json();
    } catch (e) {
      console.warn('Get Periods Error:', e);
      return [];
    }
  },

  // 12. Grupos Religiosos & Contexto Judaico
  getKnowledgeGroups: async () => {
    try {
      const res = await fetch('/api/knowledge/groups');
      if (!res.ok) throw new Error('Falha ao obter grupos');
      return await res.json();
    } catch (e) {
      console.warn('Get Groups Error:', e);
      return [];
    }
  },

  // 13. Festas Bíblicas
  getKnowledgeFestivals: async () => {
    try {
      const res = await fetch('/api/knowledge/festivals');
      if (!res.ok) throw new Error('Falha ao obter festas');
      return await res.json();
    } catch (e) {
      console.warn('Get Festivals Error:', e);
      return [];
    }
  },

  // 14. Conceitos Teológicos
  getKnowledgeTheology: async () => {
    try {
      const res = await fetch('/api/knowledge/theology');
      if (!res.ok) throw new Error('Falha ao obter conceitos');
      return await res.json();
    } catch (e) {
      console.warn('Get Theology Error:', e);
      return [];
    }
  },

  // 15. Léxico Hebraico e Grego
  getKnowledgeLexicon: async (language?: 'hebrew' | 'greek') => {
    try {
      const queryParams = language ? `?language=${language}` : '';
      const res = await fetch(`/api/knowledge/lexicon${queryParams}`);
      if (!res.ok) throw new Error('Falha ao obter léxico');
      return await res.json();
    } catch (e) {
      console.warn('Get Lexicon Error:', e);
      return [];
    }
  },

  // 16. Grafo de Conhecimento
  getKnowledgeGraph: async (type: string, id: string) => {
    try {
      const res = await fetch(`/api/knowledge/graph/${type}/${id}`);
      if (!res.ok) throw new Error('Falha ao obter grafo');
      return await res.json();
    } catch (e) {
      console.warn('Get Graph Error:', e);
      return null;
    }
  },
};


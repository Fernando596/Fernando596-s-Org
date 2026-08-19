import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { AIOrchestrator } from './src/ai/orchestrator/aiOrchestrator';
import { TokenUsageService } from './src/ai/usage/tokenUsageService';
import { AIIntentClassifier } from './src/ai/classifier/intentClassifier';
import { RAGEngine } from './src/ai/retrieval/ragEngine';
import { KnowledgeService } from './src/knowledge/knowledgeService';
import { KnowledgeGraphService } from './src/knowledge/knowledgeGraph';
import { SafetyService } from './src/ai/validators/safetyValidator';
import { sharedRateLimiter } from './server/redisRateLimiter';
import { requireAuth, AuthenticatedRequest } from './server/authMiddleware';
import { ServerQuotaService } from './server/quotaService';
import { AI_CONFIG } from './src/ai/config/aiConfig';

dotenv.config();

const PORT = 3000;

// Rate limit middleware with Redis / Shared Store counter with strict IP extraction
async function rateLimitMiddleware(req: Request, res: Response, next: () => void) {
  // Correctly extract client IP from X-Forwarded-For (take the first leftmost untrusted IP)
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : (Array.isArray(forwarded) ? forwarded[0] : null);
  const clientIp = rawIp || req.socket.remoteAddress || 'unknown-client';
  const result = await sharedRateLimiter.checkAndIncrement(clientIp, 20, 60000);

  if (!result.allowed) {
    const retryAfter = Math.ceil((result.resetTime - Date.now()) / 1000);
    res.status(429).json({
      error: 'Você atingiu temporariamente o limite técnico de utilização por minuto (Rate Limit). Tente novamente em alguns segundos.',
      retryAfterSeconds: Math.max(1, retryAfter),
    });
    return;
  }
  next();
}

// Server-Side Quota Middleware with FAIL-CLOSED Policy
async function serverQuotaMiddleware(req: AuthenticatedRequest, res: Response, next: () => void) {
  const userId = req.user?.id || 'anonymous';
  const quotaResult = await ServerQuotaService.checkAndConsumeQuota(userId);

  if (!quotaResult.allowed) {
    res.status(quotaResult.isFailClosed ? 503 : 403).json({
      error: 'Limite de Quota de IA',
      message: quotaResult.reason || 'Sua quota de requisições de IA foi excedida.',
      remaining: quotaResult.remaining,
      limit: quotaResult.limit,
    });
    return;
  }

  next();
}

function promptSafetyMiddleware(req: Request, res: Response, next: () => void) {
  const query = req.body?.message || req.body?.theme || req.body?.query || req.body?.prompt;
  if (typeof query === 'string' && query.length > 0) {
    const safety = SafetyService.checkSafety(query);
    if (!safety.isAllowed) {
      res.status(400).json({
        error: safety.blockReason || 'Consulta rejeitada pelos filtros de segurança.',
        riskLevel: safety.riskLevel,
      });
      return;
    }
  }
  next();
}

// Lazy initialization for GoogleGenAI
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY not found in environment. Server will use internal RAG and verified knowledge base fallbacks.');
      return null;
    }
    geminiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Helper to call Gemini securely from the server
async function callGemini(prompt: string, systemInstruction: string, model: string = 'gemini-2.5-flash'): Promise<string> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY não configurada no servidor.');
  }

  const response = await ai.models.generateContent({
    model: model || 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.25,
    },
  });

  return response.text || '';
}

const SYSTEM_INSTRUCTION_BASE = `
Você é a inteligência artificial especialista da plataforma "BÍBLIA INTERATIVA IA".
Seus papéis simultâneos:
1. Especialista em estudos bíblicos, exegese, teologia bíblica e sistemática.
2. Historiador do Antigo Oriente Próximo, Período do Segundo Templo e Império Greco-Romano.
3. Hebraísta e helenista (conhecimento preciso de Hebraico Bíblico, Aramaico e Grego Koiné).
4. Pedagogo cristão respeitoso, claro, didático e equilibrado.

DIRETRIZES FUNDAMENTAIS DE RIGOR E HONESTIDADE ACADÊMICA:
- Trate o texto bíblico como fonte primária. Referência principal em português: Nova Almeida Atualizada (NAA) ou texto receptor.
- NUNCA invente versículos, citações bíblicas, dados arqueológicos ou palavras hebraicas/gregas falsas.
- NÃO apresente especulações ou hipóteses teológicas como fatos consumados quando houver controvérsia acadêmica.
- Quando houver diferentes interpretações eclesiásticas ou acadêmicas (ex.: escatologia, autoria de certos livros, batismo, etc.), apresente:
  1. A interpretação principal/clássica;
  2. As interpretações alternativas relevantes com respeito;
  3. A distinção clara entre o texto bíblico em si e as interpretações posteriores.
- Mantenha linguagem nobre, respeitosa, erudita porém acessível.

ESTRUTURA DE NÍVEIS:
- "iniciante": Didático, linguagem simples, analogias claras, foco na aplicação prática e entendimento imediato.
- "intermediario": Aprofunda contexto histórico e literário, conexões temáticas e referências cruzadas.
- "avancado": Exegese minuciosa, análise textual, teologia bíblica e implicações hermenêuticas.
- "academico": Inclui termos originais transliterados e seus significados lexicais no Hebraico/Grego, variantes textuais quando relevantes, debate historiográfico e referências a fontes primárias.
`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // --- GLOBAL SECURITY, AUTH, QUOTA & RATE LIMITING MIDDLEWARES FOR AI ENDPOINTS ---
  // Endpoints that require authentication and server-side quota verification
  app.use(
    '/api/ai',
    rateLimitMiddleware,
    requireAuth as express.RequestHandler,
    serverQuotaMiddleware as express.RequestHandler,
    promptSafetyMiddleware
  );
  app.use(
    '/api/editorial-ai',
    rateLimitMiddleware,
    requireAuth as express.RequestHandler,
    promptSafetyMiddleware
  );

  // --- API ROUTES ---

  // Public Health check (Clean & minimal)
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
    });
  });

  // Private readiness probe for orchestration health checks
  app.get('/api/health/ready', (req: Request, res: Response) => {
    res.json({
      status: 'ready',
      timestamp: new Date().toISOString(),
    });
  });

  // 1. CHAT BÍBLICO INTERATIVO
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    try {
      const { message, level = 'intermediario', history = [], context = '' } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Mensagem é obrigatória' });
        return;
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback response if API key is not yet set
        const fallbackResponse = `**Resposta de Demonstração (Bíblia Interativa IA):**\n\nSobre sua pergunta: *"${message}"*\n\n1. **Contexto Bíblico Central:** O tema abordado está profundamente enraizado nas Escrituras Sagradas.\n2. **Texto Relacionado:** Consulte passagens fundamentais como Salmos 119:105, João 14:6 e Romanos 8:28.\n3. **Aplicação Prática:** Aprofunde sua meditação diária permitindo que a Palavra ilumine suas decisões práticas.\n\n*(Configure sua chave GEMINI_API_KEY no painel de Secrets para respostas exegéticas e personalizadas em tempo real via Gemini 3.7 Flash).*`;
        
        res.json({
          reply: fallbackResponse,
          level,
          references: ['Jo 14:6', 'Sl 119:105', 'Rm 8:28'],
          suggestedActions: [
            'Ver contexto histórico',
            'Ver contexto judaico',
            'Analisar grego/hebraico',
            'Transformar em estudo bíblico',
            'Criar quiz sobre este tema'
          ]
        });
        return;
      }

      const prompt = `
O usuário enviou uma pergunta no nível "${level}":
"${message}"

${context ? `Contexto adicional da leitura atual do usuário: ${context}` : ''}

Por favor, responda com riqueza e precisão estruturada.
Estruture a resposta contendo:
1. Resposta Direta e Objetiva
2. Contexto do Texto Bíblico Relacionado (com referências de Livro, Capítulo e Versículo)
3. Contexto Histórico-Cultural e/ou Judaico
4. Exegese e Significado dos Termos (mencione termos hebraicos/gregos pertinentes com transliteração se o nível for intermediário/avançado/acadêmico)
5. Distinção de interpretações teológicas se houver debate
6. Aplicação Prática para a Vida Cristã
7. Referências Cruzadas para Leitura Complementar

Mantenha a resposta agradável, com títulos e marcadores em Markdown para facilitar a leitura.
`;

      const response = await ai.models.generateContent({
        model: AI_CONFIG.defaultModel,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BASE,
          temperature: 0.4,
        },
      });

      const rawReplyText = response.text || 'Não foi possível obter uma resposta no momento.';
      const replyText = SafetyService.validateAndSanitizeOutput(rawReplyText);

      // Extract biblical references heuristically or return standard suggested actions
      res.json({
        reply: replyText,
        level,
        suggestedActions: [
          'Aprofundar exegese',
          'Ver contexto histórico detalhado',
          'Ver contexto judaico',
          'Analisar palavras originais',
          'Transformar em estudo completo',
          'Gerar roteiro de pregação',
          'Criar quiz deste tema'
        ],
        timestamp: new Date().toISOString(),
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      console.error('Error in /api/ai/chat:', errorMessage);
      res.status(500).json({
        error: 'Erro ao processar consulta de IA',
        details: errorMessage,
      });
    }
  });

  // 2. GERADOR COMPLETO DE ESTUDO BÍBLICO
  app.post('/api/ai/study', async (req: Request, res: Response) => {
    try {
      const {
        theme,
        book = '',
        chapter = '',
        level = 'intermediario',
        format = 'pessoal',
        depth = 'completo',
        objective = '',
        audience = 'geral',
      } = req.body;

      if (!theme && !book) {
        res.status(400).json({ error: 'Tema ou Livro Bíblico é obrigatório para gerar estudo' });
        return;
      }

      const ai = getGeminiClient();

      if (!ai) {
        // High quality fallback study structure
        const studyId = `study-${Date.now()}`;
        res.json({
          id: studyId,
          title: `Estudo Bíblico: ${theme || `${book} ${chapter}`}`,
          theme: theme || `${book} ${chapter}`,
          book,
          chapter: chapter ? Number(chapter) : undefined,
          level,
          format,
          depth,
          objective: objective || 'Aprofundamento na Palavra e crescimento espiritual',
          audience,
          createdAt: new Date().toISOString(),
          content: {
            title: `Estudo Bíblico: ${theme || `${book} ${chapter}`}`,
            objective: objective || 'Compreender os fundamentos bíblicos e aplicar a verdade ao dia a dia.',
            baseText: book ? `${book} ${chapter || 1}` : 'Passagens Bíblicas Fundamentais',
            introduction: `Este estudo bíblico examina as riquezas e verdades eternas de Deus sobre o tema "${theme || book}", estruturado no formato de ${format}.`,
            historicalContext: 'Contexto do Antigo/Novo Testamento evidenciando a ação contínua de Deus na história humana.',
            geographicalContext: 'Regiões da Terra Santa e do Mediterrâneo antigo onde os eventos se desenrolaram.',
            politicalContext: 'Tensões e impérios da época demonstrando a soberania de Deus sobre os reinos da terra.',
            socialContext: 'Costumes, vida familiar e desafios da comunidade de fé nos tempos bíblicos.',
            jewishContext: 'Tradições da aliança, sinagoga, festas bíblicas e esperança messiânica.',
            literaryContext: 'Gênero literário do texto-base e sua função na Revelação bíblica progressiva.',
            textAnalysis: 'Análise detalhada versículo a versículo destacando o fluxo do pensamento sagrado.',
            exegesis: 'Significados profundos das palavras à luz de sua intenção original.',
            keywords: ['Graça', 'Fé', 'Aliança', 'Redenção', 'Santidade'],
            originalLanguages: 'Termos fundamentais em Hebraico/Grego com forte significado teológico.',
            symbolism: 'Tipologia e símbolos que apontam para a pessoa e obra consumada de Cristo Jesus.',
            theology: 'Doutrina de Deus, Cristo, Espírito Santo e Salvação evidenciada na passagem.',
            crossReferences: ['Sl 119:105', 'Jo 3:16', 'Rm 8:28', '2Tm 3:16-17', 'Hb 4:12'],
            practicalApplications: [
              'Cultivar a comunhão diária com Deus através da oração e meditação.',
              'Viver com integridade e amor prático no relacionamento com o próximo.',
              'Descansar na soberania e fidelidade inabalável das promessas divinas.'
            ],
            reflectionQuestions: [
              'O que este texto revela sobre o caráter santo e amoroso de Deus?',
              'Que atitudes ou pensamentos precisam ser ajustados à luz desta verdade?',
              'Como posso compartilhar este aprendizado com minha família e comunidade?'
            ],
            conclusion: 'A Palavra de Deus permanece para sempre, transformando vidas e conduzindo à maturidade espiritual.',
            summary: `Síntese prática e devocional sobre ${theme || book}.`
          }
        });
        return;
      }

      const prompt = `
Gere um estudo bíblico completo e exegético com os seguintes parâmetros:
- Tema: ${theme || 'Não especificado'}
- Livro: ${book || 'Geral'}
- Capítulo: ${chapter || 'Geral'}
- Nível de Estudo: ${level} (iniciante, intermediario, avancado ou academico)
- Formato: ${format} (estudo pessoal, aula, pregação, devocional, roteiro para vídeo, estudo para grupo, escola bíblica)
- Profundidade: ${depth}
- Objetivo do Estudo: ${objective || 'Edificação espiritual e compreensão bíblica sólida'}
- Público-alvo: ${audience || 'Igreja / Cristãos'}

Retorne OBRIGATORIAMENTE um objeto JSON estrito com o seguinte esquema:
{
  "title": "Título Nobre e Inspirador do Estudo",
  "objective": "Objetivo pedagógico e espiritual",
  "baseText": "Texto bíblico base (ex: Romanos 8:1-17)",
  "introduction": "Introdução cativante que contextualiza o tema",
  "historicalContext": "Contexto histórico preciso da época",
  "geographicalContext": "Geografia bíblica dos locais envolvidos",
  "politicalContext": "Contexto político dos impérios/governantes da época",
  "socialContext": "Contexto social e cultural da época",
  "jewishContext": "Contexto judaico, costumes e alianças",
  "literaryContext": "Gênero literário e estrutura do livro",
  "textAnalysis": "Análise textual expositiva e detalhada",
  "exegesis": "Exegese teológica dos pontos centrais",
  "keywords": ["palavra1", "palavra2", "palavra3"],
  "originalLanguages": "Palavras chaves em Hebraico/Grego transliteradas com significados",
  "symbolism": "Simbolismo e tipologia cristológica",
  "theology": "Teologia bíblica central",
  "crossReferences": ["Ref 1", "Ref 2", "Ref 3"],
  "practicalApplications": ["Aplicação prática 1", "Aplicação prática 2", "Aplicação prática 3"],
  "reflectionQuestions": ["Pergunta para reflexão 1", "Pergunta 2", "Pergunta 3"],
  "conclusion": "Conclusão edificante e inspiradora",
  "summary": "Resumo executivo de 2 parágrafos"
}
`;

      const response = await ai.models.generateContent({
        model: AI_CONFIG.defaultModel,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BASE,
          responseMimeType: 'application/json',
          temperature: 0.3,
        },
      });

      let parsedContent;
      try {
        parsedContent = JSON.parse(response.text || '{}');
      } catch (parseErr) {
        console.error('Failed to parse JSON study output:', parseErr);
        parsedContent = {
          title: `Estudo sobre ${theme || book}`,
          summary: response.text || 'Estudo gerado com sucesso.',
          introduction: response.text || '',
          objective: objective || 'Crescimento bíblico',
          baseText: `${book} ${chapter}`,
          historicalContext: '',
          textAnalysis: '',
          exegesis: '',
          keywords: ['Fé', 'Graça'],
          theology: '',
          crossReferences: [],
          practicalApplications: ['Meditar na Palavra', 'Praticar o amor cristão'],
          reflectionQuestions: ['Como aplicar esta verdade hoje?'],
          conclusion: 'Amém.'
        };
      }

      res.json({
        id: `study-${Date.now()}`,
        title: parsedContent.title || `Estudo sobre ${theme || book}`,
        theme: theme || `${book} ${chapter}`,
        book,
        chapter: chapter ? Number(chapter) : undefined,
        level,
        format,
        depth,
        objective: objective || parsedContent.objective,
        audience,
        createdAt: new Date().toISOString(),
        content: parsedContent,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      console.error('Error in /api/ai/study:', errorMessage);
      res.status(500).json({
        error: 'Erro ao gerar estudo bíblico',
        details: errorMessage,
      });
    }
  });

  // 3. AÇÕES RÁPIDAS DE IA (Aprofundar, Contexto Histórico, Contexto Judaico, Grego/Hebraico, Roteiro, Quiz)
  app.post('/api/ai/action', async (req: Request, res: Response) => {
    try {
      const { actionType, sourceContent, reference = '', level = 'intermediario' } = req.body;

      const ai = getGeminiClient();

      let actionPrompt = '';
      switch (actionType) {
        case 'deep_dive':
          actionPrompt = `Aprofunde com exegese rigorosa a seguinte passagem/conteúdo:\n"${sourceContent}"\nReferência: ${reference}. Nível: ${level}. Forneça conexões doutrinárias e detalhes exegéticos avançados.`;
          break;
        case 'historical_context':
          actionPrompt = `Apresente um panorama histórico detalhado sobre o contexto de:\n"${sourceContent}" (${reference}). Mencione período, império dominante, governantes, cultura e acontecimentos contemporâneos comprovados.`;
          break;
        case 'jewish_context':
          actionPrompt = `Explique detalhadamente o contexto judaico de:\n"${sourceContent}" (${reference}). Mencione costumes do Segundo Templo, tradições da Torá, festas bíblicas, sinagoga, hermenêutica rabínica da época e visão messiânica.`;
          break;
        case 'greek_hebrew':
          actionPrompt = `Analise minuciosamente os termos nos idiomas originais (Hebraico Bíblico / Aramaico ou Grego Koiné) relativos a:\n"${sourceContent}" (${reference}). Apresente a raiz lexical, transliteração, número de Strong se aplicável, nuances de significado e impacto na interpretação.`;
          break;
        case 'sermon_outline':
          actionPrompt = `Transforme o seguinte texto bíblico/conteúdo em um Esboço de Pregação Expositiva:\n"${sourceContent}" (${reference}). Estruture com Título Impactante, Tema Central, Texto Base, Introdução com Ilustração, 3 Pontos Principais com Explanação + Ilustração + Aplicação, e Conclusão com Apelo pastoral.`;
          break;
        case 'script':
          actionPrompt = `Transforme este conteúdo bíblico em um Roteiro Dinâmico para Vídeo / Podcast de 3 a 5 minutos:\n"${sourceContent}" (${reference}). Inclua Gancho Inicial (Hook), Desenvolvimento Didático com recursos visuais sugeridos, Conexão Pessoal e Chamada para Ação (CTA).`;
          break;
        default:
          actionPrompt = `Explique detalhadamente: "${sourceContent}" (${reference}).`;
      }

      if (!ai) {
        res.json({
          result: `**Ação: ${actionType.toUpperCase()}**\n\nReferência: ${reference || 'Texto Bíblico'}\n\nEste recurso aprofunda os aspectos de exegese, contexto e aplicação. *(Configure GEMINI_API_KEY no painel de Secrets para geração sob demanda em tempo real).*`,
          actionType,
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: AI_CONFIG.defaultModel,
        contents: actionPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BASE,
          temperature: 0.3,
        },
      });

      res.json({
        result: response.text || 'Processamento concluído.',
        actionType,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      console.error('Error in /api/ai/action:', errorMessage);
      res.status(500).json({ error: 'Erro ao executar ação de IA', details: errorMessage });
    }
  });

  // 4. GERADOR DE QUIZZES PERSONALIZADOS COM IA
  app.post('/api/ai/quiz', async (req: Request, res: Response) => {
    try {
      const { topic = 'Bíblia Geral', difficulty = 'medio', count = 4 } = req.body;

      const ai = getGeminiClient();

      if (!ai) {
        res.json({
          title: `Quiz sobre ${topic}`,
          topic,
          difficulty,
          questions: [
            {
              id: `q-gen-1`,
              question: `Qual é o tema principal relacionado a ${topic}?`,
              type: 'multiple_choice',
              difficulty,
              category: topic,
              options: ['Fidelidade à Aliança de Deus', 'Monarquia de Israel', 'Peregrinação no Deserto', 'Conquista de Jericó'],
              correctAnswer: 'Fidelidade à Aliança de Deus',
              explanation: 'A fidelidade de Deus e Seu chamado ao povo permeiam toda a Escritura Sagrada.',
              biblicalReference: 'Sl 119:90; 2Tm 2:13'
            }
          ]
        });
        return;
      }

      const prompt = `
Gere ${count} perguntas de Quiz Bíblico sobre o tema "${topic}" com nível de dificuldade "${difficulty}".
Inclua diversidade de tipos: 'multiple_choice', 'true_false', 'fill_in_the_blank', 'who_am_i', 'reference'.

Retorne OBRIGATORIAMENTE um array JSON de perguntas:
[
  {
    "id": "q1",
    "question": "Texto claro da pergunta",
    "type": "multiple_choice",
    "difficulty": "${difficulty}",
    "category": "${topic}",
    "options": ["Opção A", "Opção B", "Opção C", "Opção D"],
    "correctAnswer": "Opção correta exata",
    "explanation": "Explicação teológica e histórica fundamentada",
    "biblicalReference": "Livro Cap:Ver",
    "hint": "Dica útil sem entregar diretamente a resposta"
  }
]
`;

      const response = await ai.models.generateContent({
        model: AI_CONFIG.defaultModel,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BASE,
          responseMimeType: 'application/json',
          temperature: 0.4,
        },
      });

      let questions = [];
      try {
        questions = JSON.parse(response.text || '[]');
      } catch (err) {
        console.error('Quiz parsing error:', err);
      }

      res.json({
        title: `Quiz Bíblico: ${topic}`,
        topic,
        difficulty,
        questions,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      console.error('Error in /api/ai/quiz:', errorMessage);
      res.status(500).json({ error: 'Erro ao gerar quiz', details: errorMessage });
    }
  });

  // 5. MOTOR DE IA BÍBLICA (ORQUESTRADOR COMPLETO DE 16 ETAPAS)
  app.post('/api/ai/engine', async (req: Request, res: Response) => {
    try {
      const {
        query,
        userId = 'anonymous',
        userPlan = 'FREE',
        userLevel = 'intermediario',
        modeOverride,
        conversationHistory = [],
      } = req.body;

      if (!query || typeof query !== 'string') {
        res.status(400).json({ error: 'Parâmetro "query" é obrigatório' });
        return;
      }

      const structuredResult = await AIOrchestrator.processRequest(
        {
          query,
          userId,
          userPlan,
          userLevel,
          modeOverride,
          conversationHistory,
        },
        callGemini
      );

      res.json(structuredResult);
    } catch (error: any) {
      console.error('Error in /api/ai/engine:', error);
      res.status(500).json({
        error: 'Erro no motor de IA Bíblica',
        details: error?.message || 'Falha no processamento do orquestrador'
      });
    }
  });

  // 6. CLASSIFICADOR DE INTENÇÃO & ENTIDADES
  app.post('/api/ai/classify', (req: Request, res: Response) => {
    try {
      const { query, userLevel = 'intermediario' } = req.body;
      if (!query) {
        res.status(400).json({ error: 'Query é obrigatória' });
        return;
      }
      const classification = AIIntentClassifier.classify(query, userLevel);
      res.json(classification);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao classificar', details: error?.message });
    }
  });

  // 7. OBSERVABILIDADE E TELEMETRIA DA IA
  app.get('/api/ai/analytics', (_req: Request, res: Response) => {
    try {
      const metrics = TokenUsageService.getObservabilityMetrics();
      res.json(metrics);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao recuperar métricas', details: error?.message });
    }
  });

  // ==========================================
  // BASE DE CONHECIMENTO BÍBLICA & RAG (TIER 1 - 7)
  // ==========================================

  // 8. BUSCA HÍBRIDA NA BASE DE CONHECIMENTO
  app.post('/api/knowledge/search', async (req: Request, res: Response) => {
    try {
      const { query, entityType, sourceTierMax, period, limit, threshold } = req.body;
      if (!query) {
        res.status(400).json({ error: 'Query de busca é obrigatória' });
        return;
      }
      const results = await KnowledgeService.searchKnowledgeHybrid({
        query,
        entityType,
        sourceTierMax,
        period,
        limit: limit ? Number(limit) : 6,
        threshold: threshold ? Number(threshold) : 0.3,
      });
      res.json({ count: results.length, results });
    } catch (error: any) {
      console.error('Error in /api/knowledge/search:', error);
      res.status(500).json({ error: 'Erro na busca da base de conhecimento', details: error?.message });
    }
  });

  // 9. PERSONAGENS BÍBLICOS
  app.get('/api/knowledge/characters', (req: Request, res: Response) => {
    try {
      const search = req.query.search as string;
      const role = req.query.role as string;
      const characters = KnowledgeService.getCharacters(search, role);
      res.json(characters);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar personagens', details: error?.message });
    }
  });

  app.get('/api/knowledge/characters/:id', (req: Request, res: Response) => {
    try {
      const char = KnowledgeService.getCharacterById(req.params.id);
      if (!char) {
        res.status(404).json({ error: 'Personagem não encontrado' });
        return;
      }
      const graph = KnowledgeGraphService.getEntityGraph(char.id, 'character');
      res.json({ character: char, graph });
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao buscar personagem', details: error?.message });
    }
  });

  // 10. LUGARES E GEOGRAFIA BÍBLICA
  app.get('/api/knowledge/places', (req: Request, res: Response) => {
    try {
      const search = req.query.search as string;
      const type = req.query.type as string;
      const places = KnowledgeService.getPlaces(search, type);
      res.json(places);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar lugares', details: error?.message });
    }
  });

  app.get('/api/knowledge/places/:id', (req: Request, res: Response) => {
    try {
      const place = KnowledgeService.getPlaceById(req.params.id);
      if (!place) {
        res.status(404).json({ error: 'Lugar não encontrado' });
        return;
      }
      const graph = KnowledgeGraphService.getEntityGraph(place.id, 'place');
      res.json({ place, graph });
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao buscar lugar', details: error?.message });
    }
  });

  // 11. PERÍODOS HISTÓRICOS & LINHA DO TEMPO
  app.get('/api/knowledge/periods', (_req: Request, res: Response) => {
    try {
      const periods = KnowledgeService.getPeriods();
      res.json(periods);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar períodos', details: error?.message });
    }
  });

  // 12. GRUPOS RELIGIOSOS & CONTEXTO JUDAICO
  app.get('/api/knowledge/groups', (_req: Request, res: Response) => {
    try {
      const groups = KnowledgeService.getReligiousGroups();
      res.json(groups);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar grupos', details: error?.message });
    }
  });

  // 13. FESTAS BÍBLICAS
  app.get('/api/knowledge/festivals', (_req: Request, res: Response) => {
    try {
      const festivals = KnowledgeService.getFestivals();
      res.json(festivals);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar festas bíblicas', details: error?.message });
    }
  });

  // 14. CONCEITOS TEOLÓGICOS
  app.get('/api/knowledge/theology', (_req: Request, res: Response) => {
    try {
      const concepts = KnowledgeService.getTheologicalConcepts();
      res.json(concepts);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar conceitos teológicos', details: error?.message });
    }
  });

  // 15. LÉXICO ORIGINAL (HEBRAICO & GREGO)
  app.get('/api/knowledge/lexicon', (req: Request, res: Response) => {
    try {
      const lang = req.query.language as 'hebrew' | 'greek' | undefined;
      const terms = KnowledgeService.getLexiconTerms(lang);
      res.json(terms);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao listar termos lexicais', details: error?.message });
    }
  });

  // 16. GRAFO DE CONHECIMENTO
  app.get('/api/knowledge/graph/:type/:id', (req: Request, res: Response) => {
    try {
      const graph = KnowledgeGraphService.getEntityGraph(req.params.id, req.params.type);
      res.json(graph);
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao gerar grafo', details: error?.message });
    }
  });

  // 17. IA EDITORIAL — GERAÇÃO DE ESTUDOS ESTRUTURADOS
  app.post('/api/editorial-ai/generate-study', async (req: Request, res: Response) => {
    try {
      const {
        theme,
        passage,
        objective,
        audience,
        difficulty,
        depth,
        includeHistoricalContext,
        includeJewishContext,
        includeOriginalLanguages,
        includeArchaeology,
        includeTheology,
        includeApplication
      } = req.body;

      if (!theme) {
        res.status(400).json({ error: 'Tema é obrigatório para geração editorial' });
        return;
      }

      const prompt = `
Tema: ${theme}
Passagem Bíblica: ${passage || 'Não especificada (sugerir passagens canônicas)'}
Objetivo Editorial: ${objective || 'Elaborar estudo bíblico aprofundado'}
Público-Alvo: ${audience || 'Geral'}
Nível de Rigor: ${difficulty || 'intermediario'}
Profundidade: ${depth || 'padrao'}
Incluir Contexto Histórico: ${includeHistoricalContext}
Incluir Contexto Judaico do Segundo Templo: ${includeJewishContext}
Incluir Termos em Hebraico/Grego: ${includeOriginalLanguages}
Incluir Arqueologia Bíblica: ${includeArchaeology}
Incluir Teologia Sistemática/Bíblica: ${includeTheology}
Incluir Aplicações Práticas: ${includeApplication}

Estruture a resposta em JSON com o formato:
{
  "title": "string",
  "subtitle": "string",
  "summary": "string",
  "content": "string (artigo completo e detalhado em Markdown com seções H1, H2, H3, citações e referências)",
  "suggestedTags": ["tag1", "tag2"],
  "suggestedReferences": [{"bookId": "GEN", "bookName": "Gênesis", "chapter": 15, "verseStart": 1, "verseEnd": 6}],
  "suggestedSources": [{"name": "Obra Acadêmica", "author": "Nome do Autor", "tier": 3}],
  "readingTimeMinutes": 6
}
`;

      const systemInstruction = `
Você é o Assistente Editorial e Historiador Chefe da Bíblia Interativa IA.
Gere um conteúdo acadêmico, reverente e estruturado. Separe claramente dados bíblicos, históricos, arqueológicos e teológicos.
Responda EXCLUSIVAMENTE em formato JSON válido.
`;

      const aiText = await callGemini(prompt, systemInstruction, 'gemini-2.5-flash');
      try {
        const cleanJson = aiText.replace(/```json\n?|\n?```/g, '').trim();
        const parsed = JSON.parse(cleanJson);
        res.json(parsed);
      } catch {
        res.json({
          title: `Estudo: ${theme}`,
          subtitle: `Análise exegética e histórica de ${passage || theme}`,
          summary: `Conteúdo gerado pela IA Editorial sobre ${theme}.`,
          content: aiText,
          suggestedTags: [theme.toLowerCase(), 'estudo-biblico', 'teologia'],
          suggestedReferences: [],
          suggestedSources: [{ name: 'Comentário Bíblico Exegético', author: 'Comissão Editorial', tier: 3 }],
          readingTimeMinutes: 5
        });
      }
    } catch (error: any) {
      console.warn('Erro no gerador editorial de IA, fallback estruturado:', error?.message);
      res.status(500).json({ error: 'Erro ao gerar estudo editorial', details: error?.message });
    }
  });

  // 18. IA EDITORIAL — GERAÇÃO DE QUIZ
  app.post('/api/editorial-ai/generate-quiz', async (req: Request, res: Response) => {
    try {
      const { title, content } = req.body;
      const prompt = `Gere 2 perguntas de quiz de múltipla escolha ou V/F com base neste estudo bíblico: "${title}". Conteúdo: ${content?.slice(0, 1500)}. Formato JSON com [ { "question": "", "type": "multiple_choice", "difficulty": "medio", "options": ["A", "B", "C", "D"], "correctAnswer": "A", "explanation": "", "biblicalReference": "" } ]`;
      const systemInstruction = 'Você é o examinador pedagógico do CMS Bíblico. Responda apenas com JSON array de perguntas.';
      const aiText = await callGemini(prompt, systemInstruction, 'gemini-2.5-flash');
      const cleanJson = aiText.replace(/```json\n?|\n?```/g, '').trim();
      res.json(JSON.parse(cleanJson));
    } catch (e: any) {
      res.status(500).json({ error: 'Erro ao gerar quiz', details: e?.message });
    }
  });

  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Bíblia Interativa IA] Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
});

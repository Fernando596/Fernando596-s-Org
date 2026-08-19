// /src/views/AIChatView.tsx
// Biblical AI Interactive Chat powered by the complete 16-Step AI Engine & Structured Outputs

import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Loader2,
  Trash2,
  Activity,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { PlanLimits, StudyLevel } from '../types';
import { ApiService } from '../services/api';
import { AIStudyMode, StructuredAIResponse } from '../ai/schemas/aiSchemas';
import { AIModeSelector } from '../components/ai/AIModeSelector';
import { StructuredAnswerView } from '../components/ai/StructuredAnswerView';

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content?: string;
  structuredResponse?: StructuredAIResponse;
  timestamp: string;
  level?: StudyLevel;
  mode?: AIStudyMode;
}

interface AIChatViewProps {
  initialPrompt?: string;
  studyLevel?: StudyLevel;
  limits?: PlanLimits | null;
  onOpenPricing?: () => void;
  onConsumeUsage?: (feature: 'chat' | 'study' | 'quiz') => Promise<any>;
  onSaveToNotes: (title: string, content: string, reference: string) => void;
  onSaveToFavorites: (title: string, snippet: string, reference: string) => void;
  onGenerateStudy: (theme: string, book?: string, chapter?: number) => void;
  onNavigateToBible?: (bookId: string, chapter: number) => void;
}

export const AIChatView: React.FC<AIChatViewProps> = ({
  initialPrompt = '',
  studyLevel = 'intermediario',
  limits,
  onOpenPricing,
  onConsumeUsage,
  onSaveToNotes,
  onSaveToFavorites,
  onGenerateStudy,
  onNavigateToBible,
}) => {
  const [selectedMode, setSelectedMode] = useState<AIStudyMode>('study');
  const [level, setLevel] = useState<StudyLevel>(studyLevel || 'intermediario');
  const [inputMessage, setInputMessage] = useState(initialPrompt);
  const [isLoading, setIsLoading] = useState(false);
  const [showObservability, setShowObservability] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      content: `Paz e graça! Sou o **Motor de Inteligência Bíblica** da plataforma.\n\nEstou equipado com arquitetura de inteligência em 16 etapas:\n- **Exegese e Línguas Originais**: Análise detalhada no Hebraico Bíblico, Aramaico e Grego Koiné.\n- **Contexto Histórico & Arqueológico**: Evidências de época, geopolítica dos impérios e inscrições comprovadas.\n- **Judaísmo do Segundo Templo**: Sinagoga, pureza ritual, mikvaot e seitas do século I.\n- **Homilética & Roteiros**: Esboços para sermões expositivos, devocionais e vídeos para YouTube.\n\nSelecione um modo especializado acima ou faça sua pergunta!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      level: studyLevel || 'intermediario',
      mode: 'study'
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialPrompt) {
      setInputMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const loadAnalytics = async () => {
    const data = await ApiService.getAIAnalytics();
    setAnalyticsData(data);
    setShowObservability(true);
  };

  const handleSendMessage = async (customPrompt?: string, modeOverride?: AIStudyMode) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    if (limits && limits.remaining.aiQuestions <= 0 && limits.planSlug === 'FREE') {
      if (onOpenPricing) onOpenPricing();
      return;
    }

    const activeMode = modeOverride || selectedMode;

    const userMessage: ChatMessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      level,
      mode: activeMode,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!customPrompt) setInputMessage('');
    setIsLoading(true);

    try {
      // Call full 16-step AI Engine with Structured Output
      const structuredRes = await ApiService.askAIEngine({
        query: textToSend,
        userLevel: level,
        modeOverride: activeMode,
        userPlan: limits?.planSlug === 'PREMIUM' ? 'PREMIUM' : 'FREE',
      });

      if (onConsumeUsage) {
        await onConsumeUsage('chat');
      }

      const assistantMessage: ChatMessageItem = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        structuredResponse: structuredRes,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        level,
        mode: activeMode,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.warn('Fallback to standard chat due to API error:', err);
      // Fallback to chat endpoint
      try {
        const fallbackChat = await ApiService.sendChatMessage(textToSend, level);
        if (onConsumeUsage) await onConsumeUsage('chat');
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-fb-${Date.now()}`,
            role: 'assistant',
            content: fallbackChat.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            level,
            mode: activeMode,
          }
        ]);
      } catch (fatalErr: any) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: `Houve um erro ao processar sua consulta: ${fatalErr?.message || 'Falha de conexão com a IA'}.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            level,
          }
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  const sampleSuggestions = [
    { text: 'Explique Romanos 8:28 no grego e na soberania', mode: 'exegesis' as AIStudyMode },
    { text: 'Qual o significado do sábado no judaísmo do século I?', mode: 'jewish' as AIStudyMode },
    { text: 'Analise o termo Hebraico "Hesed" (amor pactual)', mode: 'hebrew' as AIStudyMode },
    { text: 'Evidências arqueológicas da Casa de Davi e Tel Dan', mode: 'archaeology' as AIStudyMode },
    { text: 'Esboço de sermão expositivo em Filipenses 2:5-11', mode: 'sermon' as AIStudyMode },
    { text: 'Roteiro de vídeo YouTube sobre as Alianças Bíblicas', mode: 'youtube' as AIStudyMode },
  ];

  return (
    <div id="ai-chat-view-container" className="flex h-[calc(100vh-8.5rem)] flex-col rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      {/* 1. Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-400/20 dark:text-amber-400">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
              Motor de IA Bíblica
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Exegese, Línguas Originais, Contexto Judaico e Arqueologia
            </p>
          </div>
        </div>

        {/* Level, Observability & Limits */}
        <div className="flex items-center space-x-2">
          {limits && (
            <button
              onClick={onOpenPricing}
              className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                limits.planSlug === 'PREMIUM'
                  ? 'bg-purple-950/40 text-purple-300 border border-purple-800/80 hover:bg-purple-900/50'
                  : limits.remaining.aiQuestions > 0
                  ? 'bg-amber-950/40 text-amber-300 border border-amber-800/80 hover:bg-amber-900/50'
                  : 'bg-rose-950/50 text-rose-300 border border-rose-800 animate-pulse'
              }`}
              title="Ver limite de perguntas e plano"
            >
              <span>
                {limits.planSlug === 'PREMIUM'
                  ? 'PRO Ilimitado'
                  : `${limits.remaining.aiQuestions}/${limits.aiQuestionsLimit} perguntas`}
              </span>
            </button>
          )}

          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">
            Nível:
          </label>
          <select
            id="chat-study-level-select"
            value={level}
            onChange={(e) => setLevel(e.target.value as StudyLevel)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="iniciante">Iniciante</option>
            <option value="intermediario">Intermediário</option>
            <option value="avancado">Avançado</option>
            <option value="academico">Acadêmico</option>
          </select>

          <button
            onClick={loadAnalytics}
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            title="Observabilidade e Telemetria da IA"
          >
            <Activity className="h-3.5 w-3.5 text-indigo-500" />
            <span className="hidden md:inline">Métricas</span>
          </button>

          <button
            onClick={clearChat}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            title="Limpar Conversa"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2. Specialized Study Mode Selector */}
      <div className="border-b border-slate-100 bg-slate-50/50 px-4 py-2 dark:border-slate-800 dark:bg-slate-800/20">
        <AIModeSelector selectedMode={selectedMode} onSelectMode={setSelectedMode} />
      </div>

      {/* 3. Messages Scroll Area */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6 bg-slate-50/30">
        {messages.map((message) => {
          const isAI = message.role === 'assistant';

          if (isAI && message.structuredResponse) {
            return (
              <div key={message.id} className="max-w-4xl mx-auto">
                <StructuredAnswerView
                  response={message.structuredResponse}
                  onNavigateToBible={onNavigateToBible}
                  onSaveToNotes={(title, content) => onSaveToNotes(title, content, message.structuredResponse?.biblical_references?.[0]?.reference || '')}
                  onSaveToFavorites={(ref, text) => onSaveToFavorites('Destaque Teológico', text, ref)}
                  onCreateStudy={(theme, book, chapter) => onGenerateStudy(theme, book, chapter)}
                  onCreateQuiz={(theme) => handleSendMessage(`Crie um quiz com 5 perguntas sobre ${theme}`, 'quick')}
                  onCreateScript={(theme) => handleSendMessage(`Crie um roteiro dinâmico para vídeo sobre ${theme}`, 'youtube')}
                  onFollowUpClick={(q) => handleSendMessage(q, selectedMode)}
                />
              </div>
            );
          }

          return (
            <div
              key={message.id}
              className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-3xl rounded-2xl p-4 sm:p-5 ${
                  isAI
                    ? 'border border-slate-200 bg-white text-slate-900 shadow-xs dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100'
                    : 'bg-indigo-600 text-white shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className={`font-bold ${isAI ? 'text-indigo-800 dark:text-indigo-400' : 'text-indigo-100'}`}>
                    {isAI ? 'Bíblia Interativa IA' : 'Você'}
                  </span>
                  <span className={`text-[10px] ${isAI ? 'text-slate-400' : 'text-indigo-200'}`}>
                    {message.timestamp}
                  </span>
                </div>

                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-indigo-900 shadow-xs">
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              <div className="space-y-0.5">
                <p className="text-xs font-bold">
                  Motor de IA em execução ({selectedMode.toUpperCase()})...
                </p>
                <p className="text-[11px] text-indigo-700">
                  Classificando intenção, recuperando fontes RAG e realizando análise exegética estruturada.
                </p>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 4. Suggestions Chips Bar */}
      <div className="border-t border-slate-100 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-800/20">
        <div className="flex space-x-1.5 overflow-x-auto text-xs">
          {sampleSuggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => {
                setSelectedMode(sug.mode);
                handleSendMessage(sug.text, sug.mode);
              }}
              className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-700 shadow-2xs transition hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {sug.text}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Input Form Bar */}
      <div className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            id="input-ai-chat-text"
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Faça uma pergunta no modo [${selectedMode.toUpperCase()}] ou peça exegese, contexto judaico, hebraico/grego...`}
            disabled={isLoading}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            id="btn-send-ai-chat"
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-50"
            title="Enviar mensagem"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Observability Telemetry Modal */}
      {showObservability && analyticsData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900">Observabilidade & Telemetria do Motor de IA</h3>
              </div>
              <button
                onClick={() => setShowObservability(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-medium">Total de Requisições</span>
                <p className="text-xl font-bold text-slate-900">{analyticsData.totalRequests}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-medium">Latência Média</span>
                <p className="text-xl font-bold text-slate-900">{analyticsData.avgLatencyMs}ms</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-medium">Total de Tokens</span>
                <p className="text-xl font-bold text-slate-900">{analyticsData.totalTokens}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-medium">Custo Estimado</span>
                <p className="text-xl font-bold text-slate-900">R$ {analyticsData.totalCostBrl}</p>
              </div>
            </div>

            {analyticsData.topIntents && analyticsData.topIntents.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Top Intenções Classificadas:</span>
                <div className="flex flex-wrap gap-1.5">
                  {analyticsData.topIntents.map(([intent, count]: [string, number], idx: number) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200">
                      {intent}: {count}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setShowObservability(false)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

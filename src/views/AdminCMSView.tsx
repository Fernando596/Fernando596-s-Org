import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Layers,
  BarChart3,
  BookOpen,
  ArrowRight,
  RefreshCw,
  Archive,
  Copy,
  ChevronRight,
  Eye,
  ShieldCheck,
  Tag as TagIcon,
  MessageSquare,
  History,
  Lock,
  Globe,
  AlertTriangle,
  TrendingUp,
  Zap,
  Database,
  Activity
} from 'lucide-react';
import { useContent } from '../hooks/useContent';
import { useContentEditor } from '../hooks/useContentEditor';
import { useContentReview } from '../hooks/useContentReview';
import { useContentPermissions } from '../hooks/useContentPermissions';
import { ContentItem, ContentStatus, ContentType } from '../types/content';
import { ContentService } from '../content/contentService';
import { EditorialAIService, StudyDraftParams } from '../content/editorialAIService';
import { ContentGapEngine } from '../content/contentGapEngine';

interface AdminCMSViewProps {
  onNavigateToItem?: (slug: string) => void;
  onAskAI?: (prompt: string) => void;
}

export const AdminCMSView: React.FC<AdminCMSViewProps> = ({ onNavigateToItem }) => {
  const { items, total, categories, stats, params, updateFilters, refreshContent } = useContent();
  const permissions = useContentPermissions();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'editor' | 'review' | 'ai_assistant' | 'gaps' | 'analytics'>('dashboard');
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(undefined);
  const [activeEditorSubTab, setActiveEditorSubTab] = useState<'content' | 'meta' | 'refs' | 'sources' | 'versions' | 'comments'>('content');

  // Hook do editor
  const editor = useContentEditor(selectedItemId);
  const review = useContentReview(selectedItemId);

  // Estados de IA Editorial
  const [aiDraftParams, setAiDraftParams] = useState<StudyDraftParams>({
    theme: '',
    passage: '',
    objective: '',
    audience: 'Geral',
    difficulty: 'intermediario',
    depth: 'padrao',
    includeHistoricalContext: true,
    includeJewishContext: true,
    includeOriginalLanguages: true,
    includeArchaeology: false,
    includeTheology: true,
    includeApplication: true
  });
  const [isGeneratingDraft, setIsGeneratingDraft] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [gapList, setGapList] = useState(ContentGapEngine.getGaps());

  // Handlers do CMS
  const handleCreateNew = (type: ContentType = 'article') => {
    setSelectedItemId(undefined);
    editor.setItem({
      title: 'Novo Conteúdo Editorial',
      contentType: type,
      status: 'draft',
      visibility: 'public',
      difficultyLevel: 'intermediario',
      content: '# Introdução\n\nEscreva aqui o conteúdo do estudo...'
    });
    setActiveTab('editor');
  };

  const handleEditItem = (id: string) => {
    setSelectedItemId(id);
    setActiveTab('editor');
  };

  const handleDuplicate = (id: string) => {
    const copy = ContentService.duplicateItem(id, 'Admin');
    if (copy) {
      refreshContent();
      setSelectedItemId(copy.id);
      setActiveTab('editor');
    }
  };

  const handleArchive = (id: string) => {
    if (window.confirm('Deseja realmente arquivar este conteúdo?')) {
      ContentService.deleteItem(id, false);
      refreshContent();
    }
  };

  const handleSaveEditor = async (targetStatus?: ContentStatus) => {
    if (targetStatus) {
      editor.updateField('status', targetStatus);
    }
    await editor.saveItem('Admin');
    refreshContent();
    alert('Conteúdo salvo com sucesso!');
  };

  const handleRunFactCheck = () => {
    const report = editor.runFactCheck();
    if (report) {
      alert(`Fact-Check concluído! Score: ${report.score}/100. Status: ${report.overallStatus}`);
    }
  };

  const handleGenerateAIDraft = async () => {
    if (!aiDraftParams.theme) {
      alert('Informe ao menos o tema para gerar o rascunho.');
      return;
    }
    setIsGeneratingDraft(true);
    try {
      const draft = await EditorialAIService.generateStudyDraft(aiDraftParams);
      editor.setItem({
        title: draft.title,
        subtitle: draft.subtitle,
        summary: draft.summary,
        content: draft.content,
        contentType: 'bible_study',
        status: 'ai_generated',
        visibility: 'public',
        difficultyLevel: aiDraftParams.difficulty,
        readingTimeMinutes: draft.readingTimeMinutes,
        tags: draft.suggestedTags,
        sources: draft.suggestedSources.map(s => ({
          sourceName: s.name,
          author: s.author,
          sourceTier: s.tier,
          sourceType: 'academic',
          confidenceLevel: 'high'
        }))
      });
      setActiveTab('editor');
    } finally {
      setIsGeneratingDraft(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 min-h-screen flex flex-col">
      {/* Header do CMS */}
      <div className="bg-slate-950/80 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-100 tracking-tight">Content Engine & CMS Editorial</h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                PROMPT 5
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Pipeline de produção, revisão humana, checagem de fatos e indexação RAG
            </p>
          </div>
        </div>

        {/* Botão de Ação Rápida */}
        <div className="flex items-center gap-2">
          {permissions.canCreate && (
            <button
              onClick={() => handleCreateNew('bible_study')}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-amber-600 hover:bg-amber-500 text-white rounded-lg transition-colors shadow-lg shadow-amber-600/20"
            >
              <Plus className="w-4 h-4" />
              Novo Conteúdo
            </button>
          )}
        </div>
      </div>

      {/* Navegação por Abas do CMS */}
      <div className="bg-slate-950/40 border-b border-slate-800 px-6 flex overflow-x-auto gap-2">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'dashboard'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Dashboard Geral
        </button>

        <button
          onClick={() => setActiveTab('content')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'content'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          Gerenciador de Conteúdo ({total})
        </button>

        <button
          onClick={() => setActiveTab('editor')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'editor'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Editor Rico {editor.item.id ? `(${editor.item.title?.slice(0, 15)}...)` : '(Novo)'}
        </button>

        <button
          onClick={() => setActiveTab('review')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'review'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Revisão & Fact-Check ({stats.inReview + stats.factCheckPending})
        </button>

        <button
          onClick={() => setActiveTab('ai_assistant')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'ai_assistant'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          Copiloto IA Editorial
        </button>

        <button
          onClick={() => setActiveTab('gaps')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'gaps'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          Lacunas & Demanda ({gapList.length})
        </button>
      </div>

      {/* Conteúdo da Aba Selecionada */}
      <div className="flex-1 p-6 max-w-7xl w-full mx-auto">
        {/* ================= ABA 1: DASHBOARD CMS ================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* PAINEL: 📊 IA — Consumo & Status de Capacidade */}
            <div className="bg-slate-950/80 border-2 border-amber-500/50 rounded-2xl p-6 shadow-xl shadow-amber-500/5 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                      📊 IA — Consumo
                    </h2>
                    <p className="text-xs text-slate-400">
                      Usuários ativos hoje: <span className="text-slate-200 font-semibold">127</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs font-bold animate-pulse">
                  <AlertTriangle className="w-4 h-4" />
                  Status: ⚠️ acima da capacidade planejada
                </div>
              </div>

              {/* Grid de métricas de IA */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800/80">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Perguntas</div>
                  <div className="text-2xl font-black text-amber-400">842</div>
                  <div className="text-[11px] text-slate-500 mt-1">+18% vs ontem</div>
                </div>

                <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800/80">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Estudos</div>
                  <div className="text-2xl font-black text-indigo-400">143</div>
                  <div className="text-[11px] text-slate-500 mt-1">gerados com exegese</div>
                </div>

                <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800/80">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Quizzes</div>
                  <div className="text-2xl font-black text-purple-400">219</div>
                  <div className="text-[11px] text-slate-500 mt-1">interações ativas</div>
                </div>

                <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800/80">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Tokens hoje</div>
                  <div className="text-2xl font-black text-emerald-400">186.430</div>
                  <div className="text-[11px] text-slate-500 mt-1">consumo acumulado</div>
                </div>

                <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800/80 col-span-2 md:col-span-1">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Projeção mensal</div>
                  <div className="text-2xl font-black text-rose-400">5.592.900</div>
                  <div className="text-[11px] text-rose-500/90 font-medium mt-1">Acima do teto ideal</div>
                </div>
              </div>
            </div>

            {/* PAINEL DE ALERTAS CRÍTICOS DO SISTEMA */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-400" />
                  Alertas em Tempo Real & Telemetria do Sistema
                </h3>
                <span className="text-xs text-slate-400">Monitoramento contínuo</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3 bg-rose-950/30 border border-rose-800/50 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-rose-400 font-semibold mb-1">
                    <span>500 ↑</span>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-rose-300">0.04%</div>
                  <div className="text-[10px] text-slate-400">Taxa de erro de servidor</div>
                </div>

                <div className="p-3 bg-amber-950/30 border border-amber-800/50 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-semibold mb-1">
                    <span>429 ↑</span>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-amber-300">12 reqs</div>
                  <div className="text-[10px] text-slate-400">Rate-limit atingido</div>
                </div>

                <div className="p-3 bg-amber-950/30 border border-amber-800/50 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-semibold mb-1">
                    <span>Gemini errors ↑</span>
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-amber-300">2 falhas</div>
                  <div className="text-[10px] text-slate-400">Timeout / API quota</div>
                </div>

                <div className="p-3 bg-blue-950/30 border border-blue-800/50 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-blue-400 font-semibold mb-1">
                    <span>latency ↑</span>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-blue-300">620 ms</div>
                  <div className="text-[10px] text-slate-400">Média P95</div>
                </div>

                <div className="p-3 bg-rose-950/40 border border-rose-700/60 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-rose-400 font-bold mb-1">
                    <span>token usage ↑↑</span>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-rose-300">+24%</div>
                  <div className="text-[10px] text-slate-400">Alerta de sobreconsumo</div>
                </div>

                <div className="p-3 bg-emerald-950/30 border border-emerald-800/50 rounded-xl">
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold mb-1">
                    <span>database errors ↑</span>
                    <Database className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-lg font-bold text-emerald-300">0 erros</div>
                  <div className="text-[10px] text-slate-400">PostgreSQL estável</div>
                </div>
              </div>
            </div>
            {/* Grid de Cards de Estatísticas */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-medium">Total de Itens</span>
                  <FileText className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-slate-100">{stats.total}</div>
                <div className="text-xs text-slate-500 mt-1">no corpus editorial</div>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-800/40 p-4 rounded-xl">
                <div className="flex items-center justify-between text-emerald-400 mb-2">
                  <span className="text-xs font-medium">Publicados (RAG)</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-emerald-300">{stats.published}</div>
                <div className="text-xs text-emerald-500 mt-1">ativos no motor de busca</div>
              </div>

              <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl">
                <div className="flex items-center justify-between text-amber-400 mb-2">
                  <span className="text-xs font-medium">Rascunhos / IA</span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-300">{stats.drafts}</div>
                <div className="text-xs text-amber-500 mt-1">aguardando revisão</div>
              </div>

              <div className="bg-blue-950/30 border border-blue-800/40 p-4 rounded-xl">
                <div className="flex items-center justify-between text-blue-400 mb-2">
                  <span className="text-xs font-medium">Em Revisão</span>
                  <Clock className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-blue-300">{stats.inReview}</div>
                <div className="text-xs text-blue-500 mt-1">sob análise editorial</div>
              </div>

              <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
                <div className="flex items-center justify-between text-purple-400 mb-2">
                  <span className="text-xs font-medium">Acesso</span>
                  <Globe className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-purple-300">100%</div>
                <div className="text-xs text-purple-400 mt-1">Gratuito & Aberto</div>
              </div>

              <div className="bg-indigo-950/30 border border-indigo-800/40 p-4 rounded-xl">
                <div className="flex items-center justify-between text-indigo-400 mb-2">
                  <span className="text-xs font-medium">Score Médio</span>
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold text-indigo-300">{stats.averageQuality}%</div>
                <div className="text-xs text-indigo-400 mt-1">qualidade & fontes</div>
              </div>
            </div>

            {/* Pipeline Editorial Visual */}
            <div className="bg-slate-800/40 border border-slate-700/60 p-6 rounded-2xl">
              <h2 className="text-base font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-400" />
                Fluxo Editorial & Ciclo de Vida do Conteúdo
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3">
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-center">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">1. Rascunho / IA</div>
                  <div className="text-sm font-medium text-slate-300">Draft Inicial</div>
                  <div className="text-xs text-slate-500 mt-2">Nunca publicado automaticamente</div>
                </div>
                <div className="p-3 bg-blue-950/40 rounded-xl border border-blue-800/40 text-center">
                  <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">2. Revisão</div>
                  <div className="text-sm font-medium text-blue-300">Editorial Humano</div>
                  <div className="text-xs text-blue-500 mt-2">Comentários e ajustes</div>
                </div>
                <div className="p-3 bg-purple-950/40 rounded-xl border border-purple-800/40 text-center">
                  <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-1">3. Checagem</div>
                  <div className="text-sm font-medium text-purple-300">Fact-Check Rigoroso</div>
                  <div className="text-xs text-purple-500 mt-2">Citações e grego/hebraico</div>
                </div>
                <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-800/40 text-center">
                  <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">4. Aprovação</div>
                  <div className="text-sm font-medium text-indigo-300">Aprovado pelo Staff</div>
                  <div className="text-xs text-indigo-500 mt-2">Pronto para publicação</div>
                </div>
                <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-800/40 text-center">
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">5. Publicação</div>
                  <div className="text-sm font-medium text-emerald-300">Publicado no App</div>
                  <div className="text-xs text-emerald-500 mt-2">Disponível para os leitores</div>
                </div>
                <div className="p-3 bg-amber-950/40 rounded-xl border border-amber-800/40 text-center">
                  <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">6. RAG & Index</div>
                  <div className="text-sm font-medium text-amber-300">Chunking & Embeddings</div>
                  <div className="text-xs text-amber-500 mt-2">Indexado no motor da IA</div>
                </div>
              </div>
            </div>

            {/* Conteúdos Recentes */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-700/60 flex items-center justify-between">
                <h3 className="font-semibold text-slate-200 text-sm">Últimos Conteúdos Editados</h3>
                <button
                  onClick={() => setActiveTab('content')}
                  className="text-xs text-amber-400 hover:underline flex items-center gap-1"
                >
                  Ver todos <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="divide-y divide-slate-800">
                {stats.recentItems.map((item) => (
                  <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-200">{item.title}</span>
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          GRATUITO
                        </span>
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                          item.status === 'published' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-300'
                        }`}>
                          {item.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{item.summary?.slice(0, 100)}...</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right hidden sm:block">
                        <div className="text-xs font-medium text-slate-300">Score: {item.qualityScore || 90}%</div>
                        <div className="text-[10px] text-slate-500">{item.categoryName || 'Geral'}</div>
                      </div>
                      <button
                        onClick={() => handleEditItem(item.id)}
                        className="px-3 py-1.5 text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg"
                      >
                        Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 2: GERENCIADOR DE CONTEÚDO ================= */}
        {activeTab === 'content' && (
          <div className="space-y-4">
            {/* Barra de Filtros e Busca */}
            <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-[240px]">
                <div className="relative w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por título, resumo ou palavra-chave..."
                    value={params.search || ''}
                    onChange={(e) => updateFilters({ search: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={params.status || ''}
                  onChange={(e) => updateFilters({ status: (e.target.value || undefined) as ContentStatus })}
                  className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-2"
                >
                  <option value="">Todos os Status</option>
                  <option value="draft">Rascunho</option>
                  <option value="ai_generated">Gerado por IA</option>
                  <option value="in_review">Em Revisão</option>
                  <option value="fact_check">Fact-Check</option>
                  <option value="approved">Aprovado</option>
                  <option value="published">Publicado</option>
                  <option value="archived">Arquivado</option>
                </select>

                <select
                  value={params.category || ''}
                  onChange={(e) => updateFilters({ category: e.target.value || undefined })}
                  className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-2"
                >
                  <option value="">Todas as Categorias</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>

                <button
                  onClick={refreshContent}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                  title="Atualizar lista"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabela de Conteúdos */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 border-b border-slate-700/60">
                    <tr>
                      <th className="px-4 py-3">Título & Categoria</th>
                      <th className="px-4 py-3">Tipo</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Acesso</th>
                      <th className="px-4 py-3">Qualidade</th>
                      <th className="px-4 py-3 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {items.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/20">
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-100">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.categoryName || 'Sem Categoria'} • {item.readingTimeMinutes} min de leitura</div>
                        </td>
                        <td className="px-4 py-3 text-xs capitalize text-slate-400">
                          {item.contentType.replace('_', ' ')}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                            item.status === 'published' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                            item.status === 'in_review' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                            item.status === 'ai_generated' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                            'bg-slate-700 text-slate-300'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-slate-300 flex items-center gap-1">
                            <Globe className="w-3 h-3 text-emerald-400" /> Público
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-12 bg-slate-700 rounded-full h-1.5">
                              <div
                                className={`h-1.5 rounded-full ${
                                  (item.qualityScore || 0) >= 80 ? 'bg-emerald-500' :
                                  (item.qualityScore || 0) >= 50 ? 'bg-amber-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${item.qualityScore || 0}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400">{item.qualityScore || 0}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {item.status === 'published' && onNavigateToItem && (
                              <button
                                onClick={() => onNavigateToItem(item.slug)}
                                className="p-1.5 text-slate-400 hover:text-slate-200"
                                title="Visualizar como Leitor"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleEditItem(item.id)}
                              className="p-1.5 text-slate-400 hover:text-amber-400"
                              title="Editar"
                            >
                              <FileText className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDuplicate(item.id)}
                              className="p-1.5 text-slate-400 hover:text-blue-400"
                              title="Duplicar"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleArchive(item.id)}
                              className="p-1.5 text-slate-400 hover:text-red-400"
                              title="Arquivar"
                            >
                              <Archive className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 3: EDITOR RICO ================= */}
        {activeTab === 'editor' && (
          <div className="space-y-6">
            {/* Barra Superior do Editor */}
            <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${
                  editor.item.status === 'published' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                  editor.item.status === 'in_review' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  'bg-slate-700 text-slate-300'
                }`}>
                  {editor.item.status}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Qualidade Editorial:</span>
                  <span className="text-xs font-bold text-amber-400">{editor.qualityScore}/100</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunFactCheck}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Executar Fact-Check
                </button>

                <button
                  onClick={() => handleSaveEditor('draft')}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg"
                >
                  Salvar Rascunho
                </button>

                {permissions.canPublish && (
                  <button
                    onClick={() => handleSaveEditor('published')}
                    className="px-4 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Publicar & Indexar RAG
                  </button>
                )}
              </div>
            </div>

            {/* Sub-abas do Editor */}
            <div className="flex border-b border-slate-800 gap-4">
              <button
                onClick={() => setActiveEditorSubTab('content')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'content' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Conteúdo & Texto
              </button>
              <button
                onClick={() => setActiveEditorSubTab('meta')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'meta' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Metadados & SEO
              </button>
              <button
                onClick={() => setActiveEditorSubTab('refs')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'refs' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Referências Bíblicas ({editor.item.bibleReferences?.length || 0})
              </button>
              <button
                onClick={() => setActiveEditorSubTab('sources')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'sources' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Fontes & Citações (Tier) ({editor.item.sources?.length || 0})
              </button>
              <button
                onClick={() => setActiveEditorSubTab('versions')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'versions' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Histórico & Versões ({editor.versions.length})
              </button>
              <button
                onClick={() => setActiveEditorSubTab('comments')}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                  activeEditorSubTab === 'comments' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400'
                }`}
              >
                Comentários Editoriais ({review.comments.length})
              </button>
            </div>

            {/* Conteúdo da Sub-aba */}
            {activeEditorSubTab === 'content' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Título do Conteúdo</label>
                  <input
                    type="text"
                    value={editor.item.title || ''}
                    onChange={(e) => editor.updateField('title', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-base font-semibold text-slate-100 focus:outline-none focus:border-amber-500"
                    placeholder="Ex: A Aliança Abraâmica e a Promessa da Graça..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Subtítulo / Resumo Curto</label>
                  <input
                    type="text"
                    value={editor.item.subtitle || ''}
                    onChange={(e) => editor.updateField('subtitle', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                    placeholder="Ex: Análise exegética e histórica de Gênesis 15..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Corpo do Artigo / Estudo (Markdown Suportado)</label>
                  <textarea
                    rows={16}
                    value={editor.item.content || ''}
                    onChange={(e) => editor.updateField('content', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 font-mono text-sm text-slate-200 focus:outline-none focus:border-amber-500 leading-relaxed"
                    placeholder="# Título da Seção..."
                  />
                </div>
              </div>
            )}

            {activeEditorSubTab === 'meta' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Tipo de Conteúdo</label>
                  <select
                    value={editor.item.contentType}
                    onChange={(e) => editor.updateField('contentType', e.target.value as ContentType)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="bible_study">Estudo Bíblico</option>
                    <option value="devotional">Devocional</option>
                    <option value="article">Artigo Teológico</option>
                    <option value="historical_context">Contexto Histórico</option>
                    <option value="jewish_context">Contexto Judaico</option>
                    <option value="archaeological_context">Arqueologia Bíblica</option>
                    <option value="theological_concept">Conceito Doutrinário</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nível de Dificuldade</label>
                  <select
                    value={editor.item.difficultyLevel}
                    onChange={(e) => editor.updateField('difficultyLevel', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="iniciante">Iniciante</option>
                    <option value="intermediario">Intermediário</option>
                    <option value="avancado">Avançado</option>
                    <option value="academico">Acadêmico / Exegético</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Visibilidade do Estudo</label>
                  <select
                    value={editor.item.visibility || 'public'}
                    onChange={(e) => editor.updateField('visibility', e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="public">Público (Livre para todos os leitores)</option>
                    <option value="authenticated">Membros Registrados</option>
                    <option value="editorial">Privado (Equipe Editorial)</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editor.item.featured}
                      onChange={(e) => editor.updateField('featured', e.target.checked)}
                      className="rounded border-slate-700 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-sm font-medium text-slate-300">Destacar na Capa</span>
                  </label>
                </div>
              </div>
            )}

            {activeEditorSubTab === 'refs' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  Referências bíblicas estruturadas vinculadas a este estudo.
                </p>
                <div className="space-y-2">
                  {editor.item.bibleReferences?.map((ref, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TagIcon className="w-4 h-4 text-amber-400" />
                        <span className="font-semibold text-slate-200">{ref.bookName} {ref.chapterStart}:{ref.verseStart}</span>
                        <span className="text-xs text-slate-500">({ref.referenceType})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeEditorSubTab === 'sources' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  Fontes acadêmicas, históricas e arqueológicas com classificação de Tier de Confiabilidade.
                </p>
                <div className="space-y-2">
                  {editor.item.sources?.map((src, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-200 text-sm">{src.sourceName}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">Tier {src.sourceTier}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{src.author} ({src.year || 's.d.'})</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeEditorSubTab === 'versions' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  Histórico de revisões e alterações anteriores deste artigo.
                </p>
                <div className="space-y-2">
                  {editor.versions.map((ver) => (
                    <div key={ver.id} className="p-3 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-amber-400">Versão {ver.versionNumber}</div>
                        <div className="text-sm text-slate-200">{ver.title}</div>
                        <div className="text-xs text-slate-500">{ver.changeReason} • {new Date(ver.createdAt).toLocaleString('pt-BR')}</div>
                      </div>
                      <button
                        onClick={() => editor.restoreVersion(ver)}
                        className="px-3 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded flex items-center gap-1"
                      >
                        <History className="w-3.5 h-3.5" />
                        Restaurar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeEditorSubTab === 'comments' && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Adicionar nota editorial interna..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                  />
                  <button
                    onClick={() => {
                      if (newCommentText) {
                        review.addComment(newCommentText, 'Revisor', 'info');
                        setNewCommentText('');
                      }
                    }}
                    className="px-4 py-2 text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white rounded-lg"
                  >
                    Comentar
                  </button>
                </div>
                <div className="space-y-2">
                  {review.comments.map((comm) => (
                    <div key={comm.id} className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-xs font-semibold text-slate-300">{comm.authorName}</span>
                          <span className="text-[10px] text-slate-500">{new Date(comm.createdAt).toLocaleTimeString('pt-BR')}</span>
                        </div>
                        <p className="text-xs text-slate-300">{comm.comment}</p>
                      </div>
                      {!comm.isResolved && (
                        <button
                          onClick={() => review.resolveComment(comm.id)}
                          className="text-xs text-emerald-400 hover:underline"
                        >
                          Resolver
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= ABA 4: REVISÃO & FACT-CHECK ================= */}
        {activeTab === 'review' && (
          <div className="space-y-4">
            <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-xl">
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Fila de Revisão Editorial & Checagem de Fatos</h3>
              <p className="text-xs text-slate-400">
                Conteúdos gerados por IA ou submetidos por autores que precisam de validação humana e rigorosa checagem bibliográfica.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.filter(i => i.status === 'in_review' || i.status === 'ai_generated' || i.factCheckStatus === 'needs_review').map((item) => (
                <div key={item.id} className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{item.contentType}</span>
                      <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{item.title}</h4>
                    </div>
                    <span className="px-2 py-0.5 text-xs rounded bg-blue-500/20 text-blue-300">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{item.summary || item.excerpt || 'Sem resumo disponível'}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
                    <button
                      onClick={() => handleEditItem(item.id)}
                      className="text-xs font-medium text-amber-400 hover:underline flex items-center gap-1"
                    >
                      Abrir no Editor <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          ContentService.updateItem(item.id, { status: 'approved' }, 'Revisor');
                          refreshContent();
                        }}
                        className="px-3 py-1 text-xs font-semibold bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 rounded-lg"
                      >
                        Aprovar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ABA 5: COPILOTO IA EDITORIAL ================= */}
        {activeTab === 'ai_assistant' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-slate-800/60 border border-slate-700/60 p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-base">Gerador de Rascunho com IA Editorial</h3>
                  <p className="text-xs text-slate-400">
                    Cria rascunhos completos com exegese, contexto histórico, judaico e teologia. Todo resultado é inserido como <strong>DRAFT</strong>.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Tema Principal ou Assunto</label>
                  <input
                    type="text"
                    value={aiDraftParams.theme}
                    onChange={(e) => setAiDraftParams(prev => ({ ...prev, theme: e.target.value }))}
                    placeholder="Ex: A Teologia do Templo no Evangelho de João..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Passagem Bíblica (Opcional)</label>
                    <input
                      type="text"
                      value={aiDraftParams.passage || ''}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, passage: e.target.value }))}
                      placeholder="Ex: João 2:13-22"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Nível de Rigor</label>
                    <select
                      value={aiDraftParams.difficulty}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, difficulty: e.target.value as any }))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200"
                    >
                      <option value="iniciante">Iniciante (Pastoral / Devocional)</option>
                      <option value="intermediario">Intermediário (EBD / Grupo)</option>
                      <option value="avancado">Avançado (Exegético)</option>
                      <option value="academico">Acadêmico (Línguas Originais & Fontes)</option>
                    </select>
                  </div>
                </div>

                {/* Toggles de Contexto */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiDraftParams.includeHistoricalContext}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, includeHistoricalContext: e.target.checked }))}
                    />
                    Contexto Histórico
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiDraftParams.includeJewishContext}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, includeJewishContext: e.target.checked }))}
                    />
                    Contexto Judaico
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiDraftParams.includeOriginalLanguages}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, includeOriginalLanguages: e.target.checked }))}
                    />
                    Termos Hebraico/Grego
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiDraftParams.includeTheology}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, includeTheology: e.target.checked }))}
                    />
                    Desenvolvimento Teológico
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiDraftParams.includeApplication}
                      onChange={(e) => setAiDraftParams(prev => ({ ...prev, includeApplication: e.target.checked }))}
                    />
                    Aplicação Prática
                  </label>
                </div>

                <button
                  onClick={handleGenerateAIDraft}
                  disabled={isGeneratingDraft}
                  className="w-full mt-4 py-3 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20"
                >
                  <Sparkles className="w-5 h-5" />
                  {isGeneratingDraft ? 'Gerando Rascunho com IA...' : 'Gerar Rascunho Editorial'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 6: LACUNAS DE CONTEÚDO ================= */}
        {activeTab === 'gaps' && (
          <div className="space-y-4">
            <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-xl">
              <h3 className="text-sm font-semibold text-slate-200">Detector de Lacunas de Conhecimento (Content Gaps)</h3>
              <p className="text-xs text-slate-400">
                Termos pesquisados por usuários no aplicativo que geraram poucos ou nenhum resultado no RAG. Use para guiar o calendário editorial.
              </p>
            </div>

            <div className="space-y-3">
              {gapList.map((gap) => (
                <div key={gap.id} className="p-4 bg-slate-800/60 border border-slate-700 rounded-xl flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-200 text-sm">"{gap.queryTerm}"</span>
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        gap.priority === 'alta' ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        Prioridade {gap.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">Sugestão: {gap.topicSuggestion}</p>
                    <div className="text-[10px] text-slate-500">{gap.searchCount} buscas registradas ({gap.failureCount} falhas)</div>
                  </div>

                  <button
                    onClick={() => {
                      setAiDraftParams(prev => ({
                        ...prev,
                        theme: gap.topicSuggestion || gap.queryTerm
                      }));
                      setActiveTab('ai_assistant');
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/40 rounded-lg flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Gerar Estudo
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

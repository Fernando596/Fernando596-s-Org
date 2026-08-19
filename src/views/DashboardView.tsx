import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  Users,
  MapPin,
  Clock,
  Tent,
  Landmark,
  CheckCircle2,
  Heart,
  FileText,
  Flame,
  ArrowRight,
  Search,
  Bookmark,
  Share2,
  TrendingUp,
  Award,
  ChevronRight,
} from 'lucide-react';
import {
  BibleBook,
  ReadingProgress,
  UserProfile,
  UserNote,
  FavoriteItem,
} from '../types';
import { BIBLE_BOOKS } from '../data/bibleBooks';

interface DashboardViewProps {
  onNavigate: (view: string, params?: any) => void;
  profile: UserProfile;
  progress: ReadingProgress;
  recentNotes: UserNote[];
  recentFavorites: FavoriteItem[];
  onOpenQuickAction: (text: string, reference?: string) => void;
  onAskAI: (prompt: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  profile,
  progress,
  recentNotes = [],
  recentFavorites = [],
  onOpenQuickAction,
  onAskAI,
}) => {
  const [quickQuestion, setQuickQuestion] = useState('');

  const safeProfile = profile || {
    name: 'Estudante',
    studyLevel: 'intermediario' as const,
    plan: 'FREE' as const,
  };

  const safeProgress = progress || {
    completedChapters: [],
    currentStreak: 1,
    lastReadDate: new Date().toISOString(),
    dailyGoalMinutes: 15,
    totalMinutesRead: 0,
    readHistory: [],
  };

  const safeNotes = recentNotes || [];
  const safeFavorites = recentFavorites || [];

  const verseOfTheDay = {
    reference: 'Romanos 8:28',
    text: 'Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.',
    bookId: 'ROM',
    chapter: 8,
    verse: 28,
    category: 'Graça e Providência',
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuestion.trim()) return;
    onAskAI(quickQuestion);
  };

  const quickStudyThemes = [
    { title: 'A Aliança no Sinai', tag: 'Alianças Bíblicas', book: 'Êxodo', cap: 20 },
    { title: 'O Servo Sofredor', tag: 'Profecias Messiânicas', book: 'Isaías', cap: 53 },
    { title: 'O Sermão do Monte', tag: 'Ensinos de Jesus', book: 'Mateus', cap: 5 },
    { title: 'A Armadura de Deus', tag: 'Vida Cristã', book: 'Efésios', cap: 6 },
  ];

  const totalChapters = 1189;
  const completedCount = safeProgress.completedChapters?.length || 0;
  const readPercentage = Math.min(
    100,
    Math.round((completedCount / totalChapters) * 100) || 1
  );

  return (
    <div id="dashboard-view-container" className="space-y-6 pb-12">
      {/* Welcome & Daily Streak Banner */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-6 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-black tracking-wider text-amber-800 dark:text-amber-300">
                PAINEL DE ESTUDO
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Nível Atual: <strong className="capitalize">{safeProfile.studyLevel || 'intermediario'}</strong>
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              Paz seja convosco, {safeProfile.name?.split(' ')[0] || 'Estudante'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Sua jornada bíblica com rigor histórico, exegese e inteligência artificial.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-3">
            <div className="rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-center space-x-1 text-amber-600 dark:text-amber-400">
                <Flame className="h-4 w-4 fill-amber-500" />
                <span className="text-lg font-black">{safeProgress.currentStreak || 1}</span>
              </div>
              <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                Dias Seguidos
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-center space-x-1 text-blue-600 dark:text-blue-400">
                <BookOpen className="h-4 w-4" />
                <span className="text-lg font-black">{completedCount}</span>
              </div>
              <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                Capítulos Lidos
              </p>
            </div>
          </div>
        </div>

        {/* Reading Goal Progress Bar */}
        <div className="mt-5 border-t border-amber-500/15 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Progresso do Cânon Bíblico (66 Livros)
            </span>
            <span className="font-bold text-amber-800 dark:text-amber-400">
              {completedCount} de {totalChapters} capítulos ({readPercentage}%)
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
              style={{ width: `${Math.max(readPercentage, 2)}%` }}
            />
          </div>
        </div>
      </div>

      {/* AI Quick Query Input Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
          <Sparkles className="h-4 w-4" />
          <span>Fazer uma Pergunta Rápida à IA Bíblica</span>
        </div>
        <form onSubmit={handleAskSubmit} className="mt-3 flex gap-2">
          <input
            id="input-dashboard-ai-query"
            type="text"
            value={quickQuestion}
            onChange={(e) => setQuickQuestion(e.target.value)}
            placeholder="Ex: Qual o contexto judaico do Sermão do Monte? Explique Romanos 8..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="submit"
            className="flex items-center space-x-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600"
          >
            <span>Consultar</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <span>Sugestões rápidas:</span>
          {['Origem do termo Messias', 'Contexto de Isaías 53', 'Significado de Agape', 'Tipologia do Tabernáculo'].map(
            (sug, idx) => (
              <button
                key={idx}
                onClick={() => onAskAI(sug)}
                className="rounded-lg border border-slate-200 bg-slate-100/60 px-2.5 py-1 text-slate-700 transition hover:border-amber-400 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {sug}
              </button>
            )
          )}
        </div>
      </div>

      {/* Grid: Verse of the Day + Quick Study Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Verse of the Day (2 cols) */}
        <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-500/10 via-amber-500/[0.02] to-white p-6 shadow-xs dark:border-amber-900/40 dark:bg-slate-900 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500 text-white">
                <Bookmark className="h-4 w-4" />
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                Versículo em Destaque
              </span>
            </div>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              {verseOfTheDay.category}
            </span>
          </div>

          <blockquote className="mt-4 font-serif text-lg leading-relaxed text-slate-900 dark:text-slate-100 sm:text-xl">
            "{verseOfTheDay.text}"
          </blockquote>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
              — {verseOfTheDay.reference} (NAA)
            </p>
          </div>

          {/* Actions for verse */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-amber-200/60 pt-4 dark:border-slate-800">
            <button
              onClick={() => onOpenQuickAction(verseOfTheDay.text, verseOfTheDay.reference)}
              className="flex items-center space-x-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-600"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Exegese com IA</span>
            </button>

            <button
              onClick={() =>
                onNavigate('bible', {
                  bookId: verseOfTheDay.bookId,
                  chapter: verseOfTheDay.chapter,
                })
              }
              className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Ler Capítulo Inteiro</span>
            </button>

            <button
              onClick={() =>
                onNavigate('studies', {
                  theme: `Estudo de ${verseOfTheDay.reference}`,
                  book: 'Romanos',
                  chapter: 8,
                })
              }
              className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Gerar Estudo Completo</span>
            </button>
          </div>
        </div>

        {/* Quick Study Navigation Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Temas Recomendados
              </h3>
              <span className="text-xs text-amber-800 dark:text-amber-400 font-semibold">Exegese</span>
            </div>
            <div className="mt-3 space-y-2.5">
              {quickStudyThemes.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    onNavigate('studies', {
                      theme: item.title,
                      book: item.book,
                      chapter: item.cap,
                    })
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-left transition hover:border-amber-300 hover:bg-amber-50/50 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {item.book} {item.cap} • {item.tag}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('studies')}
            className="mt-4 flex w-full items-center justify-center space-x-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <span>Ver Todos os Módulos de Estudo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Exploration Grid (Characters, Maps, Timeline, Tabernacle, Temple, Quiz) */}
      <div>
        <h2 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-100">
          Explorar Módulos Bíblicos & Históricos
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Characters */}
          <button
            onClick={() => onNavigate('characters')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white dark:bg-slate-800 dark:text-amber-400">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-300">
                Personagens Bíblicos
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Biografias exegéticas, genealogias, significado hebraico e lições de vida.
              </p>
            </div>
          </button>

          {/* Maps */}
          <button
            onClick={() => onNavigate('maps')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:bg-slate-800 dark:text-blue-400">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-300">
                Mapas & Geografia Bíblica
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Rotas do Êxodo, viagens apostólicas de Paulo e eventos na Terra Santa.
              </p>
            </div>
          </button>

          {/* Timeline */}
          <button
            onClick={() => onNavigate('timeline')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white dark:bg-slate-800 dark:text-purple-400">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 dark:text-slate-100 dark:group-hover:text-purple-300">
                Linha do Tempo Cronológica
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Da Criação à Igreja Primitiva com impérios, reis e períodos proféticos.
              </p>
            </div>
          </button>

          {/* Tabernacle */}
          <button
            onClick={() => onNavigate('tabernacle')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white dark:bg-slate-800 dark:text-amber-400">
              <Tent className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-300">
                O Tabernáculo no Deserto
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Modelo visual, peças sagradas e o simbolismo profético de Cristo.
              </p>
            </div>
          </button>

          {/* Temple */}
          <button
            onClick={() => onNavigate('temple')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:bg-slate-800 dark:text-emerald-400">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-300">
                Os Três Templos
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Salomão, Zorobabel e Herodes: arquitetura, história e cumprimento messiânico.
              </p>
            </div>
          </button>

          {/* Quiz */}
          <button
            onClick={() => onNavigate('quiz')}
            className="group flex items-start space-x-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white dark:bg-slate-800 dark:text-rose-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-700 dark:text-slate-100 dark:group-hover:text-rose-300">
                Quiz Bíblico Interativo
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Perguntas desafiadoras com feedback teológico e gerador com IA.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* User's Recent Notes & Favorites */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Notes */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Anotações Recentes
              </h3>
            </div>
            <button
              onClick={() => onNavigate('notes')}
              className="text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
            >
              Ver todas ({recentNotes.length})
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {recentNotes.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                Nenhuma anotação criada ainda. Clique em qualquer versículo para anotar!
              </p>
            ) : (
              recentNotes.slice(0, 3).map((note) => (
                <div
                  key={note.id}
                  onClick={() => onNavigate('notes')}
                  className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-amber-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {note.title}
                    </span>
                    {note.biblicalReference && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {note.biblicalReference}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                    {note.text}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Favorites */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4 text-rose-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Versículos & Conteúdos Salvos
              </h3>
            </div>
            <button
              onClick={() => onNavigate('favorites')}
              className="text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
            >
              Ver todos ({recentFavorites.length})
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {recentFavorites.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                Nenhum favorito salvo ainda.
              </p>
            ) : (
              recentFavorites.slice(0, 3).map((fav) => (
                <div
                  key={fav.id}
                  onClick={() => onNavigate('favorites')}
                  className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-amber-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {fav.title}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {fav.reference}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs italic text-slate-600 dark:text-slate-400">
                    "{fav.snippet}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

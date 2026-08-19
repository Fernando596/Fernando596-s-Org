import React, { useState } from 'react';
import {
  BookOpen,
  ArrowLeft,
  Clock,
  User,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Scroll,
  Tag as TagIcon,
  CheckCircle2
} from 'lucide-react';
import { useContent } from '../hooks/useContent';

interface ContentReaderViewProps {
  slug?: string;
  onBack?: () => void;
  onNavigateToBible?: (book: string, chapter: number, verse?: number) => void;
  onAskAI?: (prompt: string) => void;
  onOpenPricing?: () => void;
}

export const ContentReaderView: React.FC<ContentReaderViewProps> = ({
  slug,
  onBack,
  onNavigateToBible,
  onAskAI,
}) => {
  const { items, categories, params, updateFilters } = useContent({ status: 'published' });

  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(slug);
  const currentItem = items.find(i => i.slug === (selectedSlug || slug)) || (selectedSlug ? null : items[0]);

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 min-h-screen flex flex-col">
      {/* Topo do Reader */}
      <div className="bg-slate-950/80 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-20 backdrop-blur">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
              title="Voltar"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <h1 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Scroll className="w-5 h-5 text-amber-400" />
              Biblioteca Editorial & Estudos
            </h1>
            <p className="text-xs text-slate-400">
              Corpus bíblico estruturado, exegese, teologia e contexto histórico • <strong>100% Gratuito</strong>
            </p>
          </div>
        </div>

        {/* Filtro Rápido por Categoria */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => updateFilters({ category: undefined })}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              !params.category ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Todos
          </button>
          {categories.slice(0, 4).map((c) => (
            <button
              key={c.id}
              onClick={() => updateFilters({ category: c.id })}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                params.category === c.id ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Principal: Lista Lateral de Artigos + Leitor Central */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Painel Esquerdo: Lista de Estudos (4 colunas) */}
        <div className="lg:col-span-4 space-y-3 order-2 lg:order-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 px-1">
            <span>ARTIGOS & ESTUDOS DISPONÍVEIS</span>
            <span>{items.length} itens</span>
          </div>

          <div className="space-y-2.5 max-h-[calc(100vh-200px)] overflow-y-auto pr-1">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedSlug(item.slug)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  (selectedSlug || currentItem?.slug) === item.slug
                    ? 'bg-slate-800/90 border-amber-500/50 ring-1 ring-amber-500/30'
                    : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    {item.categoryName || item.contentType.replace('_', ' ')}
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" /> GRATUITO
                  </span>
                </div>

                <h3 className="font-semibold text-slate-100 text-sm line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                  {item.summary || item.excerpt}
                </p>

                <div className="flex items-center gap-3 mt-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {item.readingTimeMinutes} min
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="w-3 h-3" /> Verificado
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Painel Direito: Leitor do Conteúdo (8 colunas) */}
        <div className="lg:col-span-8 order-1 lg:order-2">
          {currentItem ? (
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
              {/* Header do Estudo */}
              <div className="space-y-3 pb-6 border-b border-slate-700/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      {currentItem.categoryName || 'Estudo Bíblico'}
                    </span>
                    <span className="text-xs text-slate-400">
                      Nível: <strong className="text-slate-200 capitalize">{currentItem.difficultyLevel}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onAskAI?.(`Explique em detalhes o conteúdo do estudo: "${currentItem.title}"`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 rounded-lg transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Estudar com IA
                    </button>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight leading-tight">
                  {currentItem.title}
                </h1>

                {currentItem.subtitle && (
                  <p className="text-base text-slate-300 font-medium">
                    {currentItem.subtitle}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    {currentItem.authorName || 'Comissão Editorial'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    {currentItem.readingTimeMinutes} min de leitura
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Fact-Check Rigoroso (Score {currentItem.qualityScore}%)
                  </span>
                </div>
              </div>

              {/* Corpo do Conteúdo Formatado */}
              <div className="prose prose-invert max-w-none space-y-4 text-slate-200 text-base leading-relaxed">
                {currentItem.content.split('\n\n').map((paragraph, pIdx) => {
                  if (paragraph.startsWith('# ')) {
                    return <h2 key={pIdx} className="text-2xl font-bold text-slate-100 pt-4 pb-1 border-b border-slate-700">{paragraph.replace('# ', '')}</h2>;
                  }
                  if (paragraph.startsWith('## ')) {
                    return <h3 key={pIdx} className="text-xl font-bold text-amber-300 pt-3">{paragraph.replace('## ', '')}</h3>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h4 key={pIdx} className="text-lg font-semibold text-slate-200">{paragraph.replace('### ', '')}</h4>;
                  }
                  if (paragraph.startsWith('> ')) {
                    return (
                      <blockquote key={pIdx} className="p-4 bg-slate-900/80 border-l-4 border-amber-500 rounded-r-xl italic text-slate-300 my-4">
                        {paragraph.replace('> ', '')}
                      </blockquote>
                    );
                  }
                  return <p key={pIdx} className="text-slate-300 leading-relaxed">{paragraph}</p>;
                })}
              </div>

              {/* Referências Bíblicas Associadas */}
              {currentItem.bibleReferences && currentItem.bibleReferences.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-700/60 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <TagIcon className="w-3.5 h-3.5 text-amber-400" />
                    Passagens Canônicas Vinculadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentItem.bibleReferences.map((ref, rIdx) => (
                      <button
                        key={rIdx}
                        onClick={() => onNavigateToBible?.(ref.bookId, ref.chapterStart, ref.verseStart)}
                        className="px-3 py-1.5 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/40 rounded-lg text-slate-200 transition-colors flex items-center gap-1"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        {ref.bookName} {ref.chapterStart}:{ref.verseStart}
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500">
              Selecione um artigo na lista ao lado para iniciar a leitura.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

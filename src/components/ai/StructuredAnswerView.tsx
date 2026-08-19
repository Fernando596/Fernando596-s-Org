// /src/components/ai/StructuredAnswerView.tsx
// Rich, anti-slop, structured visual presentation of Biblical AI responses (no giant walls of text)

import React, { useState } from 'react';
import {
  BookOpen,
  History,
  Languages,
  Landmark,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Heart,
  FileText,
  HelpCircle,
  Video,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { StructuredAIResponse, BiblicalReferenceItem } from '../../ai/schemas/aiSchemas';
import { AIFeedbackControl } from './AIFeedbackModal';

interface StructuredAnswerViewProps {
  response: StructuredAIResponse;
  onNavigateToBible?: (book: string, chapter: number) => void;
  onSaveToNotes?: (title: string, content: string, tags?: string[]) => void;
  onSaveToFavorites?: (ref: string, text: string) => void;
  onCreateStudy?: (theme: string, book?: string, chapter?: number) => void;
  onCreateQuiz?: (theme: string) => void;
  onCreateScript?: (theme: string) => void;
  onFollowUpClick?: (prompt: string) => void;
}

export const StructuredAnswerView: React.FC<StructuredAnswerViewProps> = ({
  response,
  onNavigateToBible,
  onSaveToNotes,
  onSaveToFavorites,
  onCreateStudy,
  onCreateQuiz,
  onCreateScript,
  onFollowUpClick,
}) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    main: true,
    exegesis: true,
    languages: true,
    historical: false,
    jewish: false,
    interpretations: false,
  });

  const [savedSuccess, setSavedSuccess] = useState<string | null>(null);

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveNote = () => {
    if (onSaveToNotes) {
      const fullContent = `${response.direct_answer}\n\n**Resumo:** ${response.summary}\n\n**Aplicações Práticas:**\n${response.practical_application.map((p) => `- ${p}`).join('\n')}`;
      onSaveToNotes(response.title, fullContent, [response.mode_used, response.metadata.intent]);
      setSavedSuccess('Anotação salva com sucesso!');
      setTimeout(() => setSavedSuccess(null), 3000);
    }
  };

  const handleSaveFavorite = (ref: BiblicalReferenceItem) => {
    if (onSaveToFavorites) {
      onSaveToFavorites(ref.reference, `${ref.description || response.summary}`);
      setSavedSuccess(`Referência ${ref.reference} favoritada!`);
      setTimeout(() => setSavedSuccess(null), 3000);
    }
  };

  const getConfidenceBadge = (confidence: 'high' | 'medium' | 'low') => {
    switch (confidence) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Alta Precisão Canônica
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            Debate Hermenêutico
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            Incerteza Textual / Hipótese
          </span>
        );
    }
  };

  return (
    <div className="w-full space-y-6 animate-fadeIn text-slate-800">
      {/* Toast Feedback */}
      {savedSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center justify-between shadow-xs">
          <span>{savedSuccess}</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        </div>
      )}

      {/* 1. Header & Title */}
      <div className="border-b border-slate-200/80 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
              Modo {response.mode_used}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs font-medium text-slate-500 bg-slate-100 border border-slate-200">
              Complexidade: {response.complexity}
            </span>
          </div>
          {getConfidenceBadge(response.confidence)}
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          {response.title}
        </h2>
      </div>

      {/* 2. Summary Card (Executive highlight) */}
      <div className="p-4.5 bg-gradient-to-br from-amber-50/70 via-amber-50/30 to-slate-50 border border-amber-200/70 rounded-2xl shadow-xs">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">Síntese Teológica</h4>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              {response.summary}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Direct Answer Section */}
      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" />
          Análise e Exposição Central
        </h3>
        <div className="text-sm md:text-base text-slate-700 leading-relaxed space-y-3 whitespace-pre-line font-normal">
          {response.direct_answer}
        </div>
      </div>

      {/* 4. Clickable Biblical References */}
      {response.biblical_references && response.biblical_references.length > 0 && (
        <div className="p-4.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-indigo-600" />
            Passagens Bíblicas Canônicas Relacionadas
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {response.biblical_references.map((ref, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-white border border-slate-200/80 rounded-xl hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-indigo-900 group-hover:text-indigo-600 transition-colors">
                    {ref.reference}
                  </span>
                  {ref.description && (
                    <p className="text-xs text-slate-500 line-clamp-1">{ref.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {onSaveToFavorites && (
                    <button
                      onClick={() => handleSaveFavorite(ref)}
                      title="Salvar nos Favoritos"
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  )}
                  {onNavigateToBible && (
                    <button
                      onClick={() => onNavigateToBible(ref.book, ref.chapter)}
                      title="Abrir no Leitor Bíblico"
                      className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                    >
                      Ler
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Original Languages (Greek / Hebrew) */}
      {response.original_languages && response.original_languages.length > 0 && (
        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
          <button
            onClick={() => toggleSection('languages')}
            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 font-bold text-sm text-slate-800">
              <Languages className="w-4 h-4 text-emerald-600" />
              <span>Análise das Línguas Originais ({response.original_languages.length} termos)</span>
            </div>
            {expandedSections.languages ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </button>
          {expandedSections.languages && (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 divide-y md:divide-y-0 divide-slate-100">
              {response.original_languages.map((term, idx) => (
                <div key={idx} className="p-3.5 bg-slate-50/70 border border-slate-200/70 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold font-serif text-slate-900">{term.word}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {term.language}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong className="text-slate-800">Transliteração:</strong> <em>{term.transliteration}</em>
                    {term.strong_number && ` • Strong: ${term.strong_number}`}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Significado:</strong> {term.meaning}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. Jewish Context (Second Temple) */}
      {response.jewish_context && response.jewish_context.length > 0 && (
        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
          <button
            onClick={() => toggleSection('jewish')}
            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 font-bold text-sm text-slate-800">
              <Landmark className="w-4 h-4 text-amber-600" />
              <span>Contexto Judaico e do Segundo Templo</span>
            </div>
            {expandedSections.jewish ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </button>
          {expandedSections.jewish && (
            <div className="p-4 space-y-2.5">
              {response.jewish_context.map((j, idx) => (
                <div key={idx} className="p-3 bg-amber-50/40 border border-amber-200/60 rounded-xl space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-900">{j.category}</span>
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed">{j.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 7. Historical Context & Geopolitics */}
      {response.historical_context && response.historical_context.length > 0 && (
        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
          <button
            onClick={() => toggleSection('historical')}
            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 font-bold text-sm text-slate-800">
              <History className="w-4 h-4 text-blue-600" />
              <span>Contexto Histórico e Geopolítico</span>
            </div>
            {expandedSections.historical ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </button>
          {expandedSections.historical && (
            <div className="p-4 space-y-2.5">
              {response.historical_context.map((h, idx) => (
                <div key={idx} className="p-3 bg-blue-50/40 border border-blue-200/60 rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-950">{h.period}</span>
                    {h.empire_or_power && (
                      <span className="text-xs font-medium text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded-md">
                        {h.empire_or_power}
                      </span>
                    )}
                  </div>
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed">{h.sociopolitical_context}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 8. Practical Application (Christian Life) */}
      {response.practical_application && response.practical_application.length > 0 && (
        <div className="p-4.5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-600" />
            Aplicações Práticas para a Vida Cristã
          </h4>
          <ul className="space-y-1.5">
            {response.practical_application.map((app, idx) => (
              <li key={idx} className="text-xs md:text-sm text-emerald-950 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 9. Uncertainties / Scholarly Nuances (Honesty in Scholarship) */}
      {response.uncertainties && response.uncertainties.length > 0 && (
        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1 text-xs text-slate-600">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            Nuances e Incertezas Acadêmicas:
          </span>
          <p>{response.uncertainties.join(' • ')}</p>
        </div>
      )}

      {/* 10. Quick 1-Click Action Bar */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-md space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Transformar esta resposta em novos recursos:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {onSaveToNotes && (
            <button
              onClick={handleSaveNote}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-xl text-xs font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              Salvar em Notas
            </button>
          )}

          {onCreateStudy && (
            <button
              onClick={() => {
                const primaryRef = response.biblical_references?.[0];
                onCreateStudy(response.title, primaryRef?.book, primaryRef?.chapter);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Gerar Estudo Completo
            </button>
          )}

          {onCreateQuiz && (
            <button
              onClick={() => onCreateQuiz(response.title)}
              className="flex items-center gap-1.5 px-3 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Criar Quiz
            </button>
          )}

          {onCreateScript && (
            <button
              onClick={() => onCreateScript(response.title)}
              className="flex items-center gap-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              <Video className="w-3.5 h-3.5" />
              Gerar Roteiro
            </button>
          )}
        </div>
      </div>

      {/* 11. Follow-up Deepening Questions */}
      {response.follow_up_questions && response.follow_up_questions.length > 0 && onFollowUpClick && (
        <div className="space-y-2 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Perguntas sugeridas para aprofundar:
          </span>
          <div className="flex flex-wrap gap-2">
            {response.follow_up_questions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onFollowUpClick(q)}
                className="text-left text-xs font-medium px-3 py-2 bg-white hover:bg-indigo-50/80 border border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 rounded-xl transition-colors shadow-2xs"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 12. Feedback System: 👍 Útil / 👎 Problemático com Taxonomia */}
      <AIFeedbackControl responseId={response.title} queryTitle={response.title} />

      {/* 13. Technical Telemetry Footer */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
        <span>Modelo: {response.metadata.model}</span>
        <span>Latência: {response.metadata.latency_ms}ms • RAG: {response.metadata.retrieval_chunks_used} chunks</span>
      </div>
    </div>
  );
};

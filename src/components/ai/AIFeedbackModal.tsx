// /src/components/ai/AIFeedbackModal.tsx
// Feedback system for AI responses: 👍 Useful / 👎 Problematic with issue taxonomy

import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Check, MessageSquare, AlertTriangle, X } from 'lucide-react';
import { analyticsService } from '../../services/analyticsService';

export type FeedbackIssueType =
  | 'biblical_info'
  | 'historical_context'
  | 'exegesis'
  | 'source'
  | 'incomplete_answer'
  | 'other';

interface AIFeedbackProps {
  responseId?: string;
  queryTitle?: string;
}

export const AIFeedbackControl: React.FC<AIFeedbackProps> = ({ responseId, queryTitle }) => {
  const [feedbackState, setFeedbackState] = useState<'none' | 'positive' | 'negative'>('none');
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedIssues, setSelectedIssues] = useState<FeedbackIssueType[]>([]);
  const [otherDetails, setOtherDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const issueOptions: { id: FeedbackIssueType; label: string }[] = [
    { id: 'biblical_info', label: 'Informação bíblica' },
    { id: 'historical_context', label: 'Contexto histórico' },
    { id: 'exegesis', label: 'Exegese' },
    { id: 'source', label: 'Fonte' },
    { id: 'incomplete_answer', label: 'Resposta incompleta' },
    { id: 'other', label: 'Outro' },
  ];

  const handlePositive = async () => {
    setFeedbackState('positive');
    setSubmitted(true);
    await analyticsService.trackEvent('ai_question' as any, {
      type: 'feedback_positive',
      responseId,
      queryTitle,
      timestamp: new Date().toISOString(),
    });
  };

  const handleNegativeClick = () => {
    setFeedbackState('negative');
    setShowIssueModal(true);
  };

  const toggleIssue = (id: FeedbackIssueType) => {
    if (selectedIssues.includes(id)) {
      setSelectedIssues(selectedIssues.filter((i) => i !== id));
    } else {
      setSelectedIssues([...selectedIssues, id]);
    }
  };

  const handleSubmitNegative = async () => {
    setShowIssueModal(false);
    setSubmitted(true);
    await analyticsService.trackEvent('ai_question' as any, {
      type: 'feedback_negative',
      responseId,
      queryTitle,
      issues: selectedIssues,
      otherDetails: selectedIssues.includes('other') ? otherDetails : undefined,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div className="flex flex-col gap-2 py-2 border-t border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500 dark:text-slate-400">Esta resposta foi útil?</span>
        <div className="flex items-center gap-2">
          {/* Botão Positivo */}
          <button
            onClick={handlePositive}
            disabled={submitted}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              feedbackState === 'positive'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
            }`}
            title="Resposta útil"
          >
            <ThumbsUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Resposta útil</span>
          </button>

          {/* Botão Negativo */}
          <button
            onClick={handleNegativeClick}
            disabled={submitted && feedbackState !== 'negative'}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              feedbackState === 'negative'
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
            }`}
            title="Resposta problemática"
          >
            <ThumbsDown className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span>Resposta problemática</span>
          </button>
        </div>
      </div>

      {submitted && feedbackState === 'positive' && (
        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <Check className="w-3 h-3" /> Obrigado pelo seu feedback!
        </span>
      )}

      {/* Modal / Dialog de Especificação do Erro */}
      {showIssueModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  O que estava errado?
                </h3>
              </div>
              <button
                onClick={() => setShowIssueModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Selecione os problemas identificados para que nossa equipe teológica e técnica possa calibrar o modelo:
            </p>

            <div className="space-y-2.5">
              {issueOptions.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedIssues.includes(opt.id)}
                    onChange={() => toggleIssue(opt.id)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                  />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>

            {selectedIssues.includes('other') && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Detalhes adicionais (opcional):
                </label>
                <textarea
                  value={otherDetails}
                  onChange={(e) => setOtherDetails(e.target.value)}
                  placeholder="Descreva o que esperava ou aponte a passagem correta..."
                  rows={2}
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowIssueModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSubmitNegative}
                disabled={selectedIssues.length === 0}
                className="px-4 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-xl transition-colors shadow-sm"
              >
                Enviar Feedback
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

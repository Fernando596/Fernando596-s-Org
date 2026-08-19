import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Landmark,
  Languages,
  FileText,
  Video,
  HelpCircle,
  X,
  Copy,
  Check,
  BookmarkPlus,
  Loader2,
} from 'lucide-react';
import { ApiService } from '../services/api';
import { StudyLevel } from '../types';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceText: string;
  reference?: string;
  defaultAction?:
    | 'deep_dive'
    | 'historical_context'
    | 'jewish_context'
    | 'greek_hebrew'
    | 'sermon_outline'
    | 'script'
    | 'quiz';
  onSaveToNotes?: (title: string, content: string, reference: string) => void;
  onSaveToFavorites?: (title: string, snippet: string, reference: string) => void;
}

export const QuickActionModal: React.FC<QuickActionModalProps> = ({
  isOpen,
  onClose,
  sourceText,
  reference = '',
  defaultAction = 'deep_dive',
  onSaveToNotes,
  onSaveToFavorites,
}) => {
  const [activeAction, setActiveAction] = useState(defaultAction);
  const [level] = useState<StudyLevel>('intermediario');
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedNote, setSavedNote] = useState(false);
  const [savedFav, setSavedFav] = useState(false);

  const actionButtons = [
    { id: 'deep_dive', label: 'Aprofundar Exegese', icon: Sparkles },
    { id: 'historical_context', label: 'Contexto Histórico', icon: Landmark },
    { id: 'jewish_context', label: 'Contexto Judaico', icon: BookOpen },
    { id: 'greek_hebrew', label: 'Grego & Hebraico', icon: Languages },
    { id: 'sermon_outline', label: 'Esboço de Pregação', icon: FileText },
    { id: 'script', label: 'Roteiro de Vídeo', icon: Video },
    { id: 'quiz', label: 'Criar Quiz', icon: HelpCircle },
  ];

  const handleExecute = async (actionType: any) => {
    setActiveAction(actionType);
    setIsLoading(true);
    setResult('');
    try {
      const res = await ApiService.executeAction(actionType, sourceText, reference, level);
      setResult(res.result);
    } catch (err: any) {
      setResult(`Não foi possível executar a ação: ${err?.message || 'Erro de conexão'}`);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (isOpen && sourceText) {
      handleExecute(defaultAction);
    }
  }, [isOpen, sourceText]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveNote = () => {
    if (onSaveToNotes) {
      onSaveToNotes(
        `Estudo Rápido: ${reference || 'Passagem'}`,
        result || sourceText,
        reference
      );
      setSavedNote(true);
      setTimeout(() => setSavedNote(false), 2000);
    }
  };

  const handleSaveFavorite = () => {
    if (onSaveToFavorites) {
      onSaveToFavorites(
        reference || 'Texto Bíblico',
        sourceText.slice(0, 100),
        reference
      );
      setSavedFav(true);
      setTimeout(() => setSavedFav(false), 2000);
    }
  };

  return (
    <div
      id="quick-action-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-md"
    >
      <div
        id="quick-action-modal-card"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-cinzel font-bold text-white">
                Ações Bíblicas Inteligentes
              </h3>
              <p className="text-xs text-slate-400">
                {reference ? `Passagem: ${reference}` : 'Conteúdo selecionado'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Pills Bar */}
        <div className="flex space-x-1.5 overflow-x-auto border-b border-slate-800 bg-[#0A0F1E] p-3">
          {actionButtons.map((btn) => {
            const Icon = btn.icon;
            const isActive = activeAction === btn.id;
            return (
              <button
                key={btn.id}
                id={`btn-action-${btn.id}`}
                onClick={() => handleExecute(btn.id)}
                className={`flex shrink-0 items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-slate-950 font-bold shadow-xs'
                    : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* Source quote */}
          <div className="mb-4 rounded-xl border-l-4 border-[#C5A059] bg-[#0A0F1E] p-3 text-xs text-slate-300">
            <span className="font-bold text-[#E5C378]">Texto base: </span>
            <span className="italic">"{sourceText}"</span>
          </div>

          {/* AI Result */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-[#C5A059]" />
              <p className="mt-3 text-sm font-medium">Consultando fontes históricas e exegéticas...</p>
            </div>
          ) : (
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
              {result || 'Selecione uma ação para gerar análise detalhada.'}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-[#0A0F1E] px-5 py-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSaveNote}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 shadow-xs hover:bg-slate-700"
            >
              {savedNote ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <FileText className="h-3.5 w-3.5" />}
              <span>{savedNote ? 'Salvo em Anotações' : 'Salvar em Anotações'}</span>
            </button>

            <button
              onClick={handleSaveFavorite}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 shadow-xs hover:bg-slate-700"
            >
              {savedFav ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
              <span>{savedFav ? 'Favoritado' : 'Favoritar'}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 rounded-lg bg-[#C5A059] px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-[#D4AF37]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-slate-950" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copiado!' : 'Copiar Texto'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

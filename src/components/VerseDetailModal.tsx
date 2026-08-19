import React from 'react';
import {
  X,
  BookOpen,
  Sparkles,
  BookmarkPlus,
  FileText,
  Copy,
  Check,
  Languages,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { BibleVerse } from '../types';

interface VerseDetailModalProps {
  verse: BibleVerse | null;
  bookName: string;
  chapterNumber: number;
  isOpen: boolean;
  onClose: () => void;
  onAskAI: (prompt: string) => void;
  onGenerateStudy: (theme: string, book: string, chapter: number) => void;
  onSaveToNotes: (title: string, content: string, reference: string) => void;
  onSaveToFavorites: (title: string, snippet: string, reference: string) => void;
}

export const VerseDetailModal: React.FC<VerseDetailModalProps> = ({
  verse,
  bookName,
  chapterNumber,
  isOpen,
  onClose,
  onAskAI,
  onGenerateStudy,
  onSaveToNotes,
  onSaveToFavorites,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [savedNote, setSavedNote] = React.useState(false);
  const [savedFav, setSavedFav] = React.useState(false);

  if (!isOpen || !verse) return null;

  const verseNumber = verse.verse;
  const referenceStr = `${bookName} ${chapterNumber}:${verseNumber}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${verse.text}" — ${referenceStr} (NAA)`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveNote = () => {
    onSaveToNotes(
      `Meditação: ${referenceStr}`,
      `"${verse.text}"\n\nNotas:\n${verse.historicalNotes || ''}`,
      referenceStr
    );
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 2000);
  };

  const handleSaveFav = () => {
    onSaveToFavorites(referenceStr, verse.text, referenceStr);
    setSavedFav(true);
    setTimeout(() => setSavedFav(false), 2000);
  };

  return (
    <div
      id="verse-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-md"
    >
      <div
        id="verse-detail-card"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-cinzel font-bold text-white">
                {referenceStr}
              </h3>
              <p className="text-xs text-slate-400">
                Nova Almeida Atualizada (NAA)
              </p>
            </div>
          </div>
          <button
            id="btn-close-verse-modal"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Main Verse Box */}
          <div className="rounded-xl border border-[#C5A059]/30 bg-[#0A0F1E] p-4 shadow-inner">
            <p className="text-base font-scripture leading-relaxed text-[#F3E8CB] sm:text-lg">
              <span className="mr-2 font-bold text-[#C5A059]">
                {verseNumber}.
              </span>
              {verse.text}
            </p>
          </div>

          {/* Keywords & Hebrew/Greek Keys */}
          {((verse.keywords && verse.keywords.length > 0) || (verse.hebrewGreekKeys && verse.hebrewGreekKeys.length > 0)) && (
            <div>
              <h4 className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                <Languages className="h-3.5 w-3.5" />
                <span>Palavras Originais & Chaves de Concordância</span>
              </h4>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {verse.hebrewGreekKeys && verse.hebrewGreekKeys.map((kw, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-800 bg-[#131C31] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        {kw.word}
                      </span>
                      {kw.strong && (
                        <span className="rounded bg-[#C5A059]/20 border border-[#C5A059]/40 px-1.5 py-0.5 text-[10px] font-mono font-bold text-[#E5C378]">
                          {kw.strong}
                        </span>
                      )}
                    </div>
                    {kw.original && (
                      <p className="mt-0.5 font-serif text-xs text-[#C5A059]">
                        {kw.original} ({kw.transliteration})
                      </p>
                    )}
                    {kw.meaning && (
                      <p className="mt-1 text-xs text-slate-300">
                        {kw.meaning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Historical & Exegesis Notes */}
          {verse.historicalNotes && (
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                Comentário Histórico-Exegético
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {verse.historicalNotes}
              </p>
            </div>
          )}

          {/* Cross References */}
          {verse.crossReferences && verse.crossReferences.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Referências Cruzadas
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {verse.crossReferences.map((ref, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onAskAI(`Explique a conexão bíblica e teológica entre ${referenceStr} e ${ref}.`);
                      onClose();
                    }}
                    className="flex items-center space-x-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-semibold text-slate-300 shadow-xs hover:border-[#C5A059]/60 hover:bg-[#131C31]"
                  >
                    <span>{ref}</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0A0F1E] px-5 py-3.5">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSaveFav}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-xs hover:bg-slate-700"
            >
              {savedFav ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
              <span>{savedFav ? 'Favoritado' : 'Favoritar'}</span>
            </button>

            <button
              onClick={handleSaveNote}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-xs hover:bg-slate-700"
            >
              {savedNote ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <FileText className="h-3.5 w-3.5" />}
              <span>{savedNote ? 'Salvo' : 'Anotar'}</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-xs hover:bg-slate-700"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                onAskAI(`Por favor, faça uma exegese aprofundada com contexto histórico, gramatical e aplicação prática de ${referenceStr}: "${verse.text}"`);
                onClose();
              }}
              className="flex items-center space-x-1.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-xs transition hover:brightness-110"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Perguntar à IA</span>
            </button>

            <button
              onClick={() => {
                onGenerateStudy(`Estudo sobre ${referenceStr}`, bookName, chapterNumber);
                onClose();
              }}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-slate-700"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[#C5A059]" />
              <span>Gerar Estudo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

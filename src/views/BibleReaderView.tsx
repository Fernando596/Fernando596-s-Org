import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  Check,
  Copy,
  Info,
  BookmarkPlus,
  FileText,
  CheckCircle2,
  Share2,
  Sliders,
  Layers,
} from 'lucide-react';
import { BibleBook, BibleChapter, BibleVerse, StudyLevel } from '../types';
import { BIBLE_BOOKS } from '../data/bibleBooks';
import { DEMO_CHAPTERS, generateFallbackChapter } from '../data/bibleChaptersDemo';

interface BibleReaderViewProps {
  initialBookId?: string;
  initialChapter?: number;
  studyLevel?: StudyLevel;
  onVerseClick?: (verse: BibleVerse, bookName: string, chapterNumber: number) => void;
  onAskAI: (prompt: string) => void;
  onGenerateStudy: (theme: string, book?: string, chapter?: number) => void;
  onChapterCompleted?: (chapterKey: string, title: string) => void;
  onSaveNote?: (title: string, content: string, reference?: string) => void;
  onSaveFavorite?: (title: string, snippet: string, reference?: string) => void;
}

export const BibleReaderView: React.FC<BibleReaderViewProps> = ({
  initialBookId = 'GEN',
  initialChapter = 1,
  studyLevel = 'intermediario',
  onVerseClick,
  onAskAI,
  onGenerateStudy,
  onChapterCompleted,
  onSaveNote,
  onSaveFavorite,
}) => {
  const [selectedBookId, setSelectedBookId] = useState(initialBookId);
  const [selectedChapterNumber, setSelectedChapterNumber] = useState(initialChapter);
  const [testamentFilter, setTestamentFilter] = useState<'ALL' | 'AT' | 'NT'>('ALL');
  const [bookSearch, setBookSearch] = useState('');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [showOriginals, setShowOriginals] = useState(true);
  const [selectedVerses, setSelectedVerses] = useState<number[]>([]);
  const [isBookSelectorOpen, setIsBookSelectorOpen] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const selectedBook: BibleBook = useMemo(() => {
    return BIBLE_BOOKS.find((b) => b.id === selectedBookId) || BIBLE_BOOKS[0];
  }, [selectedBookId]);

  const currentChapterData: BibleChapter = useMemo(() => {
    const key = `${selectedBookId}-${selectedChapterNumber}`;
    if (DEMO_CHAPTERS[key]) {
      return DEMO_CHAPTERS[key];
    }
    return generateFallbackChapter(selectedBook.id, selectedBook.name, selectedChapterNumber);
  }, [selectedBookId, selectedChapterNumber, selectedBook]);

  const chapterKey = `${selectedBookId}-${selectedChapterNumber}`;

  const filteredBooks = useMemo(() => {
    return BIBLE_BOOKS.filter((b) => {
      const matchTestament = testamentFilter === 'ALL' || b.testament === testamentFilter;
      const matchSearch =
        b.name.toLowerCase().includes(bookSearch.toLowerCase()) ||
        b.category.toLowerCase().includes(bookSearch.toLowerCase());
      return matchTestament && matchSearch;
    });
  }, [testamentFilter, bookSearch]);

  const handlePrevChapter = () => {
    if (selectedChapterNumber > 1) {
      setSelectedChapterNumber(selectedChapterNumber - 1);
      setSelectedVerses([]);
    } else {
      const currentIdx = BIBLE_BOOKS.findIndex((b) => b.id === selectedBookId);
      if (currentIdx > 0) {
        const prevBook = BIBLE_BOOKS[currentIdx - 1];
        setSelectedBookId(prevBook.id);
        setSelectedChapterNumber(prevBook.chaptersCount);
        setSelectedVerses([]);
      }
    }
  };

  const handleNextChapter = () => {
    if (selectedChapterNumber < selectedBook.chaptersCount) {
      setSelectedChapterNumber(selectedChapterNumber + 1);
      setSelectedVerses([]);
    } else {
      const currentIdx = BIBLE_BOOKS.findIndex((b) => b.id === selectedBookId);
      if (currentIdx < BIBLE_BOOKS.length - 1) {
        const nextBook = BIBLE_BOOKS[currentIdx + 1];
        setSelectedBookId(nextBook.id);
        setSelectedChapterNumber(1);
        setSelectedVerses([]);
      }
    }
  };

  const toggleSelectVerse = (verseNum: number) => {
    setSelectedVerses((prev) =>
      prev.includes(verseNum) ? prev.filter((n) => n !== verseNum) : [...prev, verseNum]
    );
  };

  const handleBatchCopy = () => {
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    const versesText = sorted
      .map((num) => {
        const v = currentChapterData.verses.find((item) => item.verse === num);
        return `${num}. ${v?.text || ''}`;
      })
      .join('\n');
    const ref = `${selectedBook.name} ${selectedChapterNumber}:${sorted.join(',')}`;
    navigator.clipboard.writeText(`${ref}\n\n${versesText}`);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const handleBatchAIExegesis = () => {
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    const versesText = sorted
      .map((num) => {
        const v = currentChapterData.verses.find((item) => item.verse === num);
        return `${num}. ${v?.text || ''}`;
      })
      .join('\n');
    const ref = `${selectedBook.name} ${selectedChapterNumber}:${sorted.join(',')}`;
    onAskAI(
      `Faça uma exegese aprofundada dos seguintes versículos de ${ref}:\n\n${versesText}\n\nAnalise o contexto histórico, termos no original (hebraico/grego), teologia e aplicações práticas.`
    );
  };

  const getReaderFontClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'text-sm leading-relaxed';
      case 'lg':
        return 'text-lg leading-relaxed';
      case 'xl':
        return 'text-xl leading-loose';
      case 'base':
      default:
        return 'text-base leading-relaxed';
    }
  };

  return (
    <div id="bible-reader-container" className="space-y-6">
      {/* Top Navigation & Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between">
        {/* Book & Chapter Trigger */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsBookSelectorOpen(!isBookSelectorOpen)}
            className="flex items-center space-x-2 rounded-xl border border-[#C5A059]/40 bg-[#0A0F1E] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:border-[#C5A059] hover:bg-[#131C31]"
          >
            <BookOpen className="h-4 w-4 text-[#C5A059]" />
            <span className="font-cinzel text-sm">{selectedBook.name}</span>
            <span className="rounded bg-[#C5A059]/20 px-2 py-0.5 text-xs font-bold text-[#E5C378]">
              Cap. {selectedChapterNumber}
            </span>
          </button>

          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrevChapter}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0A0F1E] text-slate-300 transition hover:border-slate-700 hover:text-white"
              title="Capítulo Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextChapter}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0A0F1E] text-slate-300 transition hover:border-slate-700 hover:text-white"
              title="Próximo Capítulo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Reader Options (Font Size & Original Languages Toggle) */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setShowOriginals(!showOriginals)}
            className={`flex items-center space-x-1.5 rounded-xl px-3 py-2 font-medium transition ${
              showOriginals
                ? 'border border-[#C5A059] bg-[#C5A059]/15 text-[#E5C378] font-bold'
                : 'border border-slate-800 bg-[#0A0F1E] text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>Léxico / Strong</span>
          </button>

          {/* Font size pill */}
          <div className="flex rounded-xl border border-slate-800 bg-[#0A0F1E] p-0.5">
            {(['sm', 'base', 'lg', 'xl'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFontSize(s)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase transition ${
                  fontSize === s
                    ? 'bg-[#C5A059] text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s === 'sm' ? 'P' : s === 'base' ? 'M' : s === 'lg' ? 'G' : 'XG'}
              </button>
            ))}
          </div>

          {onChapterCompleted && (
            <button
              onClick={() =>
                onChapterCompleted(
                  chapterKey,
                  `${selectedBook.name} ${selectedChapterNumber}`
                )
              }
              className="flex items-center space-x-1.5 rounded-xl border border-slate-800 bg-[#0A0F1E] px-3 py-2 font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Marcar Lido</span>
            </button>
          )}
        </div>
      </div>

      {/* Book & Chapter Modal Drawer */}
      {isBookSelectorOpen && (
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-4">
            <h3 className="text-sm font-cinzel font-bold text-white">
              Selecione o Livro e Capítulo
            </h3>

            {/* Filter buttons */}
            <div className="flex items-center space-x-2">
              <div className="flex rounded-xl border border-slate-800 bg-[#0A0F1E] p-0.5 text-xs">
                {(['ALL', 'AT', 'NT'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTestamentFilter(t)}
                    className={`rounded-lg px-3 py-1 font-semibold transition ${
                      testamentFilter === t
                        ? 'bg-[#C5A059] text-slate-950'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t === 'ALL' ? 'Todos' : t === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              placeholder="Buscar livro bíblico..."
              className="w-full rounded-xl border border-slate-800 bg-[#0A0F1E] py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
            />
          </div>

          {/* Book List Grid */}
          <div className="grid max-h-60 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredBooks.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  setSelectedBookId(b.id);
                  setSelectedChapterNumber(1);
                  setSelectedVerses([]);
                }}
                className={`rounded-xl border p-2.5 text-left transition ${
                  selectedBookId === b.id
                    ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#E5C378] font-bold'
                    : 'border-slate-800 bg-[#0A0F1E] text-slate-300 hover:border-slate-700 hover:bg-[#131C31]'
                }`}
              >
                <span className="block text-xs font-bold">{b.name}</span>
                <span className="text-[10px] text-slate-500">{b.chaptersCount} caps</span>
              </button>
            ))}
          </div>

          {/* Chapter Selector for Selected Book */}
          <div className="border-t border-slate-800 pt-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Capítulos de {selectedBook.name}:
            </span>
            <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
              {Array.from({ length: selectedBook.chaptersCount }, (_, i) => i + 1).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setSelectedChapterNumber(c);
                    setSelectedVerses([]);
                    setIsBookSelectorOpen(false);
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition ${
                    selectedChapterNumber === c
                      ? 'bg-[#C5A059] text-slate-950 font-black shadow-xs'
                      : 'border border-slate-800 bg-[#0A0F1E] text-slate-300 hover:border-[#C5A059]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chapter Overview & Context Card */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 px-2.5 py-0.5 text-xs font-bold text-[#E5C378]">
                {selectedBook.category}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {selectedBook.testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'}
              </span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-cinzel font-bold text-white">
              {selectedBook.name} {selectedChapterNumber}
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() =>
                onAskAI(
                  `Faça uma introdução exegética e panorâmica completa de ${selectedBook.name} capítulo ${selectedChapterNumber}.`
                )
              }
              className="flex items-center space-x-1.5 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 px-3.5 py-2 text-xs font-bold text-[#E5C378] hover:bg-[#C5A059]/25 transition"
            >
              <Sparkles className="h-4 w-4" />
              <span>Panorama do Capítulo IA</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
          {currentChapterData.summary}
        </p>

        {currentChapterData.historicalContext && (
          <div className="rounded-xl border border-slate-800 bg-[#0A0F1E] p-3 text-xs text-slate-400">
            <strong className="text-slate-300">Contexto Histórico:</strong> {currentChapterData.historicalContext}
          </div>
        )}
      </div>

      {/* Verses Selection Floating Action Bar */}
      {selectedVerses.length > 0 && (
        <div className="sticky top-4 z-20 flex items-center justify-between rounded-xl border border-[#C5A059] bg-[#0A0F1E]/95 p-3 shadow-2xl backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C5A059] text-xs font-bold text-slate-950">
              {selectedVerses.length}
            </span>
            <span className="text-xs font-semibold text-slate-200">
              versículos selecionados
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleBatchCopy}
              className="flex items-center space-x-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedNotification ? 'Copiado!' : 'Copiar'}</span>
            </button>

            <button
              onClick={handleBatchAIExegesis}
              className="flex items-center space-x-1.5 rounded-lg bg-[#C5A059] px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-[#D4AF37]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Exegese Conjunta IA</span>
            </button>

            <button
              onClick={() => setSelectedVerses([])}
              className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:text-slate-200"
            >
              Limpar
            </button>
          </div>
        </div>
      )}

      {/* Main Scripture Text Card */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8 shadow-xl">
        <div className="space-y-4">
          {currentChapterData.verses.map((verse) => {
            const isSelected = selectedVerses.includes(verse.verse);
            return (
              <div
                key={verse.verse}
                id={`verse-${selectedBookId}-${selectedChapterNumber}-${verse.verse}`}
                className={`group relative rounded-xl p-3 transition ${
                  isSelected
                    ? 'border border-[#C5A059] bg-[#C5A059]/10'
                    : 'border border-transparent hover:border-slate-800 hover:bg-[#0A0F1E]'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Verse Number button */}
                  <button
                    onClick={() => toggleSelectVerse(verse.verse)}
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold text-[#C5A059] transition hover:bg-[#C5A059] hover:text-slate-950"
                    title="Clique para selecionar versículo"
                  >
                    {verse.verse}
                  </button>

                  {/* Verse Content */}
                  <div className="flex-1">
                    <p
                      onClick={() => {
                        if (onVerseClick) {
                          onVerseClick(verse, selectedBook.name, selectedChapterNumber);
                        }
                      }}
                      className={`cursor-pointer font-scripture ${getReaderFontClass()} text-slate-200 hover:text-[#F3E8CB] transition`}
                      title="Clique no versículo para ver exegese, palavras no original e Strong"
                    >
                      {verse.text}
                    </p>

                    {/* Original Keys with Strong */}
                    {showOriginals && verse.hebrewGreekKeys && verse.hebrewGreekKeys.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {verse.hebrewGreekKeys.map((keyObj, kIdx) => (
                          <button
                            key={kIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onVerseClick) {
                                onVerseClick(verse, selectedBook.name, selectedChapterNumber);
                              }
                            }}
                            className="inline-flex items-center space-x-1.5 rounded-lg border border-[#C5A059]/30 bg-[#0A0F1E] px-2 py-0.5 text-[10px] text-[#E5C378] hover:border-[#C5A059] transition"
                            title={keyObj.meaning}
                          >
                            <span className="font-bold">{keyObj.word}</span>
                            <span className="font-serif text-[#C5A059]">({keyObj.original})</span>
                            <span className="font-mono text-slate-400">[{keyObj.strong}]</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Action Button on Hover */}
                  <button
                    onClick={() => {
                      if (onVerseClick) {
                        onVerseClick(verse, selectedBook.name, selectedChapterNumber);
                      }
                    }}
                    className="opacity-0 transition group-hover:opacity-100 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-[#E5C378]"
                    title="Abrir detalhes e estudo"
                  >
                    <Info className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">
          <button
            onClick={handlePrevChapter}
            className="flex items-center space-x-2 rounded-xl border border-slate-800 bg-[#0A0F1E] px-4 py-2 text-xs font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Capítulo Anterior</span>
          </button>

          <button
            onClick={handleNextChapter}
            className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-4 py-2 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 hover:brightness-110 transition"
          >
            <span>Próximo Capítulo</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

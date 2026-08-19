import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Sparkles,
  BookOpen,
  MapPin,
  Clock,
  Heart,
  ChevronRight,
  X,
  Languages,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import { BiblicalCharacter } from '../types';
import { BIBLICAL_CHARACTERS } from '../data/charactersData';

interface CharactersViewProps {
  onAskAI: (prompt: string) => void;
  onGenerateStudy: (theme: string) => void;
  onSaveToFavorites: (title: string, snippet: string, reference: string) => void;
}

export const CharactersView: React.FC<CharactersViewProps> = ({
  onAskAI,
  onGenerateStudy,
  onSaveToFavorites,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedCharacter, setSelectedCharacter] = useState<BiblicalCharacter | null>(null);

  const categories = [
    'ALL',
    'Patriarcas',
    'Profetas',
    'Reis',
    'Apóstolos',
    'Mulheres da Bíblia',
  ];

  const filteredCharacters = useMemo(() => {
    return BIBLICAL_CHARACTERS.filter((char) => {
      const matchCategory = selectedCategory === 'ALL' || char.category === selectedCategory;
      const matchSearch =
        char.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        char.nameMeaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
        char.role.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div id="characters-view-container" className="space-y-6 pb-16">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                Dicionário Biográfico de Personagens Bíblicos
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Genealogias, significados originais, contexto histórico e aplicações teológicas
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar personagem..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex space-x-2 overflow-x-auto border-t border-slate-100 pt-4 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat === 'ALL' ? 'Todos os Personagens' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Characters Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCharacters.map((char) => (
          <div
            key={char.id}
            onClick={() => setSelectedCharacter(char)}
            className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {char.category}
                </span>
                <span className="text-[10px] text-slate-400">{char.approximateDate}</span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-300">
                {char.name}
              </h3>
              <p className="font-serif text-xs font-semibold text-amber-700 dark:text-amber-400">
                {char.hebrewOrGreekName}
              </p>

              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                <strong>Significado:</strong> {char.nameMeaning}
              </p>

              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {char.biography}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-amber-800 dark:border-slate-800 dark:text-amber-400">
              <span>Ver biografia completa</span>
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Character Detail Modal */}
      {selectedCharacter && (
        <div
          id="character-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {selectedCharacter.category}
                  </span>
                  <span className="text-xs text-slate-500">
                    {selectedCharacter.approximateDate}
                  </span>
                </div>
                <h2 className="mt-1 text-xl font-black text-slate-900 dark:text-slate-100">
                  {selectedCharacter.name}
                </h2>
                <p className="font-serif text-xs text-amber-700 dark:text-amber-400">
                  {selectedCharacter.hebrewOrGreekName} • Significado: {selectedCharacter.nameMeaning}
                </p>
              </div>
              <button
                onClick={() => setSelectedCharacter(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {/* Role & Family */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <span className="text-[10px] font-black uppercase text-slate-500">Papel / Título</span>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {selectedCharacter.role}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <span className="text-[10px] font-black uppercase text-slate-500">Família / Genealogia</span>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {selectedCharacter.family}
                  </p>
                </div>
              </div>

              {/* Biography */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Biografia Exegética & Histórica
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedCharacter.biography}
                </p>
              </div>

              {/* Major Events */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Principais Acontecimentos Bíblicos
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedCharacter.majorEvents.map((evt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span>{evt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons */}
              <div className="rounded-xl bg-amber-50/60 p-4 dark:bg-amber-950/20">
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  Lições Práticas para a Vida Cristã
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedCharacter.lessons.map((ls, idx) => (
                    <li key={idx} className="text-xs text-slate-700 dark:text-slate-300">
                      • {ls}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Theological Significance & Debates */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <span className="text-[10px] font-black uppercase text-slate-500">Significado Teológico</span>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {selectedCharacter.theologicalSignificance}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <span className="text-[10px] font-black uppercase text-slate-500">Debates Acadêmicos / Controvérsias</span>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {selectedCharacter.controversiesOrDebates || 'Consenso histórico tradicional.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <button
                onClick={() => {
                  onSaveToFavorites(
                    selectedCharacter.name,
                    selectedCharacter.role,
                    selectedCharacter.biblicalReferences[0]
                  );
                }}
                className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Heart className="h-3.5 w-3.5 text-rose-500" />
                <span>Salvar Personagem</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    onAskAI(
                      `Faça uma análise teológica detalhada e exegética da vida e ministério de ${selectedCharacter.name} (${selectedCharacter.hebrewOrGreekName}), destacando lições para a liderança cristã hoje.`
                    );
                    setSelectedCharacter(null);
                  }}
                  className="flex items-center space-x-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-600"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Consultar com IA</span>
                </button>

                <button
                  onClick={() => {
                    onGenerateStudy(
                      `Biografia Expositiva de ${selectedCharacter.name}`
                    );
                    setSelectedCharacter(null);
                  }}
                  className="flex items-center space-x-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Gerar Pregação Biográfica</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

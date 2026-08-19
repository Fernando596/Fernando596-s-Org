import React, { useState } from 'react';
import {
  Heart,
  FileText,
  Trash2,
  Plus,
  Search,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  BookOpen,
  Tag,
  Share2,
} from 'lucide-react';
import { FavoriteItem, UserNote } from '../types';

interface FavoritesNotesViewProps {
  mode: 'favorites' | 'notes';
  favorites: FavoriteItem[];
  notes: UserNote[];
  onRemoveFavorite: (id: string) => void;
  onSaveNote: (title: string, text: string, reference?: string, tags?: string[]) => void;
  onDeleteNote: (id: string) => void;
  onAskAI: (prompt: string) => void;
  onNavigateToBible?: (book: string, chapter: number) => void;
}

export const FavoritesNotesView: React.FC<FavoritesNotesViewProps> = ({
  mode,
  favorites,
  notes,
  onRemoveFavorite,
  onSaveNote,
  onDeleteNote,
  onAskAI,
  onNavigateToBible,
}) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'notes'>(mode);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteRef, setNewNoteRef] = useState('');
  const [newNoteTag, setNewNoteTag] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteText.trim()) return;

    const tags = newNoteTag
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSaveNote(newNoteTitle, newNoteText, newNoteRef || undefined, tags);
    setNewNoteTitle('');
    setNewNoteText('');
    setNewNoteRef('');
    setNewNoteTag('');
    setIsCreatingNote(false);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredFavorites = favorites.filter((fav) =>
    fav.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fav.snippet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (fav.reference && fav.reference.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (note.biblicalReference && note.biblicalReference.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div id="favorites-notes-view-container" className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              {activeTab === 'favorites' ? <Heart className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            </div>
            <h1 className="text-2xl font-cinzel font-bold tracking-tight text-white">
              {activeTab === 'favorites' ? 'Meus Versículos & Estudos Favoritos' : 'Caderno de Anotações & Meditações'}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            {activeTab === 'favorites'
              ? 'Todos os textos, respostas e estudos salvos para consulta rápida e reflexão diária.'
              : 'Registre seus pensamentos, sermões, revelações e orações vinculadas aos textos bíblicos.'}
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex rounded-xl border border-slate-800 bg-[#0A0F1E] p-1 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 font-bold transition ${
              activeTab === 'favorites'
                ? 'bg-[#C5A059] text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>Favoritos ({favorites.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 font-bold transition ${
              activeTab === 'notes'
                ? 'bg-[#C5A059] text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Anotações ({notes.length})</span>
          </button>
        </div>
      </div>

      {/* Action and Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              activeTab === 'favorites'
                ? 'Buscar em seus favoritos salvos...'
                : 'Buscar em suas anotações...'
            }
            className="w-full rounded-xl border border-slate-800 bg-[#0F172A] py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
          />
        </div>

        {activeTab === 'notes' && (
          <button
            onClick={() => setIsCreatingNote(!isCreatingNote)}
            className="flex items-center justify-center space-x-2 rounded-xl bg-[#C5A059] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:bg-[#D4AF37]"
          >
            <Plus className="h-4 w-4" />
            <span>Nova Anotação</span>
          </button>
        )}
      </div>

      {/* Create Note Inline Form */}
      {isCreatingNote && activeTab === 'notes' && (
        <form
          onSubmit={handleCreateNote}
          className="rounded-2xl border border-[#C5A059]/40 bg-[#0F172A] p-6 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-cinzel font-bold text-white">
              Criar Nova Anotação Bíblica
            </h3>
            <button
              type="button"
              onClick={() => setIsCreatingNote(false)}
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Cancelar
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Título da Anotação
              </label>
              <input
                type="text"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                placeholder="Ex: Meditação em Romanos 8"
                className="mt-1 w-full rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300">
                Referência Bíblica (Opcional)
              </label>
              <input
                type="text"
                value={newNoteRef}
                onChange={(e) => setNewNoteRef(e.target.value)}
                placeholder="Ex: Rm 8:28"
                className="mt-1 w-full rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">
              Conteúdo / Reflexão / Esboço
            </label>
            <textarea
              rows={4}
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Escreva suas reflexões, revelações ou apontamentos..."
              className="mt-1 w-full rounded-xl border border-slate-800 bg-[#0A0F1E] p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">
              Tags (separadas por vírgula)
            </label>
            <input
              type="text"
              value={newNoteTag}
              onChange={(e) => setNewNoteTag(e.target.value)}
              placeholder="Ex: Pregação, Graça, Oração"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreatingNote(false)}
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-700"
            >
              Descartar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#C5A059] px-5 py-2 text-xs font-bold text-slate-950 hover:bg-[#D4AF37]"
            >
              Salvar Anotação
            </button>
          </div>
        </form>
      )}

      {/* Main List */}
      {activeTab === 'favorites' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFavorites.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-800 bg-[#0F172A] p-12 text-center text-slate-400">
              <Heart className="mx-auto h-12 w-12 text-slate-600" />
              <h3 className="mt-3 text-base font-cinzel font-bold text-slate-300">
                Nenhum favorito encontrado
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Você pode favoritar versículos durante a leitura ou salvar respostas da IA bíblica.
              </p>
            </div>
          ) : (
            filteredFavorites.map((fav) => (
              <div
                key={fav.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A] p-5 shadow-lg transition hover:border-[#C5A059]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 px-2 py-0.5 text-[10px] font-bold text-[#E5C378]">
                      {fav.reference || 'Versículo / Estudo'}
                    </span>
                    <button
                      onClick={() => onRemoveFavorite(fav.id)}
                      className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-rose-400 transition"
                      title="Remover dos favoritos"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-3 text-sm font-cinzel font-bold text-white">
                    {fav.title}
                  </h3>
                  <p className="mt-2 line-clamp-4 font-scripture text-xs leading-relaxed text-slate-300">
                    "{fav.snippet}"
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <button
                    onClick={() => handleCopy(fav.id, fav.snippet)}
                    className="flex items-center space-x-1 text-xs text-slate-400 hover:text-slate-200"
                  >
                    {copiedId === fav.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === fav.id ? 'Copiado' : 'Copiar'}</span>
                  </button>

                  <button
                    onClick={() =>
                      onAskAI(
                        `Faça uma meditação exegética e contextual aprofundada sobre a passagem favoritada "${fav.title}": "${fav.snippet}"`
                      )
                    }
                    className="flex items-center space-x-1 text-xs font-bold text-[#E5C378] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Estudar com IA</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Notes List */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-800 bg-[#0F172A] p-12 text-center text-slate-400">
              <FileText className="mx-auto h-12 w-12 text-slate-600" />
              <h3 className="mt-3 text-base font-cinzel font-bold text-slate-300">
                Nenhuma anotação criada
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Clique no botão "Nova Anotação" acima para registrar seus insights e reflexões bíblicas.
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A] p-5 shadow-lg transition hover:border-[#C5A059]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    {note.biblicalReference ? (
                      <span className="rounded bg-slate-800 border border-slate-700 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        {note.biblicalReference}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">
                        {note.createdAt}
                      </span>
                    )}

                    <button
                      onClick={() => onDeleteNote(note.id)}
                      className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-rose-400 transition"
                      title="Excluir anotação"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-2.5 text-sm font-cinzel font-bold text-white">
                    {note.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-300 line-clamp-6">
                    {note.text}
                  </p>

                  {note.tags && note.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {note.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="rounded bg-[#C5A059]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#E5C378]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <button
                    onClick={() => handleCopy(note.id, note.text)}
                    className="flex items-center space-x-1 text-xs text-slate-400 hover:text-slate-200"
                  >
                    {copiedId === note.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === note.id ? 'Copiado' : 'Copiar'}</span>
                  </button>

                  <button
                    onClick={() =>
                      onAskAI(
                        `Com base nesta anotação pessoal: "${note.title} - ${note.text}", elabore um esboço de pregação completo e pontos teológicos para aprofundamento.`
                      )
                    }
                    className="flex items-center space-x-1 text-xs font-bold text-[#E5C378] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Expandir Estudo</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

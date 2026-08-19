import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Landmark,
  Languages,
  CheckCircle2,
  Copy,
  Check,
  BookmarkPlus,
  FileText,
  Video,
  HelpCircle,
  Loader2,
  ChevronRight,
  Share2,
  Download,
  Trash2,
} from 'lucide-react';
import { GeneratedStudy, PlanLimits, StudyFormat, StudyLevel } from '../types';
import { ApiService } from '../services/api';
import { BIBLE_BOOKS } from '../data/bibleBooks';

interface StudyGeneratorViewProps {
  studyLevel?: StudyLevel;
  initialTheme?: string;
  initialBook?: string;
  initialChapter?: number;
  savedStudies?: GeneratedStudy[];
  limits?: PlanLimits | null;
  onOpenPricing?: () => void;
  onConsumeUsage?: (feature: 'chat' | 'study' | 'quiz') => Promise<any>;
  onSaveStudy?: (study: GeneratedStudy) => void;
  onDeleteStudy?: (id: string) => void;
  onSaveToNotes: (title: string, content: string, reference: string) => void;
  onSaveToFavorites: (title: string, snippet: string, reference: string) => void;
  onNavigateToQuiz?: (topic: string) => void;
  onAskAI?: (prompt: string) => void;
}

export const StudyGeneratorView: React.FC<StudyGeneratorViewProps> = ({
  studyLevel = 'intermediario',
  initialTheme = '',
  initialBook = '',
  initialChapter,
  savedStudies = [],
  limits,
  onOpenPricing,
  onConsumeUsage,
  onSaveStudy,
  onDeleteStudy,
  onSaveToNotes,
  onSaveToFavorites,
  onNavigateToQuiz,
  onAskAI,
}) => {
  const [theme, setTheme] = useState(initialTheme);
  const [selectedBook, setSelectedBook] = useState(initialBook);
  const [chapter, setChapter] = useState<string>(initialChapter ? String(initialChapter) : '');
  const [level, setLevel] = useState<StudyLevel>(studyLevel || 'intermediario');
  const [format, setFormat] = useState<StudyFormat>('pessoal');
  const [depth, setDepth] = useState('completo');
  const [objective, setObjective] = useState('');
  const [audience, setAudience] = useState('geral');

  const [activeStudy, setActiveStudy] = useState<GeneratedStudy | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'geral' | 'contexto' | 'exegese' | 'aplicacao'>('geral');

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!theme && !selectedBook) return;

    if (limits && limits.remaining.studyGenerations <= 0) {
      alert('Você atingiu temporariamente a cota técnica diária de geração de estudos. Este limite é renovado diariamente.');
      return;
    }

    setIsGenerating(true);
    try {
      const study = await ApiService.generateStudy({
        theme: theme || `${selectedBook} ${chapter || 1}`,
        book: selectedBook,
        chapter: chapter ? Number(chapter) : undefined,
        level,
        format,
        depth,
        objective,
        audience,
      });

      if (onConsumeUsage) {
        await onConsumeUsage('study');
      }

      setActiveStudy(study);
      if (onSaveStudy) {
        onSaveStudy(study);
      }
    } catch (err: any) {
      alert(`Erro ao gerar estudo: ${err?.message || 'Falha na conexão'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyStudy = () => {
    if (!activeStudy) return;
    const c = activeStudy.content;
    const md = `# ${c.title}\n\n**Texto Base:** ${c.baseText}\n**Nível:** ${activeStudy.level} | **Formato:** ${activeStudy.format}\n\n## 1. Introdução\n${c.introduction}\n\n## 2. Contexto Histórico e Cultural\n- **Histórico:** ${c.historicalContext}\n- **Judaico:** ${c.jewishContext || 'N/A'}\n- **Geográfico:** ${c.geographicalContext || 'N/A'}\n\n## 3. Exegese e Análise Textual\n${c.textAnalysis}\n\n**Línguas Originais:** ${c.originalLanguages || 'N/A'}\n\n## 4. Teologia Bíblica e Simbolismo\n${c.theology}\n\n## 5. Aplicações Práticas\n${c.practicalApplications.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n\n## 6. Perguntas para Reflexão\n${c.reflectionQuestions.map((q, i) => `- ${q}`).join('\n')}\n\n## 7. Conclusão\n${c.conclusion}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToNotesClick = () => {
    if (!activeStudy) return;
    onSaveToNotes(
      activeStudy.content.title,
      `${activeStudy.content.introduction}\n\n${activeStudy.content.textAnalysis}\n\n${activeStudy.content.practicalApplications.join('\n')}`,
      activeStudy.content.baseText
    );
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div id="study-generator-view" className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                Gerador de Estudos Bíblicos Avançado
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Crie estudos estruturados com rigor exegético, contexto judaico e aplicação prática
              </p>
            </div>
          </div>

          {limits && (
            <div
              className={`flex items-center space-x-1.5 self-start rounded-xl px-3 py-1.5 text-xs font-bold sm:self-auto ${
                limits.remaining.studyGenerations > 0
                  ? 'bg-amber-950/40 text-amber-300 border border-amber-800/80'
                  : 'bg-rose-950/50 text-rose-300 border border-rose-800'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {`${limits.remaining.studyGenerations}/${limits.studyGenerationLimit} estudos disponíveis hoje`}
              </span>
            </div>
          )}
        </div>

        {/* Study Generator Form */}
        <form onSubmit={handleGenerate} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Theme */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Tema ou Assunto Central
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Ex: A Justificação pela Fé, O Tabernáculo e Cristo, A Graça em Romanos 8..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {/* Book & Chapter */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Livro Base (Opcional)
                </label>
                <select
                  value={selectedBook}
                  onChange={(e) => setSelectedBook(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="">Geral / Temático</option>
                  {BIBLE_BOOKS.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Capítulo
                </label>
                <input
                  type="number"
                  min={1}
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  placeholder="Ex: 8"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Study Level */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Nível de Profundidade
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as StudyLevel)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="iniciante">Iniciante (Didático & Prático)</option>
                <option value="intermediario">Intermediário (Contextual & Exegético)</option>
                <option value="avancado">Avançado (Teologia Bíblica Profunda)</option>
                <option value="academico">Acadêmico (Original Grego/Hebraico)</option>
              </select>
            </div>

            {/* Study Format */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Formato Desejado
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as StudyFormat)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="pessoal">Estudo Bíblico Pessoal</option>
                <option value="aula">Aula para Escola Bíblica (EBD)</option>
                <option value="pregacao">Esboço de Pregação Expositiva</option>
                <option value="devocional">Devocional Diário</option>
                <option value="video">Roteiro para Vídeo / Podcast</option>
                <option value="grupo">Estudo para Pequenos Grupos</option>
              </select>
            </div>

            {/* Objective */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Objetivo do Estudo
              </label>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="Ex: Fortalecer a fé na provação"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {/* Submit button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={isGenerating || (!theme && !selectedBook)}
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-white shadow-md shadow-amber-500/20 transition hover:bg-amber-600 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Gerando Estudo...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Gerar Estudo Completo</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Generated Study Display */}
      {activeStudy && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center space-x-2">
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {activeStudy.format.toUpperCase()}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Nível {activeStudy.level} • Base: {activeStudy.content.baseText}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-black text-slate-900 dark:text-slate-100">
                {activeStudy.content.title}
              </h2>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleSaveToNotesClick}
                className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {savedSuccess ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <FileText className="h-3.5 w-3.5" />}
                <span>{savedSuccess ? 'Salvo em Notas' : 'Salvar em Notas'}</span>
              </button>

              <button
                onClick={handleCopyStudy}
                className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copiado MD' : 'Copiar Markdown'}</span>
              </button>

              {onNavigateToQuiz && (
                <button
                  onClick={() => onNavigateToQuiz(activeStudy.theme)}
                  className="flex items-center space-x-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-600"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Criar Quiz deste Estudo</span>
                </button>
              )}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-5 flex space-x-2 border-b border-slate-200 pb-2 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('geral')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'geral'
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Visão Geral & Introdução
            </button>
            <button
              onClick={() => setActiveTab('contexto')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'contexto'
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Contextos Histórico & Judaico
            </button>
            <button
              onClick={() => setActiveTab('exegese')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'exegese'
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Exegese & Línguas Originais
            </button>
            <button
              onClick={() => setActiveTab('aplicacao')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'aplicacao'
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Aplicações & Perguntas
            </button>
          </div>

          {/* Tab Content */}
          <div className="mt-6 space-y-6">
            {activeTab === 'geral' && (
              <div className="space-y-5">
                <div className="rounded-xl bg-amber-50/50 p-4 dark:bg-amber-950/20">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Objetivo Pedagógico & Espiritual
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    {activeStudy.content.objective}
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Introdução ao Estudo
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeStudy.content.introduction}
                  </p>
                </div>

                {activeStudy.content.summary && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                    <h4 className="text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Resumo Executivo
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeStudy.content.summary}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'contexto' && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Landmark className="h-4 w-4 text-amber-600" />
                    <span>Contexto Histórico & Político</span>
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeStudy.content.historicalContext}
                  </p>
                  {activeStudy.content.politicalContext && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong>Cenário Político:</strong> {activeStudy.content.politicalContext}
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <span>Contexto Judaico & Cultural</span>
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeStudy.content.jewishContext || 'Costumes pituais e alianças contemporâneas.'}
                  </p>
                  {activeStudy.content.socialContext && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong>Estrutura Social:</strong> {activeStudy.content.socialContext}
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'exegese' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Análise Exegética Expositiva
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeStudy.content.textAnalysis}
                  </p>
                </div>

                {activeStudy.content.originalLanguages && (
                  <div className="rounded-xl bg-amber-50/50 p-4 dark:bg-amber-950/20">
                    <h4 className="flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                      <Languages className="h-4 w-4" />
                      <span>Termos em Hebraico / Grego Koiné</span>
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeStudy.content.originalLanguages}
                    </p>
                  </div>
                )}

                {activeStudy.content.theology && (
                  <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Teologia Bíblica & Cristologia
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeStudy.content.theology}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'aplicacao' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Aplicações Práticas para a Vida Cristã
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {activeStudy.content.practicalApplications.map((app, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Perguntas para Reflexão & Discipulado
                  </h4>
                  <div className="mt-2.5 space-y-2">
                    {activeStudy.content.reflectionQuestions.map((q, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-amber-200 bg-amber-50/40 p-3 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-200"
                      >
                        {idx + 1}. {q}
                      </div>
                    ))}
                  </div>
                </div>

                {activeStudy.content.conclusion && (
                  <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-slate-50 p-4 dark:bg-slate-800/40">
                    <h4 className="text-xs font-bold uppercase text-slate-700 dark:text-slate-300">
                      Conclusão
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeStudy.content.conclusion}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Previously Saved Studies Library */}
      {savedStudies.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Meus Estudos Salvos ({savedStudies.length})
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedStudies.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {s.format}
                    </span>
                    <button
                      onClick={() => onDeleteStudy && onDeleteStudy(s.id)}
                      className="text-slate-400 hover:text-rose-500"
                      title="Excluir estudo"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {s.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {s.content.objective || s.content.introduction}
                  </p>
                </div>

                <button
                  onClick={() => setActiveStudy(s)}
                  className="mt-3 flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-amber-800 border border-slate-200 shadow-2xs hover:bg-amber-50 dark:bg-slate-800 dark:text-amber-400 dark:border-slate-700"
                >
                  <span>Abrir Estudo</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

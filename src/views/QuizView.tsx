import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  HelpCircle,
  Trophy,
  RotateCcw,
  Flame,
  Award,
  ChevronRight,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { DEMO_QUIZ_QUESTIONS } from '../data/quizzesData';
import { PlanLimits, QuizQuestion, StudyLevel } from '../types';
import { ApiService } from '../services/api';

interface QuizViewProps {
  limits?: PlanLimits | null;
  onOpenPricing?: () => void;
  onConsumeUsage?: (feature: 'chat' | 'study' | 'quiz') => Promise<any>;
  onAskAI: (prompt: string) => void;
  onUpdateStreak?: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  limits,
  onOpenPricing,
  onConsumeUsage,
  onAskAI,
  onUpdateStreak,
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(DEMO_QUIZ_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQ.correctAnswer) {
      setScore((prev) => prev + 10);
      if (onUpdateStreak) onUpdateStreak();
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowSummary(false);
  };

  const handleGenerateAIQuiz = async (theme: string) => {
    if (limits && limits.remaining.quizGenerations <= 0 && limits.planSlug === 'FREE') {
      if (onOpenPricing) onOpenPricing();
      return;
    }

    setIsGeneratingQuiz(true);
    try {
      const res = await ApiService.generateQuiz(theme, 'iniciante', 5);
      if (res.questions && res.questions.length > 0) {
        if (onConsumeUsage) {
          await onConsumeUsage('quiz');
        }
        setQuestions(res.questions);
        handleRestart();
      }
    } catch (err: any) {
      alert(`Erro ao gerar quiz: ${err?.message || 'Falha na conexão'}`);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  return (
    <div id="quiz-view-container" className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
              <Trophy className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-cinzel font-bold tracking-tight text-white">
              Quiz Bíblico Interativo & Gamificação
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Teste e aprofunde seus conhecimentos em teologia, personagens, profecias e história sagrada com feedback imediato.
          </p>
        </div>

        {/* Score and Streak Pill */}
        <div className="flex items-center space-x-3 rounded-xl border border-slate-800 bg-[#0A0F1E] px-4 py-2 text-xs shrink-0">
          <div className="flex items-center space-x-1.5 text-[#E5C378]">
            <Award className="h-4 w-4 text-[#C5A059]" />
            <span className="font-bold">{score} Pontos</span>
          </div>
          <span className="h-4 w-px bg-slate-800" />
          <div className="flex items-center space-x-1 text-amber-400">
            <Flame className="h-4 w-4" />
            <span className="font-bold">Em Alta</span>
          </div>
        </div>
      </div>

      {/* Main Quiz Area */}
      {!showSummary ? (
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:p-8">
          {/* Progress Bar & Counter */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-[#E5C378]">
              Questão {currentIndex + 1} de {questions.length}
            </span>
            <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-slate-300">
              {currentQ.category}
            </span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#0A0F1E]">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          {/* Question Title */}
          <div className="mt-6">
            <h2 className="text-lg font-cinzel font-bold leading-snug text-white sm:text-xl">
              {currentQ.question}
            </h2>
            {currentQ.hint && !isAnswered && (
              <p className="mt-2 flex items-center space-x-1.5 text-xs text-slate-400">
                <HelpCircle className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>Dica: {currentQ.hint}</span>
              </p>
            )}
          </div>

          {/* Options Grid */}
          <div className="mt-6 space-y-3">
            {currentQ.options?.map((option, idx) => {
              const isCorrect = option === currentQ.correctAnswer;
              const isUserChoice = selectedAnswer === option;

              let btnStyle =
                'border-slate-800 bg-[#0A0F1E] text-slate-200 hover:border-slate-700 hover:bg-[#131C31]';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-950/40 text-emerald-200 ring-2 ring-emerald-500/30';
                } else if (isUserChoice) {
                  btnStyle =
                    'border-rose-500 bg-rose-950/40 text-rose-200 ring-2 ring-rose-500/30';
                } else {
                  btnStyle = 'border-slate-900 bg-slate-950/40 text-slate-600 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option)}
                  disabled={isAnswered}
                  className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${btnStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-300">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>

                  {isAnswered && (
                    <div>
                      {isCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      )}
                      {isUserChoice && !isCorrect && (
                        <XCircle className="h-5 w-5 text-rose-400" />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box when Answered */}
          {isAnswered && (
            <div className="mt-6 space-y-4 rounded-xl border border-slate-800 bg-[#0A0F1E] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Explicação & Fundamento Bíblico
                </span>
                <span className="rounded bg-[#C5A059]/20 border border-[#C5A059]/40 px-2 py-0.5 text-[10px] font-bold text-[#E5C378]">
                  {currentQ.biblicalReference}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {currentQ.explanation}
              </p>

              <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                <button
                  onClick={() =>
                    onAskAI(
                      `Aprofunde exegeticamente o tema da pergunta: "${currentQ.question}" com base em ${currentQ.biblicalReference}.`
                    )
                  }
                  className="flex items-center space-x-1.5 text-xs font-semibold text-[#E5C378] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Aprofundar com IA</span>
                </button>

                <button
                  onClick={handleNextQuestion}
                  className="flex items-center space-x-1.5 rounded-lg bg-[#C5A059] px-4 py-2 text-xs font-bold text-slate-950 shadow-xs hover:bg-[#D4AF37] transition"
                >
                  <span>
                    {currentIndex < questions.length - 1
                      ? 'Próxima Questão'
                      : 'Ver Resultado Final'}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Summary Card */
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-[#0F172A] p-8 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E5C378]">
            <Trophy className="h-8 w-8" />
          </div>

          <h2 className="mt-4 text-2xl font-cinzel font-bold text-white">
            Quiz Concluído com Sucesso!
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Você demonstrou dedicação no estudo da Palavra de Deus.
          </p>

          <div className="mt-6 inline-flex items-center justify-center space-x-4 rounded-xl border border-slate-800 bg-[#0A0F1E] px-6 py-4">
            <div>
              <span className="block text-2xl font-black text-[#F3E8CB] font-cinzel">
                {score}
              </span>
              <span className="text-xs text-slate-400">Pontuação Total</span>
            </div>
            <span className="h-8 w-px bg-slate-800" />
            <div>
              <span className="block text-2xl font-black text-emerald-400 font-cinzel">
                {questions.length}
              </span>
              <span className="text-xs text-slate-400">Questões Respondidas</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={handleRestart}
              className="flex items-center justify-center space-x-2 rounded-xl border border-slate-700 bg-[#0A0F1E] px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-800 transition"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Jogar Novamente</span>
            </button>

            <button
              onClick={() => handleGenerateAIQuiz('Gênesis e Êxodo')}
              disabled={isGeneratingQuiz}
              className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 hover:brightness-110 transition"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isGeneratingQuiz ? 'Gerando Questões...' : 'Gerar Novo Quiz com IA'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Quick AI Quiz Themes */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl">
        <h3 className="text-sm font-cinzel font-bold text-white">
          Desafios Rápidos por Tópico Bíblico
        </h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Clique para gerar automaticamente um novo quiz especializado com inteligência artificial:
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Os Evangelhos & Vida de Jesus', tag: 'Novo Testamento' },
            { title: 'Tabernáculo e Tipologia', tag: 'Simbologia' },
            { title: 'Profetas & Cumprimentos', tag: 'Escatologia' },
            { title: 'Viagens e Epístolas de Paulo', tag: 'História' },
          ].map((theme, i) => (
            <button
              key={i}
              onClick={() => handleGenerateAIQuiz(theme.title)}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0A0F1E] p-4 text-left transition hover:border-[#C5A059]/60 hover:bg-[#131C31]"
            >
              <div>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                  {theme.tag}
                </span>
                <h4 className="mt-2 text-xs font-bold text-slate-200">
                  {theme.title}
                </h4>
              </div>
              <span className="mt-3 flex items-center text-[11px] font-bold text-[#C5A059]">
                Iniciar Desafio <ArrowRight className="ml-1 h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

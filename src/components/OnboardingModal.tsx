import React from 'react';
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  HelpCircle,
  ArrowRight,
  Compass,
  X,
} from 'lucide-react';
import { StudyLevel } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFlow: (view: string, level?: StudyLevel) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onSelectFlow,
}) => {
  if (!isOpen) return null;

  const pathways = [
    {
      id: 'flow-zero',
      view: 'dashboard',
      level: 'iniciante' as StudyLevel,
      title: 'Começar do zero',
      description: 'Visão geral amigável, plano de leitura diário e primeiros passos na Bíblia.',
      icon: Compass,
      badge: 'Recomendado',
      badgeColor: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800',
    },
    {
      id: 'flow-bible',
      view: 'bible',
      level: 'intermediario' as StudyLevel,
      title: 'Ler e navegar na Bíblia',
      description: 'Acesse os 66 livros com texto estruturado, notas exegéticas e referências cruzadas.',
      icon: BookOpen,
      badge: 'Texto Completo',
      badgeColor: 'bg-blue-950/60 text-blue-300 border border-blue-800',
    },
    {
      id: 'flow-study',
      view: 'studies',
      level: 'intermediario' as StudyLevel,
      title: 'Estudar um tema específico',
      description: 'Gere estudos exegéticos profundos em formatos de pregação, aula ou devocional.',
      icon: GraduationCap,
      badge: 'IA Exegética',
      badgeColor: 'bg-[#C5A059]/20 text-[#E5C378] border border-[#C5A059]/40',
    },
    {
      id: 'flow-ai',
      view: 'ai-chat',
      level: 'avancado' as StudyLevel,
      title: 'Tirar dúvidas com a IA Bíblica',
      description: 'Faça perguntas exegéticas, consulte contexto histórico e raízes em hebraico/grego.',
      icon: Sparkles,
      badge: 'Gemini 2.5',
      badgeColor: 'bg-purple-950/60 text-purple-300 border border-purple-800',
    },
    {
      id: 'flow-quiz',
      view: 'quiz',
      level: 'iniciante' as StudyLevel,
      title: 'Testar meus conhecimentos',
      description: 'Responda quizzes bíblicos interativos com explicações fundamentadas e ganhe pontos.',
      icon: HelpCircle,
      badge: 'Desafio',
      badgeColor: 'bg-rose-950/60 text-rose-300 border border-rose-800',
    },
  ];

  return (
    <div
      id="onboarding-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
    >
      <div
        id="onboarding-modal-container"
        className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl sm:p-8"
      >
        <button
          id="btn-close-onboarding"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          title="Fechar"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-2xl font-cinzel font-bold tracking-tight text-white">
            Bem-vindo à Bíblia Interativa IA
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Como você gostaria de começar sua jornada de estudo e edificação hoje?
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-1">
          {pathways.map((path) => {
            const Icon = path.icon;
            return (
              <button
                key={path.id}
                id={path.id}
                onClick={() => {
                  onSelectFlow(path.view, path.level);
                  onClose();
                }}
                className="group flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A0F1E] p-3.5 text-left transition hover:border-[#C5A059]/50 hover:bg-[#131C31]"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-300 shadow-xs group-hover:bg-[#C5A059] group-hover:text-slate-950 transition">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-slate-200 group-hover:text-[#F3E8CB]">
                        {path.title}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${path.badgeColor}`}>
                        {path.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {path.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-[#C5A059]" />
              </button>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            id="btn-skip-onboarding"
            onClick={onClose}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200"
          >
            Pular e ir direto para o Painel Principal
          </button>
        </div>
      </div>
    </div>
  );
};

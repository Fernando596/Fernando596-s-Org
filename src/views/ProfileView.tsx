import React from 'react';
import {
  User,
  Crown,
  Shield,
  BookOpen,
  Sparkles,
  Award,
  Bell,
  Settings,
  Download,
  Trash2,
  CheckCircle,
} from 'lucide-react';
import { UserProfile, StudyLevel } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onOpenPricing: () => void;
  onClearData?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onUpdateProfile,
  onOpenPricing,
  onClearData,
}) => {
  const safeProfile = profile || {
    name: 'Estudante',
    email: 'estudante@biblia.app',
    studyLevel: 'intermediario' as StudyLevel,
    fontSize: 'normal' as const,
    studyGoal: 'Estudo Diário',
    dailyVerseNotification: true,
    plan: 'FREE' as const,
  };

  const levels: { id: StudyLevel; label: string; desc: string }[] = [
    {
      id: 'iniciante',
      label: 'Iniciante / Devocional',
      desc: 'Linguagem simples, aplicações práticas e conceitos essenciais da fé.',
    },
    {
      id: 'intermediario',
      label: 'Intermediário / Líder',
      desc: 'Contexto histórico, referências cruzadas e esboços para ensino.',
    },
    {
      id: 'avancado',
      label: 'Avançado / Pregador',
      desc: 'Hermenêutica aprofundada, temas teológicos sistemáticos e homilética.',
    },
    {
      id: 'academico',
      label: 'Acadêmico / Exegético',
      desc: 'Grego, hebraico, crítica textual, léxicos Strong e debates históricos.',
    },
  ];

  const fontSizes: { id: 'small' | 'normal' | 'large' | 'xlarge'; label: string }[] = [
    { id: 'small', label: 'Compacta (14px)' },
    { id: 'normal', label: 'Padrão (16px)' },
    { id: 'large', label: 'Leitura Confortável (18px)' },
    { id: 'xlarge', label: 'Grande (22px)' },
  ];

  return (
    <div id="profile-view-container" className="mx-auto max-w-4xl space-y-6">
      {/* Header Profile Card */}
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:flex-row sm:p-8">
        <div className="flex items-center space-x-4">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#9B7B38] text-2xl font-cinzel font-bold text-slate-950 shadow-lg shadow-[#C5A059]/20">
            {safeProfile.name?.charAt(0) || 'U'}
            {safeProfile.plan === 'PREMIUM' && (
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-[#C5A059] border border-[#C5A059]">
                <Crown className="h-3.5 w-3.5" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-cinzel font-bold text-white">
                {safeProfile.name || 'Estudante da Palavra'}
              </h1>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  safeProfile.plan === 'PREMIUM'
                    ? 'bg-[#C5A059] text-slate-950 font-black'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}
              >
                {safeProfile.plan === 'PREMIUM' ? 'Plano PRO' : 'Plano Gratuito'}
              </span>
            </div>
            <p className="text-xs text-slate-400">{safeProfile.email || 'offline@biblia.app'}</p>
          </div>
        </div>

        {safeProfile.plan === 'FREE' && (
          <button
            onClick={onOpenPricing}
            className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110 shrink-0"
          >
            <Crown className="h-4 w-4" />
            <span>Fazer Upgrade para PRO</span>
          </button>
        )}
      </div>

      {/* Settings Sections Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Study Level Customization */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Award className="h-4 w-4 text-[#C5A059]" />
            <h3 className="text-sm font-cinzel font-bold text-white">
              Nível Padrão de Estudo Teológico
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Define a profundidade exegética das respostas da IA, comentários de versículos e estudos gerados.
          </p>

          <div className="space-y-2">
            {levels.map((lvl) => {
              const isSelected = (safeProfile.studyLevel || 'intermediario') === lvl.id;
              return (
                <div
                  key={lvl.id}
                  onClick={() => onUpdateProfile({ studyLevel: lvl.id })}
                  className={`cursor-pointer rounded-xl border p-3 transition ${
                    isSelected
                      ? 'border-[#C5A059] bg-[#0A0F1E] shadow-xs'
                      : 'border-slate-800 bg-[#0A0F1E]/50 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">
                      {lvl.label}
                    </span>
                    {isSelected && (
                      <CheckCircle className="h-4 w-4 text-[#C5A059]" />
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {lvl.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Typography & Reading Preferences */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <BookOpen className="h-4 w-4 text-[#C5A059]" />
            <h3 className="text-sm font-cinzel font-bold text-white">
              Tipografia & Leitura Bíblica
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Ajuste o tamanho e contraste visual para uma experiência imersiva de leitura da Palavra.
          </p>

          <div className="space-y-2">
            {fontSizes.map((fs) => {
              const isSelected = (safeProfile.fontSize || 'normal') === fs.id;
              return (
                <div
                  key={fs.id}
                  onClick={() => onUpdateProfile({ fontSize: fs.id })}
                  className={`cursor-pointer rounded-xl border p-3 transition ${
                    isSelected
                      ? 'border-[#C5A059] bg-[#0A0F1E]'
                      : 'border-slate-800 bg-[#0A0F1E]/50 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">
                      {fs.label}
                    </span>
                    {isSelected && (
                      <CheckCircle className="h-4 w-4 text-[#C5A059]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-800 bg-[#0A0F1E] p-3">
            <span className="text-xs font-bold text-[#E5C378]">
              Tema Visual Ativo:
            </span>
            <p className="mt-1 text-xs text-slate-300">
              <strong>Sophisticated Dark</strong> — Fundo escuro aveludado (#0A0F1E) com toques de Ouro Real (#C5A059).
            </p>
          </div>
        </div>
      </div>

      {/* Goal & Notifications */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Settings className="h-4 w-4 text-[#C5A059]" />
          <h3 className="text-sm font-cinzel font-bold text-white">
            Objetivo Devocional & Metas
          </h3>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300">
              Seu Foco Principal de Estudo
            </label>
            <input
              type="text"
              value={safeProfile.studyGoal || ''}
              onChange={(e) => onUpdateProfile({ studyGoal: e.target.value })}
              placeholder="Ex: Leitura completa do NT e preparação de sermões"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-[#0A0F1E] p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:border-[#C5A059] focus:outline-hidden"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A0F1E] p-3">
            <div>
              <span className="text-xs font-bold text-slate-200">
                Versículo do Dia Notificações
              </span>
              <p className="text-[11px] text-slate-400">
                Receba inspiração diária ao abrir o aplicativo.
              </p>
            </div>
            <input
              type="checkbox"
              checked={safeProfile.dailyVerseNotification ?? true}
              onChange={(e) =>
                onUpdateProfile({ dailyVerseNotification: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#C5A059]"
            />
          </div>
        </div>
      </div>

      {/* Privacy & Cloud Storage Info */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-xs text-slate-400">
        <div className="flex items-center space-x-3">
          <Shield className="h-5 w-5 text-emerald-400 shrink-0" />
          <span>
            Seus dados, anotações e progresso estão salvos de forma segura com persistência na nuvem e no dispositivo.
          </span>
        </div>

        {onClearData && (
          <button
            onClick={onClearData}
            className="flex items-center space-x-1 text-slate-500 hover:text-rose-400 transition"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Limpar Dados Locais</span>
          </button>
        )}
      </div>
    </div>
  );
};

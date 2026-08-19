import React from 'react';
import {
  BookOpen,
  Search,
  Flame,
  Crown,
} from 'lucide-react';
import { StudyLevel, UserProfile } from '../types';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  profile: UserProfile;
  streak: number;
  onOpenSearch: () => void;
  onOpenPricing: () => void;
  onLevelChange?: (level: StudyLevel) => void;
  hasGeminiKey?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  profile,
  streak,
  onOpenSearch,
  onOpenPricing,
  onLevelChange,
  hasGeminiKey = true,
}) => {
  const getLevelBadgeColor = (level: StudyLevel) => {
    switch (level) {
      case 'iniciante':
        return 'bg-emerald-950/40 text-emerald-300 border-emerald-800/80';
      case 'intermediario':
        return 'bg-blue-950/40 text-blue-300 border-blue-800/80';
      case 'avancado':
        return 'bg-[#C5A059]/15 text-[#E5C378] border-[#C5A059]/40';
      case 'academico':
        return 'bg-purple-950/40 text-purple-300 border-purple-800/80';
    }
  };

  const safeStudyLevel: StudyLevel = profile?.studyLevel || 'intermediario';
  const safeName = profile?.name || 'Estudante';
  const safePlan = profile?.plan || 'FREE';

  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/80 bg-[#0A0F1E]/95 px-4 backdrop-blur-md sm:px-6"
    >
      {/* Brand & Title */}
      <div className="flex items-center space-x-3">
        <button
          id="btn-brand-home"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#C5A059] to-[#9B7B38] text-slate-950 shadow-md shadow-[#C5A059]/20 font-black">
            <BookOpen className="h-5 w-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="flex items-center space-x-1.5 text-base font-cinzel font-bold tracking-tight text-white">
              <span>Bíblia Interativa</span>
              <span className="rounded-md bg-[#C5A059]/20 border border-[#C5A059]/40 px-1.5 py-0.5 text-[11px] font-black tracking-wider text-[#E5C378]">
                IA
              </span>
            </span>
            <p className="hidden text-[10px] uppercase tracking-widest text-[#C5A059]/80 sm:block">
              Exegese • Teologia • História
            </p>
          </div>
        </button>
      </div>

      {/* Center Search Bar */}
      <div className="hidden max-w-md flex-1 px-6 md:block">
        <button
          id="header-global-search-btn"
          onClick={onOpenSearch}
          className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#0F172A]/80 px-3.5 py-1.5 text-sm text-slate-400 shadow-sm transition hover:border-[#C5A059]/40 hover:bg-[#131C31]"
        >
          <span className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-[#C5A059]" />
            <span className="truncate">Buscar livro, versículo, tema, grego/hebraico...</span>
          </span>
          <kbd className="hidden rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300 shadow-xs lg:inline-block">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Mobile Search Button */}
        <button
          id="btn-mobile-search"
          onClick={onOpenSearch}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition hover:bg-slate-800 md:hidden"
          title="Buscar"
        >
          <Search className="h-4 w-4 text-[#C5A059]" />
        </button>

        {/* Study Level Selector */}
        <div className="hidden items-center sm:flex">
          <select
            id="study-level-header-selector"
            value={safeStudyLevel}
            onChange={(e) => onLevelChange && onLevelChange(e.target.value as StudyLevel)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-xs transition focus:outline-none bg-[#0F172A] ${getLevelBadgeColor(
              safeStudyLevel
            )}`}
          >
            <option value="iniciante">Nível: Iniciante</option>
            <option value="intermediario">Nível: Intermediário</option>
            <option value="avancado">Nível: Avançado</option>
            <option value="academico">Nível: Acadêmico</option>
          </select>
        </div>

        {/* Streak Counter */}
        <div
          id="streak-indicator-badge"
          className="flex items-center space-x-1 rounded-lg border border-[#C5A059]/30 bg-[#C5A059]/10 px-2.5 py-1 text-xs font-bold text-[#E5C378]"
          title="Sequência de dias de estudo diário"
        >
          <Flame className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
          <span>{streak}d</span>
        </div>

        {/* Plan Upgrade / Status */}
        <button
          id="btn-plan-header-indicator"
          onClick={onOpenPricing}
          className="hidden items-center space-x-1.5 rounded-lg border border-[#C5A059]/40 bg-[#0F172A] px-2.5 py-1 text-xs font-semibold text-[#F3E8CB] transition hover:border-[#C5A059] hover:bg-[#131C31] sm:flex"
        >
          <Crown className="h-3.5 w-3.5 text-[#C5A059]" />
          <span>{safePlan === 'PREMIUM' ? 'TEÓLOGO PRO' : 'FREE'}</span>
        </button>

        {/* User Profile Avatar */}
        <button
          id="btn-profile-header-avatar"
          onClick={() => onNavigate('profile')}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#0F172A] text-sm font-bold text-[#E5C378] shadow-xs transition hover:ring-2 hover:ring-[#C5A059]/50"
          title="Ver Perfil e Configurações"
        >
          {safeName.charAt(0).toUpperCase()}
        </button>
      </div>
    </header>
  );
};

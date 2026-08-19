import React from 'react';
import {
  Crown,
  Check,
  Sparkles,
  Shield,
  X,
} from 'lucide-react';
import { UserProfile } from '../types';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onUpgradePlan: (plan: 'PREMIUM') => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpgradePlan,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="pricing-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
    >
      <div
        id="pricing-modal-card"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#E5C378]">
            <Crown className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-2xl font-cinzel font-bold tracking-tight text-white">
            Planos & Recursos da Bíblia Interativa IA
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Escolha o nível de aprofundamento ideal para sua jornada bíblica e ministerial
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Free Plan */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
              profile.plan === 'FREE'
                ? 'border-slate-700 bg-slate-900/60'
                : 'border-slate-800 bg-slate-900/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-100 font-cinzel">
                  Plano Gratuito
                </h3>
                {profile.plan === 'FREE' && (
                  <span className="rounded-full bg-slate-800 border border-slate-700 px-2.5 py-0.5 text-xs font-bold text-slate-300">
                    Seu Plano Atual
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Acesso essencial a todo o texto bíblico e recursos básicos
              </p>
              <div className="mt-4">
                <span className="text-3xl font-black text-white font-cinzel">
                  R$ 0
                </span>
                <span className="text-xs text-slate-400"> / sempre grátis</span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Texto completo dos 66 Livros da Bíblia</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Anotações pessoais e lista de Favoritos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Mapas bíblicos e Linha do Tempo</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Quizzes interativos e gamificação</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Consultas diárias à IA Bíblica (Modo Básico)</span>
                </li>
              </ul>
            </div>

            <button
              disabled={profile.plan === 'FREE'}
              className="mt-6 w-full rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-slate-300 transition hover:bg-slate-700"
            >
              {profile.plan === 'FREE' ? 'Plano Ativo' : 'Mudar para Free'}
            </button>
          </div>

          {/* PRO / Premium Plan */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-[#C5A059] bg-[#0A0F1E] p-6 shadow-xl shadow-[#C5A059]/10">
            <div className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow-sm">
              Mais Popular
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center space-x-1.5 text-lg font-bold text-white font-cinzel">
                  <span>Assinatura PRO</span>
                  <Crown className="h-4 w-4 text-[#C5A059]" />
                </h3>
                {profile.plan === 'PREMIUM' && (
                  <span className="rounded-full bg-[#C5A059] px-2.5 py-0.5 text-xs font-bold text-slate-950">
                    Plano Ativo
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Para pregadores, líderes, estudantes de teologia e pesquisadores
              </p>
              <div className="mt-4">
                <span className="text-3xl font-black text-[#F3E8CB] font-cinzel">
                  R$ 29,90
                </span>
                <span className="text-xs text-slate-400"> / mês (ou R$ 249/ano)</span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span className="font-semibold text-[#F3E8CB]">Consultas Ilimitadas à IA Bíblica</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span className="font-semibold text-[#F3E8CB]">Níveis Avançado & Acadêmico desbloqueados</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span>Gerador de Esboços de Pregação e Roteiros</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span>Dicionário Strong & Léxicos Grego/Hebraico completos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span>Exportação de estudos em PDF, DOCX e Markdown</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-[#C5A059] shrink-0" />
                  <span>Geração de Quizzes personalizados sob demanda</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                onUpgradePlan('PREMIUM');
                onClose();
              }}
              className="mt-6 flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9B7B38] py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#C5A059]/20 transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>{profile.plan === 'PREMIUM' ? 'Plano PRO Ativado' : 'Ativar Plano PRO Agora'}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-slate-400">
          <Shield className="h-4 w-4 text-emerald-400" />
          <span>Garantia de 7 dias • Cancele quando quiser sem burocracia</span>
        </div>
      </div>
    </div>
  );
};

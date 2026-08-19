import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Database,
  CheckCircle,
} from 'lucide-react';
import { StudyLevel } from '../types';
import { isSupabaseConfigured } from '../services/supabaseClient';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, pass: string) => Promise<boolean>;
  onRegister: (
    email: string,
    pass: string,
    name: string,
    level: StudyLevel
  ) => Promise<{ success: boolean; error: string | null; requiresEmailConfirmation?: boolean }>;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onRegister,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [studyLevel, setStudyLevel] = useState<StudyLevel>('intermediario');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (tab === 'login') {
        const ok = await onLogin(email, password);
        if (ok) {
          onClose();
        } else {
          setErrorMsg('Falha ao autenticar. Verifique suas credenciais.');
        }
      } else {
        const res = await onRegister(email, password, name, studyLevel);
        if (res.success) {
          if (res.requiresEmailConfirmation) {
            setSuccessMsg('Cadastro criado! Enviamos um link de confirmação para o seu e-mail.');
          } else {
            setSuccessMsg('Conta criada e sincronizada com sucesso!');
            setTimeout(() => {
              onClose();
            }, 1200);
          }
        } else {
          setErrorMsg(res.error || 'Não foi possível criar a conta.');
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Ocorreu um erro no processamento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        id="auth-modal-content"
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#C5A059]/40 bg-[#0F172A] p-6 shadow-2xl sm:p-8"
      >
        {/* Close Button */}
        <button
          id="btn-close-auth-modal"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Branding */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D2D] text-slate-950 shadow-lg shadow-[#C5A059]/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold font-cinzel text-white">
            {tab === 'login' ? 'Acessar Conta Bíblica' : 'Criar Conta de Estudos'}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {tab === 'login'
              ? 'Sincronize suas anotações, favoritos e histórico na nuvem'
              : 'Comece sua jornada teológica personalizada com IA e dados seguros'}
          </p>

          {/* Database indicator */}
          <div className="mt-3 inline-flex items-center space-x-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-[11px] text-slate-300">
            <Database className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>
              {isSupabaseConfigured
                ? 'Supabase Conectado (PostgreSQL RLS)'
                : 'Modo Local Sincronizado (Pronto para Supabase)'}
            </span>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="mb-5 flex rounded-xl border border-slate-800 bg-[#0A0F1E] p-1">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
              tab === 'login'
                ? 'bg-[#C5A059] text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
              tab === 'register'
                ? 'bg-[#C5A059] text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Cadastrar
          </button>
        </div>

        {/* Error / Success Feedback */}
        {errorMsg && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-950/40 p-3 text-xs text-red-300">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 flex items-center space-x-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-3 text-xs text-emerald-300">
            <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Nome de Exibição
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome ou ministério"
                  className="w-full rounded-xl border border-slate-700 bg-[#0A0F1E] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@exemplo.com"
                className="w-full rounded-xl border border-slate-700 bg-[#0A0F1E] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full rounded-xl border border-slate-700 bg-[#0A0F1E] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none"
              />
            </div>
          </div>

          {tab === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Nível de Profundidade Teológica
              </label>
              <select
                value={studyLevel}
                onChange={(e) => setStudyLevel(e.target.value as StudyLevel)}
                className="w-full rounded-xl border border-slate-700 bg-[#0A0F1E] py-2 px-3 text-xs text-white focus:border-[#C5A059] focus:outline-none"
              >
                <option value="iniciante">Iniciante (Linguagem simples e prática)</option>
                <option value="intermediario">Intermediário (Contexto histórico e doutrinário)</option>
                <option value="avancado">Avançado (Exegese minuciosa e hermenêutica)</option>
                <option value="academico">Acadêmico (Línguas originais e aparato textual)</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] py-2.5 text-xs font-bold text-slate-950 shadow-md transition hover:opacity-95 disabled:opacity-50"
          >
            <span>{loading ? 'Processando...' : tab === 'login' ? 'Entrar no Sistema' : 'Criar Minha Conta'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-4 flex items-center justify-center space-x-1 text-[11px] text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-[#C5A059]" />
          <span>Seus dados são protegidos por Row Level Security (RLS)</span>
        </div>
      </div>
    </div>
  );
};

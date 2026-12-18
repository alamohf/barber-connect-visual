import React, { useState } from 'react';
import { Lock, Mail, Scissors, Sparkles, Star, User, X } from 'lucide-react';
import type { ModoSimulacao } from "./simulacao";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (mode: ModoSimulacao) => void;
}

export function LoginModal({ open, onClose, onLogin }: LoginModalProps) {
  const [email, setEmail] = useState('pro@barberconnect.vis');
  const [senha, setSenha] = useState('••••••••');
  const [selectedProfile, setSelectedProfile] = useState<ModoSimulacao>('pro');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedProfile);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar tela de login"
          className="absolute top-5 right-5 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-md">
            <Scissors className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 id="login-modal-title" className="font-display text-2xl font-extrabold text-slate-950">
            Acesso Barbearia · Login
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Entre com seu perfil para gerenciar sua barbearia e bancada visual
          </p>
        </div>

        {/* Seleção rápida de perfil */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => {
              setSelectedProfile('pro');
              setEmail('pro@barberconnect.vis');
            }}
            className={`min-h-[72px] p-3 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer ${
              selectedProfile === 'pro'
                ? 'border-amber-400 bg-amber-50/70 ring-2 ring-amber-400/20'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-slate-950">Barbeiro Pro</span>
              <Star className="w-4 h-4 fill-amber-500 text-amber-600" aria-hidden="true" />
            </div>
            <span className="text-[11px] text-slate-600">Destaque + Bancada Total</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedProfile('free');
              setEmail('free@barberconnect.vis');
            }}
            className={`min-h-[72px] p-3 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer ${
              selectedProfile === 'free'
                ? 'border-slate-950 bg-slate-100 ring-2 ring-slate-950/20'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-slate-950">Barbeiro Free</span>
              <User className="w-4 h-4 text-slate-700" aria-hidden="true" />
            </div>
            <span className="text-[11px] text-slate-600">Perfil Básico + Relatório</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-bold text-slate-700 mb-1">
              E-mail da Barbearia
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full min-h-[46px] pl-10 pr-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-senha" className="block text-xs font-bold text-slate-700 mb-1">
              Senha de Acesso
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" aria-hidden="true" />
              <input
                id="login-senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                className="w-full min-h-[46px] pl-10 pr-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Entrar como {selectedProfile === 'pro' ? 'Barbeiro Pro' : 'Barbeiro Free'}</span>
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          Acesso seguro simulado para demonstração das regras de negócio do Barber Connect Visual.
        </p>
      </div>
    </div>
  );
}

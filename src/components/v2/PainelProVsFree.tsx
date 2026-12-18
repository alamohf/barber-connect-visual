import React from 'react';
import { ArrowUpRight, CheckCircle2, Scissors, Sparkles, Star, TrendingUp, Users, Wallet } from 'lucide-react';

const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Agendamentos de exemplo do protótipo V2, somados aos feitos neste aparelho. */
export const AGENDAMENTOS_DE_EXEMPLO = 2;

interface PainelProVsFreeProps {
  nomeBarbearia: string;
  isPro: boolean;
  totalAgendamentos: number;
  onAtivarPro: () => void;
  onVoltarFree: () => void;
}

/** Números ilustrativos (simulação do protótipo): não vêm do banco. */
export function PainelProVsFree({ nomeBarbearia, isPro, totalAgendamentos, onAtivarPro, onVoltarFree }: PainelProVsFreeProps) {
  const totalCuts = Math.max(totalAgendamentos * 4 + 12, 14);
  const newCustomersFree = 6;
  const newCustomersPro = 28;

  const avgTicket = 42;
  const estimatedRevenueFree = totalCuts * avgTicket;
  const estimatedRevenuePro = Math.round(estimatedRevenueFree * 1.48); // +48% revenue uplift in Pro due to map priority & WhatsApp leads
  const revenueDifference = estimatedRevenuePro - estimatedRevenueFree;

  return (
    <section
      aria-label="Painel de Desempenho Pro vs Free"
      className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
            <Sparkles className="w-4 h-4 fill-amber-500 text-amber-600 shrink-0" aria-hidden="true" />
            <span>PAINEL DE DESEMPENHO E COMPARATIVO DE GANHOS</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-1">
            {nomeBarbearia} · {isPro ? 'Plano Pro Ativo' : 'Plano Free (Básico)'}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {isPro ? (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold border border-amber-300">
              <Star className="w-4 h-4 fill-amber-500 text-amber-600" aria-hidden="true" />
              <span>Você está no Plano Pro</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={onAtivarPro}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" aria-hidden="true" />
              <span>Fazer Upgrade para Pro (+48% Ganho)</span>
            </button>
          )}

          {isPro && (
            <button
              type="button"
              onClick={onVoltarFree}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Simular Free
            </button>
          )}
        </div>
      </div>

      {/* Grid de Métricas Principais */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-semibold">Cortes Realizados</span>
            <Scissors className="w-4 h-4 text-slate-700" />
          </div>
          <p className="font-mono tabular-nums text-2xl font-extrabold text-slate-950">
            {totalCuts} cortes
          </p>
          <p className="text-xs text-emerald-700 font-medium">Registrados no sistema</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-semibold">Clientes Novos (GPS)</span>
            <Users className="w-4 h-4 text-slate-700" />
          </div>
          <p className="font-mono tabular-nums text-2xl font-extrabold text-slate-950">
            {isPro ? newCustomersPro : newCustomersFree}{' '}
            <span className="text-xs font-normal text-slate-500">
              ({isPro ? 'Destaque Pro' : 'Visibilidade Básica'})
            </span>
          </p>
          <p className="text-xs text-slate-600 font-medium">
            {isPro ? '22 clientes a mais via WhatsApp direto' : 'Upgrade traria +22 novos clientes'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
          <div className="flex items-center justify-between text-amber-900">
            <span className="text-xs font-semibold">Faturamento Estimado</span>
            <Wallet className="w-4 h-4 text-amber-700" />
          </div>
          <p className="font-mono tabular-nums text-2xl font-extrabold text-slate-950">
            {moeda(isPro ? estimatedRevenuePro : estimatedRevenueFree)}
          </p>
          <p className="text-xs font-amber-900 font-bold">
            {isPro ? 'Lucro máximo com Plano Pro' : `Potencial Pro: +${moeda(revenueDifference)} (+48%)`}
          </p>
        </div>
      </div>

      {/* Caixa de Comparativo e Alerta de Oportunidade Pro */}
      {!isPro && (
        <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
              <span>COMPATIBILIDADE DE RECEITA · PLANO FREE VS PRO</span>
            </div>
            <h3 className="font-display text-lg font-bold">
              Você deixou de faturar cerca de {moeda(revenueDifference)} este mês
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Estabelecimentos no Plano Pro aparecem no topo das buscas por geolocalização em Mossoró/RN e possuem botão direto para WhatsApp. Ative o Pro por R$ 49/mês.
            </p>
          </div>

          <button
            type="button"
            onClick={onAtivarPro}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 transition-colors"
          >
            <span>Ativar Plano Pro Agora</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>
      )}

      {isPro && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
          <div className="text-xs sm:text-sm">
            <span className="font-bold">Parabéns! Seu perfil está impulsionado no Plano Pro.</span> Você teve {newCustomersPro} novos clientes captados pelo mapa e WhatsApp direto neste período, gerando {moeda(revenueDifference)} a mais em comparação ao plano básico.
          </div>
        </div>
      )}
    </section>
  );
}

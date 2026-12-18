import { CheckCircle2, Lock, Star } from "lucide-react";

interface Props {
  motivo: string;
  onAtivar: () => void;
  onVoltar: () => void;
}

export function BloqueioPro({ motivo, onAtivar, onVoltar }: Props) {
  return (
      <main className="max-w-3xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 text-balance">
            Bancada de Atendimento Visual exclusiva do Plano Pro
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {motivo} Para usar a tela interativa na cadeira com seus clientes e aparecer em destaque no mapa, ative o Plano Pro.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-800 border-t border-b border-slate-100 py-5">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Bancada Visual na Cadeira:</strong> monte estilo, altura, pente e barba por toque com cálculo automático de valor e tempo.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Resumo em Alto Contraste (WCAG AAA):</strong> tela final escura com amarelo vibrante para confirmação sem erro antes de ligar a máquina.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Destaque no Mapa + WhatsApp Direto:</strong> prioridade na busca bilateral e botão direto para contato dos clientes.
              </span>
            </li>
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onAtivar}
              className="flex-1 min-h-[52px] px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Star className="w-5 h-5 fill-slate-950 shrink-0" aria-hidden="true" />
              <span>Ativar Trial de 14 dias / Assinar Pro (R$ 49/mês)</span>
            </button>

            <button
              type="button"
              onClick={onVoltar}
              className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm cursor-pointer transition-colors"
            >
              Voltar ao Mapa
            </button>
          </div>
        </div>
      </main>
  );
}

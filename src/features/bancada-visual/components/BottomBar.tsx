import { ArrowLeft, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { formatarMoeda, formatarTempo } from '../pricing';
import type { CalculoCorte } from '@/domain';
import type { StepId } from '../types';

interface Props {
  step: StepId;
  calculo: CalculoCorte;
  onBack: () => void;
  onNext: () => void;
  onResumo: () => void;
}

/** Barra fixa inferior: valor total + tempo + navegação. */
export function BottomBar({ step, calculo, onBack, onNext, onResumo }: Props) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-[72px] flex items-center justify-between gap-3">
        <div className="min-w-0" role="status" aria-live="polite">
          <p className="text-[11px] font-semibold text-slate-600 leading-none">Valor Total &amp; Tempo</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-mono tabular-nums text-lg sm:text-2xl font-extrabold text-slate-950">
              {formatarMoeda(calculo.valorTotal)}
            </span>
            <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-700 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden />
              <span>{formatarTempo(calculo.tempoEstimadoMin)}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {step > 1 && (
            <button type="button" onClick={onBack} aria-label="Voltar ao passo anterior"
              className="min-h-[46px] min-w-[46px] px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 flex items-center justify-center cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          {step < 3 ? (
            <button type="button" onClick={onNext}
              className="min-h-[46px] px-4 sm:px-5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap">
              <span>Próximo passo</span> <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
            </button>
          ) : (
            <button type="button" onClick={onResumo}
              className="min-h-[46px] px-4 sm:px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden /> <span>Resumo na Cadeira</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

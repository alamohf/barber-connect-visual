import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StepId } from '../types';

const ITEMS: { num: StepId; label: string }[] = [
  { num: 1, label: '1. Topo & Estilo' },
  { num: 2, label: '2. Laterais & Pezinho' },
  { num: 3, label: '3. Barba & Extras' },
];

/** Abas dos 3 passos (clicáveis). */
export function StepTabs({ step, onSelect }: { step: StepId; onSelect: (s: StepId) => void }) {
  return (
    <nav aria-label="Etapas do atendimento visual" className="grid grid-cols-3 gap-2">
      {ITEMS.map((item) => {
        const active = step === item.num;
        const done = step > item.num;
        return (
          <button
            key={item.num}
            type="button"
            onClick={() => onSelect(item.num)}
            aria-current={active ? 'step' : undefined}
            className={cn(
              'min-h-[48px] px-2 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5',
              active ? 'bg-slate-950 text-white border-slate-950'
                : done ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50',
            )}
          >
            {done && <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden />}
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

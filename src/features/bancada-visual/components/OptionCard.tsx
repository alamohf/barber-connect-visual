import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  titulo: string;
  subtitulo?: string;
  detalhe: string; // linha de preço/tempo
  icone: ReactNode; // SVG com currentColor
  selected: boolean;
  onClick: () => void;
  layout?: 'row' | 'stack';
  iconeEmCaixa?: boolean; // ícone dentro de quadrado (cards de estilo)
  badge?: string; // ex.: "Adicionar" / "Incluído"
  className?: string;
}

/** Card de opção no padrão visual do exemplo do líder (slate + amarelo). */
export function OptionCard({
  titulo, subtitulo, detalhe, icone, selected, onClick,
  layout = 'row', iconeEmCaixa = false, badge, className,
}: Props) {
  const iconColor = selected ? 'text-amber-400' : 'text-slate-900';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'p-4 rounded-2xl border-2 transition-colors cursor-pointer w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/60',
        layout === 'row' ? 'min-h-[104px] text-left flex items-center gap-3.5' : 'min-h-[116px] flex flex-col items-center justify-center text-center gap-2',
        selected ? 'bg-slate-950 text-white border-slate-950 shadow-md' : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400',
        className,
      )}
    >
      <span
        className={cn(
          'shrink-0 flex items-center justify-center',
          iconColor,
          iconeEmCaixa && cn('w-20 h-20 rounded-xl overflow-hidden', selected ? 'bg-slate-800' : 'bg-slate-100'),
        )}
      >
        {icone}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-tight">{titulo}</span>
        {subtitulo && (
          <span className={cn('block text-xs mt-1', selected ? 'text-slate-300' : 'text-slate-600')}>{subtitulo}</span>
        )}
        <span className={cn('block font-mono tabular-nums text-xs font-bold mt-1.5', selected ? 'text-amber-300' : 'text-slate-900')}>
          {detalhe}
        </span>
      </span>
      {badge && (
        <span className={cn('px-3 py-1.5 rounded-lg text-xs font-bold shrink-0', selected ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-800')}>
          {badge}
        </span>
      )}
    </button>
  );
}

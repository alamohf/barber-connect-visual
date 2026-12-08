import { cn } from '@/lib/utils';
import { ACABAMENTOS_PEZINHO, ALTURAS_TOPO, BARBA_OPCOES, PENTES_LATERAIS } from '../pricing';
import { iconeDoEstilo } from '../estiloIcone';
import type { BancadaSelection } from '../types';
import { FotoCorte } from './FotoCorte';
import { EstiloTopoGlyph } from './HaircutVisualGlyph';

interface Props {
  sel: BancadaSelection;
  estiloNome: string;
  foto?: string; // foto do corte (catálogo ou customizada)
  className?: string;
}

/** Painel "Sua escolha": foto do corte selecionado + etiquetas com as demais escolhas. */
export function SuaEscolha({ sel, estiloNome, foto, className }: Props) {
  const chips = [
    `Altura ${ALTURAS_TOPO.find((a) => a.id === sel.alturaTopo)?.titulo}`,
    PENTES_LATERAIS.find((p) => p.id === sel.penteLaterais)?.titulo,
    `Pezinho ${ACABAMENTOS_PEZINHO.find((p) => p.id === sel.acabamentoPezinho)?.titulo}`,
    BARBA_OPCOES.find((b) => b.id === sel.barba)?.titulo,
    sel.sobrancelha ? 'Sobrancelha' : null,
  ].filter((c): c is string => !!c);

  return (
    <aside
      aria-label="Sua escolha"
      className={cn('bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 flex lg:flex-col items-center gap-3 lg:gap-3', className)}
    >
      <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-full lg:h-auto lg:aspect-square shrink-0 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center text-slate-900">
        <FotoCorte
          src={foto}
          alt={`Foto do corte ${estiloNome}`}
          fallback={<EstiloTopoGlyph estilo={iconeDoEstilo(sel.estiloTopoId)} className="w-1/2 h-1/2" />}
        />
      </div>

      <div className="min-w-0 lg:w-full lg:text-center">
        <p className="text-xs font-bold text-slate-600">SUA ESCOLHA</p>
        <p className="text-lg font-extrabold text-slate-950 leading-tight">{estiloNome}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5 lg:justify-center">
          {chips.map((c) => (
            <li key={c} className="px-2 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold">{c}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

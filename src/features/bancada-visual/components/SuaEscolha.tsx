import { cn } from '@/lib/utils';
import { ACABAMENTOS_PEZINHO, ALTURAS_TOPO, BARBA_OPCOES, PENTES_LATERAIS, SOBRANCELHA_OPCOES } from '../pricing';
import { iconeDoEstilo } from '../estiloIcone';
import type { BancadaSelection } from '../types';
import { FotoCorte } from './FotoCorte';
import { AlturaTopoGlyph, BarbaGlyph, EstiloTopoGlyph, PenteGlyph, PezinhoGlyph } from './HaircutVisualGlyph';

interface Props {
  sel: BancadaSelection;
  estiloNome: string;
  foto?: string; // foto do corte (catálogo ou customizada)
  /** Foto específica do passo atual (perfil no passo 2, barba no passo 3). Se faltar o arquivo, usa `foto`. */
  fotoPasso?: { src: string; alt: string };
  className?: string;
}

/** Painel "Sua escolha": foto do corte selecionado + etiquetas com as demais escolhas. */
export function SuaEscolha({ sel, estiloNome, foto, fotoPasso, className }: Props) {
  const detalhes = [
    { rotulo: 'Topo', valor: ALTURAS_TOPO.find((a) => a.id === sel.alturaTopo)?.titulo, icone: <AlturaTopoGlyph altura={sel.alturaTopo} className="w-full h-full" /> },
    { rotulo: 'Laterais', valor: PENTES_LATERAIS.find((p) => p.id === sel.penteLaterais)?.titulo.split(' (')[0], icone: <PenteGlyph pente={sel.penteLaterais} className="w-full h-full" /> },
    { rotulo: 'Pezinho', valor: ACABAMENTOS_PEZINHO.find((p) => p.id === sel.acabamentoPezinho)?.titulo.split(' /')[0], icone: <PezinhoGlyph acabamento={sel.acabamentoPezinho} className="w-full h-full" /> },
    { rotulo: 'Barba', valor: BARBA_OPCOES.find((b) => b.id === sel.barba)?.titulo.split(' /')[0], icone: <BarbaGlyph opcao={sel.barba} className="w-full h-full" /> },
  ];

  return (
    <aside
      aria-label="Sua escolha"
      className={cn('bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 flex lg:flex-col items-center gap-3 lg:gap-3', className)}
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-full lg:h-auto lg:aspect-square shrink-0 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center text-slate-900">
        <FotoCorte
          key={fotoPasso?.src ?? 'corte'}
          src={fotoPasso?.src ?? foto}
          alt={fotoPasso?.alt ?? `Foto do corte ${estiloNome}`}
          fallback={
            <FotoCorte
              src={foto}
              alt={`Foto do corte ${estiloNome}`}
              fallback={<EstiloTopoGlyph estilo={iconeDoEstilo(sel.estiloTopoId)} className="w-1/2 h-1/2" />}
            />
          }
        />
      </div>

      <div className="min-w-0 lg:w-full lg:text-center">
        <p className="text-xs font-bold text-slate-600">SUA ESCOLHA</p>
        <p className="text-lg font-extrabold text-slate-950 leading-tight">{estiloNome}</p>
        <ul aria-label="Detalhes do corte" className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-left">
          {detalhes.map((d) => (
            <li key={d.rotulo} data-testid={`detalhe-${d.rotulo.toLowerCase()}`} className="min-w-0 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center gap-1.5 text-slate-900">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center">{d.icone}</div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-slate-600 leading-none">{d.rotulo}</p>
                <p className="text-xs font-extrabold text-slate-950 leading-tight">{d.valor}</p>
              </div>
            </li>
          ))}
        </ul>
        {sel.sobrancelha && (
          <p className="mt-2 inline-block px-2 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold">+ Sobrancelha {SOBRANCELHA_OPCOES.find((o) => o.id === sel.sobrancelha)?.titulo}</p>
        )}
      </div>
    </aside>
  );
}

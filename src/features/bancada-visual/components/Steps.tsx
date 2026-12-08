import { Scissors } from 'lucide-react';
import { useCustomStyles } from '@/contexts/CustomStylesContext';
import {
  ACABAMENTOS_PEZINHO, ALTURAS_TOPO, BARBA_OPCOES, ESTILO_BASE, ESTILO_FALLBACK,
  PENTES_LATERAIS, SOBRANCELHA_OPCOES, fotoBarba, fotoSobrancelha, formatarMoeda, textoAdicional,
} from '../pricing';
import type { BancadaSelection } from '../types';
import {
  AlturaTopoGlyph, BarbaGlyph, EstiloTopoGlyph, PenteGlyph, PezinhoGlyph,
} from './HaircutVisualGlyph';
import { iconeDoEstilo } from '../estiloIcone';
import { FotoCorte } from './FotoCorte';
import { OptionCard } from './OptionCard';

interface StepProps {
  sel: BancadaSelection;
  onChange: (p: Partial<BancadaSelection>) => void;
}

const H2 = 'text-lg sm:text-xl font-bold text-slate-950 mb-3 flex items-center gap-2';

/** Passo 1 — Topo e estilo (estilos vêm do catálogo de cortes existente). */
export function StepTopo({ sel, onChange }: StepProps) {
  const { getHaircutStyles } = useCustomStyles();
  return (
    <section className="space-y-6">
      <div>
        <h2 className={H2}><Scissors className="w-5 h-5" aria-hidden /> <span>Passo 1A — Escolha o Estilo do Topo</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {getHaircutStyles().map((s) => {
            const base = ESTILO_BASE[s.id] ?? ESTILO_FALLBACK;
            return (
              <OptionCard
                key={s.id}
                titulo={s.name}
                subtitulo={s.description}
                detalhe={`${formatarMoeda(base.preco)} · ${base.tempoMin} min`}
                icone={
                  <FotoCorte
                    src={s.imageData || s.defaultImage}
                    alt=""
                    fallback={<EstiloTopoGlyph estilo={iconeDoEstilo(s.id)} className="w-12 h-12" />}
                  />
                }
                iconeEmCaixa
                className="min-h-[112px]"
                selected={sel.estiloTopoId === s.id}
                onClick={() => onChange({ estiloTopoId: s.id })}
              />
            );
          })}
        </div>
      </div>

      <div>
        <h2 className={H2}>Passo 1B — Altura do Topo</h2>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
          {ALTURAS_TOPO.map((a) => (
            <OptionCard
              key={a.id}
              layout="stack"
              titulo={a.titulo}
              detalhe={a.preco > 0 ? `+ ${formatarMoeda(a.preco)}` : 'Incluso'}
              icone={<AlturaTopoGlyph altura={a.id} className="w-10 h-10" />}
              selected={sel.alturaTopo === a.id}
              onClick={() => onChange({ alturaTopo: a.id })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Passo 2 — Laterais (pente da máquina) e pezinho. */
export function StepLaterais({ sel, onChange }: StepProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className={H2}>Passo 2A — Pente da Máquina nas Laterais</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PENTES_LATERAIS.map((p) => (
            <OptionCard
              key={p.id}
              layout="stack"
              titulo={p.titulo}
              detalhe={p.preco > 0 ? `+ ${formatarMoeda(p.preco)}` : 'Incluso'}
              icone={<PenteGlyph pente={p.id} className="w-12 h-12" />}
              className="min-h-[136px]"
              selected={sel.penteLaterais === p.id}
              onClick={() => onChange({ penteLaterais: p.id })}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className={H2}>Passo 2B — Acabamento do Pezinho (Nuca e Contorno)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {ACABAMENTOS_PEZINHO.map((p) => (
            <OptionCard
              key={p.id}
              titulo={p.titulo}
              subtitulo={p.subtitulo}
              detalhe={textoAdicional(p.preco, p.tempoMin)}
              icone={<PezinhoGlyph acabamento={p.id} className="w-11 h-11" />}
              selected={sel.acabamentoPezinho === p.id}
              onClick={() => onChange({ acabamentoPezinho: p.id })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Passo 3 — Barba e extra opcional. */
export function StepBarba({ sel, onChange }: StepProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className={H2}>Passo 3A — Barba</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {BARBA_OPCOES.map((b) => (
            <OptionCard
              key={b.id}
              titulo={b.titulo}
              subtitulo={b.subtitulo}
              detalhe={textoAdicional(b.preco, b.tempoMin, 'Sem custo')}
              icone={
                <FotoCorte
                  src={fotoBarba(b.id)}
                  alt=""
                  fallback={<BarbaGlyph opcao={b.id} className="w-12 h-12" />}
                />
              }
              iconeEmCaixa
              className="min-h-[112px]"
              selected={sel.barba === b.id}
              onClick={() => onChange({ barba: b.id })}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className={H2}>Passo 3B — Sobrancelha (opcional)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SOBRANCELHA_OPCOES.map((o) => (
            <OptionCard
              key={o.id}
              titulo={o.titulo}
              subtitulo={o.subtitulo}
              detalhe={textoAdicional(o.preco, o.tempoMin)}
              icone={
                <FotoCorte
                  src={fotoSobrancelha(o.id)}
                  alt=""
                  fallback={<BarbaGlyph opcao="sobrancelha" className="w-12 h-12" />}
                />
              }
              iconeEmCaixa
              className="min-h-[112px]"
              badge={sel.sobrancelha === o.id ? 'Incluída' : undefined}
              selected={sel.sobrancelha === o.id}
              onClick={() => onChange({ sobrancelha: sel.sobrancelha === o.id ? null : o.id })}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-600">Toque de novo na opção escolhida para tirar a sobrancelha.</p>
      </div>
    </section>
  );
}

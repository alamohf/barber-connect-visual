import type { ReactNode } from 'react';
import { Check, CheckCircle2, Edit3 } from 'lucide-react';
import {
  ACABAMENTOS_PEZINHO, ALTURAS_TOPO, BARBA_OPCOES, PENTES_LATERAIS, SOBRANCELHA_OPCOES,
  formatarMoeda, formatarTempo,
} from '../pricing';
import { SUMMARY_COLORS as C } from '../theme';
import type { CalculoCorte } from '@/domain';
import type { BancadaSelection } from '../types';
import {
  AlturaTopoGlyph, BarbaGlyph, EstiloTopoGlyph, PenteGlyph,
} from './HaircutVisualGlyph';
import { iconeDoEstilo } from '../estiloIcone';
import { textoDoResumo } from '../resumoTexto';
import { LerResumoButton } from './LerResumoButton';

interface Props {
  sel: BancadaSelection;
  calculo: CalculoCorte;
  estiloNome: string;
  confirmado: boolean;
  onConfirm: () => void;
  onEdit: () => void;
  onKeep: () => void;
  onRestart: () => void;
}

const btn = 'min-h-[56px] px-6 py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer';

function Card({ icone, kicker, titulo, linha }: { icone: ReactNode; kicker: string; titulo: string; linha: ReactNode }) {
  return (
    <div className="rounded-2xl p-5 flex items-center gap-4" style={{ backgroundColor: C.surface, border: '1px solid #3F3F46' }}>
      <div className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: C.bg, border: '1px solid #3F3F46', color: C.accent }}>
        {icone}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold" style={{ color: C.accent }}>{kicker}</p>
        <p className="text-xl font-bold mt-0.5">{titulo}</p>
        <p className="text-base font-semibold mt-0.5">{linha}</p>
      </div>
    </div>
  );
}

/** Resumo em alto contraste (≥ 7:1 — validado em __tests__/contrast.test.ts). */
export function SummaryHighContrast({ sel, calculo, estiloNome, confirmado, onConfirm, onEdit, onKeep, onRestart }: Props) {
  const altura = ALTURAS_TOPO.find((a) => a.id === sel.alturaTopo)?.titulo;
  const pente = PENTES_LATERAIS.find((p) => p.id === sel.penteLaterais)?.titulo;
  const pezinho = ACABAMENTOS_PEZINHO.find((p) => p.id === sel.acabamentoPezinho)?.titulo;
  const barba = BARBA_OPCOES.find((b) => b.id === sel.barba);
  const sobrancelha = SOBRANCELHA_OPCOES.find((o) => o.id === sel.sobrancelha);
  const accent = (t?: string) => <span style={{ color: C.accent }}>{t}</span>;

  return (
    <section aria-label="Resumo do corte em alto contraste" className="min-h-screen px-4 sm:px-6 py-6 sm:py-10" style={{ backgroundColor: C.bg, color: C.text }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5" style={{ borderBottom: '1px solid #27272A' }}>
          <div>
            <p className="text-sm font-bold tracking-wide" style={{ color: C.accent }}>CONFIRMAÇÃO VISUAL NA CADEIRA · ALTO CONTRASTE</p>
            <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">Confira seu corte antes de começar</h1>
          </div>
          <div className="rounded-2xl px-5 py-3 shrink-0" style={{ backgroundColor: C.surface, border: `2px solid ${C.accent}` }}>
            <p className="text-xs font-bold">VALOR TOTAL · TEMPO ESTIMADO</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold mt-0.5" style={{ color: C.accent }} data-testid="summary-total">
              {formatarMoeda(calculo.valorTotal)}
            </p>
            <p className="font-mono tabular-nums text-sm font-bold" data-testid="summary-time">{formatarTempo(calculo.tempoEstimadoMin)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card icone={<EstiloTopoGlyph estilo={iconeDoEstilo(sel.estiloTopoId)} className="w-12 h-12" />}
            kicker="PASSO 1 · TOPO E ESTILO" titulo={estiloNome} linha={<>Altura: {accent(altura)}</>} />
          <Card icone={<PenteGlyph pente={sel.penteLaterais} className="w-12 h-12" />}
            kicker="PASSO 2 · LATERAIS E PEZINHO" titulo={pente ?? '—'} linha={<>Pezinho: {accent(pezinho)}</>} />
          <Card icone={<BarbaGlyph opcao={sel.barba} className="w-12 h-12" />}
            kicker="PASSO 3 · BARBA" titulo={barba?.titulo ?? '—'} linha={barba?.subtitulo} />
          <Card icone={<BarbaGlyph opcao="sobrancelha" className="w-12 h-12" />}
            kicker="EXTRA · SOBRANCELHA" titulo={sobrancelha ? sobrancelha.titulo : 'Não incluída'}
            linha={sobrancelha ? `+ ${formatarMoeda(sobrancelha.preco)}` : 'Sem custo adicional'} />
        </div>

        <LerResumoButton
          texto={textoDoResumo(sel, calculo, estiloNome)}
          className={`${btn} w-full`}
        />

        {confirmado ? (
          <div className="rounded-2xl p-6 text-center space-y-4" role="status" style={{ backgroundColor: C.surface, border: `2px solid ${C.accent}` }}>
            <CheckCircle2 className="w-14 h-14 mx-auto" style={{ color: C.accent }} aria-hidden />
            <h2 className="text-2xl sm:text-3xl font-extrabold">Corte Confirmado! Pode iniciar o atendimento.</h2>
            <p className="text-base">Todas as especificações foram combinadas visualmente. Bom atendimento!</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <button type="button" onClick={onRestart} className={btn} style={{ backgroundColor: C.accent, color: C.accentText }}>Novo Atendimento na Cadeira</button>
              <button type="button" onClick={onKeep} className={btn} style={{ color: C.text, border: `2px solid ${C.text}` }}>Manter Resumo na Tela</button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button type="button" onClick={onEdit} className={btn} style={{ color: C.text, border: `2px solid ${C.text}`, backgroundColor: C.bg }}>
              <Edit3 className="w-5 h-5 shrink-0" aria-hidden /> Editar Escolhas
            </button>
            <button type="button" onClick={onConfirm} className={`${btn} flex-1 text-lg sm:text-xl font-extrabold`} style={{ backgroundColor: C.accent, color: C.accentText }}>
              <Check className="w-6 h-6 shrink-0" strokeWidth={3} aria-hidden /> Confirmar Corte e Iniciar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

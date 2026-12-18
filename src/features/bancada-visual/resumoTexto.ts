import {
  ACABAMENTOS_PEZINHO, ALTURAS_TOPO, BARBA_OPCOES, PENTES_LATERAIS, SOBRANCELHA_OPCOES,
} from './pricing';
import type { CalculoCorte } from '@/domain';
import type { BancadaSelection } from './types';

/** "50 reais", "7 reais e 50 centavos", "1 real". */
export function valorFalado(valor: number): string {
  const centavosTotal = Math.round(valor * 100);
  const reais = Math.floor(centavosTotal / 100);
  const centavos = centavosTotal % 100;
  const r = `${reais} ${reais === 1 ? 'real' : 'reais'}`;
  if (centavos === 0) return r;
  const c = `${centavos} ${centavos === 1 ? 'centavo' : 'centavos'}`;
  return reais === 0 ? c : `${r} e ${c}`;
}

/** "45 minutos", "1 hora", "1 hora e 20 minutos". */
export function tempoFalado(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const hTxt = h > 0 ? `${h} ${h === 1 ? 'hora' : 'horas'}` : '';
  const mTxt = m > 0 ? `${m} ${m === 1 ? 'minuto' : 'minutos'}` : '';
  return [hTxt, mTxt].filter(Boolean).join(' e ') || '0 minutos';
}

/** Texto lido em voz alta no resumo (acessibilidade). */
export function textoDoResumo(sel: BancadaSelection, calculo: CalculoCorte, estiloNome: string): string {
  const altura = ALTURAS_TOPO.find((a) => a.id === sel.alturaTopo)?.titulo;
  const pente = PENTES_LATERAIS.find((p) => p.id === sel.penteLaterais)?.titulo;
  const pezinho = ACABAMENTOS_PEZINHO.find((p) => p.id === sel.acabamentoPezinho)?.titulo;
  const barba = BARBA_OPCOES.find((b) => b.id === sel.barba)?.titulo;
  const sobrancelha = SOBRANCELHA_OPCOES.find((o) => o.id === sel.sobrancelha)?.titulo;
  return [
    `Resumo do corte. Topo: ${estiloNome}, altura ${altura}.`,
    `Laterais: ${pente}. Pezinho: ${pezinho}.`,
    `Barba: ${barba}.`,
    sobrancelha ? `Sobrancelha ${sobrancelha}.` : 'Sem sobrancelha.',
    `Valor total: ${valorFalado(calculo.valorTotal)}. Tempo estimado: ${tempoFalado(calculo.tempoEstimadoMin)}.`,
  ].join(' ');
}

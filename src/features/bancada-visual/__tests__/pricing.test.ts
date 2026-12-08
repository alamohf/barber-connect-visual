import { describe, it, expect } from 'vitest';
import { calcular, formatarMoeda, formatarTempo } from '../pricing';
import { DEFAULT_SELECTION } from '../types';

describe('calcular (valores do exemplo do líder)', () => {
  it('seleção padrão: degradê 45 + médio 0 + pente1 0 + disfarçado 5 + sem barba = R$ 50 / 45 min', () => {
    const r = calcular(DEFAULT_SELECTION);
    expect(r.valorTotal).toBe(50);
    expect(r.tempoEstimadoMin).toBe(45);
    expect(r.itensDetalhados).toHaveLength(4);
  });
  it('combo completo', () => {
    const r = calcular({
      estiloTopoId: 'social', alturaTopo: 'alto', penteLaterais: 'pente0',
      acabamentoPezinho: 'marcado', barba: 'barba_completa', sobrancelha: true,
    });
    expect(r.valorTotal).toBe(35 + 5 + 5 + 5 + 35 + 15);
    expect(r.tempoEstimadoMin).toBe(30 + 5 + 5 + 5 + 25 + 10);
    expect(r.itensDetalhados.at(-1)?.categoria).toBe('Extra');
  });
  it('sobrancelha só entra se marcada', () => {
    expect(calcular({ ...DEFAULT_SELECTION, sobrancelha: false }).itensDetalhados.some((i) => i.categoria === 'Extra')).toBe(false);
  });
  it('estilo desconhecido usa fallback', () => {
    expect(calcular({ ...DEFAULT_SELECTION, estiloTopoId: 'xyz' }).valorTotal).toBe(35 + 5);
  });
});

describe('formatação', () => {
  it('moeda', () => expect(formatarMoeda(7.5)).toBe('R$ 7,50'));
  it.each([[45, '45 min'], [60, '1 h'], [95, '1 h 35 min']])('%i → %s', (m, o) => expect(formatarTempo(m)).toBe(o));
});

import { describe, it, expect } from 'vitest';
import { textoDoResumo, tempoFalado, valorFalado } from '../resumoTexto';
import { calcular } from '../pricing';
import { DEFAULT_SELECTION } from '../types';

describe('texto falado do resumo', () => {
  it.each([[50, '50 reais'], [1, '1 real'], [7.5, '7 reais e 50 centavos'], [0.5, '50 centavos']])('valor %s', (v, t) => {
    expect(valorFalado(v)).toBe(t);
  });
  it.each([[45, '45 minutos'], [60, '1 hora'], [80, '1 hora e 20 minutos'], [1, '1 minuto']])('tempo %i', (m, t) => {
    expect(tempoFalado(m)).toBe(t);
  });
  it('monta o resumo completo', () => {
    const txt = textoDoResumo(DEFAULT_SELECTION, calcular(DEFAULT_SELECTION), 'Degradê');
    expect(txt).toContain('Topo: Degradê, altura Médio');
    expect(txt).toContain('Barba: Sem Barba');
    expect(txt).toContain('Sem sobrancelha');
    expect(txt).toContain('Valor total: 50 reais');
    expect(txt).toContain('Tempo estimado: 45 minutos');
  });
});

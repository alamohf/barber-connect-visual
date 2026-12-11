import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { calcular, calculadoraBancada, formatarMoeda, formatarTempo } from '../pricing';
import { DEFAULT_SELECTION } from '../types';

describe('calcular (valores do exemplo de Alamo)', () => {
  it('seleção padrão: degradê 45 + médio 0 + pente1 0 + disfarçado 5 + sem barba = R$ 50 / 45 min', () => {
    const r = calcular(DEFAULT_SELECTION);
    expect(r.valorTotal).toBe(50);
    expect(r.tempoEstimadoMin).toBe(45);
    expect(r.itensDetalhados).toHaveLength(4);
  });
  it('combo completo', () => {
    const r = calcular({
      estiloTopoId: 'social', alturaTopo: 'alto', penteLaterais: 'pente0',
      acabamentoPezinho: 'marcado', barba: 'barba_completa', sobrancelha: 'natural',
    });
    expect(r.valorTotal).toBe(35 + 5 + 5 + 5 + 35 + 15);
    expect(r.tempoEstimadoMin).toBe(30 + 5 + 5 + 5 + 25 + 10);
    expect(r.itensDetalhados.at(-1)?.categoria).toBe('Extra');
  });
  it('sobrancelha com risca custa R$ 20 / 15 min', () => {
    const r = calcular({ ...DEFAULT_SELECTION, sobrancelha: 'com_risca' });
    expect(r.valorTotal).toBe(50 + 20);
    expect(r.tempoEstimadoMin).toBe(45 + 15);
  });
  it('sobrancelha só entra se marcada', () => {
    expect(calcular({ ...DEFAULT_SELECTION, sobrancelha: null }).itensDetalhados.some((i) => i.categoria === 'Extra')).toBe(false);
  });
  it('estilo desconhecido usa fallback', () => {
    expect(calcular({ ...DEFAULT_SELECTION, estiloTopoId: 'xyz' }).valorTotal).toBe(35 + 5);
  });
});

describe('formatação', () => {
  it('moeda', () => expect(formatarMoeda(7.5)).toBe('R$ 7,50'));
  it.each([[45, '45 min'], [60, '1 h'], [95, '1 h 35 min']])('%i → %s', (m, o) => expect(formatarTempo(m)).toBe(o));

  it('barba e sobrancelha: 6 opções cada, todas com foto em public/images', async () => {
    const { BARBA_OPCOES, fotoBarba, SOBRANCELHA_OPCOES, fotoSobrancelha } = await import('../pricing');
    expect(BARBA_OPCOES.map((b) => b.titulo)).toEqual(['Limpa', 'Por Fazer', 'Cavanhaque', 'Desenhada', 'Degradê', 'Barba Cheia']);
    for (const b of BARBA_OPCOES) expect(existsSync(join('public', fotoBarba(b.id)))).toBe(true);
    expect(SOBRANCELHA_OPCOES.map((o) => o.titulo)).toEqual(['Natural', 'Arqueada', 'Reta', 'Caída', 'Alta', 'Com Risca']);
    for (const o of SOBRANCELHA_OPCOES) expect(existsSync(join('public', fotoSobrancelha(o.id)))).toBe(true);
  });

  it('calculadoraBancada segue o contrato ICalculadoraCorte (@/domain) e usa o nome do catálogo', () => {
    const r = calculadoraBancada.calcular(DEFAULT_SELECTION);
    expect(r.valorTotal).toBe(50);
    expect(r.tempoEstimadoMin).toBe(45);
    expect(r.itensDetalhados[0].rotulo).toContain('Degradê');
  });
});

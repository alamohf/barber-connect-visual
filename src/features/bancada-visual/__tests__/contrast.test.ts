import { describe, it, expect } from 'vitest';
import { SUMMARY_PAIRS, contrastRatio } from '../theme';

describe('resumo em alto contraste (M2)', () => {
  it.each(SUMMARY_PAIRS)('%s ≥ 7:1', (_n, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(7);
  });
  it('preto/branco = 21', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });
});

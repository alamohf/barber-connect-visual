/**
 * Paleta de ALTO CONTRASTE do resumo (requisito M2: razão ≥ 7:1 — WCAG AAA).
 * Toda combinação texto/fundo usada no resumo está declarada em `SUMMARY_PAIRS`
 * e validada por teste (`__tests__/contrast.test.ts`).
 */
export const SUMMARY_COLORS = {
  bg: '#09090B', // fundo do resumo (igual ao exemplo do líder)
  surface: '#18181B', // cartões
  text: '#FFFFFF', // texto principal
  accent: '#FACC15', // amarelo de destaque
  accentText: '#09090B', // texto sobre botão amarelo
} as const;

export const SUMMARY_PAIRS: Array<[string, string, string]> = [
  ['texto / fundo', SUMMARY_COLORS.text, SUMMARY_COLORS.bg],
  ['texto / cartão', SUMMARY_COLORS.text, SUMMARY_COLORS.surface],
  ['amarelo / fundo', SUMMARY_COLORS.accent, SUMMARY_COLORS.bg],
  ['amarelo / cartão', SUMMARY_COLORS.accent, SUMMARY_COLORS.surface],
  ['botão (texto / amarelo)', SUMMARY_COLORS.accentText, SUMMARY_COLORS.accent],
];

const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};

export function luminance(hex: string): number {
  const n = parseInt(hex.replace('#', ''), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

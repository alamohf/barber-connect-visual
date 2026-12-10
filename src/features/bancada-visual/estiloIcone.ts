import type { EstiloTopo } from './components/HaircutVisualGlyph';

/**
 * O catálogo (catalogo.ts) tem 6 cortes e os ícones do exemplo de Alamo são 4:
 * cada corte do catálogo usa o ícone mais parecido.
 */
export const ESTILO_ICONE: Record<string, EstiloTopo> = {
  fade: 'degrade',
  social: 'social',
  undercut: 'degrade',
  buzz: 'militar',
  crew: 'militar',
  pompadour: 'surfista',
};

export const iconeDoEstilo = (id: string): EstiloTopo => ESTILO_ICONE[id] ?? 'social';

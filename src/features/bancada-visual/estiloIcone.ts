import type { EstiloTopo } from './components/HaircutVisualGlyph';

/**
 * O catálogo existente tem 6 cortes e os ícones.:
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

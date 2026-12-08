import type { EstiloTopo } from './components/HaircutVisualGlyph';

/**
 * O catálogo existente tem 6 cortes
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

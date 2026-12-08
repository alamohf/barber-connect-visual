/** Estado local da Bancada Visual 
 * 
*/
export type AlturaTopo = 'baixo' | 'medio' | 'alto';
export type PenteLaterais = 'pente0' | 'pente1' | 'pente2' | 'pente3';
export type AcabamentoPezinho = 'natural' | 'marcado' | 'disfarcado';
export type SobrancelhaEstilo = 'natural' | 'arqueada' | 'reta' | 'caida' | 'alta' | 'com_risca';
export type BarbaOpcao = 'sem_barba' | 'por_fazer' | 'cavanhaque' | 'desenhada' | 'degrade' | 'barba_completa';

export interface BancadaSelection {
  estiloTopoId: string; // id de haircutStyles (catálogo existente)
  alturaTopo: AlturaTopo;
  penteLaterais: PenteLaterais;
  acabamentoPezinho: AcabamentoPezinho;
  barba: BarbaOpcao;
  sobrancelha: SobrancelhaEstilo | null; // null = sem sobrancelha (extra opcional)
}

export const DEFAULT_SELECTION: BancadaSelection = {
  estiloTopoId: 'fade',
  alturaTopo: 'medio',
  penteLaterais: 'pente1',
  acabamentoPezinho: 'disfarcado',
  barba: 'sem_barba',
  sobrancelha: null,
};

export type StepId = 1 | 2 | 3;

export interface ItemDetalhado {
  categoria: string;
  rotulo: string;
  precoAdicional: number;
  tempoAdicionalMin: number;
}

export interface CalculoResultado {
  valorTotal: number;
  tempoEstimadoMin: number;
  itensDetalhados: ItemDetalhado[];
}

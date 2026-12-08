/** Estado local da Bancada Visual */
export type AlturaTopo = 'baixo' | 'medio' | 'alto';
export type PenteLaterais = 'pente0' | 'pente1' | 'pente2' | 'pente3';
export type AcabamentoPezinho = 'natural' | 'marcado' | 'disfarcado';
export type BarbaOpcao = 'sem_barba' | 'aparar' | 'barba_completa';

export interface BancadaSelection {
  estiloTopoId: string; // id de haircutStyles (catálogo existente)
  alturaTopo: AlturaTopo;
  penteLaterais: PenteLaterais;
  acabamentoPezinho: AcabamentoPezinho;
  barba: BarbaOpcao;
  sobrancelha: boolean;
}

export const DEFAULT_SELECTION: BancadaSelection = {
  estiloTopoId: 'fade',
  alturaTopo: 'medio',
  penteLaterais: 'pente1',
  acabamentoPezinho: 'disfarcado',
  barba: 'sem_barba',
  sobrancelha: false,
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

/** Item do resumo de preço/tempo exibido na Bancada Visual. */
export interface ItemDetalhado {
  categoria: string;
  rotulo: string;
  precoAdicional: number; // R$
  tempoAdicionalMin: number;
}

export interface CalculoCorte {
  valorTotal: number; // R$
  tempoEstimadoMin: number;
  itensDetalhados: ItemDetalhado[];
}

/**
 * Contrato do cálculo de valor e tempo de um corte.
 * `TSelecao` é o formato de seleção da feature (ex.: `BancadaSelection`), assim a UI
 * não depende de como a tabela de preços é guardada (arquivo local hoje, banco depois).
 */
export interface ICalculadoraCorte<TSelecao> {
  calcular(selecao: TSelecao): CalculoCorte;
}

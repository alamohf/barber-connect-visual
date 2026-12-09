export interface Agendamento {
  id: string;
  barbeariaId: string;
  barbeariaNome: string;
  clienteNome: string;
  /** YYYY-MM-DD */
  data: string;
  /** HH:mm */
  horario: string;
  servicoId: string;
  servico: string;
  preco: number; // R$
  /** ISO 8601 */
  criadoEm: string;
}

export type NovoAgendamento = Omit<Agendamento, 'id' | 'criadoEm'>;

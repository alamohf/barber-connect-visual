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

/** Horários oferecidos. A API repete esta lista (há um teste que garante que são iguais). */
export const HORARIOS_ATENDIMENTO = [
  '09:00', '10:30', '13:30', '15:00', '16:30', '18:00',
] as const;

/** O cliente só escolhe; nome do serviço e preço são preenchidos por quem grava. */
export type PedidoReserva = Pick<
  Agendamento,
  'barbeariaId' | 'servicoId' | 'data' | 'horario' | 'clienteNome'
>;

export class HorarioOcupadoError extends Error {
  constructor() {
    super('Esse horário já está reservado. Escolha outro.');
    this.name = 'HorarioOcupadoError';
  }
}

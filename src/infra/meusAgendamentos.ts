import type { Agendamento, IReservaRepository } from '@/domain';

/**
 * Reservas feitas neste aparelho, para o contador "Agendamentos" da tela inicial.
 * Fica no navegador porque a API é pública e não lista reservas com nome de cliente.
 */
const CHAVE = 'barber-connect-meus-agendamentos';

export function listarMeusAgendamentos(): Agendamento[] {
  try {
    const salvos: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return Array.isArray(salvos) ? (salvos as Agendamento[]) : [];
  } catch {
    return [];
  }
}

export function lembrarReservas(repositorio: IReservaRepository): IReservaRepository {
  return {
    horariosOcupados: (barbeariaId, data) => repositorio.horariosOcupados(barbeariaId, data),
    async reservar(pedido) {
      const agendamento = await repositorio.reservar(pedido);
      try {
        localStorage.setItem(CHAVE, JSON.stringify([agendamento, ...listarMeusAgendamentos()]));
      } catch {
        // A reserva já foi feita; só o contador deste aparelho fica sem ela.
      }
      return agendamento;
    },
  };
}

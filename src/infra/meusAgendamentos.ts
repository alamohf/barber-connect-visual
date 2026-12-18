import type { Agendamento, IReservaRepository } from '@/domain';

/**
 * Reservas feitas neste aparelho, para a gaveta "Agendamentos".
 * Fica no navegador porque a API é pública e não lista reservas com nome de cliente.
 */
const CHAVE = 'barber-connect-meus-agendamentos';
const ouvintes = new Set<() => void>();

export function lerMeusAgendamentosBrutos(): string {
  try {
    return localStorage.getItem(CHAVE) ?? '[]';
  } catch {
    return '[]';
  }
}

export function converterAgendamentos(bruto: string): Agendamento[] {
  try {
    const salvos: unknown = JSON.parse(bruto);
    return Array.isArray(salvos) ? (salvos as Agendamento[]) : [];
  } catch {
    return [];
  }
}

const listar = () => converterAgendamentos(lerMeusAgendamentosBrutos());

function gravar(lista: Agendamento[]) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    // Sem armazenamento: só a gaveta deste aparelho fica sem o registro.
  }
  ouvintes.forEach((avisar) => avisar());
}

export function assinarMeusAgendamentos(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

/** Tira da lista deste aparelho; não cancela a reserva no servidor. */
export const removerMeuAgendamento = (id: string) => gravar(listar().filter((a) => a.id !== id));

export function lembrarReservas(repositorio: IReservaRepository): IReservaRepository {
  return {
    horariosOcupados: (barbeariaId, data) => repositorio.horariosOcupados(barbeariaId, data),
    async reservar(pedido) {
      const agendamento = await repositorio.reservar(pedido);
      gravar([agendamento, ...listar()]);
      return agendamento;
    },
  };
}

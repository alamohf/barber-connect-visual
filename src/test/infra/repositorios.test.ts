import { HORARIOS_ATENDIMENTO, HorarioOcupadoError, type FiltrosBusca } from '@/domain';
import { barbeariaRepositoryDemo as repo, reservaRepositoryDemo as reservas } from '@/infra/demo/repositorios';
import { paraProximo } from '@/infra/neon/mapeamento';
import { HORARIOS } from '../../../api/_lib/agenda';

const base: FiltrosBusca = { origem: { lat: -5.1875, lng: -37.3441 }, raioKm: 20 };

describe('busca por proximidade (demo)', () => {
  it('lista Pro primeiro', async () => {
    const itens = await repo.buscarProximas(base);
    const planos = itens.map((i) => (i.tipo === 'barbearia' ? i.plano : 'sem'));
    expect(planos.slice(0, 4)).toEqual(['pro', 'pro', 'pro', 'pro']);
    expect(planos.slice(4)).not.toContain('pro');
  });

  it('soma Barbeiro Surdo e Libras em vez de exigir os dois', async () => {
    const itens = await repo.buscarProximas({ ...base, apenasBarbeiroSurdo: true, apenasLibras: true });
    expect(itens.some((i) => i.isDeafProfessional)).toBe(true);
    expect(itens.every((i) => i.isDeafProfessional || (i.tipo === 'barbearia' && i.librasSupport))).toBe(true);
  });

  it('não expõe WhatsApp de barbearia Free', async () => {
    const itens = await repo.buscarProximas(base);
    for (const i of itens) {
      if (i.tipo === 'barbearia' && i.plano === 'free') {
        expect(i.whatsapp).toBeUndefined();
      }
    }
  });
});

describe('reserva (demo)', () => {
  beforeEach(() => localStorage.clear());

  it('libera o horário quando a reserva é cancelada', async () => {
    const pedido = { barbeariaId: '1', servicoId: '1-1', data: '2030-01-11', horario: '09:00', clienteNome: 'Ana' };
    const { id } = await reservas.reservar(pedido);
    await reservas.cancelar(id);
    await expect(reservas.horariosOcupados('1', '2030-01-11')).resolves.toEqual([]);
    await expect(reservas.reservar(pedido)).resolves.toMatchObject({ horario: '09:00' });
  });

  it('recusa o mesmo horário duas vezes', async () => {
    const pedido = { barbeariaId: '1', servicoId: '1-1', data: '2030-01-10', horario: '09:00', clienteNome: 'Ana' };
    await expect(reservas.reservar(pedido)).resolves.toMatchObject({ servico: 'Corte Social ou Máquina', preco: 30 });
    await expect(reservas.reservar(pedido)).rejects.toBeInstanceOf(HorarioOcupadoError);
    await expect(reservas.horariosOcupados('1', '2030-01-10')).resolves.toEqual(['09:00']);
  });
});

describe('conversão das linhas da API', () => {
  it('converte ids e nomes de coluna', () => {
    const barbearia = paraProximo({
      tipo: 'barbearia', id: 7, nome: 'X', latitude: 1, longitude: 2, plano: 'pro', libras_support: true,
      visual_menu_active: false, whatsapp: null, endereco: null, bairro: 'Centro', cidade: null,
      horario_funcionamento: null, distancia_km: 1.5,
    });
    expect(barbearia).toMatchObject({ id: '7', bairro: 'Centro', librasSupport: true, distanciaKm: 1.5 });
  });

  it('usa os mesmos horários na API e no contrato', () => {
    expect(HORARIOS).toEqual([...HORARIOS_ATENDIMENTO]);
  });
});

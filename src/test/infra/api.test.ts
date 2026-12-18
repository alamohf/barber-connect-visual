import agendamentos from '../../../api/agendamentos';
import proximas from '../../../api/barbearias/proximas';
import { problemaNoHorario } from '../../../api/_lib/agenda';

const post = (corpo: unknown) =>
  agendamentos.fetch(new Request('http://x/api/agendamentos', { method: 'POST', body: JSON.stringify(corpo) }));

// Todos os casos abaixo são recusados antes de qualquer acesso ao banco.
describe('validação da API', () => {
  it('recusa parâmetros de busca inválidos', async () => {
    const r = await proximas.fetch(new Request('http://x/api/barbearias/proximas?lat=999&lng=0&raio_km=10'));
    expect(r.status).toBe(400);
  });

  it('recusa reserva sem nome ou com id inválido', async () => {
    expect((await post({ barbeariaId: '1', servicoId: '1', data: '2030-01-10', horario: '09:00' })).status).toBe(400);
    expect((await post({ barbeariaId: '1 or 1=1', servicoId: '1', clienteNome: 'Ana' })).status).toBe(400);
  });

  it('recusa cancelamento sem um id válido', async () => {
    for (const url of ['http://x/api/agendamentos', 'http://x/api/agendamentos?id=1%20or%201=1']) {
      expect((await agendamentos.fetch(new Request(url, { method: 'DELETE' }))).status).toBe(400);
    }
  });

  it('recusa data passada, distante ou horário fora da lista', () => {
    const agora = new Date('2026-12-15T15:00:00Z'); // 12:00 em Mossoró
    expect(problemaNoHorario('2026-12-15', '10:30', agora)).toMatch(/passou/);
    expect(problemaNoHorario('2026-12-15', '13:30', agora)).toBeNull();
    expect(problemaNoHorario('2027-06-01', '13:30', agora)).toMatch(/antecedência/);
    expect(problemaNoHorario('2026-12-16', '12:00', agora)).toBe('Horário inválido');
    expect(problemaNoHorario('2026-02-30', '09:00', agora)).toBe('Data inválida');
  });
});

-- Gerado por db/gerar-seed.mjs. Dados fictícios para a demonstração.
-- ATENÇÃO: apaga barbearias, profissionais, serviços e agendamentos.
truncate agendamentos, servicos, barbearias, profissionais restart identity cascade;

insert into barbearias (nome, profissional, is_deaf_professional, location, libras_support, visual_menu_active, subscription_tier, whatsapp, endereco, bairro, cidade, horario_funcionamento, avaliacao, bio, preco_base) values
  ('Navalha do Centro', 'Carlos Henrique', false, st_setsrid(st_makepoint(-37.33705, -5.1805), 4326)::geography, true, false, 'free', '5584999112201', 'Rua Coronel Gurgel, 412', 'Centro', 'Mossoró/RN', 'Seg a Sáb · 08h às 19h', 4.7, 'Barbearia tradicional no coração de Mossoró com equipe treinada para atendimento básico em Libras.', 30),
  ('Studio Silêncio & Estilo', 'Mateus Oliveira (Surdo)', true, st_setsrid(st_makepoint(-37.3281, -5.2035), 4326)::geography, true, true, 'pro', '5584999223302', 'Av. João da Escóssia, 890', 'Nova Betânia', 'Mossoró/RN', 'Ter a Sáb · 09h às 20h', 4.9, 'Barbeiro surdo especialista em degradê e visagismo. Atendimento fluido em Libras e pela Bancada Visual na cadeira.', 40),
  ('Barbearia Abolição Inclusiva', 'Tiago Fernandes (Surdo)', true, st_setsrid(st_makepoint(-37.3659, -5.166), 4326)::geography, false, true, 'free', '5584999334403', 'Rua Raimundo Leão de Moura, 215', 'Abolição II', 'Mossoró/RN', 'Seg a Sáb · 08h30 às 18h30', 4.8, 'Atendimento visual direto pelo tablet na bancada, eliminando qualquer barreira para clientes ouvintes ou surdos.', 32),
  ('Barbearia Mãos de Ouro', 'Rafael Rocha (Surdo)', true, st_setsrid(st_makepoint(-37.3173, -5.1607), 4326)::geography, true, true, 'pro', '5584999445504', 'Av. Presidente Dutra, 1540', 'Alto de São Manoel', 'Mossoró/RN', 'Seg a Sáb · 09h às 21h', 5, 'Referência regional em acessibilidade bilateral. Comunicação em Libras e menu visual em alto contraste na cadeira.', 38),
  ('Corte & Sinal Mossoró', 'Lucas Bezerra', false, st_setsrid(st_makepoint(-37.3861, -5.2305), 4326)::geography, true, true, 'pro', '5584999556605', 'Rua Delfim Moreira, 630', 'Paredões', 'Mossoró/RN', 'Ter a Dom · 09h às 19h', 4.9, 'Barbearia certificada com intérpretes e barbeiros fluentes em Libras, além de cardápio tátil e visual completo.', 35),
  ('Barbearia Doze Anos', 'Eduardo Silva', false, st_setsrid(st_makepoint(-37.2901, -5.1325), 4326)::geography, true, false, 'free', '5584999667706', 'Rua Melo Franco, 108', 'Doze Anos', 'Mossoró/RN', 'Seg a Sáb · 08h às 18h', 4.5, 'Espaço acolhedor com atendimento sinalizado em Libras para cortes clássicos e barba alinhada.', 28),
  ('Domínio Visual Barber', 'Gabriel Nogueira (Surdo)', true, st_setsrid(st_makepoint(-37.2721, -5.2605), 4326)::geography, true, true, 'pro', '5584999778807', 'Av. Rio Branco, 2240', 'Santo Antônio', 'Mossoró/RN', 'Seg a Sáb · 09h às 20h', 4.9, 'Liderada por barbeiro surdo com 8 anos de experiência. Bancada interativa que garante zero ruído na definição do estilo.', 42);

insert into servicos (barbearia_id, nome, preco, duracao_min)
select b.id, s.nome, s.preco, s.duracao_min
from (values
  ('Navalha do Centro', 'Corte Social ou Máquina', 30, 30),
  ('Navalha do Centro', 'Corte + Barba Tradicional', 50, 45),
  ('Navalha do Centro', 'Acabamento e Sobrancelha', 18, 15),
  ('Studio Silêncio & Estilo', 'Degradê / Fade na Régua', 45, 40),
  ('Studio Silêncio & Estilo', 'Corte + Barba Terapia', 75, 60),
  ('Studio Silêncio & Estilo', 'Atendimento Bancada Visual', 40, 35),
  ('Barbearia Abolição Inclusiva', 'Corte Máquina & Tesoura', 32, 30),
  ('Barbearia Abolição Inclusiva', 'Aparar e Alinhar Barba', 22, 20),
  ('Barbearia Mãos de Ouro', 'Corte Personalizado Visual', 38, 35),
  ('Barbearia Mãos de Ouro', 'Degradê + Navalhado + Barba', 68, 55),
  ('Barbearia Mãos de Ouro', 'Sobrancelha & Acabamento', 15, 15),
  ('Corte & Sinal Mossoró', 'Corte Social Clássico', 35, 30),
  ('Corte & Sinal Mossoró', 'Barba Completa com Toalha Quente', 35, 25),
  ('Corte & Sinal Mossoró', 'Combo Completo Visual', 65, 50),
  ('Barbearia Doze Anos', 'Corte Militar / Social', 28, 25),
  ('Barbearia Doze Anos', 'Corte + Sobrancelha', 38, 35),
  ('Domínio Visual Barber', 'Degradê / Surfista Visual', 42, 40),
  ('Domínio Visual Barber', 'Pacote Corte + Barba + Sobrancelha', 78, 60)
) as s(barbearia, nome, preco, duracao_min)
join barbearias b on b.nome = s.barbearia
order by b.id;

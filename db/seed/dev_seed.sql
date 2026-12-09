insert into barbearias (nome, location, libras_support, visual_menu_active, subscription_tier) values
  ('Barbearia Centro (teste)', st_setsrid(st_makepoint(-37.3441, -5.1878), 4326)::geography, true,  false, 'pro'),
  ('Barbearia Bairro (teste)', st_setsrid(st_makepoint(-37.3600, -5.2000), 4326)::geography, false, true,  'free');

insert into profissionais (nome, location, is_deaf_professional) values
  ('Profissional Teste', st_setsrid(st_makepoint(-37.3450, -5.1890), 4326)::geography, true);

-- Teste: raio de 5 km a partir do centro. Deve listar a barbearia 'pro' primeiro.
select * from buscar_barbearias_proximas(-5.1878, -37.3441, 5);
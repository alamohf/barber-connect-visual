#!/usr/bin/env node
// Gera db/seed/demo_seed.sql a partir de src/infra/demo/dados.json (os cadastros do protótipo V2).
import { readFileSync, writeFileSync } from 'node:fs';

const dados = JSON.parse(readFileSync(new URL('../src/infra/demo/dados.json', import.meta.url), 'utf8'));
const t = (v) => `'${String(v).replaceAll("'", "''")}'`;
const ponto = ({ lat, lng }) => `st_setsrid(st_makepoint(${lng}, ${lat}), 4326)::geography`;

const barbearias = dados.barbearias.map((b) =>
  `  (${[t(b.nome), t(b.profissional), b.surdo, ponto(b), b.libras, b.menuVisual, t(b.plano), t(b.whatsapp), t(b.endereco), t(b.bairro), t(b.cidade), t(b.horario), b.avaliacao, t(b.bio), b.precoBase].join(', ')})`,
);
const servicos = dados.barbearias.flatMap((b) =>
  b.servicos.map((s) => `  (${t(b.nome)}, ${t(s.nome)}, ${s.preco}, ${s.duracaoMin})`),
);

writeFileSync(new URL('./seed/demo_seed.sql', import.meta.url), `-- Gerado por db/gerar-seed.mjs. Dados fictícios para a demonstração.
-- ATENÇÃO: apaga barbearias, profissionais, serviços e agendamentos.
truncate agendamentos, servicos, barbearias, profissionais restart identity cascade;

insert into barbearias (nome, profissional, is_deaf_professional, location, libras_support, visual_menu_active, subscription_tier, whatsapp, endereco, bairro, cidade, horario_funcionamento, avaliacao, bio, preco_base) values
${barbearias.join(',\n')};

insert into servicos (barbearia_id, nome, preco, duracao_min)
select b.id, s.nome, s.preco, s.duracao_min
from (values
${servicos.join(',\n')}
) as s(barbearia, nome, preco, duracao_min)
join barbearias b on b.nome = s.barbearia
order by b.id;
`);
console.log('db/seed/demo_seed.sql gerado');

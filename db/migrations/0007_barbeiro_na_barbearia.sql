-- 0007: como no protótipo V2, o barbeiro (e se é surdo) faz parte da barbearia, que tem agenda.
-- A Bancada Visual informada é a do cadastro; o bloqueio por plano continua na tela da Bancada.
alter table barbearias add column if not exists profissional text;
alter table barbearias add column if not exists is_deaf_professional boolean not null default false;
alter table barbearias add column if not exists preco_base numeric(8,2);

drop function if exists buscar_barbearias_proximas(double precision, double precision, double precision);

-- WhatsApp e Menu Visual são recursos do plano Pro: a regra é aplicada aqui,
-- para o contato de barbearias Free nunca sair do banco.
create function buscar_barbearias_proximas(
  lat double precision,
  lng double precision,
  raio_km double precision
)
returns table (
  tipo                  text,
  id                    bigint,
  nome                  text,
  latitude              double precision,
  longitude             double precision,
  plano                 text,
  libras_support        boolean,
  visual_menu_active    boolean,
  is_deaf_professional  boolean,
  whatsapp              text,
  endereco              text,
  bairro                text,
  cidade                text,
  horario_funcionamento text,
  distancia_km          double precision,
  avaliacao             numeric,
  bio                   text,
  recursos_acessibilidade jsonb,
  servicos              jsonb,
  profissional          text,
  preco_base            numeric
)
language sql
stable
as $$
  with ponto as (
    select st_setsrid(st_makepoint(lng, lat), 4326)::geography as p
  ),
  encontrados as (
    select
      'barbearia'::text as tipo,
      b.id,
      b.nome,
      st_y(b.location::geometry) as latitude,
      st_x(b.location::geometry) as longitude,
      b.subscription_tier as plano,
      b.libras_support,
      b.visual_menu_active,
      b.is_deaf_professional,
      case when b.subscription_tier = 'pro' then b.whatsapp end as whatsapp,
      b.endereco,
      b.bairro,
      b.cidade,
      b.horario_funcionamento,
      st_distance(b.location, ponto.p) as dist_m
    from barbearias b
    cross join ponto
    where st_dwithin(b.location, ponto.p, raio_km * 1000)

    union all

    select
      'profissional'::text,
      pr.id,
      pr.nome,
      st_y(pr.location::geometry),
      st_x(pr.location::geometry),
      null::text,
      false,
      false,
      pr.is_deaf_professional,
      null::text,
      null::text,
      null::text,
      null::text,
      null::text,
      st_distance(pr.location, ponto.p)
    from profissionais pr
    cross join ponto
    where st_dwithin(pr.location, ponto.p, raio_km * 1000)
  )
  select
    e.tipo, e.id, e.nome, e.latitude, e.longitude, e.plano, e.libras_support,
    e.visual_menu_active, e.is_deaf_professional, e.whatsapp, e.endereco,
    e.bairro, e.cidade, e.horario_funcionamento,
    round((e.dist_m / 1000)::numeric, 2)::double precision as distancia_km,
    b.avaliacao, b.bio, b.recursos_acessibilidade,
    (
      select jsonb_agg(jsonb_build_object('id', s.id, 'nome', s.nome, 'preco', s.preco, 'duracao_min', s.duracao_min) order by s.id)
      from servicos s where s.barbearia_id = b.id
    ) as servicos,
    b.profissional,
    b.preco_base
  from encontrados e
  left join barbearias b on e.tipo = 'barbearia' and b.id = e.id
  order by coalesce(e.plano = 'pro', false) desc, e.dist_m
$$;

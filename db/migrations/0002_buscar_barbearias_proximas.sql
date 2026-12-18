-- 0002_buscar_barbearias_proximas.sql
-- Issue #3: busca por proximidade (barbearias e profissionais) em uma única lista.
-- Ordenação: estabelecimentos 'pro' primeiro, depois menor distância.
-- Parâmetros: lat e lng em graus (WGS84), raio_km em quilômetros.
-- A validação dos intervalos fica no backend antes de chamar esta função.

create or replace function buscar_barbearias_proximas(
  lat double precision,
  lng double precision,
  raio_km double precision
)
returns table (
  tipo         text,
  id           bigint,
  nome         text,
  plano        text,
  distancia_km double precision
)
language sql
stable
as $$
  with ponto as (
    select st_setsrid(st_makepoint(lng, lat), 4326)::geography as p
  ),
  encontrados as (
    select
      'barbearia'::text      as tipo,
      b.id,
      b.nome,
      b.subscription_tier    as plano,
      st_distance(b.location, ponto.p) as dist_m
    from barbearias b
    cross join ponto
    where st_dwithin(b.location, ponto.p, raio_km * 1000)

    union all

    select
      'profissional'::text,
      pr.id,
      pr.nome,
      null::text,
      st_distance(pr.location, ponto.p)
    from profissionais pr
    cross join ponto
    where st_dwithin(pr.location, ponto.p, raio_km * 1000)
  )
  select
    e.tipo,
    e.id,
    e.nome,
    e.plano,
    round((e.dist_m / 1000)::numeric, 2)::double precision as distancia_km
  from encontrados e
  order by coalesce(e.plano = 'pro', false) desc, e.dist_m
$$;
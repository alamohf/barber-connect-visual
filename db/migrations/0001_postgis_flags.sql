create extension if not exists postgis;

create table if not exists barbearias (
  id                 bigint generated always as identity primary key,
  nome               text not null,
  location           geography(Point, 4326),
  libras_support     boolean not null default false,
  visual_menu_active boolean not null default false,
  subscription_tier  text not null default 'free'
                     check (subscription_tier in ('free', 'pro')),
  created_at         timestamptz not null default now()
);

create index if not exists barbearias_location_gist
  on barbearias using gist (location);

create table if not exists profissionais (
  id                  bigint generated always as identity primary key,
  nome                text not null,
  location            geography(Point, 4326),
  is_deaf_professional boolean not null default false,
  created_at          timestamptz not null default now()
);

create index if not exists profissionais_location_gist
  on profissionais using gist (location);
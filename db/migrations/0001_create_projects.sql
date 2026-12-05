-- Creates the projects table. Applied once by scripts/migrate.mjs.
-- gen_random_uuid() needs PostgreSQL 13 or later.
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  created_at timestamptz not null default now()
);

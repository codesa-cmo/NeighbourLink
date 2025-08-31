-- create unified listings table with RLS and helpful indexes
do $$
begin
  if not exists (select 1 from pg_type where typname = 'listing_type') then
    create type public.listing_type as enum ('event','volunteer','coffee','meetup');
  end if;
end
$$;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  type public.listing_type not null,
  category text,
  org_name text,
  location_text text,
  url text,
  source text,
  starts_at timestamptz,
  ends_at timestamptz,
  lat double precision not null,
  lng double precision not null,
  geom geography(Point,4326) generated always as (ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography) stored,
  is_published boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists listings_geom_gix on public.listings using gist (geom);
create index if not exists listings_starts_at_idx on public.listings (starts_at);
create index if not exists listings_type_idx on public.listings (type);

alter table public.listings enable row level security;

drop policy if exists "Read published listings (public)" on public.listings;
create policy "Read published listings (public)"
  on public.listings for select
  using (is_published = true);

drop policy if exists "Insert listings (authenticated)" on public.listings;
create policy "Insert listings (authenticated)"
  on public.listings for insert
  to authenticated
  with check (auth.role() = 'authenticated');

drop policy if exists "Update own listings (authenticated)" on public.listings;
create policy "Update own listings (authenticated)"
  on public.listings for update
  to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

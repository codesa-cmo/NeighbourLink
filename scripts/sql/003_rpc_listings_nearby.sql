-- geospatial nearby RPC returning distance in meters
create or replace function public.listings_nearby(
  in_lat double precision,
  in_lng double precision,
  in_radius_km double precision default 5,
  in_type public.listing_type default null,
  in_now timestamptz default now()
)
returns table (
  id uuid,
  title text,
  description text,
  type public.listing_type,
  category text,
  org_name text,
  location_text text,
  url text,
  source text,
  starts_at timestamptz,
  ends_at timestamptz,
  lat double precision,
  lng double precision,
  distance_m double precision
)
language sql
security definer
set search_path = public
as $$
  with origin as (
    select ST_SetSRID(ST_MakePoint(in_lng, in_lat), 4326)::geography as g
  )
  select
    l.id, l.title, l.description, l.type, l.category, l.org_name, l.location_text, l.url, l.source,
    l.starts_at, l.ends_at, l.lat, l.lng,
    ST_Distance(l.geom, o.g) as distance_m
  from public.listings l, origin o
  where l.is_published = true
    and (in_type is null or l.type = in_type)
    and ST_DWithin(l.geom, o.g, in_radius_km * 1000)
    and (l.starts_at is null or l.starts_at >= in_now - interval '1 day')
  order by l.geom <-> o.g
  limit 200
$$;

grant execute on function public.listings_nearby(double precision, double precision, double precision, public.listing_type, timestamptz) to anon, authenticated;

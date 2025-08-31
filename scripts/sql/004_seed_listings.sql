-- seed a few Adelaide-area rows for quick verification
insert into public.listings (title, description, type, category, org_name, location_text, url, source, starts_at, ends_at, lat, lng, created_by)
values
  ('Community Market', 'Local makers and food stalls.', 'event', 'market', 'City Council', 'Victoria Square, Adelaide', 'https://example.org/market', 'civic', now() + interval '3 days', null, -34.9285, 138.6007, null),
  ('Park Clean-up', 'Help clean the park and meet neighbours.', 'volunteer', 'environment', 'Friends of the Park', 'Rymill Park/Murlawirrapurka', 'https://example.org/cleanup', 'community', now() + interval '6 days', null, -34.9204, 138.6145, null),
  ('Coffee Chat - CBD', 'Drop-in chat to meet local residents.', 'coffee', 'social', 'NeighbourLink', 'Gawler Place coffee shop', 'https://example.org/coffee', 'neighbourlink', now() + interval '2 days', null, -34.9249, 138.6010, null),
  ('Micro-Meetup: Runners', 'Casual 5km run at sunrise.', 'meetup', 'fitness', 'Adelaide Runners', 'Elder Park', 'https://example.org/run', 'community', now() + interval '5 days', null, -34.9201, 138.5956, null)
on conflict do nothing;

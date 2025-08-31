-- enable PostGIS and pgcrypto for UUID generation; safe to re-run
create extension if not exists postgis with schema public;
create extension if not exists pgcrypto with schema public;

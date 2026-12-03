-- Reserve a username sign-in attempt before looking up an identity.
create table private.username_login_windows (
  handle_key text primary key,
  expires_at timestamptz not null,
  uses smallint not null check (uses between 1 and 8)
);
create index username_login_expiry on private.username_login_windows (expires_at);
alter table private.username_login_windows enable row level security;
revoke all on private.username_login_windows from public, anon, authenticated;
grant usage on schema private to service_role;
grant select, insert, update, delete on private.username_login_windows to service_role;

create function public.reserve_username_login(handle text)
returns integer
language plpgsql security invoker set search_path = ''
as $$
declare
  key_hash text := md5(lower(trim(handle)));
  now_at timestamptz := clock_timestamp();
  valid_until timestamptz;
begin
  delete from private.username_login_windows where expires_at <= now_at;
  insert into private.username_login_windows as w(handle_key, expires_at, uses)
    values (key_hash, now_at + interval '10 minutes', 1)
    on conflict (handle_key) do update set uses=w.uses+1 where w.uses<8
    returning expires_at into valid_until;
  if found then return 0; end if;
  select expires_at into valid_until from private.username_login_windows where handle_key=key_hash;
  return greatest(1, ceil(extract(epoch from (valid_until-now_at)))::integer);
end $$;
revoke all on function public.reserve_username_login(text) from public, anon, authenticated;
grant execute on function public.reserve_username_login(text) to service_role;

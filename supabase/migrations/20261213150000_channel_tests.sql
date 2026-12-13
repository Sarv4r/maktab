create table public.test_channel_links (
 user_id uuid primary key references public.profiles(id) on delete cascade,
 telegram_id bigint unique,
 challenge text unique,
 expires_at timestamptz,
 checked_until timestamptz
);
alter table public.test_channel_links enable row level security;
revoke all on public.test_channel_links from public, anon, authenticated;
grant select,insert,update,delete on public.test_channel_links to service_role;

create table public.test_channel_config (id boolean primary key check(id), enabled boolean not null default false);
alter table public.test_channel_config enable row level security;
revoke all on public.test_channel_config from public,anon,authenticated;
grant select,update on public.test_channel_config to service_role;
insert into public.test_channel_config values(true,false);

create function private.test_channel_allowed() returns boolean
language sql stable security definer set search_path='' as $$
 select private.is_staff() or exists(select from public.test_channel_config where enabled=false) or exists (
 select 1 from public.test_channel_links where user_id=auth.uid() and telegram_id is not null and checked_until>now()
 )
$$;
revoke all on function private.test_channel_allowed() from public,anon;
grant execute on function private.test_channel_allowed() to authenticated;
create policy channel_test_access on public.tests as restrictive for select to authenticated
 using ((select private.test_channel_allowed()));

-- The home screen needs the catalogue, never questions.
create function private.test_directory() returns table(id uuid,author_id uuid,title text,grade text,subject text)
language sql stable security definer set search_path='' as $$
 select t.id,t.author_id,t.title,t.grade,t.subject from public.tests t where private.is_active()
$$;
create function public.test_directory() returns table(id uuid,author_id uuid,title text,grade text,subject text)
language sql stable security invoker set search_path='' as $$select * from private.test_directory()$$;
revoke all on function private.test_directory(),public.test_directory() from public,anon;
grant execute on function private.test_directory(),public.test_directory() to authenticated;

alter function public.classic_finish_test(uuid,jsonb,boolean) set schema private;
revoke all on function private.classic_finish_test(uuid,jsonb,boolean),private.submit_test(uuid,jsonb),public.submit_test(uuid,jsonb) from public,anon,authenticated;
create function public.classic_finish_test(target uuid,responses jsonb,practice boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if private.test_channel_allowed() is not true then raise exception 'Telegram obunasini tekshiring'; end if;
 return private.classic_finish_test(target,responses,practice);
end $$;
revoke all on function public.classic_finish_test(uuid,jsonb,boolean) from public,anon;
grant execute on function public.classic_finish_test(uuid,jsonb,boolean) to authenticated;

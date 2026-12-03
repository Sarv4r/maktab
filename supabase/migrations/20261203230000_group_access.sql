alter table public.rooms add column username text unique check(username ~ '^[a-z][a-z0-9_]{3,31}$');
update public.rooms set is_public=false, username='g_'||replace(substr(id::text,1,18),'-','') where kind='group';
alter table public.rooms add constraint private_named_group check(kind<>'group' or (not is_public and username is not null));
create function private.group_teacher() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.profiles where id=auth.uid() and not banned and role in ('teacher','homeroom'))
$$;
create or replace function private.can_read_room(r uuid) returns boolean language sql stable security definer set search_path='' as $$
 select private.is_active() and exists(select from public.rooms x where x.id=r and
 (x.creator_id=auth.uid() or exists(select from public.room_members m where m.room_id=r and m.user_id=auth.uid())
 or (x.kind<>'group' and (x.is_public or private.is_admin()))))
$$;
create or replace function private.can_manage_room(r uuid) returns boolean language sql stable security definer set search_path='' as $$
 select private.is_active() and exists(select from public.rooms x where x.id=r and case when kind='group' then creator_id=auth.uid() and private.group_teacher() else creator_id=auth.uid() or private.is_admin() end)
$$;
create policy group_insert_guard on public.rooms as restrictive for insert to authenticated with check(kind<>'group' or private.group_teacher());
create function private.keep_room_kind() returns trigger language plpgsql set search_path='' as $$
begin
 if new.kind<>old.kind or (new.creator_id is distinct from old.creator_id and new.creator_id is not null) then raise exception 'Guruh egasini yoki turini almashtirib bo‘lmaydi'; end if; return new;
end $$;
create trigger keep_room_kind before update of kind,creator_id on public.rooms for each row execute function private.keep_room_kind();
create table public.group_requests(room_id uuid references public.rooms on delete cascade,user_id uuid references public.profiles on delete cascade, created_at timestamptz not null default now(),primary key(room_id,user_id));
alter table public.group_requests enable row level security;
revoke all on public.group_requests from public,anon,authenticated;
grant select on public.group_requests to authenticated;
create policy request_visibility on public.group_requests for select to authenticated using(private.is_active() and (user_id=auth.uid() or private.can_manage_room(room_id)));
create function public.group_lookup(handle text) returns table(room_id uuid,name text,username text,state text) language sql stable security definer set search_path='' as $$
 select r.id,r.name,r.username,case when private.can_read_room(r.id) then 'member' when exists(select from public.group_requests q where q.room_id=r.id and q.user_id=auth.uid()) then 'pending' else 'join' end from public.rooms r where private.is_active() and r.kind='group' and r.username=lower(ltrim(trim(handle),'@'))
$$;
create function public.group_request(handle text) returns void language plpgsql security definer set search_path='' as $$
declare rid uuid;
begin
 select id into strict rid from public.rooms where kind='group' and username=lower(ltrim(trim(handle),'@')) for update;
 if not private.is_active() then raise exception 'Kirish talab qilinadi'; end if;
 if not private.can_read_room(rid) then insert into public.group_requests(room_id,user_id) values(rid,auth.uid()) on conflict do nothing; end if;
end $$;
create function public.group_manage(rid uuid,handle text,label text,students uuid[],decision text default 'add') returns uuid language plpgsql security definer set search_path='' as $$
declare person uuid;
begin
 if not private.group_teacher() or decision not in ('add','accept','reject') or decision is null then raise exception 'Ruxsat yo‘q'; end if;
 if rid is null then
  if decision<>'add' or nullif(trim(label),'') is null then raise exception 'Guruh nomini kiriting'; end if;
  insert into public.rooms(name,username,kind,is_public,creator_id) values(left(trim(label),120),lower(ltrim(trim(handle),'@')),'group',false,auth.uid()) returning id into rid;
  insert into public.room_members(room_id,user_id) values(rid,auth.uid()) on conflict do nothing;
 else
  perform 1 from public.rooms where id=rid and kind='group' and creator_id=auth.uid() for update;
  if not found then raise exception 'Faqat guruh egasi boshqaradi'; end if;
  if handle is not null then update public.rooms set username=lower(ltrim(trim(handle),'@')) where id=rid; end if;
 end if;
 foreach person in array coalesce(students,'{}') loop
  if decision='add' and not exists(select from public.profiles where id=person and role='student' and not banned) then raise exception 'O‘quvchini tekshiring'; end if;
  delete from public.group_requests where room_id=rid and user_id=person;
  if decision<>'add' and not found then continue; end if;
  if decision<>'reject' then insert into public.room_members(room_id,user_id) values(rid,person) on conflict do nothing; end if;
 end loop;
 return rid;
end $$;
revoke all on function public.group_manage(uuid,text,text,uuid[],text),public.group_lookup(text),public.group_request(text) from public,anon;
grant execute on function public.group_manage(uuid,text,text,uuid[],text),public.group_lookup(text),public.group_request(text) to authenticated;

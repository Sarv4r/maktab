alter table public.rooms add column if not exists description text not null default '', add column if not exists pinned text not null default '', add column if not exists direct_pair text;
create unique index if not exists rooms_direct_pair on public.rooms(direct_pair) where direct_pair is not null;
alter table public.messages add column if not exists reply_to text, add column if not exists media_type text, add column if not exists media_url text;
alter table public.tasks add column if not exists max_points integer not null default 60 check(max_points between 1 and 100);
alter table public.certificates add column if not exists delivered boolean not null default false;
create table if not exists public.message_reactions (
 message_id uuid not null references public.messages(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 reaction text not null check(reaction in ('Ajoyib','Foydali')),
 primary key(message_id,user_id,reaction)
);
alter table public.message_reactions enable row level security;
create policy reactions_read on public.message_reactions for select to authenticated using (exists(select 1 from public.messages m where m.id=message_id));
create policy reactions_add on public.message_reactions for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from public.messages m where m.id=message_id));
create policy reactions_remove on public.message_reactions for delete to authenticated using(user_id=auth.uid());
grant select,insert,delete on public.message_reactions to authenticated;
create table if not exists public.announcement_views (
 announcement_id uuid not null references public.announcements(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 primary key(announcement_id,user_id)
);
alter table public.announcement_views enable row level security;
create policy ann_views_read on public.announcement_views for select to authenticated using(private.is_active());
create policy ann_views_add on public.announcement_views for insert to authenticated with check(user_id=auth.uid() and private.is_active());
grant select,insert on public.announcement_views to authenticated;

create function public.classic_room(label text, room_kind text, description_in text, peer uuid default null)
returns uuid language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); rid uuid; pair text;
begin
 if not private.is_active() or room_kind not in ('direct','group','channel') or (room_kind='channel' and not private.is_staff()) then raise exception 'Forbidden'; end if;
 if room_kind='direct' then
   if peer=actor or not exists(select from public.profiles where id=peer and not banned) then raise exception 'Invalid member'; end if;
   pair:=least(actor,peer)::text||':'||greatest(actor,peer)::text;
   perform pg_advisory_xact_lock(hashtextextended(pair,0));
   select id into rid from public.rooms where direct_pair=pair;
   if rid is not null then return rid; end if;
 end if;
 insert into public.rooms(name,kind,creator_id,is_public,description,direct_pair)
 values(left(label,120),room_kind,actor,false,left(description_in,320),pair) returning id into rid;
 insert into public.room_members(room_id,user_id)
 select rid,id from public.profiles where not banned and (room_kind<>'direct' or id in(actor,peer));
 return rid;
end $$;

create function public.classic_claim(mission text) returns integer language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); today date:=(now() at time zone 'UTC')::date; reason_key text; amount integer;
begin
 if not private.is_active() or not exists(select from public.profiles where id=actor and role='student' for update) then raise exception 'Forbidden'; end if;
 reason_key:='m_'||mission||'_'||today::text;
 if exists(select from public.point_events where user_id=actor and reason=reason_key) then return 0; end if;
 if mission='login' then amount:=15;
 elsif mission='test' and exists(select from public.test_attempts where student_id=actor and (created_at at time zone 'UTC')::date=today) then amount:=25;
 elsif mission='chat' and exists(select from public.messages m join public.rooms r on r.id=m.room_id where r.is_public and m.sender_id=actor and (m.created_at at time zone 'UTC')::date=today) then amount:=15;
 else raise exception 'Missiya hali bajarilmagan'; end if;
 update public.profiles set points=points+amount,weekly_points=weekly_points+amount where id=actor;
 insert into public.point_events(user_id,delta,reason) values(actor,amount,reason_key);
 return amount;
end $$;

create function public.classic_deliver(target uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_staff() then raise exception 'Forbidden'; end if;
 update public.certificates set delivered=true where id=target;
end $$;
create function public.classic_verify(target uuid) returns table(title text,issued date) language sql stable security definer set search_path='' as $$
 select c.title,c.created_at::date from public.certificates c where c.id=target
$$;
create function private.issue_classic_reward() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.certificates(student_id,title,issued_by)
 select new.user_id,r.title,new.user_id from public.rewards r where r.id=new.reward_id and r.kind='certificate'
 and not exists(select from public.certificates c where c.student_id=new.user_id and c.title=r.title);
 return new;
end $$;
create trigger issue_classic_certificate after insert on public.user_rewards for each row execute function private.issue_classic_reward();

create function public.classic_admin_edit(target uuid, display_name text, handle text, school_grade text, school_subject text)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise exception 'Forbidden'; end if;
 update public.profiles set name=display_name, login=lower(trim(handle)), grade=school_grade,subject=school_subject where id=target;
end $$;
create function public.classic_reset_week() returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise exception 'Forbidden'; end if;
 update public.profiles set weekly_points=0 where weekly_points<>0;
end $$;
create function public.classic_delete_user(target uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() or auth.uid()=target or exists(select from public.profiles where id=target and role='admin') then raise exception 'Forbidden'; end if;
 delete from auth.users where id=target;
end $$;
revoke all on function public.classic_verify(uuid) from public;
grant execute on function public.classic_verify(uuid) to anon, authenticated;
revoke all on function public.classic_room(text,text,text,uuid),public.classic_claim(text),public.classic_deliver(uuid),public.classic_admin_edit(uuid,text,text,text,text),public.classic_reset_week(),public.classic_delete_user(uuid) from public,anon;
grant execute on function public.classic_room(text,text,text,uuid),public.classic_claim(text),public.classic_deliver(uuid),public.classic_admin_edit(uuid,text,text,text,text),public.classic_reset_week(),public.classic_delete_user(uuid) to authenticated;

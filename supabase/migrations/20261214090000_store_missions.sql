alter table public.rewards add column availability text not null default 'archived'
 check (availability in ('archived','shop','mission'));
insert into public.rewards(id,kind,title,price,availability) values
('diploma_1','certificate','“Ilm nuri” bilimdoni',1200,'shop'),
('diploma_2','certificate','IlmNuri Afsonasi',1500,'shop'),
('diploma_3','certificate','IlmNuri Master',2000,'shop'),
('fr_ring_steel','frame','Po‘lat',200,'shop'),
('fr_ring_jade','frame','Nefrit',350,'shop'),
('fr_ring_azure','frame','Lojuvard',500,'shop'),
('fr_ring_amber','frame','Qahrabo',650,'shop'),
('fr_ring_violet','frame','Binafsha billur',800,'shop'),
('fr_ring_ruby','frame','Yoqut',950,'shop'),
('fr_ring_ice','frame','Muz kristali',1100,'shop'),
('fr_ring_onyx','frame','Oltin oniks',1200,'shop'),
('ti_1','title','Yosh Tadqiqotchi',400,'shop'),
('ti_ziyo','title','Ziyo sohibi',550,'shop'),
('ti_mentor','title','Bilim sardori',700,'shop'),
('title_star','title','IlmNuri yulduzi',850,'shop'),
('ti_master','title','Master',1000,'shop'),
('ti_5','title','IlmNuri Afsonasi',1200,'shop'),
('ti_legend','title','Legend (Afsona)',1500,'shop'),
('mission_collection','title','Kolleksioner',0,'mission'),
('mission_tests','title','Katta usta',0,'mission'),
('mission_elite','title','Elite',0,'mission')
on conflict(id) do update set title=excluded.title,price=excluded.price,availability=excluded.availability;
-- Pin the original question bank. A deleted teacher must never turn a custom test into an official one.
create table private.mission_tests (
 test_id uuid primary key references public.tests(id) on delete cascade,
 grade text not null
);
insert into private.mission_tests
 select id,grade from public.tests where author_id is null
 and created_at >= timestamptz '2026-11-30 10:46:00+00' and created_at < timestamptz '2026-11-30 10:46:21+00';
create table private.mission_unlocks (
 user_id uuid references public.profiles(id) on delete cascade,
 reward_id text references public.rewards(id),
 primary key(user_id,reward_id)
);
revoke all on private.mission_tests,private.mission_unlocks from public,anon,authenticated;

create or replace function private.buy_reward(item text) returns void
language plpgsql security definer set search_path='' as $$
declare cost integer; balance integer; actor uuid:=auth.uid();
begin
 if not private.is_active() then raise exception 'Ruxsat yo‘q'; end if;
 select points into strict balance from public.profiles where id=actor for update;
 select price into cost from public.rewards where id=item and availability='shop';
 if not found then raise exception 'Bu mukofot sotilmaydi'; end if;
 if exists(select from public.user_rewards where user_id=actor and reward_id=item)
 or exists(select from public.certificates c join public.rewards r on r.title=c.title and r.kind='certificate'
           where c.student_id=actor and r.id=item) then return; end if;
 if balance<cost then raise exception 'Ball yetarli emas'; end if;
 insert into public.user_rewards(user_id,reward_id) values(actor,item);
 update public.profiles set points=points-cost,spent_points=spent_points+cost where id=actor;
 insert into public.point_events(user_id,delta,reason) values(actor,-cost,'reward:'||item);
end $$;

create function private.mission_progress(actor uuid)
returns table(collected int, catalog int, solved int, tests int, earned bigint)
language sql stable security definer set search_path='' as $$
 select inventory.owned,inventory.total,bank.done,bank.total,p.points::bigint+p.spent_points
 from public.profiles p
 cross join lateral (
   select count(*) filter(where exists(select from public.user_rewards u where u.user_id=p.id and u.reward_id=r.id)
     or (r.kind='certificate' and exists(select from public.certificates c where c.student_id=p.id and c.title=r.title)))::int owned,
     count(*)::int total from public.rewards r where r.availability='shop'
 ) inventory
 cross join lateral (
   select count(*) filter(where exists(select from public.test_attempts a where a.student_id=p.id and a.test_id=m.test_id))::int done,
     count(*)::int total from private.mission_tests m where m.grade=p.grade
 ) bank where p.id=actor
$$;
revoke all on function private.mission_progress(uuid) from public,anon,authenticated;
create function private.my_missions() returns jsonb language sql stable security definer set search_path='' as $$
 select to_jsonb(m) from private.mission_progress(auth.uid()) m where private.is_active()
$$;
create function public.my_missions() returns jsonb language sql stable security invoker set search_path='' as $$
 select private.my_missions()
$$;
revoke all on function public.my_missions(),private.my_missions() from public,anon;
grant execute on function public.my_missions(),private.my_missions() to authenticated;

create function private.sync_missions(actor uuid) returns void
language plpgsql security definer set search_path='' as $$
begin
 perform 1 from public.profiles where id=actor and role='student' for update;
 if not found then return; end if;
 -- Record each unlock once, so an admin revocation is respected.
 with awarded as (
   insert into private.mission_unlocks(user_id,reward_id)
   select actor,v.id from private.mission_progress(actor) p
   cross join lateral (values
    ('mission_collection',p.catalog>0 and p.collected=p.catalog),
    ('mission_tests',p.tests>0 and p.solved=p.tests),
    ('mission_elite',p.earned>=5000)
   ) v(id,done) where v.done on conflict do nothing returning reward_id
 )
 insert into public.user_rewards(user_id,reward_id) select actor,reward_id from awarded on conflict do nothing;
end $$;
create function private.check_missions() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if tg_table_name='profiles' then perform private.sync_missions(new.id);
 elsif tg_table_name='user_rewards' then
  if new.reward_id not like 'mission_%' then perform private.sync_missions(new.user_id); end if;
 else perform private.sync_missions(new.student_id);
 end if;
 return new;
end $$;
revoke all on function private.sync_missions(uuid),private.check_missions() from public,anon,authenticated;
create trigger mission_points after update of points,spent_points,grade on public.profiles
 for each row when ((new.points::bigint+new.spent_points>=5000 and old.points::bigint+old.spent_points<5000) or new.grade is distinct from old.grade)
 execute function private.check_missions();
create trigger mission_owned after insert on public.user_rewards for each row execute function private.check_missions();
create trigger mission_cert after insert on public.certificates for each row execute function private.check_missions();
create trigger mission_tests after insert on public.test_attempts for each row execute function private.check_missions();
do $$ declare actor uuid;
begin
 for actor in select id from public.profiles where role='student' loop
  perform private.sync_missions(actor);
 end loop;
end $$;

create function private.check_reward_source() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if exists(select from public.rewards where id=new.reward_id and availability='archived') or
   (exists(select from public.rewards where id=new.reward_id and availability='mission')
    and not exists(select from private.mission_unlocks where user_id=new.user_id and reward_id=new.reward_id))
 then raise exception 'Bu mukofotni qo‘lda berib bo‘lmaydi'; end if;
 return new;
end $$;
revoke all on function private.check_reward_source() from public,anon,authenticated;
create trigger guard_reward_source before insert on public.user_rewards for each row execute function private.check_reward_source();

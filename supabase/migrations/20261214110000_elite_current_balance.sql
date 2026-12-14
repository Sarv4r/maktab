create or replace function private.mission_progress(actor uuid)
returns table(collected int, catalog int, solved int, tests int, earned bigint)
language sql stable security definer set search_path='' as $$
 select inventory.owned,inventory.total,bank.done,bank.total,p.points::bigint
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

create or replace trigger mission_points after update of points,grade on public.profiles
 for each row when ((new.points>=5000 and old.points<5000) or new.grade is distinct from old.grade)
 execute function private.check_missions();

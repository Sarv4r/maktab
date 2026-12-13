-- Profile cards only need award names and dates. Keep the PDF ids and issuer records private.
create function private.member_awards(target uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'rewards', coalesce((select jsonb_agg(r.id order by r.kind,r.title)
      from public.user_rewards ur join public.rewards r on r.id=ur.reward_id
      where ur.user_id=p.id and r.kind in ('frame','title')), '[]'::jsonb),
    'certificates', coalesce((select jsonb_agg(jsonb_build_object('title',c.title,
      'date',(c.created_at at time zone 'Asia/Tashkent')::date) order by c.created_at desc)
      from public.certificates c where c.student_id=p.id), '[]'::jsonb)
  ) from public.profiles p where p.id=target and private.is_active()
$$;

create function public.member_awards(target uuid) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select private.member_awards(target)
$$;

-- All appearance writes (including stale profile edits) must match current ownership.
create function private.validate_profile_awards() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(new.profile_info->>'activeFrame','') <> '' and not exists (
    select 1 from public.user_rewards ur join public.rewards r on r.id=ur.reward_id
    where ur.user_id=new.id and r.kind='frame'
      and regexp_replace(r.id,'^fr_','')=new.profile_info->>'activeFrame'
  ) then
    new.profile_info := new.profile_info - 'activeFrame';
  end if;
  if coalesce(new.profile_info->>'activeTitle','') <> '' and not exists (
    select 1 from public.user_rewards ur join public.rewards r on r.id=ur.reward_id
    where ur.user_id=new.id and r.kind='title' and r.title=new.profile_info->>'activeTitle'
  ) then
    new.profile_info := new.profile_info - 'activeTitle';
  end if;
  return new;
end $$;
revoke all on function private.validate_profile_awards() from public, anon, authenticated;
create trigger validate_profile_awards before insert or update of profile_info on public.profiles
  for each row execute function private.validate_profile_awards();

create function private.admin_award(target uuid, action_name text, item text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  reward public.rewards%rowtype;
  cert_title text;
begin
  if not private.is_admin() then raise exception 'Ruxsat yo‘q' using errcode='42501'; end if;
  perform 1 from public.profiles where id=target for update;
  if not found then raise exception 'Hisob topilmadi'; end if;
  if action_name='revoke_certificate' then
    delete from public.certificates where student_id=target and id=item::uuid returning title into cert_title;
    if not found then raise exception 'Sertifikat topilmadi'; end if;
    if not exists(select 1 from public.certificates where student_id=target and title=cert_title) then
      delete from public.user_rewards ur using public.rewards r
      where ur.user_id=target and ur.reward_id=r.id and r.kind='certificate' and r.title=cert_title;
    end if;
    return;
  end if;
  select * into reward from public.rewards where id=item and kind in ('frame','title');
  if not found then raise exception 'Mukofot topilmadi'; end if;
  if action_name='grant' then
    insert into public.user_rewards(user_id,reward_id) values (target,item) on conflict do nothing;
  elsif action_name='revoke' then
    delete from public.user_rewards where user_id=target and reward_id=item;
    if not found then raise exception 'Hisobda bunday mukofot yo‘q'; end if;
    if reward.kind='frame' then
      update public.profiles set profile_info=profile_info-'activeFrame'
      where id=target and profile_info->>'activeFrame'=regexp_replace(item,'^fr_','');
    else
      update public.profiles set profile_info=profile_info-'activeTitle'
      where id=target and profile_info->>'activeTitle'=reward.title;
    end if;
  else
    raise exception 'Amalni tekshiring';
  end if;
end $$;

create function public.admin_award(target uuid, action_name text, item text) returns void
language sql security invoker set search_path = '' as $$
  select private.admin_award(target,action_name,item)
$$;

-- Reset the selected counters, keeping actual learning history and previously earned awards.
create function private.admin_reset_points(target uuid, include_ranking boolean,
  expected_balance integer, expected_week integer, expected_spent integer) returns void
language plpgsql security definer set search_path = '' as $$
declare account public.profiles%rowtype;
begin
  if not private.is_admin() then raise exception 'Ruxsat yo‘q' using errcode='42501'; end if;
  select * into account from public.profiles where id=target and role='student' for update;
  if not found or include_ranking is null then raise exception 'O‘quvchini tekshiring'; end if;
  if account.points is distinct from expected_balance or
      (include_ranking and (account.weekly_points is distinct from expected_week or account.spent_points is distinct from expected_spent))
    then raise exception 'Ballar o‘zgardi. Sahifani yangilang va qayta tekshiring.'; end if;
  update public.profiles set points=0,
    weekly_points=case when include_ranking then 0 else weekly_points end,
    spent_points=case when include_ranking then 0 else spent_points + points end
    where id=target;
  insert into public.point_events(user_id,delta,reason) values(target,-account.points,
    case when include_ranking then 'Admin: balans va reyting nolga tushirildi' else 'Admin: balans nolga tushirildi' end);
end $$;
create function public.admin_reset_points(target uuid, include_ranking boolean,
  expected_balance integer, expected_week integer, expected_spent integer) returns void
language sql security invoker set search_path = '' as $$
  select private.admin_reset_points(target,include_ranking,expected_balance,expected_week,expected_spent)
$$;

revoke all on function private.member_awards(uuid), public.member_awards(uuid),
  private.admin_award(uuid,text,text), public.admin_award(uuid,text,text),
  private.admin_reset_points(uuid,boolean,integer,integer,integer),
  public.admin_reset_points(uuid,boolean,integer,integer,integer) from public, anon, authenticated;
grant execute on function private.member_awards(uuid), public.member_awards(uuid),
  private.admin_award(uuid,text,text), public.admin_award(uuid,text,text),
  private.admin_reset_points(uuid,boolean,integer,integer,integer),
  public.admin_reset_points(uuid,boolean,integer,integer,integer) to authenticated;

-- Retain school notices after an author has left the school.
alter table public.announcements alter column author_id drop not null,
  drop constraint announcements_author_id_fkey,
  add constraint announcements_author_id_fkey foreign key (author_id) references public.profiles(id) on delete set null;

create function private.remove_school_account(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_admin() or auth.uid()=target then raise exception 'Ruxsat yo‘q' using errcode='42501'; end if;
  perform 1 from public.profiles where id=target and role <> 'admin' for update;
  if not found then raise exception 'Hisob topilmadi yoki himoyalangan'; end if;
  delete from auth.sessions where user_id=target;
  delete from auth.users where id=target;
  if not found then raise exception 'Hisob topilmadi'; end if;
end $$;
create or replace function public.classic_delete_user(target uuid) returns void
language sql security invoker set search_path = '' as $$
  select private.remove_school_account(target)
$$;
revoke all on function private.remove_school_account(uuid), public.classic_delete_user(uuid) from public, anon, authenticated;
grant execute on function private.remove_school_account(uuid), public.classic_delete_user(uuid) to authenticated;

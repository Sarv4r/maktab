-- Preserve the API signatures and grants, but keep elevated routines out of public.
-- Approved staff are the only accounts allowed to create/manage school groups.
create or replace function private.is_active() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.profiles p where p.id=(select auth.uid()) and not p.banned
 and not exists(select from public.staff_role_requests s where s.user_id=p.id and s.status<>'approved'))
$$;
create or replace function private.can_manage_room(r uuid) returns boolean language sql stable security definer set search_path='' as $$
 select private.is_active() and exists(select from public.rooms x where x.id=r and
   case when x.kind='group' then x.creator_id=auth.uid() and private.group_teacher()
   else x.creator_id=auth.uid() or private.is_admin() end)
$$;

-- Capture each existing definition by OID; deployments may have different defaults.
do $move$
declare
 f record; impl text; sig text; arguments text; call_args text; definition text; guard text;
begin
 for f in select p.*, pg_get_function_arguments(p.oid) as args, pg_get_function_result(p.oid) as ret
 from pg_proc p where p.pronamespace='public'::regnamespace and p.prosecdef and p.proname in
 ('chat_create_space','classic_admin_edit','classic_claim','classic_deliver','classic_edit_profile',
  'classic_finish_test','classic_reset_week','classic_room','group_lookup','group_manage','group_request','review_staff_request')
 loop
   impl:='ilm_'||f.proname;
   arguments:=oidvectortypes(f.proargtypes);
   sig:=format('private.%I(%s)',impl,arguments);
   definition:=replace(pg_get_functiondef(f.oid),'FUNCTION public.'||f.proname||'(', 'FUNCTION private.'||impl||'(');
   if position('FUNCTION private.'||impl||'(' in definition)=0 then raise exception 'Unexpected routine %', f.proname; end if;
   guard:=case f.proname
     when 'chat_create_space' then 'if (room_kind=''group'' and not private.group_teacher()) or (room_kind=''channel'' and not private.is_staff()) then raise exception ''Ruxsat yo‘q'' using errcode=''42501''; end if;'
     when 'classic_room' then 'if room_kind=''group'' and not private.group_teacher() then raise exception ''Ruxsat yo‘q'' using errcode=''42501''; end if;'
     when 'group_manage' then 'if (rid is null and not private.group_teacher()) or (rid is not null and not private.can_manage_room(rid)) then raise exception ''Ruxsat yo‘q'' using errcode=''42501''; end if;'
   end;
   if guard is not null then
     definition:=regexp_replace(definition,'\mbegin\M','begin '||guard||' ','i');
     if position(guard in definition)=0 then raise exception 'Missing group guard'; end if;
   end if;
   execute definition;
   execute format('revoke all on function %s from public,anon,authenticated',sig);
   execute format('grant execute on function %s to authenticated',sig);
   select coalesce(string_agg('$'||i,',' order by i),'') into call_args from generate_series(1,f.pronargs) i;
   execute format('create or replace function public.%I(%s) returns %s language sql %s security invoker set search_path='''' begin atomic select %s private.%I(%s); end',
     f.proname,f.args,f.ret,case when f.provolatile='s' then 'stable' else 'volatile' end,
     case when f.proretset then '* from' else '' end,impl,call_args);
   execute format('revoke all on function public.%I(%s) from public,anon',f.proname,arguments);
   execute format('grant execute on function public.%I(%s) to authenticated',f.proname,arguments);
 end loop;
end $move$;

create or replace function public.classic_verify(target uuid)
returns table(title text, issued date) language sql stable security invoker set search_path=''
as $$select d.title,d.issued from public.certificate_document(target) d$$;

alter policy ann_views_add on public.announcement_views
 with check(user_id=(select auth.uid()) and (select private.is_active()));
alter policy request_visibility on public.group_requests
 using ((select private.is_active()) and (user_id=(select auth.uid()) or private.can_manage_room(room_id)));
alter policy reactions_add on public.message_reactions
 with check(user_id=(select auth.uid()) and exists(select 1 from public.messages m where m.id=message_reactions.message_id));
alter policy reactions_remove on public.message_reactions using(user_id=(select auth.uid()));

-- Quota contains counters only. Questions and answers are never stored.
create table private.tutor_quota(
 actor uuid primary key references public.profiles(id) on delete cascade,
 minute_at timestamptz not null, used integer not null, day_at date not null, daily integer not null
);
alter table private.tutor_quota enable row level security;
revoke all on private.tutor_quota from public,anon,authenticated;
create function private.request_tutor() returns boolean language plpgsql volatile security definer set search_path='' as $$
declare t timestamptz:=date_trunc('minute',now()); d date:=(now() at time zone 'Asia/Tashkent')::date;
begin
 if not private.is_active() then return false; end if;
 insert into private.tutor_quota as q values(auth.uid(),t,1,d,1)
 on conflict(actor) do update set
   minute_at=t, used=case when q.minute_at=t then q.used+1 else 1 end,
   day_at=d, daily=case when q.day_at=d then q.daily+1 else 1 end
 where (q.minute_at<>t or q.used<6) and (q.day_at<>d or q.daily<50);
 return found;
end $$;
create function public.request_tutor() returns boolean language sql volatile security invoker set search_path=''
as $$ select private.request_tutor() $$;
revoke all on function private.request_tutor(),public.request_tutor() from public,anon;
grant execute on function private.request_tutor(),public.request_tutor() to authenticated;

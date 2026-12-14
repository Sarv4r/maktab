-- One consistent read, using the caller's existing SELECT grants and RLS.
-- Client tags are hints only. Never use them to choose which rows are visible.
create function public.ilm_refresh(known jsonb default '{}', chat_only boolean default false, include_tests boolean default true)
returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare
  sections jsonb;
  result jsonb := '{}';
  part record;
  tag text;
begin
  if auth.uid() is null then raise exception 'Session required' using errcode='42501'; end if;
  with recent as materialized (
    select id,sender_id,room_id,body,created_at,reply_to,media_type
      from public.messages order by created_at desc,id desc limit 300
  )
  select jsonb_build_object(
    'messages',(select jsonb_agg(m order by m.created_at desc,m.id desc) from recent m),
    'reactions',(select jsonb_agg(r order by r.message_id,r.user_id,r.reaction)
      from public.message_reactions r join recent m on m.id=r.message_id),
    'receipts',(select jsonb_agg(s order by s.room_id,s.user_id) from public.chat_read_state s)
  ) into sections;

  if not chat_only then
    sections := sections || jsonb_build_object(
      'profiles',(select jsonb_agg(p order by p.id) from public.profiles p),
      'rooms',(select jsonb_agg(r order by r.id) from public.rooms r),
      'members',(select jsonb_agg(m order by m.room_id,m.user_id) from public.room_members m),
      'tasks',(select jsonb_agg(t order by t.id) from public.tasks t),
      'submissions',(select jsonb_agg(s order by s.id) from public.submissions s),
      'announcements',(select jsonb_agg(a order by a.created_at desc,a.id) from public.announcements a),
      'views',(select jsonb_agg(v order by v.announcement_id,v.user_id) from public.announcement_views v),
      'certificates',(select jsonb_agg(c order by c.id) from public.certificates c),
      'owned',(select jsonb_agg(o order by o.user_id,o.reward_id) from public.user_rewards o),
      'attempts',(select jsonb_agg(a order by a.id) from
        (select id,student_id,test_id,missed_indices,created_at from public.test_attempts) a),
      'missions',(select jsonb_agg(m order by m.created_at desc,m.reason) from
        (select reason,created_at from public.point_events where user_id=(select auth.uid()) and reason like 'm_%'
          order by created_at desc,reason limit 100) m),
      'rewards',(select jsonb_agg(r order by r.id) from public.rewards r),
      'requests',(select jsonb_agg(s order by s.user_id) from
        (select user_id,requested_role,requested_subject,status from public.staff_role_requests) s)
    );
    if include_tests then
      sections := sections || jsonb_build_object('tests',(select jsonb_agg(t order by t.id) from public.test_directory() t));
    end if;
  end if;

  for part in select key, value from jsonb_each(sections) loop
    tag := md5(part.value::text);
    if (known ->> part.key) is distinct from tag then
      result := result || jsonb_build_object(part.key,jsonb_build_object(
        'tag',tag,'rows',coalesce(nullif(part.value,'null'::jsonb),'[]'::jsonb)));
    end if;
  end loop;
  return result;
end $$;
revoke all on function public.ilm_refresh(jsonb,boolean,boolean) from public, anon;
grant execute on function public.ilm_refresh(jsonb,boolean,boolean) to authenticated;

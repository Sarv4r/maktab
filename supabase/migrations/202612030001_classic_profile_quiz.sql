-- A user can change their own public profile without changing roles or points.
create function public.classic_edit_profile(display_name text, handle text, details jsonb)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_active() or length(trim(display_name)) not between 1 and 120
    or lower(trim(handle)) !~ '^[a-z0-9_.-]{3,40}$' or jsonb_typeof(details) is distinct from 'object' then
   raise exception 'Profil ma’lumotlarini tekshiring';
 end if;
 update public.profiles set name=trim(display_name),login=lower(trim(handle)),profile_info=details where id=auth.uid();
end $$;

alter table public.test_attempts add column if not exists missed_indices integer[];
create function public.classic_finish_test(target uuid, responses jsonb, practice boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare award integer:=0; missed integer[]; previous integer[]; answer_key jsonb;
begin
 if not private.is_active() or jsonb_typeof(responses) is distinct from 'array' then raise exception 'Invalid attempt'; end if;
 if not practice then
   award:=private.submit_test(target,responses);
 else
   select missed_indices into previous from public.test_attempts where test_id=target and student_id=auth.uid() for update;
   if coalesce(cardinality(previous),0)=0 then raise exception 'Mashq uchun savol topilmadi'; end if;
 end if;
 select k.answers into strict answer_key from private.test_answer_keys k where k.test_id=target;
 if jsonb_array_length(responses)<>jsonb_array_length(answer_key) then raise exception 'Invalid answers'; end if;
 select coalesce(array_agg((k.n-1)::int order by k.n),'{}'::int[]) into missed
 from jsonb_array_elements(answer_key) with ordinality k(v,n)
 where (not practice or (k.n-1)::int=any(previous)) and k.v is distinct from responses->((k.n-1)::int);
 update public.test_attempts set missed_indices=missed where test_id=target and student_id=auth.uid();
 return jsonb_build_object('score',award,'missed',cardinality(missed));
end $$;
revoke all on function public.classic_edit_profile(text,text,jsonb),public.classic_finish_test(uuid,jsonb,boolean) from public,anon;
grant execute on function public.classic_edit_profile(text,text,jsonb),public.classic_finish_test(uuid,jsonb,boolean) to authenticated;

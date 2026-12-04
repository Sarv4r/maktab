alter table public.staff_role_requests add column requested_subject text check (requested_subject in ('Matematika', 'Fizika', 'Kimyo', 'Biologiya', 'Informatika va IT', 'Ona tili', 'Adabiyot', 'Ingliz tili', 'Rus tili', 'O''zbekiston tarixi', 'Jahon tarixi', 'Geografiya', 'Huquqshunoslik', 'Iqtisodiyot asoslari', 'Astronomiya'));
create or replace function private.record_staff_request() returns trigger language plpgsql
security definer set search_path='' as $$
begin
  insert into public.staff_role_requests(user_id,requested_role,requested_subject)
  select new.id,raw_user_meta_data->>'requested_role',
    case when raw_user_meta_data->>'requested_role'='teacher' then nullif(raw_user_meta_data->>'requested_subject','') end from auth.users
  where id=new.id and raw_user_meta_data->>'requested_role' in ('teacher','homeroom');
  return new;
end $$;
create or replace function public.review_staff_request(applicant uuid, approve boolean) returns void
language plpgsql security definer set search_path='' as $$
declare requested text; chosen_subject text;
begin
  if private.is_admin() is not true or applicant=auth.uid() or approve is null then
    raise exception 'Ruxsat yo‘q' using errcode='42501';
  end if;
  update public.staff_role_requests set status=case when approve then 'approved' else 'rejected' end
    where user_id=applicant and status='pending' returning requested_role,requested_subject into requested,chosen_subject;
  if not found then raise exception 'Ariza allaqachon ko‘rib chiqilgan'; end if;
  if approve then
    update public.profiles set role=requested, subject=coalesce(chosen_subject,subject) where id=applicant and role='student' and not banned;
    if not found then raise exception 'Hisob holati o‘zgargan'; end if;
  end if;
end $$;
revoke all on function public.review_staff_request(uuid,boolean) from public,anon;
grant execute on function public.review_staff_request(uuid,boolean) to authenticated;

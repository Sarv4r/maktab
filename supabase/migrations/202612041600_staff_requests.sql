create table public.staff_role_requests (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  requested_role text not null check (requested_role in ('teacher','homeroom')),
  status text not null default 'pending' check (status in ('pending','approved','rejected'))
);
alter table public.staff_role_requests enable row level security;
revoke all on public.staff_role_requests from public, anon, authenticated;
grant select on public.staff_role_requests to authenticated;
create policy read_staff_requests on public.staff_role_requests for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create function private.record_staff_request() returns trigger language plpgsql
security definer set search_path='' as $$
begin
  insert into public.staff_role_requests(user_id,requested_role)
  select new.id,raw_user_meta_data->>'requested_role' from auth.users
  where id=new.id and raw_user_meta_data->>'requested_role' in ('teacher','homeroom');
  return new;
end $$;
create trigger record_staff_request after insert on public.profiles
for each row execute function private.record_staff_request();

create function public.review_staff_request(applicant uuid, approve boolean) returns void
language plpgsql security definer set search_path='' as $$
declare requested text;
begin
  if private.is_admin() is not true or applicant=auth.uid() or approve is null then
    raise exception 'Ruxsat yo‘q' using errcode='42501';
  end if;
  update public.staff_role_requests set status=case when approve then 'approved' else 'rejected' end
    where user_id=applicant and status='pending' returning requested_role into requested;
  if not found then raise exception 'Ariza allaqachon ko‘rib chiqilgan'; end if;
  if approve then
    update public.profiles set role=requested where id=applicant and role='student' and not banned;
    if not found then raise exception 'Hisob holati o‘zgargan'; end if;
  end if;
end $$;
revoke all on function public.review_staff_request(uuid,boolean) from public,anon;
grant execute on function public.review_staff_request(uuid,boolean) to authenticated;

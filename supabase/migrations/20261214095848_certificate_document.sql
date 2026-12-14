-- Possession of one random certificate UUID allows viewing that document only.
-- Join the live record just as the profile does; revoked certificates return no row.
create function private.certificate_document(target uuid)
returns table (title text, issued date, student_name text, grade text)
language sql stable strict security definer set search_path = '' as $$
  select c.title, (c.created_at at time zone 'UTC')::date, p.name, p.grade
  from public.certificates c
  join public.profiles p on p.id = c.student_id
  where c.id = target
$$;

-- Bind the reference now so anon does not need USAGE on the private schema.
create function public.certificate_document(target uuid)
returns table (title text, issued date, student_name text, grade text)
language sql stable strict security invoker set search_path = ''
begin atomic
  select * from private.certificate_document(target);
end;

revoke all on function private.certificate_document(uuid), public.certificate_document(uuid) from public;
grant execute on function private.certificate_document(uuid), public.certificate_document(uuid) to anon, authenticated;

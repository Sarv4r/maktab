-- Directory privacy is additive to the existing active-account checks.
create policy hide_admin_profiles on public.profiles as restrictive
  for select to authenticated using (role <> 'admin' or (select private.is_admin()));

create policy visible_room_members on public.room_members as restrictive
  for select to authenticated using (user_id in (select id from public.profiles));

create policy visible_chat_presence on public.chat_presence as restrictive
  for select to authenticated using (user_id in (select id from public.profiles));

-- Direct chat labels contain the two original display names. Exclude those
-- threads (including history) from non-admin accounts without deleting data.
create or replace function private.can_read_room(r uuid)
returns boolean language sql stable security definer set search_path='' as $$
 select private.is_active() and exists(
   select from public.rooms x where x.id=r
     and (x.creator_id=auth.uid()
       or exists(select from public.room_members m where m.room_id=r and m.user_id=auth.uid())
       or (x.kind<>'group' and (x.is_public or private.is_admin())))
     and (x.kind<>'direct' or private.is_admin() or not exists(
       select from public.room_members m join public.profiles p on p.id=m.user_id
       where m.room_id=r and p.role='admin'
     ))
 )
$$;

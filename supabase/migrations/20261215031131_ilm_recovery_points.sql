-- Local logical recovery points. Auth credentials, tokens and provider secrets
-- are intentionally outside this scope. Keep a separate off-site backup too.
create extension if not exists pg_cron;
create schema if not exists ilm_recovery;
revoke all on schema ilm_recovery from public, anon, authenticated, service_role;
create table ilm_recovery.blocks(
  digest text primary key, payload jsonb not null
);
create table ilm_recovery.snapshots(
  day date not null, relation text not null, taken_at timestamptz not null default now(),
  rows bigint not null, digest text not null references ilm_recovery.blocks,
  primary key(day,relation)
);
revoke all on all tables in schema ilm_recovery from public,anon,authenticated,service_role;
create function ilm_recovery.capture() returns void
language plpgsql security invoker set search_path='' as $$
declare
  tbl text;
  content jsonb;
  fingerprint text;
  today date := (now() at time zone 'Asia/Tashkent')::date;
begin
  perform pg_advisory_xact_lock(hashtext('ilm_recovery.capture'));
  foreach tbl in array array[
    'public.profiles','public.staff_role_requests','public.tasks','public.submissions',
    'public.tests','private.test_answer_keys','public.test_attempts','public.certificates',
    'public.rewards','public.user_rewards','public.point_events','private.mission_tests',
    'private.mission_unlocks','public.announcements','public.announcement_views',
    'public.rooms','public.room_members','public.group_requests','public.messages',
    'public.message_reactions','public.chat_privacy','public.chat_blocks'
  ] loop
    execute format('select coalesce(jsonb_agg(to_jsonb(t) order by t.ctid),''[]''::jsonb) from %s t',tbl::regclass) into content;
    fingerprint:=encode(sha256(convert_to(content::text,'UTF8')),'hex');
    insert into ilm_recovery.blocks values(fingerprint,content) on conflict do nothing;
    insert into ilm_recovery.snapshots(day,relation,rows,digest)
    values(today,tbl,jsonb_array_length(content),fingerprint) on conflict do nothing;
  end loop;
  delete from ilm_recovery.snapshots where day<today-6;
  delete from ilm_recovery.blocks b where not exists(select from ilm_recovery.snapshots s where s.digest=b.digest);
end $$;
revoke all on function ilm_recovery.capture() from public,anon,authenticated,service_role;
-- 22:15 UTC = 03:15 in Uzbekistan.
select cron.schedule('ilm-nightly-recovery','15 22 * * *','begin isolation level repeatable read; select ilm_recovery.capture(); commit;');

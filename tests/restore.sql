begin;
create temporary table qa_restore_results (source text, expected integer, restored integer,digest_ok boolean) on commit drop;
do $$
declare rec record; n bigint; tab text; idx int:=0;
begin
for rec in select s.relation,s.rows,s.digest,b.payload from ilm_recovery.snapshots s join ilm_recovery.blocks b using(digest) where s.day=(select max(day) from ilm_recovery.snapshots)
loop
 idx:=idx+1;tab:='restore_'||idx;
 execute format('create temporary table %I as select * from jsonb_populate_recordset(null::%s,$1)',tab,rec.relation::regclass) using rec.payload;
 execute format('select count(*) from pg_temp.%I',tab) into n;
 insert into pg_temp.qa_restore_results values(rec.relation,rec.rows,n,rec.digest=encode(sha256(convert_to(rec.payload::text,'UTF8')),'hex'));
end loop;
end $$;
select count(*) as tables,sum(restored) as records,bool_and(restored=expected and digest_ok) ok, (select active from cron.job where jobname='ilm-nightly-recovery') scheduled from pg_temp.qa_restore_results;
rollback;

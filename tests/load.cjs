// Run with npm install --no-save pg and a new empty, disposable local PostgreSQL database.
// PGUSER, PGPASSWORD, PGPORT, PGDATABASE come from the local test environment.
// Simulates pooled page reads, not a production HTTP, network or RLS benchmark.
const {Pool}=require("pg");
const {readFileSync}=require("node:fs");
const assert=require("node:assert/strict");
const pool=new Pool({host:"127.0.0.1", max:10, ssl:false, connectionTimeoutMillis:30000});
async function run(){
 const migration=readFileSync("supabase/migrations/20261214101140_incremental_app_refresh.sql","utf8");
 await pool.query(`BEGIN;
 CREATE SCHEMA auth;
 CREATE FUNCTION auth.uid() returns int language sql as $$ select 1 $$;
 CREATE TABLE profiles AS SELECT i AS id, 'Student '||i AS name, i AS points, '9-sinf' AS grade, 'student' AS role FROM generate_series(1,500) i;
 CREATE TABLE messages AS SELECT i AS id, i AS sender_id, 1 AS room_id, repeat('M',64) AS body, now() AS created_at, null::int AS reply_to, null::text AS media_type FROM generate_series(1,300) i;
 CREATE TABLE message_reactions(message_id int,user_id int,reaction text);
 CREATE TABLE chat_read_state(room_id int,user_id int);
 CREATE TABLE rooms(id int);
 CREATE TABLE room_members(room_id int,user_id int);
 CREATE TABLE tasks(id int);
 CREATE TABLE submissions(id int);
 CREATE TABLE announcements(id int,created_at timestamp);
 CREATE TABLE announcement_views(announcement_id int,user_id int);
 CREATE TABLE certificates(id int);
 CREATE TABLE user_rewards(user_id int,reward_id int);
 CREATE TABLE test_attempts(id int,student_id int,test_id int,missed_indices int[],created_at timestamp);
 CREATE TABLE point_events(user_id int,reason text,created_at timestamp);
 CREATE TABLE rewards(id int);
 CREATE TABLE staff_role_requests(user_id int,requested_role text,requested_subject text,status text);
 CREATE FUNCTION public.test_directory() returns table(id int,title text) language sql as $$ select i,'Test '||i from generate_series(1,1050) i $$;
 ${migration.split("revoke all")[0]}
 COMMIT;`);
 const read=async (tags)=> (await pool.query('select public.ilm_refresh($1,false,true) as data',[tags])).rows[0].data;
 const snapshot=await read({});
 assert.equal(snapshot.profiles.rows.length,500);
 const tags=Object.fromEntries(Object.entries(snapshot).map(([name,val])=>[name,val.tag]));
 for(const n of [100,500]){
   const start=performance.now();
   const timings=await Promise.all(Array.from({length:n},async (_,i)=>{
     const refresh=i%2===1;
     const res=await read(refresh?tags:{});
     if(refresh) assert.deepEqual(res,{});
     else assert.equal(res.tests.rows.length,1050);
     return Math.round(performance.now()-start);
   }));
   timings.sort((a,b)=>a-b);
   console.log({readers:n, p95Ms:timings[Math.ceil(n*.95)-1],totalMs:timings.at(-1)});
 }
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>pool.end());

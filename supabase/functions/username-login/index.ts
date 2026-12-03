// Password verification and session issuance stay with Supabase Auth.
const base = Deno.env.get("SUPABASE_URL")!;
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Cache-Control": "no-store",
  "Content-Type": "application/json"
};
const reply = (status: number, body: object) => new Response(JSON.stringify(body), {status, headers});
const invalid = () => reply(401, {error:"Login yoki parol noto‘g‘ri."});
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, {status:204, headers});
  if (req.method !== "POST") return reply(405, {error:"POST talab qilinadi."});
  try {
    const payload = await req.json().catch(() => null);
    const login = typeof payload?.login === "string" ? payload.login.trim().toLowerCase() : "";
    const password = payload?.password;
    if (!/^[a-z0-9_.-]{3,40}$/.test(login) || typeof password !== "string" || !password || password.length > 4096) return invalid();
    const privileged = {apikey:service, Authorization:"Bearer "+service};
    const reservation = await fetch(base+"/rest/v1/rpc/reserve_username_login", {
      method:"POST", headers:{...privileged,"Content-Type":"application/json"}, body:JSON.stringify({handle:login})
    });
    if (!reservation.ok) throw Error("login window");
    const retry = await reservation.json();
    if (!Number.isInteger(retry) || retry < 0) throw Error("login window");
    if (retry > 0) return new Response(JSON.stringify({error:"Urinishlar chegarasiga yetildi. "+Math.ceil(retry/60)+" daqiqadan so‘ng qayta urining."}), {
      status:429, headers:{...headers,"Retry-After":String(retry)}
    });
    const query = new URLSearchParams({select:"id,banned",login:"eq."+login,limit:"1"});
    const roster = await fetch(base+"/rest/v1/profiles?"+query, {headers:privileged});
    if (!roster.ok) throw Error("profiles");
    const [profile] = await roster.json();
    if (!profile || profile.banned) return invalid();
    const record = await fetch(base+"/auth/v1/admin/users/"+encodeURIComponent(profile.id), {headers:privileged});
    if (record.status === 404) return invalid();
    if (!record.ok) throw Error("identity");
    const {email} = await record.json();
    if (!email) return invalid();
    const grant = await fetch(base+"/auth/v1/token?grant_type=password", {
      method:"POST", headers:{apikey:anon,"Content-Type":"application/json"},
      body:JSON.stringify({email,password})
    });
    if (grant.status === 429) return reply(429,{error:"Biroz kutib qayta urining."});
    if (grant.status >= 500) throw Error("auth");
    if (!grant.ok) return invalid();
    const {access_token,refresh_token} = await grant.json();
    return reply(200,{access_token,refresh_token});
  } catch {
    return reply(503,{error:"Kirish xizmati vaqtincha ishlamayapti. Qayta urining."});
  }
});

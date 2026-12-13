const base=Deno.env.get("SUPABASE_URL")!;
const service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const anon=Deno.env.get("SUPABASE_ANON_KEY")!;
const headers={"Access-Control-Allow-Origin":"https://sarv4r.github.io","Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const reply=(status:number)=>new Response(JSON.stringify({ok:status===200}),{status,headers});
const admin={apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json"};
const pub={apikey:anon,"Content-Type":"application/json"};
Deno.serve(async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response(null,{headers,status:204});
  if(req.method!=="POST"||!req.headers.get("apikey"))return reply(400);
  try{
    const {email,login,role,action}=await req.json();
    if(typeof email!=="string"||email.length>254||!/^\S+@[^@\s]+\.[a-z]{2,}$/i.test(email)||email.endsWith(".invalid"))return reply(400);
    if(action==="link"){
      // Require a newly issued password session for the exact legacy account.
      const token=req.headers.get("Authorization")||"";
      const me=await fetch(base+"/auth/v1/user",{headers:{...pub,Authorization:token}});
      if(!me.ok)return reply(401);
      const user=await me.json();
      const payload=token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
      const claims=JSON.parse(atob(payload));
      const fresh=claims.amr?.some((a:{method:string,timestamp:number})=>a.method==="password" && a.timestamp>Date.now()/1000-90);
      if(!fresh||!user.email?.endsWith(".invalid")||claims.sub!==user.id)return reply(403);
      const saved=await fetch(base+"/auth/v1/admin/users/"+encodeURIComponent(user.id),{method:"PUT",headers:admin,body:JSON.stringify({email,email_confirm:true})});
      return reply(saved.ok?200:409);
    }
    if(action!=="recover"||typeof login!=="string"||!/^[a-z0-9_.-]{3,40}$/.test(login)||!["student","teacher","homeroom","admin"].includes(role))return reply(400);
    const query=new URLSearchParams({select:"id",login:"eq."+login,role:"eq."+role,banned:"eq.false",limit:"1"});
    const roster=await fetch(base+"/rest/v1/profiles?"+query,{headers:admin});
    if(!roster.ok)return reply(503);
    const [profile]=await roster.json();
    if(!profile)return reply(200);
    const record=await fetch(base+"/auth/v1/admin/users/"+encodeURIComponent(profile.id),{headers:admin});
    if(!record.ok)return reply(503);
    const account=await record.json();
    if(account.email?.toLowerCase()!==email)return reply(200);
    const sent=await fetch(base+"/auth/v1/recover?redirect_to="+encodeURIComponent("https://sarv4r.github.io/maktab/tiklash.html"),{method:"POST",headers:pub,body:JSON.stringify({email:account.email})});
    if(!sent.ok)console.warn("Recovery delivery status",sent.status);
    return reply(200);
  }catch{return reply(503)}
});

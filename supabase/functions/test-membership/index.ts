import {createClient} from "npm:@supabase/supabase-js@2.49.4";
import {createRemoteJWKSet,jwtVerify} from "npm:jose@5.10.0";
const url=Deno.env.get("SUPABASE_URL")!;
const db=createClient(url,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false,autoRefreshToken:false}});
const issuer="https://oauth.telegram.org";
const keys=createRemoteJWKSet(new URL(issuer+"/.well-known/jwks.json"));
const headers={"Access-Control-Allow-Origin":"https://sarv4r.github.io","Access-Control-Allow-Headers":"authorization,apikey,x-client-info,content-type","Cache-Control":"no-store"};
function reply(state:string,extra={}){return Response.json({state,...extra},{headers})}
const bot=Deno.env.get("TELEGRAM_BOT_TOKEN");
async function telegram(method:string,body={}){
 const response=await fetch("https://api.telegram.org/bot"+bot+"/"+method,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:AbortSignal.timeout(6000)});
 if(!response.ok)throw Error("telegram");
 const data=await response.json();
 if(!data.ok)throw Error("telegram");
 return data.result;
}
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response(null,{headers});
 if(req.method!=="POST")return reply("invalid");
 try{
  const {data:{user}}=await db.auth.getUser((req.headers.get("Authorization")||"").replace(/^Bearer /,""));
  if(!user)return reply("invalid");
  const uid=user.id, channel="@xasanov_team";
  const {data:person}=await db.from("profiles").select("role,banned").eq("id",uid).single();
  if(!person||person.banned||person.role!=="student")return reply("invalid");
  const {data:config}=await db.from("test_channel_config").select("enabled").single().throwOnError();
  if(!bot)return reply(config?.enabled?"error":"inactive");
  const clientId=Number(bot.split(":")[0]);
  if(!config?.enabled){
   const me=await telegram("getMe");
   if(me.username.toLowerCase()!=="sarvar_xasanov_bot")return reply("error");
   const admin=await telegram("getChatMember",{chat_id:channel,user_id:me.id});
   if(!["administrator","creator"].includes(admin.status))return reply("error");
   await db.from("test_channel_config").update({enabled:true}).eq("id",true).throwOnError();
  }
  const {id_token}=await req.json();
  const links=()=>db.from("test_channel_links");
  const {data:row}=await links().select("*").eq("user_id",uid).maybeSingle().throwOnError();
  let id=row?.telegram_id;
  if(!id && id_token){
   const {payload}=await jwtVerify(id_token,keys,{issuer,audience:String(clientId),algorithms:["RS256","ES256","EdDSA"],requiredClaims:["exp","iat","nonce"],maxTokenAge:"5 min"});
   if(!row?.challenge || payload.nonce!==row.challenge || Date.parse(row.expires_at)<Date.now() || !Number.isSafeInteger(payload.id))return reply("error");
   id=payload.id;
   const {data,error}=await links().update({telegram_id:id,challenge:null,expires_at:null}).eq("user_id",uid).eq("challenge",row.challenge).is("telegram_id",null).select("user_id").single();
   if(error?.code==="23505")return reply("duplicate");
   if(!data)return reply("error");
  }
  if(!id){
   if(row?.challenge&&Date.parse(row.expires_at)>Date.now()+30000)return reply("link",{nonce:row.challenge,clientId});
   const nonce=crypto.randomUUID();
   await links().upsert({user_id:uid,challenge:nonce,expires_at:new Date(Date.now()+300000).toISOString()}).throwOnError();
   return reply("link",{nonce,clientId});
  }
  const member=await telegram("getChatMember",{chat_id:channel,user_id:id});
  const ok=["member","administrator","creator"].includes(member.status)||(member.status==="restricted"&&member.is_member===true);
  await links().update({checked_until:ok?new Date(Date.now()+30000).toISOString():null}).eq("user_id",uid).eq("telegram_id",id).throwOnError();
  return reply(ok?"allowed":"subscribe");
 }catch{return reply("error")}
});

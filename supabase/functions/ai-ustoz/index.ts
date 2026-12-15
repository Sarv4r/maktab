import { encoded } from "./vectors.ts";
import { lessons } from "./lessons.ts";

const origin = "https://sarv4r.github.io";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};
const reply = (status:number, data:object) => new Response(JSON.stringify(data), {status,headers});
const base = Deno.env.get("SUPABASE_URL")!;
const modelKey = Deno.env.get("OPENAI_API_KEY");
let encoder: any;
const vectors = lessons.map(([label])=>{
  const bytes=Array.from(atob(encoded[label]),c=>c.charCodeAt(0)-128);
  const norm=Math.hypot(...bytes);
  return bytes.map(x=>x/norm);
});
function embed(text:string):Promise<number[]> {
  encoder ??= new Supabase.ai.Session("gte-small");
  return encoder.run(text, { mean_pool:true, normalize:true });
}
async function findLesson(q:string) {
  const terms=q.toLowerCase().replace(/['‘’ʻʼ`]/g,"").replace(/[^\p{L}0-9 ]/gu," ").replace(/\s+/g," ");
  // Map common Uzbek expressions to English anchors for the English encoder.
  const hints=lessons.map(([keywords,aliases])=>aliases.split("|").some(alias=>terms.includes(alias))?keywords:"");
  const input=hints.filter(Boolean).join(" ")||terms;
  const query=await embed(input);
  let best=-1,score=-1,second=-1;
  for(let i=0;i<lessons.length;i++){
    const vector=vectors[i];
    const similarity=query.reduce((sum,n,k)=>sum+n*vector[k],0)+(hints[i]?0.12:0);
    if(similarity>score){second=score;score=similarity;best=i;}
    else second=Math.max(second,similarity);
  }
  if(best<0 || (!hints[best] && (score<0.85 || score-second<0.025)))return null;
  return lessons[best][2];
}

async function generate(question:string){
  const upstream=await fetch("https://api.openai.com/v1/responses",{
    method:"POST",signal:AbortSignal.timeout(15000),
    headers:{"Authorization":"Bearer "+modelKey,"Content-Type":"application/json"},
    body:JSON.stringify({model:"gpt-4.1-mini",store:false,max_output_tokens:600,
      instructions:"Sen IlmNuri maktab o‘qituvchisisan. Faqat o‘quv mavzusida sodda o‘zbek tilida tushuntir. Misol va mustaqil mashq ber. Imtihonda ko‘chirishga yordam berma. Shaxsiy ma’lumot so‘rama. Xavfli yoki bolalarga mos bo‘lmagan ko‘rsatmalar berma. Aniq bilmasang ayt. Oddiy matn yoz.",
      input:question})
  });
  if(!upstream.ok)return null;
  const data=await upstream.json();
  return data.output?.flatMap((item:any)=>item.content||[]).filter((item:any)=>item.type==="output_text")
    .map((item:any)=>item.text).join("\n").trim();
}
Deno.serve(async req=>{
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(req.method!=="POST" || (req.headers.get("origin") && req.headers.get("origin")!==origin))return reply(403,{error:"denied"});
  const token=req.headers.get("authorization")||"";
  if(!/^Bearer [^ ]+$/i.test(token))return reply(401,{error:"session"});
  if(Number(req.headers.get("content-length"))>8192)return reply(413,{error:"length"});
  try{
    const {question}=await req.json().catch(()=>({}));
    if(typeof question!=="string" || !question.trim() || question.length>800)return reply(400,{error:"length"});
    if(/\S+@\S+|(?:\d[ ()-]*){9,}|\b(?:parolim|password|api[_ ]?key)\b/i.test(question))return reply(400,{error:"privacy"});
    // The REST gateway verifies the user JWT. The invoker RPC also checks
    // approval, account state and the per-user quota before any inference.
    const quota=await fetch(base+"/rest/v1/rpc/request_tutor",{
      method:"POST",signal:AbortSignal.timeout(5000),body:"{}",
      headers:{apikey:Deno.env.get("SUPABASE_ANON_KEY")!,Authorization:token,"Content-Type":"application/json"}
    });
    if(!quota.ok)return reply(quota.status===401||quota.status===403?401:503,{error:"session"});
    if(await quota.json()!==true)return reply(429,{error:"quota"});
    if(modelKey){
      const answer=await generate(question).catch(()=>null);
      if(answer)return reply(200,{answer,mode:"generative"});
    }
    const answer=await findLesson(question);
    return answer ? reply(200,{answer,mode:"semantic"}) : reply(200,{mode:"no_match"});
  }catch{return reply(503,{error:"unavailable"});}
});

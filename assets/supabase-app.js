import {createClient} from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";
const sb=createClient("https://thjqulyoclnjtbvhfdli.supabase.co","sb_publishable_5JfpcLywSRpw-Dt09GyITQ_Y5emrzSY",{auth:{storageKey:"ilmnuri-auth-v2"}});
const $=x=>document.getElementById(x),v=$("mainContent"),esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let me=null,page="home",room=null,channel=null,busy=false,seq=0,last="",poll,timer,refreshTimer,ai=[],testSubject="",testOpen=null,testPage=0;
let profileMode="", profileTab="info", rankPeriod="weekly", testGrade="";
const tabs={insights:"Natijalar tahlili",help:"Yordam markazi",home:"Bosh sahifa",ann:"E’lonlar",tasks:"Vazifalar",chat:"Chatlar",tests:"Fan testlari",ranking:"Top reyting",rewards:"Mukofotlar",certs:"Sertifikatlar",ai:"AI ustoz",profile:"Profil",admin:"Admin panel"};
const roles={student:"O‘quvchi",teacher:"O‘qituvchi",homeroom:"Sinf rahbari",admin:"Administrator"};
const staff=()=>["admin","teacher","homeroom"].includes(me?.role),admin=()=>me?.role==="admin";
function say(s){$("toast").textContent=s;$("toast").hidden=false;clearTimeout(timer);timer=setTimeout(()=>$("toast").hidden=true,6000);}
function status(s){$("authStatus").textContent=s==="Kirish talab qilinadi"?"":s; const badge=$("liveStatus"); if(badge) badge.textContent=s;}
async function ok(q){const r=await q;if(r.error)throw r.error;return r.data;}
const table=t=>ok(sb.from(t).select("*").limit(500)), people=()=>table("profiles");
const card=(title,body)=>'<section class="card"><h3>'+title+'</h3>'+body+'</section>';
const rows=(xs,f)=>xs.length?xs.map(x=>'<article class="item">'+f(x)+'</article>').join(""):'<p class="muted">Hozircha ma’lumot yo‘q.</p>';
const input=(n,l,t="text",a="")=>'<label>'+l+'<input name="'+n+'" type="'+t+'" '+a+'></label>';
const area=(n,l)=>'<label>'+l+'<textarea name="'+n+'" required rows="3" maxlength="6000"></textarea></label>';
const form=(a,b,l="Saqlash")=>'<form data-act="'+a+'">'+b+'<div class="actions"><button class="btn-primary">'+l+'</button></div></form>';
const btn=(a,id,l)=>'<button type="button" class="btn-secondary" data-act="'+a+'" data-id="'+esc(id)+'">'+esc(l)+'</button>';
const hidden=(n,x)=>'<input type="hidden" name="'+n+'" value="'+esc(x)+'">';
const select=(n,l,xs)=>'<label>'+l+'<select name="'+n+'">'+xs.map(([x,y])=>'<option value="'+esc(x)+'">'+esc(y)+'</option>').join("")+'</select></label>';
const who=(xs,id)=>esc(xs.find(x=>x.id===id)?.name||"Foydalanuvchi");
async function profile(){const {data:{session}}=await sb.auth.getSession();return session?ok(sb.from("profiles").select("*").eq("id",session.user.id).maybeSingle()):null;}
const ICONS = {
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  chat: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  task: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  test: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  ai: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  rank: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  store: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  cert: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  news: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  admin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  fire: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  camera: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`
};
const pageIcons = {home:"home",chat:"chat",tasks:"task",tests:"test",ai:"ai",ranking:"rank",rewards:"store",certs:"cert",ann:"news",profile:"user",admin:"admin",insights:"rank",help:"help"};
const extraPaths = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  moon:'<path d="M20 13a8.5 8.5 0 0 1-9-10 9 9 0 1 0 9 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  edit:'<path d="m4 15 11-11a3 3 0 0 1 4 4L8 19l-5 1zM13 6l5 5"/>',
  settings:'<path d="m9 3 .7-1h4.6l.7 2 2 1 2-.5 2 3.5-1.5 1.6v2.8L21 15l-2 3.5-2-.5-2 1-.7 2H9.7L9 19l-2-1-2 .5L3 15l1.5-1.6v-2.8L3 9l2-3.5 2 .5z"/><circle cx="12" cy="11.5" r="3"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3h.01"/>',
  logout:'<path d="M10 4H5v16h5m4-12 4 4-4 4m4-4H9"/>'
};
function icon(key) {
  return ICONS[key] || '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+extraPaths[key]+'</svg>';
}
function avatar(person) {
  if (typeof person?.avatar_url==="string" && /^https:\/\//i.test(person.avatar_url)) {
    return '<img class="initial-avatar" src="'+esc(person.avatar_url)+'" alt="" referrerpolicy="no-referrer">';
  }
  const initials = String(person?.name || "I").trim().split(/\s+/).slice(0,2).map(part=>Array.from(part)[0]).join("");
  return '<span class="initial-avatar" aria-hidden="true">'+esc(initials.toUpperCase())+'</span>';
}
function header(title, subtitle="", trailing="") {
  return '<header class="ilm-page-head home-header"><div><h2 class="page-title">'+esc(title)+'</h2>'+
    (subtitle?'<p class="page-sub">'+esc(subtitle)+'</p>':"")+'</div>'+trailing+'</header>';
}
function shortcut(key,label=tabs[key]) {
  return '<button type="button" class="home-shortcut" data-page="'+key+'">'+icon(pageIcons[key])+esc(label)+'</button>';
}
const stats = entries => '<dl class="home-stats">'+entries.map(([label,value,detail])=>
  '<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd>'+(detail?'<small>'+esc(detail)+'</small>':"")+'</div>').join("")+'</dl>';
function menuPages() {
  const items=["home","chat","tasks","tests","ai","ranking","rewards"];
  if (staff()) items.push("certs");
  items.push("ann","profile");
  if (admin()) items.push("admin");
  items.push("insights","help");
  return items;
}
function nav() {
  const titles={chat:"Chatlar va kanallar",ann:"Maktab e’lonlari",rewards:"Mukofotlar do‘koni",profile:"Profil va mukofotlarim"};
  const quick=admin()?[["home","Asosiy"],["admin","Admin"],["chat","Chatlar"],["ranking","Reyting"],["profile","Profil"]]:
    [["home","Asosiy"],["chat","Chatlar"],["ranking","Reyting"],["tests","Testlar"],["profile","Profil"]];
  function link(k,label,bottom) {
    const active=k===page || (k==="profile" && page==="certs" && !staff());
    const text=icon(pageIcons[k])+'<span>'+esc(label)+'</span>';
    return '<button type="button" data-page="'+k+'" class="'+(bottom?"bnav-btn":"nav-item")+(active?' active" aria-current="page"':'"')+'>'+
      (bottom?text+'<span class="bnav-bar"></span>':'<span class="nav-item-left">'+text+'</span>')+'</button>';
  }
  const side=menuPages().map(k=>link(k,titles[k]||tabs[k],false)).join("");
  const bottom=quick.map(([k,label])=>link(k,label,true)).join("");
  // Comparing our own markup avoids rebuilding focused buttons on live updates.
  if ($("nav").dataset.pageKey!==side) { $("nav").innerHTML=side; $("nav").dataset.pageKey=side; }
  if ($("mobileBottomNav").dataset.pageKey!==bottom) { $("mobileBottomNav").innerHTML=bottom; $("mobileBottomNav").dataset.pageKey=bottom; }
  $("topUserName").textContent=me.name;
  $("topUserSub").textContent=me.role==="student"?me.points+" ball · "+(me.grade||roles.student):roles[me.role];
  $("topAvatarHolder").innerHTML=avatar(me);
}
function drawer(open) {
  $("sidebar").classList.toggle("open",open);
  $("sidebarOverlay").classList.toggle("show",open);
  $("menuToggle").setAttribute("aria-expanded",String(open));
  if (open) $("nav").querySelector("button")?.focus();
}
function go(key) {
  if (!me || !Object.hasOwn(tabs,key) || (key==="admin"&&!admin())) return;
  drawer(false);
  if ($("shellDialog").open) $("shellDialog").close();
  page=key; profileMode=""; profileTab="info";
  if(key==="chat") room=null;
  window.scrollTo(0,0);
  render(true).catch(e=>say(e.message));
}
function flipTheme() {
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next;
  try {localStorage.setItem("ilmnuri-theme",next);} catch {}
  paintTheme();
}
function paintTheme() {
  const dark=document.documentElement.dataset.theme==="dark";
  $("theme").innerHTML=icon(dark?"sun":"moon");
  $("theme").setAttribute("aria-label",dark?"Yorug‘ rejim":"Tungi rejim");
}
function openDialog(content) {
  $("dialogBody").innerHTML=content;
  if (!$("shellDialog").open) $("shellDialog").showModal();
}
function searchMenu() {
  openDialog('<h2>Bo‘limlarni qidirish</h2><input id="sectionQuery" type="search" aria-label="Bo‘lim nomi" placeholder="Bo‘lim nomi">'+
    '<div class="nav-menu">'+menuPages().map(k=>'<button type="button" class="nav-item" data-page="'+k+'"><span class="nav-item-left">'+icon(pageIcons[k])+esc(tabs[k])+'</span></button>').join("")+'</div><p id="noSection" hidden>Bo‘lim topilmadi.</p>');
  $("sectionQuery").focus();
}
function filterSections(query) {
  const buttons=[...$("dialogBody").querySelectorAll("[data-page]")];
  buttons.forEach(b=>b.hidden=!b.textContent.toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
  $("noSection").hidden=buttons.some(b=>!b.hidden);
}
function animateRankingScores(panel, formatter) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const counters = Array.from(panel.querySelectorAll("[data-ranking-score]"), node => ({
    node, target:Number(node.dataset.rankingScore), value:0
  })).filter(counter => Number.isFinite(counter.target) && counter.target !== 0);
  if (!counters.length) return;
  for (const {node} of counters) node.textContent = "0 ball";
  const start = performance.now();
  function tick(now) {
    if (!panel.isConnected) return;
    const progress = Math.min(1, Math.max(0, (now - start) / 1000));
    const eased = 1 - (1 - progress) ** 3;
    for (const counter of counters) {
      const value = progress === 1 ? counter.target : Math.trunc(counter.target * eased);
      if (value !== counter.value) {
        counter.value = value;
        counter.node.textContent = formatter.format(value) + " ball";
      }
    }
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function editing(){return v.contains(document.activeElement)&&document.activeElement.matches("input,textarea,select")||[...v.querySelectorAll("textarea,input:not([type=hidden])")].some(x=>x.type==="radio"?x.checked:x.value!==x.defaultValue);}
async function boot(){try{me=await profile();if(!me||me.banned){if(me?.banned){await sb.auth.signOut();say("Hisob bloklangan.");}me=null;$("authScreen").hidden=false;$("appScreen").hidden=true;status("Kirish talab qilinadi");return;}$("authScreen").hidden=true;$("appScreen").hidden=false;status("● Supabase ulangan");if(channel)await sb.removeChannel(channel);channel=sb.channel("ilmnuri-live");for(const t of ["profiles","announcements","rooms","room_members","messages","tasks","submissions","certificates","tests","test_attempts","rewards","user_rewards"])channel.on("postgres_changes",{event:"*",schema:"public",table:t},schedule);channel.subscribe(s=>{if(s==="SUBSCRIBED")status("● Jonli aloqa");});clearInterval(poll);poll=setInterval(schedule,5000);await render(true);}catch(e){status("Server xatosi");say(e.message||"Ulanish xatosi");}}
function schedule(){clearTimeout(refreshTimer);refreshTimer=setTimeout(async()=>{if(!me||busy||document.hidden)return;try{let fresh=await profile();if(!fresh||fresh.banned){await sb.auth.signOut();location.reload();return;}me=fresh;if(page==="admin"&&!admin())page="home";status("● Supabase ulangan");await render(false);}catch(e){status("Server bilan aloqa uzildi");}},250);}
const views={};
views.home=async()=>{
  const [tasks,news,users,submissions,certs,attempts]=await Promise.all([table("tasks"),table("announcements"),people(),table("submissions"),table("certificates"),me.role==="student"?ok(sb.from("test_attempts").select("created_at").eq("student_id",me.id).order("created_at",{ascending:false}).limit(1)):[]]);
  const students=users.filter(x=>x.role==="student"&&!x.banned).sort((a,b)=>total(b)-total(a)||a.name.localeCompare(b.name,"uz"));
  const rank=students.findIndex(x=>x.id===me.id)+1;
  const date=new Intl.DateTimeFormat("uz-UZ",{day:"numeric",month:"long",weekday:"long"}).format(new Date());
  const student=me.role==="student";
  const ownTasks=tasks.filter(t=>student ? (!t.grade||t.grade===me.grade)&&!submissions.some(s=>s.task_id===t.id&&s.student_id===me.id) :
    t.teacher_id===me.id && submissions.some(s=>s.task_id===t.id&&s.score==null));
  ownTasks.sort((a,b)=>(a.deadline||"9999").localeCompare(b.deadline||"9999"));
  const heading=admin()?"Maktab boshqaruvi":"Salom, "+me.name;
  const agenda='<section class="card home-agenda"><div class="home-section-head"><h3>'+(student?"Topshiriladigan vazifalar":"Tekshirish navbati")+' <span>'+ownTasks.length+'</span></h3>'+
    '<button class="member-name" data-page="tasks">Barcha vazifalar</button></div>'+
    (ownTasks.length?'<ul>'+ownTasks.slice(0,3).map(x=>'<li><div><strong>'+esc(x.title)+'</strong><small>'+esc(x.deadline||"Muddat belgilanmagan")+'</small></div><button class="btn-secondary" data-page="tasks">Ochish</button></li>').join("")+'</ul>':
      '<p class="home-empty">'+(student?"Hozircha topshiriladigan vazifa yo‘q.":"Tekshiriladigan ishlar yo‘q.")+'</p>')+'</section>';
  const links=student?[["ann","E’lonlar"],["rewards","Mukofotlar"],["ai","AI ustoz"]]:admin()?[["admin","Admin paneli"],["ann","E’lonlar"],["certs","Sertifikatlar"]]:
    [["tasks","Vazifa berish"],["tests","Test tuzish"],["certs","Sertifikatlar"],["ranking","Reyting"]];
  const metrics=student?[["Balans",me.points+" ball","Jami "+total(me)+" ball"],["Reyting",rank?rank+"-o‘rin":"—",students.length+" o‘quvchi orasida"],["Sertifikatlar",certs.filter(c=>c.student_id===me.id).length+" ta","Profilimda"]]:
    [["O‘quvchilar",students.length],["Vazifalar",tasks.length],["E’lonlar",news.length]];
  const isToday=x=>x.created_at && new Date(x.created_at).toDateString()===new Date().toDateString();
  const missions=student?card("Kunlik missiyalar",[
    ["Fan testini yechish","tests",attempts.some(isToday)],
    ["Vazifani topshirish","tasks",submissions.some(x=>x.student_id===me.id&&isToday(x))]
  ].map(([title,key,done])=>'<div class="ilm-work-row"><span>'+title+'</span>'+(done?'<span class="badge badge-green">Bajarildi</span>':'<button class="btn-secondary" data-page="'+key+'">Ochish</button>')+'</div>').join("")):"";
  return header(heading,[roles[me.role],me.grade].filter(Boolean).join(" · "),'<time>'+esc(date)+'</time>')+
    (admin()?"":agenda)+'<nav class="home-shortcuts" aria-label="Tezkor o‘tish">'+links.map(([k,l])=>shortcut(k,l)).join("")+'</nav>'+
    stats(metrics)+missions+card("Maktab e’lonlari",rows(news.sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,5),x=>'<b>'+esc(x.title)+'</b><p>'+esc(x.body)+'</p>'));
};
const total=x=>Number(x.points||0)+Number(x.spent_points||0);
views.ann=async()=>{const xs=await table("announcements");let h=staff()?card("Yangi e’lon",form("ann",input("title","Sarlavha","text","required maxlength=200")+area("body","Matn"),"Joylash")):"";return h+card("E’lonlar",rows(xs.sort((a,b)=>b.created_at.localeCompare(a.created_at)),x=>'<b>'+esc(x.title)+'</b><p>'+esc(x.body)+'</p>'+((admin()||x.author_id===me.id)?btn("del-ann",x.id,"O‘chirish"):"")));};
views.tasks=async()=>{const [xs,subs,users]=await Promise.all([table("tasks"),table("submissions"),people()]);let h=staff()?card("Yangi vazifa",form("task",input("title","Nomi","text","required")+area("body","Topshiriq")+input("subject","Fan")+input("grade","Sinf (bo‘sh: barcha sinflar)")+input("deadline","Muddat","date"),"Joylash")):"";return h+card("Vazifalar",rows(xs,x=>{let y='<b>'+esc(x.title)+'</b><small> '+esc(x.subject)+' · '+esc(x.grade)+' · '+esc(x.deadline)+'</small><p>'+esc(x.body)+'</p>';let ss=subs.filter(s=>s.task_id===x.id);if(staff())y+=rows(ss,s=>who(users,s.student_id)+'<p>'+esc(s.body)+'</p>Baho: '+esc(s.score??"—")+' '+btn("grade",s.id,"Baholash"));else y+=ss.length?"Topshirildi · Baho: "+esc(ss[0].score??"Kutilmoqda"):form("submit",hidden("task_id",x.id)+area("body","Javob"),"Yuborish");if(admin()||x.teacher_id===me.id)y+=btn("del-task",x.id,"O‘chirish");return y;}));};
const chatKinds={all:"Barchasi",direct:"Shaxsiy",group:"Guruhlar",channel:"Kanallar"};
let chatKind="all",chatQuery="",chatUsers=[];
function applyRoomFilter() {
  const list=v.querySelectorAll(".ilm-room");
  let count=0;
  for (const b of list) {
    b.hidden=(chatKind!=="all"&&chatKind!==b.dataset.kind)||!b.textContent.toLowerCase().includes(chatQuery.toLowerCase().trim());
    if(!b.hidden) count++;
  }
  if($("roomsEmpty")) $("roomsEmpty").hidden=count!==0;
  for (const b of v.querySelectorAll("[data-chat-kind]")) b.setAttribute("aria-pressed",String(b.dataset.chatKind===chatKind));
}
views.chat=async()=>{
  const [rooms,users]=await Promise.all([table("rooms"),people()]);
  chatUsers=users.filter(x=>x.id!==me.id&&!x.banned);
  const chosen=rooms.find(x=>x.id===room);
  const kind=x=>x.kind==="channel"?"channel":x.kind==="direct"?"direct":"group";
  const kindLabels={group:"Guruh",direct:"Shaxsiy chat",channel:"Kanal"};
  let sidebar='<div class="chat-sidebar"><div class="ilm-chat-title"><h2>Chatlar</h2></div><label class="ilm-room-search">'+icon("search")+
    '<input type="search" id="roomSearch" class="ilm-chat-search" aria-label="Chatlarni qidirish" placeholder="Chatlarni qidirish"></label>'+
    '<div class="ilm-chat-filters">'+Object.entries(chatKinds).map(([k,t])=>'<button type="button" data-chat-kind="'+k+'" aria-pressed="'+(k===chatKind)+'">'+t+'</button>').join("")+'</div>'+
    '<div class="chat-list">'+rooms.map(r=>'<button class="ilm-room'+(r.id===room?" selected":"")+'" data-room="'+esc(r.id)+'" data-kind="'+kind(r)+'"><span class="ilm-room-icon">'+esc(Array.from(r.name||"I")[0])+
    '</span><span class="ilm-room-copy"><strong>'+esc(r.name)+'</strong><small>'+kindLabels[kind(r)]+'</small></span></button>').join("")+
    '<p id="roomsEmpty" class="ilm-no-matches">Chat topilmadi.</p></div><button class="ilm-chat-fab" type="button" aria-label="Guruh yaratish" data-new-room><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button></div>';
  let thread='<div class="chat-main"><p class="ilm-chat-empty">Xabarlarni ko‘rish uchun suhbatni tanlang.</p></div>';
  if(chosen) {
    const msgs=await ok(sb.from("messages").select("*").eq("room_id",chosen.id).order("created_at",{ascending:false}).limit(100));
    const canWrite=chosen.kind!=="channel"||admin()||chosen.creator_id===me.id;
    thread='<section class="chat-main"><header class="chat-header"><button class="ilm-chat-back" type="button" data-room="" aria-label="Chatlar ro‘yxatiga qaytish">‹</button>'+
      '<div class="ilm-thread-title"><strong>'+esc(chosen.name)+'</strong><small>'+kindLabels[kind(chosen)]+'</small></div></header>'+
      '<div id="chatlog" class="chat-messages">'+(msgs.length?msgs.reverse().map(m=>'<div class="msg-bubble '+(m.sender_id===me.id?"mine":"other")+'"><strong>'+who(users,m.sender_id)+'</strong><p>'+esc(m.body)+'</p></div>').join(""):'<p class="ilm-chat-empty">Hali xabar yo‘q.</p>')+'</div>'+
      (canWrite?'<form class="chat-input-bar" data-act="message">'+hidden("room_id",chosen.id)+'<input name="body" type="text" required maxlength="6000" aria-label="Xabar" placeholder="Xabar yozing…"><button class="btn-primary" type="submit">Yuborish</button></form>':"")+'</section>';
  }
  return '<section class="chat-layout ilm-chat'+(chosen?" thread-open":"")+'">'+sidebar+thread+'</section>';
};
views.ranking=async()=>{
  const weekly=rankPeriod==="weekly";
  const score=u=>weekly?Number(u.weekly_points||0):total(u);
  const users=(await people()).filter(u=>u.role==="student"&&!u.banned).sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name,"uz"));
  const number=new Intl.NumberFormat("uz-UZ");
  function scoreLabel(u) {return '<strong data-ranking-score="'+score(u)+'">'+number.format(score(u))+' ball</strong>';}
  const podium=users.slice(0,3).map((u,i)=>'<li class="ilm-medal medal-'+(i+1)+'" aria-label="'+(i+1)+'-o‘rin">'+
    (i===0?'<svg class="ilm-crown" aria-hidden="true" viewBox="0 0 24 18"><path fill="currentColor" d="m2 3 6 4 4-7 4 7 6-4-3 12H5zM5 16h14v2H5z"/></svg>':"")+
    '<div class="ilm-medal-avatar">'+avatar(u)+'<b>'+(i+1)+'</b></div><div class="ilm-medal-name">'+esc(u.name)+'</div>'+scoreLabel(u)+'<small>'+esc(u.grade)+'</small><div class="ilm-medal-step" aria-hidden="true">'+(i+1)+'</div></li>').join("");
  return '<section class="ilm-ranking"><header class="ilm-ranking-head"><h2>Maktab reytingi</h2><p>'+(weekly?"Haftalik":"Jami")+' yig‘ilgan ball · '+users.length+' o‘quvchi</p></header>'+
    '<nav class="ilm-ranking-period" aria-label="Reyting davri">'+[["weekly","Haftalik"],["all","Umumiy"]].map(([k,t])=>'<button data-period="'+k+'" aria-pressed="'+(rankPeriod===k)+'">'+t+'</button>').join("")+'</nav>'+
    (users.length?'<ol class="ilm-podium" aria-label="Birinchi uch o‘rin">'+podium+'</ol>':'<p>Hozircha reytingda o‘quvchilar yo‘q.</p>')+
    (users.length>3?'<ol class="ilm-ranking-list" start="4">'+users.slice(3).map((u,i)=>'<li><span class="ilm-place">'+(i+4)+'</span>'+avatar(u)+'<div class="ilm-rank-name">'+esc(u.name)+'<small>'+esc(u.grade)+'</small></div>'+scoreLabel(u)+'</li>').join("")+'</ol>':"")+'</section>';
};
views.rewards=async()=>{let [xs,owned]=await Promise.all([table("rewards"),table("user_rewards")]);return card("Mukofotlar · "+me.points+" ball",rows(xs,x=>'<b>'+esc(x.title)+'</b> · '+x.price+' ball '+(owned.some(y=>y.user_id===me.id&&y.reward_id===x.id)?"Olingan":btn("buy",x.id,"Sotib olish"))));};
views.certs=async()=>{let [xs,users]=await Promise.all([table("certificates"),people()]);let h=admin()?card("Sertifikat berish",form("certificate",select("student_id","O‘quvchi",users.filter(x=>x.role==="student").map(x=>[x.id,x.name]))+input("title","Sertifikat nomi","text","required"),"Berish")):"";return h+card("Sertifikatlar",rows(xs,x=>'<b>'+esc(x.title)+'</b><p>'+who(users,x.student_id)+'</p>'+(admin()?btn("del-cert",x.id,"Bekor qilish"):"")));};
views.tests=async()=>{
 let xs;
 if(staff())xs=await ok(sb.from("tests").select("id,title,subject,grade,author_id").order("grade").order("subject").order("title").limit(1500));
 else {const [specific,general]=await Promise.all([ok(sb.from("tests").select("id,title,subject,grade").eq("grade",me.grade).limit(500)),ok(sb.from("tests").select("id,title,subject,grade").eq("grade","").limit(500))]);xs=[...new Map([...specific,...general].map(x=>[x.id,x])).values()];}
 const attempts=await table("test_attempts"),subjects=[...new Set(xs.map(x=>x.subject))].sort();
 if(testSubject&&!subjects.includes(testSubject))testSubject="";
 const filtered=xs.filter(x=>(!testSubject||x.subject===testSubject)&&(!staff()||!testGrade||x.grade===testGrade)).sort((a,b)=>a.grade.localeCompare(b.grade)||a.subject.localeCompare(b.subject)||a.title.localeCompare(b.title,undefined,{numeric:true}));
 testPage=Math.min(testPage,Math.max(0,Math.ceil(filtered.length/20)-1));
 let h="";
 if(staff())h+=card("Test yaratish",form("test-create",input("title","Test nomi","text","required")+input("subject","Fan","text","required")+input("grade","Sinf")+area("questions","Har qatorda: savol | variant 1 | variant 2 | variant 3 | to‘g‘ri variant raqami (1–3)"),"Yaratish"));
const filters='<div class="ilm-filters"><label>Sinf<select id="testGrade" '+(staff()?"":"disabled")+'>'+
    (staff()?'<option value="">Barcha sinflar</option>':"")+[...new Set(staff()?xs.map(x=>x.grade).filter(Boolean):[me.grade])].sort((a,b)=>parseInt(a)-parseInt(b)).map(g=>'<option value="'+esc(g)+'" '+((staff()?testGrade:me.grade)===g?"selected":"")+'>'+esc(g)+'</option>').join("")+'</select></label>'+
    '<label>Fan<select id="testSubject"><option value="">Barcha fanlar</option>'+subjects.map(s=>'<option value="'+esc(s)+'" '+(s===testSubject?"selected":"")+'>'+esc(s)+'</option>').join("")+'</select></label></div>';
  const list=filtered.slice(testPage*20,testPage*20+20).map(x=>{
    const old=attempts.find(a=>a.test_id===x.id&&a.student_id===me.id);
    return '<article class="ilm-test-row"><div><h4>'+esc(x.title)+'</h4><p>'+esc(x.subject)+' · '+esc(x.grade||"Barcha sinflar")+'</p></div>'+
      (staff()?"":old?'<span class="ilm-done">'+esc(old.score)+' ball</span>':btn("test-open",x.id,"Boshlash"))+'</article>';
  }).join("");
  h='<header class="ilm-test-head"><div><h2>Fan testlari</h2><p>'+esc(me.grade||roles[me.role])+'</p></div></header>'+h+filters+
    '<div class="ilm-list-heading"><h3>'+esc(testSubject||"Barcha fanlar")+'</h3><span>'+filtered.length+' ta test</span></div>'+
    (list||'<p class="ilm-empty">Bu tanlov uchun test yo‘q.</p>')+
    (filtered.length>20?'<div class="actions">'+(testPage>0?btn("test-prev","","Oldingi"):"")+'<span>'+(testPage+1)+' / '+Math.ceil(filtered.length/20)+'</span>'+(filtered.length>(testPage+1)*20?btn("test-next","","Keyingi"):"")+'</div>':"");
 if(testOpen&&!staff()&&xs.some(x=>x.id===testOpen)){const x=await ok(sb.from("tests").select("*").eq("id",testOpen).single());const q=x.questions||[];const markup=q.map((z,i)=>'<fieldset><legend>'+esc(z.question)+'</legend>'+z.options.map((o,j)=>'<label class="choice"><input type="radio" name="q'+i+'" value="'+j+'" required> '+esc(o)+'</label>').join("")+'</fieldset>').join("");h+=card(esc(x.title),form("test-submit",hidden("test_id",x.id)+hidden("count",q.length)+markup,"Topshirish")+btn("test-close","","Yopish"));}
 return '<section class="ilm-tests">'+h+'</section>';
};
views.profile=async()=>{
  const student=me.role==="student";
  const detail=(k,v)=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v||"—")+'</dd></div>';
  const toolbar='<header class="profile-summary"><div class="profile-heading"><div class="profile-brand"><img src="./assets/icon-48.png" width="24" height="24" alt=""> IlmNuri</div></div>'+
    '<div class="profile-idline"><div class="profile-portrait">'+avatar(me)+'</div><div class="profile-name"><p>'+esc([roles[me.role],me.grade].filter(Boolean).join(" · "))+'</p><h2>'+esc(me.name)+'</h2></div></div>'+
    '<div class="profile-actions">'+[["edit","Tahrirlash","edit"],["settings","Sozlamalar","settings"]].map(([k,t,i])=>'<button class="profile-tile" data-profile-mode="'+k+'" aria-expanded="'+(k===profileMode)+'">'+icon(i)+esc(t)+'</button>').join("")+'</div></header>';
  let settings="";
  if (profileMode==="edit") settings=card("Profilni tahrirlash",form("profile",input("name","Ism va familiya","text",'required maxlength=120 value="'+esc(me.name)+'"')));
  if (profileMode==="settings") settings=card("Sozlamalar",form("password",input("password","Yangi parol","password","required minlength=8 autocomplete=new-password"),"Parolni saqlash")+
    '<button type="button" class="account-action" data-theme-toggle>'+icon("moon")+'Rang rejimini almashtirish</button><button class="account-action" type="button" data-logout>'+icon("logout")+'Tizimdan chiqish</button>');
  let body='<section class="account-panel"><dl class="profile-details">'+detail("Foydalanuvchi nomi","@"+me.login)+detail("Vazifasi",roles[me.role])+(me.grade?detail("Sinf",me.grade):"")+'</dl></section>';
  if (profileTab==="awards") {
    const [rewards,owned]=await Promise.all([table("rewards"),table("user_rewards")]);
    const ids=new Set(owned.filter(x=>x.user_id===me.id).map(x=>x.reward_id));
    body=card("Mukofotlarim",rows(rewards.filter(x=>ids.has(x.id)),x=>esc(x.title))+'<button class="btn-secondary" data-page="rewards">Mukofotlar do‘koni</button>');
  }
  if (profileTab==="certs") {
    const certs=(await table("certificates")).filter(c=>c.student_id===me.id);
    body=card("Sertifikatlarim",rows(certs,x=>esc(x.title)));
  }
  const tabsBar=student?'<nav class="profile-sections" aria-label="Profil bo‘limlari">'+[["info","Ma’lumotlar"],["awards","Mukofotlar"],["certs","Sertifikatlar"]].map(([k,t])=>'<button data-profile-tab="'+k+'" aria-pressed="'+(k===profileTab)+'">'+t+'</button>').join("")+'</nav>':"";
  return '<article class="account-profile">'+toolbar+(student?'<div class="profile-points"><span>O‘quv balansi</span><strong>'+Number(me.points||0)+' ball</strong></div>':"")+settings+tabsBar+body+'</article>';
};
views.insights=async()=>{
  const records=await table("test_attempts");
  const attempts=staff()?records:records.filter(x=>x.student_id===me.id);
  const scores=attempts.map(x=>Number(x.score)||0);
  return header("Natijalar tahlili",staff()?"Ko‘rish mumkin bo‘lgan test natijalari":"Test natijalarim")+
    stats([["Yechilgan testlar",scores.length+" ta"],["O‘rtacha ball",scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):"—"],["Eng yuqori ball",scores.length?Math.max(...scores):"—"]])+
    '<nav class="home-shortcuts">'+shortcut("tests","Fan testlari")+shortcut("ranking","Top reyting")+'</nav>';
};
views.help=async()=>{
  const faq=[
    ["Testni qayerdan boshlayman?","Fan testlariga kiring, fan va testni tanlang. Variantlarni belgilab, «Topshirish»ni bosing.","tests"],
    ["Reyting qanday hisoblanadi?","Haftalik reyting shu hafta olingan ballarni ko‘rsatadi. Umumiy reytingga mukofotga sarflangan ballar ham kiradi.","ranking"],
    ["Guruhni qanday ochaman?","Chatlar ro‘yxatidagi + tugmasini bosing. Guruh nomini kiriting va a’zoni tanlang.","chat"],
    ["Parolni qanday yangilayman?","Profilni ochib, «Sozlamalar»ga kiring. Yangi parolni kiriting va saqlang.","profile"]
  ];
  return header("Yordam markazi","IlmNuri bo‘yicha savollar")+'<section class="help-group"><h3>Ko‘p so‘raladigan savollar</h3>'+
    faq.map(([q,a,k])=>'<details><summary>'+esc(q)+'</summary><div class="help-answer"><p>'+esc(a)+'</p>'+shortcut(k)+'</div></details>').join("")+'</section>';
};
views.admin=async()=>{if(!admin())return "";let xs=await people();let h='<div class="grid-3">'+card("Jami hisoblar",'<b class="stat">'+xs.length+'</b>')+card("O‘quvchilar",'<b class="stat">'+xs.filter(x=>x.role==="student").length+'</b>')+card("Bloklangan",'<b class="stat">'+xs.filter(x=>x.banned).length+'</b>')+'</div>';return h+card("Foydalanuvchilar",'<p class="muted"><span id="liveStatus" role="status">Jonli yangilanish</span></p>'+rows(xs,x=>'<b>'+esc(x.name)+'</b> · @'+esc(x.login)+'<p>'+esc(roles[x.role])+' · '+x.points+' ball · '+(x.banned?"Bloklangan":"Faol")+'</p>'+(x.id===me.id?"":'<div class="actions">'+btn("ban",x.id,x.banned?"Blokdan chiqarish":"Bloklash")+btn("role",x.id,"Rol")+btn("points",x.id,"Ball")+'</div>')));};
views.ai=async()=>card("AI ustoz · IlmNuri yordamchisi",'<p class="muted">Faqat platformaga oid savollar.</p>'+rows(ai,x=>'<b>'+esc(x.who)+'</b><p>'+esc(x.text)+'</p>')+form("ai",input("question","Savol","text","required maxlength=500"),"So‘rash"));
async function render(force=false) {
  if (!me || (!force && (editing() || $("shellDialog").open))) return;
  const id=++seq, active=page, loading=v.dataset.route!==active;
  nav();
  if (loading) $("viewLoader").hidden=false;
  try {
    const body=await (views[active]||views.home)();
    if (id!==seq || active!==page) return;
    const ownHeader=["home","chat","profile","tests","ranking","help","insights"].includes(active);
    const h=(ownHeader?"":header(tabs[active]))+body;
    if (force || last!==h || loading) {
      last=h;
      v.dataset.page=active==="chat"?"chats":active;
      v.dataset.route=active;
      v.innerHTML=h;
      if (active==="chat") {
        $("roomSearch").value=chatQuery;
        applyRoomFilter();
        if ($("chatlog")) $("chatlog").scrollTop=$("chatlog").scrollHeight;
      }
      if(active==="ranking") animateRankingScores(v.firstElementChild,new Intl.NumberFormat("uz-UZ"));
      if(active==="tests"&&testOpen&&force) v.querySelector('[data-act="test-submit"]')?.scrollIntoView({block:"start"});
    }
  } catch (error) {
    if (id===seq && loading) {
      v.dataset.route="";
      v.dataset.page=active;
      v.innerHTML=header(tabs[active])+card("Bo‘lim yuklanmadi",'<button type="button" class="btn-secondary" data-page="'+active+'">Qayta urinish</button>');
    }
    throw error;
  } finally {
    if (id===seq) $("viewLoader").hidden=true;
  }
}
function answer(q){q=q.toLowerCase();if(/ball|balans/.test(q))return "Balansingiz: "+me.points+" ball.";const info=[[/reyting/,"Top reyting bo‘limida natijalarni ko‘ring."],[/vazifa|topshiriq/,"Vazifalar bo‘limida topshiriqni ochib javob yuboring."],[/test/,"Fan testlari bo‘limida testlarni yeching."],[/profil|parol/,"Profil bo‘limida hisobingizni boshqaring."],[/sertifikat|mukofot/,"Mukofotlar va sertifikatlar alohida bo‘limlarda."],[/chat|guruh/,"Chatlar bo‘limida guruh oching va xabar yozing."],[/ilmnuri|salom|sayt/,"IlmNuri — raqamli ta’lim platformasi."]];return info.find(([r])=>r.test(q))?.[1]||"Faqat IlmNuri platformasiga oid savollarga javob beraman.";}
async function act(a,d,id){switch(a){
case "ann":return ok(sb.from("announcements").insert({title:d.title,body:d.body,author_id:me.id}));
case "task":return ok(sb.from("tasks").insert({...d,deadline:d.deadline||null,teacher_id:me.id}));
case "submit":return ok(sb.from("submissions").insert({...d,student_id:me.id}));
case "message":return ok(sb.from("messages").insert({...d,sender_id:me.id}));
case "new-room":{let x=await ok(sb.from("rooms").insert({name:d.name,kind:"group",creator_id:me.id}).select("id").single());if(d.member)await ok(sb.from("room_members").insert({room_id:x.id,user_id:d.member}));room=x.id;return;}
case "room":room=id;return;
case "grade":{let n=prompt("Baho (0–100)");if(n!==null)return ok(sb.rpc("grade_submission",{target:id,mark:Number(n)}));return;}
case "del-ann":case "del-task":case "del-cert":if(confirm("O‘chirishni tasdiqlaysizmi?"))return ok(sb.from({"del-ann":"announcements","del-task":"tasks","del-cert":"certificates"}[a]).delete().eq("id",id));return;
case "certificate":return ok(sb.from("certificates").insert({...d,issued_by:me.id}));
case "buy":if(confirm("Mukofotni sotib olasizmi?"))return ok(sb.rpc("purchase_reward",{item:id}));return;
case "test-subject":testSubject=id;testPage=0;testOpen=null;return;
case "test-prev":testPage=Math.max(0,testPage-1);return;
case "test-next":testPage++;return;
case "test-open":testOpen=id;return;
case "test-close":testOpen=null;return;
case "test-create":{let lines=d.questions.trim().split("\n").map(s=>s.split("|").map(x=>x.trim()));if(lines.some(x=>x.length!==5||!["1","2","3"].includes(x[4])))throw Error("Savol formatini tekshiring.");return ok(sb.rpc("create_test",{title_in:d.title,subject_in:d.subject,grade_in:d.grade,questions_in:lines.map(x=>({question:x[0],options:x.slice(1,4)})),answers_in:lines.map(x=>Number(x[4])-1)}));}
case "test-submit":{let score=await ok(sb.rpc("submit_test",{target:d.test_id,responses:Array.from({length:Number(d.count)},(_,i)=>Number(d["q"+i]))}));testOpen=null;say("Natija: "+score+" ball");return;}
case "profile":return ok(sb.from("profiles").update({name:d.name}).eq("id",me.id));
case "password":return ok(sb.auth.updateUser({password:d.password}));
case "ban":case "role":{let x=await ok(sb.from("profiles").select("role,banned").eq("id",id).single());let role=a==="role"?prompt("student, teacher, homeroom, admin",x.role):x.role;if(role===null)return;return ok(sb.rpc("manage_account",{target:id,new_role:role,new_banned:a==="ban"?!x.banned:x.banned}));}
case "points":{let n=prompt("Ball miqdori (+ yoki -)");if(n===null)return;let reason=prompt("Sabab");if(!reason)return;return ok(sb.rpc("adjust_points",{target:id,amount:Number(n),explanation:reason}));}
case "ai":ai.push({who:"Siz",text:d.question},{who:"IlmNuri",text:answer(d.question)});return;
}}
async function run(a,d,id,el,f){if(busy)return;busy=true;el.disabled=true;try{await act(a,d,id);f?.reset();if(a==="new-room" && $("shellDialog").open)$("shellDialog").close();if(a==="profile")profileMode="";me=await profile()||me;await render(true);}catch(e){say(e.message||"Amal bajarilmadi");}finally{busy=false;el.disabled=false;}}
v.addEventListener("submit",e=>{let f=e.target.closest("form[data-act]");if(!f)return;e.preventDefault();run(f.dataset.act,Object.fromEntries(new FormData(f)),null,f.querySelector("button"),f);});
v.addEventListener("click",e=>{let b=e.target.closest("button[data-act]");if(b)run(b.dataset.act,{},b.dataset.id,b);});
function refreshView() {render(true).catch(e=>say(e.message));}
async function logout() {
  try {
    await ok(sb.auth.signOut());
    clearInterval(poll);
    if(channel) await sb.removeChannel(channel);
    location.reload();
  } catch(e) {say(e.message);}
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b) return;
  if (b.dataset.page) return go(b.dataset.page);
  if (b.hasAttribute("data-logout")) return logout();
  if (b.hasAttribute("data-theme-toggle")) return flipTheme();
  if (b.dataset.period) {rankPeriod=b.dataset.period;return refreshView();}
  if (b.dataset.profileMode) {profileMode=profileMode===b.dataset.profileMode?"":b.dataset.profileMode;return refreshView();}
  if (b.dataset.profileTab) {profileTab=b.dataset.profileTab;profileMode="";return refreshView();}
  if (b.dataset.chatKind) {chatKind=b.dataset.chatKind;return applyRoomFilter();}
  if (b.hasAttribute("data-room")) {room=b.dataset.room||null;return refreshView();}
  if (b.hasAttribute("data-new-room")) {
    openDialog('<h2>Yangi guruh</h2>'+form("new-room",input("name","Guruh nomi","text","required")+select("member","A’zo",[["","Tanlang"],...chatUsers.map(x=>[x.id,x.name])]),"Guruh yaratish"));
  }
});
document.addEventListener("input",e=>{
  if (e.target.id==="roomSearch") {chatQuery=e.target.value;applyRoomFilter();}
  if (e.target.id==="sectionQuery") filterSections(e.target.value);
});
v.addEventListener("change",e=>{
  if (!["testGrade","testSubject"].includes(e.target.id)) return;
  if (e.target.id==="testGrade") testGrade=e.target.value;
  else testSubject=e.target.value;
  testPage=0;testOpen=null;refreshView();
});
$("dialogBody").addEventListener("submit",e=>{
  const f=e.target.closest('form[data-act="new-room"]');
  if (!f) return;
  e.preventDefault();
  run("new-room",Object.fromEntries(new FormData(f)),null,f.querySelector('button'),f);
});
$("sectionSearch").onclick=searchMenu;
$("sectionSearch").innerHTML=icon("search");
$("notices").innerHTML=icon("news");
$("theme").onclick=flipTheme;
paintTheme();
$("menuToggle").onclick=()=>drawer(!$("sidebar").classList.contains("open"));
$("sidebarOverlay").onclick=()=>{drawer(false);$("menuToggle").focus();};
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && $("sidebar").classList.contains("open")) {drawer(false);$("menuToggle").focus();}
});
$("dialogClose").onclick=()=>$("shellDialog").close();
function authTab(register) {
  $("login").hidden=register;
  $("register").hidden=!register;
  for (const [id,active] of [["showReg",register],["showLogin",!register]]) {
    $(id).classList.toggle("active",active);
    $(id).setAttribute("aria-pressed",String(active));
  }
}
$("showReg").onclick=()=>authTab(true);
$("showLogin").onclick=()=>authTab(false);
$("login").onsubmit=async e=>{e.preventDefault();let b=e.target.querySelector("button");b.disabled=true;try{await ok(sb.auth.signInWithPassword(Object.fromEntries(new FormData(e.target))));e.target.reset();await boot();}catch(e){say(e.message);}finally{b.disabled=false;}};
$("register").onsubmit=async e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),b=e.target.querySelector("button");b.disabled=true;try{let x=await ok(sb.auth.signUp({email:d.email,password:d.password,options:{emailRedirectTo:location.origin+location.pathname,data:{name:d.name,login:d.login.toLowerCase(),grade:d.grade}}}));e.target.reset();if(x.session)await boot();else{say("Emailingizga tasdiqlash havolasi yuborildi.");$("showLogin").click();}}catch(e){say(e.message);}finally{b.disabled=false;}};
window.addEventListener("online",schedule);document.addEventListener("visibilitychange",()=>{if(!document.hidden)schedule();});
boot();

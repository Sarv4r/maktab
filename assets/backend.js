// The classic screens consume a view of the rows that Supabase permits this session to read.
let client, sessionId, generalId, reading, busyWrite=false, testCache=null;
const formValue=id=>document.getElementById(id).value.trim();
const rawValue=id=>document.getElementById(id).value;
const supabaseUrl="https://thjqulyoclnjtbvhfdli.supabase.co";
const publishableKey="sb_publishable_5JfpcLywSRpw-Dt09GyITQ_Y5emrzSY";
function connectBackend(){
  if(!client)client=window.supabase.createClient(supabaseUrl,publishableKey,{auth:{storageKey:"ilmnuri-auth-v2"}});
}
async function checked(query) {
  const {data,error}=await query;
  if(error) throw Error(error.message);
  return data;
}
async function allRows(table,columns="*",key="id") {
  const list=[];
  for(let start=0;;start+=500) {
    const rows=await checked(client.from(table).select(columns).order(key).range(start,start+499));
    list.push(...rows); if(rows.length<500) return list;
  }
}
async function readTestDirectory(){
  const directory=[];
  for(let start=0;;start+=500){
    const rows=await checked(client.rpc("test_directory").order("id").range(start,start+499));
    directory.push(...rows);
    if(rows.length<500)return directory;
  }
}
async function testCatalogue() {
  if (!testCache) testCache=readTestDirectory().catch(e=>{testCache=null;throw e;});
  return testCache;
}
let snapshotReadyAt = 0;
let snapshotOwner = null;
function hasFreshSnapshot() {
  return currentUser && sessionId === snapshotOwner && performance.now() - snapshotReadyAt < 10000;
}
async function loadSnapshot(actor) {
  const [profiles,rooms,members,msgs,reactions,tasks,subs,ann,seen,certs,owned,attempts,missions,tests,rewards,staffRequests]=await Promise.all([
    allRows("profiles"),allRows("rooms"),allRows("room_members","*","room_id"),
    checked(client.from("messages").select("id,sender_id,room_id,body,created_at,reply_to,media_type").order("created_at",{ascending:false}).limit(300)),
    allRows("message_reactions","*","message_id"),allRows("tasks"),allRows("submissions"),allRows("announcements"),allRows("announcement_views","*","announcement_id"),
    allRows("certificates"),allRows("user_rewards","*","user_id"),allRows("test_attempts"),
    checked(client.from("point_events").select("reason,created_at").eq("user_id",actor).like("reason","m_*").order("created_at",{ascending:false}).limit(100)),
    testCatalogue(),allRows("rewards"),
    allRows("staff_role_requests","user_id,requested_role,requested_subject,status","user_id")
  ]);
  const requests = new Map(staffRequests.map(row => [row.user_id,row]));
  if(actor!==sessionId)return false;
  generalId=rooms.find(r=>r.is_public&&r.kind==="channel")?.id;
  const profilesById = new Map(profiles.map(profile => [profile.id, profile]));
  const uid = id => profilesById.get(id);
  const day=new Date().toISOString().slice(0,10);
  const userRows=profiles.map(p=>{
    const info=p.profile_info||{};
    return {...p,staffRequest:requests.get(p.id),profileInfo:info,sharedExtras:info.sharedExtras||{},activeTitle:info.activeTitle||"",activeFrame:info.activeFrame||"",
      avatarImg:p.avatar_url||"",weeklyPoints:p.weekly_points,spentPoints:p.spent_points,
      claimedMissions:p.id===actor?missions.map(m=>m.reason):[],owned:owned.filter(o=>o.user_id===p.id).map(o=>o.reward_id),
      testMistakes:p.id===actor?Object.fromEntries(attempts.filter(a=>a.student_id===actor && a.missed_indices?.length).map(a=>[a.test_id,a.missed_indices])):{},
      solvedTests:attempts.filter(a=>a.student_id===p.id).map(a=>a.test_id),
      testedToday:attempts.some(a=>a.student_id===p.id&&a.created_at.startsWith(day))};
  });
  const messages={};
  const reactionsByMessage = new Map();
  for (const reaction of reactions) {
    let counts = reactionsByMessage.get(reaction.message_id);
    if (!counts) {
      counts = {Ajoyib:[], Foydali:[]};
      reactionsByMessage.set(reaction.message_id, counts);
    }
    counts[reaction.reaction]?.push(reaction.user_id);
  }
  for(const m of msgs.reverse()) {
    const reactedBy = reactionsByMessage.get(m.id) || {Ajoyib:[], Foydali:[]};
    (messages[m.room_id]||=[]).push({id:m.id,text:m.body,senderId:m.sender_id,senderName:uid(m.sender_id)?.name||"Foydalanuvchi",
      time:new Date(m.created_at).toTimeString().slice(0,5),createdAt:m.created_at,replyTo:m.reply_to,reactedBy,mediaType:m.media_type});
  }
  for(const room of rooms) messages[room.id] ||= [];
  for(const r of rewards){
    const existing=STORE_CATALOG.find(i=>i.id===r.id);
    if(existing) existing.price=r.price;
    else STORE_CATALOG.push({id:r.id,type:r.kind,name:r.title,price:r.price,desc:"",gifKey:r.kind==="frame" ? r.id.replace(/^fr_/,"") : ""});
  }
  DB={users:userRows,rooms:rooms.map(r=>({...r,type:r.kind,desc:r.description,creatorId:r.creator_id,creator:uid(r.creator_id)?.name||"IlmNuri",
    members:members.filter(m=>m.room_id===r.id).map(m=>m.user_id)})),messages,
    tasks:tasks.map(t=>({...t,desc:t.body,maxPoints:t.max_points,teacherId:t.teacher_id,teacherName:uid(t.teacher_id)?.name,
      submissions:subs.filter(s=>s.task_id===t.id).map(s=>({...s,grade:s.score,answer:s.body,studentId:s.student_id,studentName:uid(s.student_id)?.name}))})),
    announcements:ann.sort((a,b)=>b.created_at.localeCompare(a.created_at)).map(a=>({...a,authorId:a.author_id,author:uid(a.author_id)?.name||"Sobiq foydalanuvchi",date:a.created_at.slice(0,10),views:seen.filter(x=>x.announcement_id===a.id).map(x=>x.user_id)})),
    certificates:certs.map(c=>({...c,studentId:c.student_id,studentName:uid(c.student_id)?.name,grade:uid(c.student_id)?.grade,date:c.created_at.slice(0,10)})),
    customTests:tests.map(t=>({...t,authorId:t.author_id,authorName:uid(t.author_id)?.name,questions:quizQuestions.get(t.id)||[]}))};
  mergePendingChatMessages();
  currentUser=DB.users.find(p=>p.id===actor);
  if(!currentUser||currentUser.banned){await logout();return false;}
  if(!DB.rooms.some(r=>r.id===activeRoomId))activeRoomId=generalId||DB.rooms[0]?.id||"";
  snapshotOwner = actor;
  snapshotReadyAt = performance.now();
  return true;
}
const quizQuestions=new Map();
const pendingChatMessages=new Map();
let chatPrivacy={who_can_message:"everyone",hide_online:false,hide_last_seen:false,hide_read_receipts:false}, chatBlocks=[], chatPresence=[], chatPrivacyTimer=null;
let chatPeerStatuses={},chatPresenceRefreshTimer=null;
async function loadChatPrivacy(){
  if(!sessionId)return;
  const actor=sessionId;
  const [prefs,blocks,presence]=await Promise.all([
    checked(client.from("chat_privacy").select("*").eq("user_id",actor).maybeSingle()),
    allRows("chat_blocks","user_id,blocked_id","blocked_id"),
    allRows("chat_presence","user_id,last_seen","user_id")
  ]);
  if(actor!==sessionId)return;
  chatPrivacy=prefs||{who_can_message:"everyone",hide_online:false,hide_last_seen:false,hide_read_receipts:false};
  chatBlocks=blocks.map(b=>b.blocked_id);
  chatPresence=presence;
  const peers=[...new Set(DB.rooms.filter(r=>r.type==='direct').map(r=>directPeerId(r.id)).filter(Boolean))];
  const states=peers.length?await rpc("chat_peer_statuses",{peers}):[];
  if(actor===sessionId)chatPeerStatuses=Object.fromEntries(states.map(r=>[r.peer,r.status]));
}
let heartbeatBusy=false;
async function chatHeartbeat(){
  if(!sessionId||document.hidden||heartbeatBusy)return;
  heartbeatBusy=true;
  try{
    await checked(client.from("chat_presence").upsert({user_id:sessionId,last_seen:new Date().toISOString()}));
    await loadChatPrivacy();
    if(currentView==="chats")refreshChatDOM();
  }catch(e){console.warn("Chat privacy:",e.message);}finally{heartbeatBusy=false;}
}
async function chatGoOffline(){
  if(!sessionId||!client)return;
  try{await checked(client.from("chat_presence").delete().eq("user_id",sessionId));}catch{}
}
function chatPresenceLabel(id){
  const row=chatPresence.find(p=>p.user_id===id);
  if(!row)return "";
  const age=Date.now()-Date.parse(row.last_seen);
  return age<22000?" · Onlayn":"";
}
async function openChatSettings(){
  try{await loadChatPrivacy();}catch(e){notify(e.message,"error");return;}
  const toggles=[["chatHideOnline","Onlayn holatini yashirish","Faolligingiz boshqalarga ko‘rinmaydi.","hide_online","M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7 M3 3l18 18"],["chatCompact","Ixcham xabarlar","Suhbatda kamroq joy egallaydi.","compact_messages","M4 6h16M4 12h10M4 18h16"],["chatMute","Xabar ovozini o‘chirish","Yangi xabarlar ovozsiz keladi.","mute_chat_sound","M3 9v6h4l5 4V5L7 9H3 M16 9l5 6m0-6-5 6"]];
  openModal(`<section class="chat-premium-settings">
    <header class="cps-hero"><div class="cps-hero-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/></svg></div><div><span>ILMNURI MESSENGER</span><h3>Chat sozlamalari</h3><p>Maxfiylik va suhbat tajribasi</p></div></header>
    <form onsubmit="saveChatPrivacy(event)">
      <div class="cps-label">MAXFIYLIK</div>
      <div class="cps-panel"><label class="cps-select-label" for="chatWho">Kim menga xabar yoza oladi?<small>Shaxsiy suhbatlar uchun ruxsat</small></label><select id="chatWho">
      <option value="everyone" ${chatPrivacy.who_can_message==="everyone"?"selected":""}>Hamma</option>
      <option value="existing" ${chatPrivacy.who_can_message==="existing"?"selected":""}>Men avval yozgan odamlar</option>
      <option value="nobody" ${chatPrivacy.who_can_message==="nobody"?"selected":""}>Hech kim</option></select>
      ${toggles.map(([id,label,desc,key,path])=>`<label class="cps-row" for="${id}"><span class="cps-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></span><span class="cps-copy"><strong>${label}</strong><small>${desc}</small></span><span class="cps-switch"><input id="${id}" type="checkbox" ${chatPrivacy[key]?"checked":""}><span></span></span></label>`).join("")}</div>
      <div class="cps-label">XAVFSIZLIK</div>
      <div class="cps-panel"><div class="cps-block-header"><strong>Bloklangan foydalanuvchilar</strong><span>${chatBlocks.length}</span></div>
      ${chatBlocks.map(id=>`<div class="cps-block-user"><span>${memberLink(id,"Foydalanuvchi")}</span><button class="btn-secondary" type="button" data-id="${safeText(id)}" onclick="setChatBlock(this.dataset.id,false,true)">Blokdan chiqarish</button></div>`).join("")||'<p class="cps-empty">Bloklangan foydalanuvchilar yo‘q.</p>'}
      <button type="button" class="cps-block-action" onclick="openChatBlockPicker()">＋ Foydalanuvchini bloklash</button></div>
      <button class="btn-primary cps-save" type="submit">O‘zgarishlarni saqlash</button>
    </form></section>`);
}
async function saveChatPrivacy(e){
  e.preventDefault();const btn=e.target.querySelector('button[type="submit"]');btn.disabled=true;
  try{
    await checked(client.from("chat_privacy").upsert({user_id:sessionId,who_can_message:document.getElementById("chatWho").value,hide_online:document.getElementById("chatHideOnline").checked,hide_last_seen:false,hide_read_receipts:false,compact_messages:document.getElementById("chatCompact").checked,mute_chat_sound:document.getElementById("chatMute").checked}));
    await loadChatPrivacy();closeModal();refreshChatDOM();notify("Chat sozlamalari saqlandi.","success");
  }catch(e){notify(e.message,"error");}finally{btn.disabled=false;}
}
function openChatBlockPicker(){
  openModal(`<h3>Foydalanuvchini bloklash</h3><input id="chatBlockSearch" placeholder="Ism yoki username" oninput="filterChatBlockUsers(this.value)" style="margin:12px 0;width:100%"><div id="chatBlockUsers" style="max-height:50vh;overflow:auto"></div><button class="btn-secondary" onclick="openChatSettings()">Orqaga</button>`);
  filterChatBlockUsers("");
}
function filterChatBlockUsers(value){
  const q=value.trim().toLocaleLowerCase();
  document.getElementById("chatBlockUsers").innerHTML=DB.users.filter(u=>u.id!==sessionId&&!chatBlocks.includes(u.id)&&((u.name||"")+" "+(u.login||"")).toLocaleLowerCase().includes(q)).slice(0,100).map(u=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 0"><span>${memberIdentity(u)}</span><button class="btn-secondary" type="button" data-id="${safeText(u.id)}" onclick="setChatBlock(this.dataset.id,true,true)">Bloklash</button></div>`).join("")||"<p>Foydalanuvchi topilmadi.</p>";
}
async function setChatBlock(id,block,settings=false){
  if(block&&!confirm("Bu foydalanuvchini bloklaysizmi? Shaxsiy xabarlar ikkala tomonda cheklanadi."))return;
  try{
    if(block)await checked(client.from("chat_blocks").insert({user_id:sessionId,blocked_id:id}));
    else await checked(client.from("chat_blocks").delete().eq("user_id",sessionId).eq("blocked_id",id));
    await loadChatPrivacy();refreshChatDOM();
    if(settings)await openChatSettings();
    notify(block?"Foydalanuvchi bloklandi.":"Blok olib tashlandi.","success");
  }catch(e){notify(e.message,"error");}
}
async function maySendDirect(id){
  if(!id)return true;
  try{if(await rpc("chat_can_message",{peer:id}))return true;notify("Bu foydalanuvchiga xabar yozish cheklangan.","error");}catch(e){notify(e.message,"error");}
  return false;
}
function chatRestriction(roomId){
  const id=directPeerId(roomId);
  if(!id)return "";
  const status=chatBlocks.includes(id)?"own_block":chatPeerStatuses[id];
  return status==="own_block"?"Siz bu foydalanuvchini bloklagansiz.":status==="peer_block"?"Foydalanuvchi sizni bloklagan.":status==="restricted"?"Foydalanuvchi xabar qabul qilishni cheklagan.":"";
}
function directPeerId(roomId){
  const r=DB.rooms.find(r=>r.id===roomId);
  return r?.type==="direct"?r.members?.find(id=>id!==sessionId):null;
}
let chatReadStates=[], chatReadLoaded=false;
const chatReadInFlight=new Map();
function chatUnreadCount(room){
  if(!chatReadLoaded)return 0;
  const cutoff=Date.parse(chatReadStates.find(r=>r.room_id===room&&r.user_id===sessionId)?.last_read_at||"")||0;
  return (DB.messages[room]||[]).filter(m=>m.senderId!==sessionId&&Date.parse(m.createdAt)>cutoff).length;
}
function chatReceipt(m,room){
  if(m.senderId!==sessionId)return "";
  const pending=pendingChatMessages.has(m.id);
  const seen=!pending&&chatReadStates.some(r=>r.room_id===room&&r.user_id!==sessionId&&Date.parse(r.last_read_at)>=Date.parse(m.createdAt));
  const label=pending?"Yuborilmoqda":seen?"O‘qildi":"Yuborildi";
  const path=pending?'<circle cx="9" cy="8" r="5.5"/><path d="M9 4.5V8l2.5 1.5"/>':seen?'<path d="m1.5 8 3.5 3.5L13 3.5M8.5 11.5l8-8"/>':'<path d="m4 8 3.5 3.5 8-8"/>';
  return `<svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}" style="display:block;flex-shrink:0"><title>${label}</title>${path}</svg>`;
}
async function markVisibleChatRead(){
  if(!chatReadLoaded||!sessionId||currentView!=="chats"||document.hidden||!document.hasFocus())return;
  const list=document.getElementById("chatMsgList");
  if(!list?.getClientRects().length||list.clientHeight===0)return;
  const bounds=list.getBoundingClientRect();
  if(bounds.width===0||bounds.height===0)return;
  const room=activeRoomId,actor=sessionId;
  const visibleIds=new Set([...list.querySelectorAll("[data-message-id]")].filter(el=>{
    const rect=el.getBoundingClientRect();
    return rect.bottom>bounds.top&&rect.top<bounds.bottom;
  }).map(el=>el.dataset.messageId));
  const latest=(DB.messages[room]||[]).filter(m=>visibleIds.has(m.id)&&m.senderId!==actor&&!pendingChatMessages.has(m.id)).map(m=>m.createdAt).sort((a,b)=>Date.parse(b)-Date.parse(a))[0];
  const existing=chatReadStates.find(r=>r.room_id===room&&r.user_id===actor);
  if(!latest||Date.parse(latest)<=(Date.parse(existing?.last_read_at||"")||0)||chatReadInFlight.has(room))return;
  chatReadInFlight.set(room,latest);
  try{
    await rpc("mark_chat_read",{room,seen_at:latest});
    if(actor!==sessionId)return;
    const old=chatReadStates.find(r=>r.room_id===room&&r.user_id===actor);
    if(old){if(Date.parse(old.last_read_at)<Date.parse(latest))old.last_read_at=latest;}
    else chatReadStates.push({room_id:room,user_id:actor,last_read_at:latest});
    refreshChatDOM();
  }catch(e){console.warn("Chat read receipt:",e.message);}
  finally{chatReadInFlight.delete(room);}
}
let chatReadTimer;
function scheduleChatRead(){
  clearTimeout(chatReadTimer);
  chatReadTimer=setTimeout(markVisibleChatRead,180);
}
document.addEventListener("scroll",e=>{if(e.target?.id==="chatMsgList")scheduleChatRead();},true);
window.addEventListener("focus",scheduleChatRead);
let chatChannel=null, chatSyncTimer=null, chatSyncRunning=false, chatSyncAgain=false;
const chatMessageColumns="id,sender_id,room_id,body,created_at,reply_to,media_type";
function chatMessageModel(m, reactions=[]){
  const reactedBy={Ajoyib:[],Foydali:[]};
  for(const r of reactions)if(r.message_id===m.id)reactedBy[r.reaction]?.push(r.user_id);
  return {id:m.id,text:m.body,senderId:m.sender_id,senderName:DB.users.find(u=>u.id===m.sender_id)?.name||"Foydalanuvchi",
    time:new Date(m.created_at).toTimeString().slice(0,5),createdAt:m.created_at,replyTo:m.reply_to,reactedBy,mediaType:m.media_type};
}
function mergePendingChatMessages(){
  for(const {actor,room,message} of pendingChatMessages.values()){
    if(actor!==sessionId||!DB.rooms.some(r=>r.id===room))continue;
    const list=DB.messages[room]||=([]);
    if(!list.some(m=>m.id===message.id))list.push(message);
  }
}
function refreshChatDOM(){
  if(currentUser && currentView==="chats"){
    const box=document.getElementById("mainContent");
    if(box?.querySelector(".chat-layout"))renderChats(box,true);
  }
}
function queueChatSync(delay=70){
  clearTimeout(chatSyncTimer);
  chatSyncTimer=setTimeout(syncChatMessages,delay);
}
async function syncChatMessages(){
  if(!sessionId||!currentUser)return;
  if(chatSyncRunning){chatSyncAgain=true;return;}
  chatSyncRunning=true;
  const actor=sessionId;
  try{
    if(reading)await reading;
    const [rows,reactions,readStates]=await Promise.all([
      checked(client.from("messages").select(chatMessageColumns).order("created_at",{ascending:false}).limit(300)),
      allRows("message_reactions","*","message_id"),
      allRows("chat_read_state","room_id,user_id,last_read_at","room_id")
    ]);
    if(reading)await reading;
    if(actor!==sessionId||!currentUser)return;
    const messages=Object.fromEntries(DB.rooms.map(r=>[r.id,[]]));
    for(const row of rows.reverse())if(messages[row.room_id])messages[row.room_id].push(chatMessageModel(row,reactions));
    DB.messages=messages;
    chatReadStates=readStates;chatReadLoaded=true;
    mergePendingChatMessages();
    refreshChatDOM();
  }catch(e){/* Existing periodic snapshot provides recovery if realtime is unavailable. */}
  finally{
    chatSyncRunning=false;
    if(chatSyncAgain){chatSyncAgain=false;queueChatSync(0);}
  }
}
function startChatRealtime(){
  if(chatChannel||!sessionId)return;
  chatChannel=client.channel("ilmnuri-chat-"+sessionId)
    .on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},()=>queueChatSync())
    .on("postgres_changes",{event:"UPDATE",schema:"public",table:"messages"},()=>queueChatSync())
    .on("postgres_changes",{event:"DELETE",schema:"public",table:"messages"},()=>queueChatSync())
    .on("postgres_changes",{event:"*",schema:"public",table:"chat_read_state"},()=>queueChatSync())
    .on("postgres_changes",{event:"*",schema:"public",table:"chat_blocks"},()=>loadChatPrivacy().then(refreshChatDOM).catch(()=>{}))
    .on("postgres_changes",{event:"*",schema:"public",table:"chat_privacy"},()=>loadChatPrivacy().then(refreshChatDOM).catch(()=>{}))
    .on("postgres_changes",{event:"*",schema:"public",table:"chat_presence"},()=>{if(document.hidden)return;clearTimeout(chatPresenceRefreshTimer);chatPresenceRefreshTimer=setTimeout(async()=>{try{const actor=sessionId;const rows=await allRows("chat_presence","user_id,last_seen","user_id");if(actor===sessionId){chatPresence=rows;refreshChatDOM();}}catch{}},250);})
    .subscribe(status=>{if(status==="SUBSCRIBED")queueChatSync(0);});
}
document.addEventListener("visibilitychange",()=>{if(!sessionId)return;if(document.hidden)chatGoOffline();else{queueChatSync(0);chatHeartbeat();}});
window.addEventListener("pagehide",()=>{chatGoOffline();});
window.addEventListener("pageshow",()=>{if(sessionId)chatHeartbeat();});
window.addEventListener("online",()=>{if(sessionId)queueChatSync(0);});
async function pullForPage() {
  if(!sessionId)return false;
  if(!reading)reading=loadSnapshot(sessionId).finally(()=>{reading=null;});
  return reading;
}
function staffApplication(id){
  return checked(client.from("staff_role_requests").select("status,requested_role").eq("user_id",id).maybeSingle());
}
function showStaffWait(id,request){
  const rejected=request.status==="rejected";
  const gate=document.createElement("main");
  gate.id="staffWait";
  gate.innerHTML=`<section aria-labelledby="staffTitle">
    <header><img src="./assets/icon-48.png" width="34" height="34" alt="">IlmNuri</header>
    <svg class="staff-mark" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><path d="${rejected?"M34 34L66 66M66 34L34 66":"M27 51L43 67L74 34"}"/></svg>
    <small>${request.requested_role==="teacher"?"O‘qituvchi":"Sinf rahbari"}</small>
    <h1 id="staffTitle">${rejected?"Ariza rad etildi":"Arizangiz yuborildi"}</h1>
    <p>${rejected?"Sababini bilish uchun maktab administratoriga murojaat qiling.":"Admin tasdiqlashi bilan profilingiz avtomatik ochiladi. Tasdiqni kutayotganda ilovani yopishingiz mumkin."}</p>
    <div role="status">${rejected?"":"Admin tasdig‘i kutilmoqda"}</div>
    <button class="btn-primary">Boshqa profilga o‘tish</button>
  </section>`;
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appScreen").classList.add("hidden");
  document.body.append(gate);
  const button=gate.querySelector("button"),status=gate.querySelector("[role=status]");
  let timer,checking=false,leaving=false;
  async function check(){
    if(checking||leaving||rejected||document.hidden)return;
    clearTimeout(timer);
    checking=true;
    try{
      const {session}=await checked(client.auth.getSession());
      if(session?.user.id!==id)return location.reload();
      const latest=await staffApplication(id);
      if(leaving)return;
      if(latest?.status==="approved"||latest?.status==="rejected"){
        leaving=true;
        return location.reload();
      }
      status.textContent="Admin tasdig‘i kutilmoqda";
    }catch{status.textContent="Aloqa uzildi. Qayta tekshiramiz…";}
    finally{checking=false;if(!leaving)timer=setTimeout(check,8000)}
  }
  if(!rejected){
    localStorage.setItem("ilmnuri.pendingStaff",id);
    timer=setTimeout(check,8000);
    document.addEventListener("visibilitychange",check);
    window.addEventListener("online",check);
    window.addEventListener("pageshow",e=>{if(e.persisted)check()});
  }
  button.onclick=async()=>{
    leaving=button.disabled=true;
    clearTimeout(timer);
    try{
      const {session}=await checked(client.auth.getSession());
      if(session?.user.id===id)await checked(client.auth.signOut({scope:"local"}));
      location.replace("./");
    }catch{
      leaving=button.disabled=false;
      status.textContent="Chiqib bo‘lmadi. Internetni tekshiring.";
      if(!rejected)timer=setTimeout(check,8000);
    }
  };
}
async function restoreSessionOnLoad() {
  const verify=new URLSearchParams(location.search).get("verify");
  if(!verify && !localStorage.getItem("ilmnuri-auth-v2"))return;
  await connectBackend();
  if(verify)return showCertificateVerification(verify);
  const {session}=await checked(client.auth.getSession());
  if(!session)return;
  const request=await staffApplication(session.user.id);
  if(request && request.status!=="approved")return showStaffWait(session.user.id,request);
  const approved=request?.status==="approved" && localStorage.getItem("ilmnuri.pendingStaff")===session.user.id;
  sessionId=session.user.id;
  if(await pullForPage()){
    filterTestGrade=currentUser.grade||"9-sinf";
    await enterApp(approved?"profile":"dashboard");
    if(approved)localStorage.removeItem("ilmnuri.pendingStaff");
    startChatRealtime();
    await chatHeartbeat();
    clearInterval(chatPrivacyTimer);chatPrivacyTimer=setInterval(chatHeartbeat,10000);
  }
}
function validateNewPassword(password) {
  if (Array.from(password).length < 8) throw Error("Yangi parol kamida 8 belgidan iborat bo‘lishi kerak.");
  if (new TextEncoder().encode(password).length > 72) throw Error("Parol juda uzun. Qisqaroq parol tanlang.");
}
async function usernameSession(login,password) {
  const {data,error}=await client.functions.invoke("username-login",{body:{login,password}});
  if(error){
    const response=await error.context?.json?.().catch(()=>null);
    throw Error(response?.error || "Kirish xizmatiga ulanib bo‘lmadi.");
  }
  return data;
}
async function changePassword(event) {
  event.preventDefault();
  const form=event.target;
  const submit=form.querySelector('[type="submit"]');
  const feedback=form.querySelector('[role="alert"]');
  if(submit.disabled)return;
  submit.disabled=true;
  feedback.hidden=true;
  try {
    const password=rawValue("newPass"), current=rawValue("currentPass");
    validateNewPassword(password);
    if(password===current)throw Error("Yangi parol amaldagi paroldan farq qilishi kerak.");
    const actor=sessionId;
    const tokens=await usernameSession(currentUser.login,current);
    const identity=await checked(client.auth.getUser(tokens.access_token));
    if(identity.user.id!==actor || sessionId!==actor)throw Error("Yana tizimga kiring.");
    await checked(client.auth.setSession(tokens));
    await checked(client.auth.updateUser({password,current_password:current}));
    if(form.isConnected)closeModal();
    notify("Parol yangilandi.","success");
  }catch(error){
    feedback.textContent=error.message;feedback.hidden=false;
  }finally{submit.disabled=false;}
}
async function handleAccess(e,create) {
  e.preventDefault();
  const btn=e.target.querySelector('button[type="submit"]');
  if(btn.disabled)return;
  const feedback=document.getElementById(create?"regFeedback":"loginFeedback");
  const label=btn.textContent;
  feedback.hidden=true;
  btn.disabled=true;
  btn.textContent=create?"Hisob yaratilmoqda…":"Kirilmoqda…";
  e.target.setAttribute("aria-busy","true");
  try {
    await connectBackend();
    const login=formValue(create?"regLogin":"loginUser").toLowerCase();
    const password=rawValue(create?"regPass":"loginPass");
    if(!/^[a-z0-9_.-]{3,40}$/.test(login))throw Error("Foydalanuvchi nomi 3–40 belgidan iborat bo‘lishi kerak. Lotin harflari, raqam, nuqta yoki chiziqcha ishlating.");
    if(create){
      if(!formValue("regName"))throw Error("Ism va familiyangizni kiriting.");
      validateNewPassword(password);
      const data=await checked(client.auth.signUp({email:recoveryEmail("regEmail"),password,
        options:{data:{login,name:formValue("regName"),grade:regRole.value === "teacher" ? "" : formValue("regClass"),requested_role:formValue("regRole"),requested_subject:regSubject.disabled ? null : regSubject.value}}}));
      if(!data.session)throw Error("Hisob tasdiqlanmadi.");
    }else{
      await checked(client.auth.setSession(await usernameSession(login,password)));
    }
    await restoreSessionOnLoad();
    concealPasswords(e.target);
    e.target.reset();
  }catch(err){
    const text=err.message||"";
    feedback.textContent=/database error saving new user|duplicate|already registered/i.test(text)?"Username yoki email avval ishlatilgan. Ma’lumotlarni tekshiring.":
      /fetch|network|module|timeout/i.test(text)?"Ulanib bo‘lmadi. Internetni tekshirib, qayta urining.":
      /rate limit|too many/i.test(text)?"Urinishlar ko‘payib ketdi. Birozdan so‘ng qayta urining.":text;
    feedback.hidden=false;
  }finally{btn.disabled=false;btn.textContent=label;e.target.removeAttribute("aria-busy");}
}
function handleLogin(e){return handleAccess(e,false);}
function handleRegister(e){return handleAccess(e,true);}
async function logout(){
  await chatGoOffline();
  try{await checked(client.auth.signOut({scope:"local"}));} catch(e){notify(e.message,"error");return;}
  await window.disconnectPhoneAlerts?.();
  if(chatChannel){client.removeChannel(chatChannel);chatChannel=null;}
  clearInterval(chatPrivacyTimer);chatBlocks=[];chatPresence=[];chatPeerStatuses={};
  clearTimeout(chatSyncTimer);pendingChatMessages.clear();chatReadStates=[];chatReadLoaded=false;chatReadInFlight.clear();
  sessionId=null;currentUser=null;DB=emptyModel();quizQuestions.clear();testCache=null;
  location.reload();
}
async function manualCloudPull(){try{testCache=null;await pullForPage();await navigate(currentView);}catch(e){notify(e.message,"error");}}
async function change(work,{close=true,after,message}={}){
  if(busyWrite||!currentUser)return;
  busyWrite=true;
  try{
    if(reading)await reading;
    const result=await work();
    await pullForPage();
    if(!currentUser)return;
    if(close)closeModal();
    if(after)await after(result);
    else {updateTopbar();if(currentView==="chats" && document.querySelector("#mainContent .chat-layout"))refreshChatDOM();else await navigate(currentView,currentView==="chats"&&chatThreadOpen);}
    if(message)notify(message,"success");
  }catch(err){notify(err.message||"Saqlashda xato yuz berdi.","error");}
  finally{busyWrite=false;}
}
const rpc=(name,params)=>checked(client.rpc(name,params));
const add=(table,data)=>checked(client.from(table).insert(data));
const edit=(table,id,data)=>checked(client.from(table).update(data).eq("id",id).select("id").single());
const removeRow=(table,id)=>checked(client.from(table).delete().eq("id",id).select("id").single());
setInterval(async()=>{
  if(!sessionId||reading||busyWrite||document.hidden||!currentUser||!document.getElementById("modalBackdrop").classList.contains("hidden"))return;
  try{
    const before=JSON.stringify([DB.users,DB.rooms,DB.messages,DB.tasks,DB.announcements,DB.certificates]);
    if(!await pullForPage()||!currentUser)return;
    if(before===JSON.stringify([DB.users,DB.rooms,DB.messages,DB.tasks,DB.announcements,DB.certificates]))return;
    updateTopbar();
    window.deliverAnnouncements?.();
    if(currentView==="chats")refreshChatDOM();
    else if(!document.activeElement?.matches("input,select,textarea")&&["ranking","dashboard","admin","announcements","profile","store","insights"].includes(currentView))await navigate(currentView);
  }catch{}
},15000);
function claimMission(id){return change(()=>rpc("classic_claim",{mission:id.split("_")[1]}),{message:"Missiya saqlandi."});}
async function sendMessage(e){
  e.preventDefault();
  const input=document.getElementById("chatInput"),text=input?.value.trim();
  if(!text||!sessionId||!currentUser)return;
  const peer=directPeerId(activeRoomId);
  if(peer){try{chatPeerStatuses[peer]=await rpc("chat_peer_status",{peer});if(chatPeerStatuses[peer]!=="allowed"){refreshChatDOM();return;}}catch(e){notify("Ulanishni tekshiring.","error");return;}}
  const actor=sessionId,room=activeRoomId,reply=replyTarget,id=crypto.randomUUID();
  const row={id,room_id:room,sender_id:actor,body:text,reply_to:reply};
  const message=chatMessageModel({...row,created_at:new Date().toISOString()});
  pendingChatMessages.set(id,{actor,room,message});
  mergePendingChatMessages();
  input.value="";updateChatDraft(input);clearReply();
  refreshChatDOM();
  try{
    const saved=await checked(client.from("messages").insert(row).select(chatMessageColumns).single());
    if(actor!==sessionId)return;
    if(reading)await reading;
    if(actor!==sessionId)return;
    pendingChatMessages.delete(id);
    const list=DB.messages[room]||=[];
    const index=list.findIndex(m=>m.id===id);
    const confirmed=chatMessageModel(saved);
    if(index<0)list.push(confirmed);
    else list[index]={...confirmed,reactedBy:list[index].reactedBy};
    refreshChatDOM();
    queueChatSync(0);
  }catch(err){
    pendingChatMessages.delete(id);
    if(actor!==sessionId)return;
    // The insert may have succeeded despite a lost response: check by the same UUID.
    try{
      const saved=await checked(client.from("messages").select(chatMessageColumns).eq("id",id).maybeSingle());
      if(saved){queueChatSync(0);return;}
    }catch{}
    DB.messages[room]=(DB.messages[room]||[]).filter(m=>m.id!==id);
    const current=document.getElementById("chatInput");
    if(current?.dataset.room===room&&!current.value){current.value=text;updateChatDraft(current);if(reply)setReply(reply);}
    refreshChatDOM();
    if(peer&&/chat_privacy_send_guard|row-level security/i.test(err.message||"")){try{await loadChatPrivacy();refreshChatDOM();}catch{} }else notify(err.message||"Xabar yuborilmadi. Qayta urinib ko‘ring.","error");
    queueChatSync(0);
  }
}
function sendMediaFile(e,type){
  const file=e.target.files[0],room=activeRoomId;
  if(!file)return;
  if(chatBlocks.includes(directPeerId(room)))return notify("Bu foydalanuvchi bloklangan.","error");
  if(!file.type.startsWith(type+"/")||file.size>2*1024*1024)return notify("Mos turdagi 2 MB gacha fayl tanlang.","error");
  return change(async()=>{
    const url=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});
    await add("messages",{room_id:room,sender_id:sessionId,body:file.name,media_type:type,media_url:url,reply_to:replyTarget});
  },{close:false});
}
const mediaCache=new Map();
async function hydrateMedia(){
  const nodes=[...document.querySelectorAll("[data-msg-media]")];
  const ids=nodes.map(n=>n.dataset.msgMedia).filter(id=>!mediaCache.has(id));
  try{
    if(ids.length)for(const m of await checked(client.from("messages").select("id,media_url,media_type").in("id",ids))){
      if(["image","audio","video"].includes(m.media_type)&&m.media_url?.startsWith("data:"+m.media_type+"/")) mediaCache.set(m.id,m.media_url);
    }
    for(const n of nodes)if(n.isConnected&&mediaCache.has(n.dataset.msgMedia))n.src=mediaCache.get(n.dataset.msgMedia);
  }catch(e){notify(e.message,"error");}
}
function reactMsg(id,key){
  const has=DB.messages[activeRoomId]?.find(m=>m.id===id)?.reactedBy[key]?.includes(sessionId);
  const row={message_id:id,user_id:sessionId,reaction:key};
  return change(()=>has?checked(client.from("message_reactions").delete().match(row)):add("message_reactions",row),{close:false});
}
function pinMsg(txt){return change(()=>edit("rooms",activeRoomId,{pinned:txt}),{close:false});}
function deleteMsg(id){if(!confirm("Xabar barcha suhbat ishtirokchilaridan o‘chirilsinmi?"))return;return change(()=>removeRow("messages",id),{close:false});}
function postPoll(){const text=formValue("pollQ");if(text)return change(()=>add("messages",{room_id:activeRoomId,sender_id:sessionId,body:"SO‘ROVNOMA: "+text}));}
function createConversation(type,name,description,peer=null){
  return change(()=>rpc("classic_room",{label:name,room_kind:type,description_in:description,peer}),{
    after:async id=>{activeRoomId=id;replyTarget=null;await navigate("chats",true);revealCreatedChat(type);}
  });
}
function createRoom(){const n=formValue("newRoomName");if(n)return createConversation(formValue("newRoomType"),n,formValue("newRoomDesc"));}
async function startDirectChat(id){const other=DB.users.find(u=>u.id===id);if(other&&await maySendDirect(id))return createConversation("direct",currentUser.name+" & "+other.name,"Shaxsiy suhbat",id);}
function createTask(id=""){
  const data={title:formValue("taskTitle"),body:formValue("taskDesc"),deadline:formValue("taskDate")||null};
  if(!data.title||!data.body)return notify("Sarlavha va vazifa shartini kiriting.");
  if(id)return change(()=>edit("tasks",id,data));
  return change(()=>add("tasks",{...data,subject:formValue("taskSubj"),max_points:Number(formValue("taskMax")),teacher_id:sessionId,grade:formValue("taskGrade")}));
}
function submitTask(id){const answer=formValue("ans_"+id);if(!answer)return;
  return change(async()=>{await add("submissions",{task_id:id,student_id:sessionId,body:answer});localStorage.removeItem(taskDraftKey(id));});
}
function gradeTask(id,student){const task=DB.tasks.find(t=>t.id===id),sub=task?.submissions.find(s=>s.studentId===student);
  if(sub)return change(()=>rpc("grade_submission",{target:sub.id,mark:Math.max(0,Math.min(task.maxPoints,Number(formValue("grd_"+id+"_"+student))))}));
}
function buyItem(itemId){return change(()=>rpc("purchase_reward",{item:itemId}),{message:"Mukofot olindi."});}
function saveAppearance(patch){return edit("profiles",sessionId,{profile_info:{...currentUser.profileInfo,...patch}});}
function equipFrame(key){return change(()=>saveAppearance({activeFrame:key}));}
function equipTitle(name){return change(()=>saveAppearance({activeTitle:name}));}
function uploadProfilePhoto(e){const file=e.target.files[0];if(!file)return;
  if(!file.type.startsWith("image/")||file.size>1024*1024)return notify("1 MB gacha rasm tanlang.","error");
  return change(async()=>{const url=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});await edit("profiles",sessionId,{avatar_url:url});});
}
function removeProfilePhoto(){return change(()=>edit("profiles",sessionId,{avatar_url:""}));}
function setExtraVisibility(key,input){const shared={...currentUser.sharedExtras};
  if(input.checked)shared[key]=ownProfileExtras()[key]||"";else delete shared[key];return change(()=>saveAppearance({sharedExtras:shared}));
}
function saveProfileEdit(){
  const extras={};for(const [key] of extraProfileFields){const input=document.getElementById("extra-"+key);if(!input.reportValidity())return;extras[key]=input.value.trim();}
  const shared=Object.fromEntries(Object.keys(currentUser.sharedExtras).map(key=>[key,extras[key]||""]));
  const details=Object.fromEntries(profileFields.map(([k])=>[k,formValue("profile-"+k)]));
  return change(async()=>{
    await rpc("classic_edit_profile",{display_name:formValue("edName"),handle:formValue("edLogin"),details:{...currentUser.profileInfo,...details,sharedExtras:shared}});
    localStorage.setItem("ilmnuri.profile."+sessionId,JSON.stringify(extras));
  },{message:"Profil saqlandi."});
}
function saveAnn(id){const record={title:formValue("annTitle"),body:formValue("annBody")};
  return change(()=>id?edit("announcements",id,record):add("announcements",{...record,author_id:sessionId}));
}
function deleteAnn(id){return change(()=>removeRow("announcements",id));}
function markCertDelivered(id){return change(()=>rpc("classic_deliver",{target:id}));}
function adminDeleteRoom(id){return change(()=>removeRow("rooms",id));}
function changeAward(target, action_name, item) {
  if (!adminTarget(target)) return;
  return change(()=>rpc("admin_award",{target,action_name,item}), {
    message:action_name==="grant" ? "Mukofot berildi." : "Mukofot olib tashlandi.",
    after:async()=>{
      await navigate(currentView);
      if (currentView==="admin") openAwardManager(target);
    }
  });
}
function adminDeleteTask(id){return change(()=>removeRow("tasks",id));}
function executeResetWeekly(){return change(()=>rpc("classic_reset_week",{}));}
function executeDeleteUser(id){return change(()=>rpc("classic_delete_user",{target:id}));}
function adminSaveUserEdit(id){return change(()=>rpc("classic_admin_edit",{target:id,display_name:formValue("admEdName"),handle:formValue("admEdLogin"),
 school_grade:document.getElementById("admEdGrade")?.value||"",school_subject:document.getElementById("admEdSubj")?.value||""}));}
function applyAdminPoints(id) {
  const user = adminTarget(id);
  if (!user || user.role!=="student") return;
  const value = Number(formValue("admPtsDelta"));
  if (!Number.isInteger(value) || value<1 || value>100000) return notify("1 dan 100 000 gacha butun ball kiriting.","error");
  const amount = formValue("pointAction")==="subtract" ? -value : value;
  if (user.points+amount<0) return notify("Balansda yetarli ball yo‘q.","error");
  const explanation = formValue("pointNote") || (amount>0 ? "Admin ball qo‘shdi" : "Admin ball ayirdi");
  return change(()=>rpc("adjust_points",{target:id,amount,explanation}),{message:"Ballar yangilandi."});
}
function adminGrantCert(id){const item=STORE_CATALOG.find(i=>i.id===formValue("admCertSelect"));
  if(item)return change(()=>add("certificates",{student_id:id,title:item.name,issued_by:sessionId,delivered:true}));
}
function toggleUserBan(id){const user=DB.users.find(u=>u.id===id);if(user)return change(()=>rpc("manage_account",{target:id,new_role:user.role,new_banned:!user.banned}));}
function sendAdminBroadcast(){const body=formValue("admBroadMsg");if(body)return change(()=>add("messages",DB.rooms.map(r=>({room_id:r.id,sender_id:sessionId,body}))));}
async function adminCreateUser(){
  const login=formValue("admNewLogin").toLowerCase(),name=formValue("admNewName"),password=rawValue("admNewPass"),role=formValue("admNewRole"),grade=formValue("admNewGrade"),subject=formValue("admNewSubj");
  if(!name||!login||!password)return;
  return change(async()=>{
    validateNewPassword(password);
    const signup=window.supabase.createClient(supabaseUrl,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:"ilmnuri-create-account"}});
    const {user}=await checked(signup.auth.signUp({email:recoveryEmail("admEmail"),password,options:{data:{name,login,grade}}}));
    await rpc("manage_account",{target:user.id,new_role:role,new_banned:false});
    await rpc("classic_admin_edit",{target:user.id,display_name:name,handle:login,school_grade:grade,school_subject:subject});
  });
}
let telegramSDK, membershipSequence=0;
function loadTelegramLogin(){
  if(window.Telegram?.Login)return Promise.resolve();
  return telegramSDK ||= new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src="https://oauth.telegram.org/js/telegram-login.js?6";
    script.onload=()=>window.Telegram?.Login?resolve():reject();
    script.onerror=reject;
    document.head.append(script);
  }).catch(()=>{telegramSDK=null;throw Error("Telegram")});
}
async function checkTestAccess(token=null,background=false){
  if(currentUser?.role!=="student")return !!currentUser;
  const seq=++membershipSequence, nav=navigationVersion;
  const active=()=>seq===membershipSequence && nav===navigationVersion && currentView==="tests";
  const box=document.getElementById("mainContent");
  let data;
  try{
    data=await checked(client.functions.invoke("test-membership",{body:{id_token:token}}));
  }catch{data=null}
  if(!active())return false;
  const state=data?.state;
  if(state==="allowed"||state==="inactive")return true;
  const quiz=document.querySelector("#modalCard .ilm-quiz");
  if(background && quiz && state==="error")return false;
  if(quiz){closeModal();quiz.remove()}
  quizQuestions.clear();
  for(const t of DB.customTests)t.questions=[];
  const link=state==="link",join=state==="subscribe"||link;
  box.dataset.page="tests";
  box.innerHTML=`<section class="card channel-gate">
    <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="38" fill="#198fd1"/><path fill="white" d="M15 37 58 20Q62 19 61 24L54 55Q53 59 49 56L34 45 50 29 29 42 16 39Q12 38 15 37"/></svg>
    <h2>${join?"Testlar uchun obuna majburiy":"Obunani tekshirib bo‘lmadi"}</h2>
    <p role="status">${join?"@xasanov_team kanaliga obuna bo‘ling va «Tekshirish»ni bosing.":state==="duplicate"?"Bu Telegram hisobi boshqa IlmNuri profiliga ulangan.":"Aloqani tekshirib, qayta urinib ko‘ring."}</p>
    ${join?'<a class="btn-primary" href="https://t.me/xasanov_team" target="_blank" rel="noopener noreferrer">Kanalga obuna bo‘lish ↗</a>':""}
    <button class="btn-secondary" ${link?'disabled id="telegramConnect"':""}>Tekshirish</button>
    ${link?'<small>Birinchi marta Telegram hisobingizni tasdiqlaysiz. U shu profilga bog‘lanadi.</small>':""}
  </section>`;
  finishPage(box,true);
  const button=box.querySelector(".channel-gate button");
  const status=box.querySelector(".channel-gate [role=status]");
  const retry=()=>{
    button.disabled=true;
    button.textContent="Tekshirilmoqda…";
    return renderTests(box);
  };
  button.onclick=retry;
  if(link){
    try{
      await loadTelegramLogin();
      button.onclick=()=>{
        try{
          window.Telegram.Login.auth({client_id:data.clientId,nonce:data.nonce},async result=>{
            if(!active())return;
            if(!result?.id_token){
              status.textContent="Telegram tasdiqlanmadi. «Tekshirish»ni qayta bosing.";
              return;
            }
            button.disabled=true;
            button.textContent="Tekshirilmoqda…";
            await renderTests(box,result.id_token);
          });
        }catch{status.textContent="Telegram ochilmadi. Brauzerda ochiluvchi oynalarga ruxsat bering."}
      };
    }catch{status.textContent="Telegram yuklanmadi. «Tekshirish»ni qayta bosing."}
    button.disabled=false;
  }
  return false;
}
async function refreshTestAccess(){
  if(document.hidden||currentView!=="tests"||currentUser?.role!=="student")return;
  const locked=document.querySelector(".channel-gate");
  if(locked && !locked.querySelector("a") || locked?.querySelector("#telegramConnect"))return;
  if(locked)await renderTests(document.getElementById("mainContent"));
  else if(document.querySelector(".ilm-tests"))await checkTestAccess(null,true);
}
document.addEventListener("visibilitychange",refreshTestAccess);
setInterval(()=>{if(!document.querySelector(".channel-gate"))refreshTestAccess()},25000);

async function loadTestGroup(grade,subject){
  const rows=await checked(client.from("tests").select("id,questions").in("grade",[grade,""]).eq("subject",subject));
  for(const row of rows)quizQuestions.set(row.id,(row.questions||[]).map(q=>({q:q.question,options:q.options,points:q.points||10})));
  for(const t of DB.customTests)t.questions=quizQuestions.get(t.id)||[];
}
let testLoadVersion=0;
async function renderTests(box,telegramToken=null) {
  const request = ++testLoadVersion;
  const navigation = navigationVersion;
  const active = () => currentUser && currentView === "tests" &&
    request === testLoadVersion && navigation === navigationVersion;
  const delay = setTimeout(() => {
    if (active()) showViewLoader("Testlar yuklanmoqda…");
  }, 160);
  try {
    if(!await checkTestAccess(telegramToken)||!active())return;
    await loadTestGroup(filterTestGrade, filterTestSubj);
    if (!active()) return;
    const changed = box.dataset.page !== "tests";
    box.dataset.page = "tests";
    paintTests(box);
    finishPage(box, changed);
    if (!changed) revealPanel(box.querySelector(".ilm-list-heading"));
  } catch (error) {
    if (!active()) return;
    const changed = box.dataset.page !== "tests";
    box.dataset.page = "tests";
    box.innerHTML = `<section class="card" role="alert">
      <h2>Testlarni yuklab bo‘lmadi</h2><p class="page-sub">Internet aloqasini tekshirib, yana urinib ko‘ring.</p>
      <button type="button" class="btn-secondary" onclick="navigate('tests')">Qayta urinish</button>
    </section>`;
    finishPage(box, changed);
  } finally {
    clearTimeout(delay);
    if (active()) document.getElementById("viewLoader").hidden = true;
  }
}
async function finishTest(id,practice=false){
  const t=DB.customTests.find(t=>t.id===id);
  if(!t)return;
  const indices=practice ? currentUser.testMistakes?.[id] || [] : t.questions.map((_,i)=>i);
  const responses=Array(t.questions.length).fill(null);
  for(const i of indices){
    const choice=document.querySelector('input[name="q_'+i+'"]:checked');
    if(!choice)return notify("Har bir savolga javob belgilang.","info");
    responses[i]=Number(choice.value);
  }
  if(!await checkTestAccess())return;
  return change(()=>rpc("classic_finish_test",{target:id,responses,practice}),{after:async result=>{
    await navigate("tests");
    const summary=practice?"Mashq yakunlandi":Number(result.score)+" ball";
    openModal('<section class="ilm-quiz"><header class="ilm-test-head"><h3>Test natijasi</h3></header><div class="ilm-score"><strong>'+summary+'</strong><p>Xatolar soni: '+Number(result.missed)+'</p></div><button class="btn-secondary" onclick="closeModal()">Yopish</button></section>');
  }});
}

function reviewStaffRequest(id,approve) {
  return change(() => rpc("review_staff_request",{applicant:id,approve}), {
    close:false, message:approve ? "Ariza tasdiqlandi." : "Ariza rad etildi."
  });
}
async function openChatSpaceEditor(type,id=null){
 if(!id&&type==="channel"&&!["teacher","homeroom","admin"].includes(currentUser?.role))return notify("Kanal yaratish faqat o‘qituvchilar uchun.","error");
 const room=DB.rooms.find(r=>r.id===id);
 if(id&&room?.creatorId!==sessionId)return;
 openModal(`<h3>${id?"Tahrirlash":type==="group"?"Guruh yaratish":"Kanal yaratish"}</h3><form id="chatSpaceForm">
 <label class="form-group">Nomi<input name="label" required maxlength="120" value="${safeText(room?.name||"")}"></label>
 <label class="form-group">Username<input name="handle" required pattern="@?[A-Za-z][A-Za-z0-9_]{3,31}" value="${safeText(room?.username||"")}" placeholder="@username"></label>
 <label class="form-group">Bio<textarea name="bio" maxlength="320">${safeText(room?.desc||"")}</textarea></label>
 <label class="form-group">Rasm (PNG, JPEG, WebP, 500 KB gacha)<input name="photo" type="file" accept="image/png,image/jpeg,image/webp"></label>
 <button class="btn-primary" type="submit">Saqlash</button></form>`);
 document.getElementById("chatSpaceForm").onsubmit=async e=>{
  e.preventDefault();const form=e.target,data=new FormData(form),btn=form.querySelector("button");btn.disabled=true;
  try{
   const file=data.get("photo");let photo=room?.avatar_url||"";
   if(file?.size){if(file.size>500*1024||!["image/png","image/jpeg","image/webp"].includes(file.type))throw Error("500 KB gacha mos rasm tanlang.");photo=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
   const label=String(data.get("label")).trim(),handle=String(data.get("handle")).trim().replace(/^@/,"").toLowerCase(),bio=String(data.get("bio")).trim();
   await change(async()=>{if(id){await edit("rooms",id,{name:label,username:handle,description:bio,avatar_url:photo});return id;}return rpc("chat_create_space",{label,handle,room_kind:type,bio,photo});},{after:async rid=>{await navigate("chats");selectRoom(rid);},message:"Saqlandi."});
  }catch(err){notify(err.message,"error");}finally{btn.disabled=false;}
 };
}
function chatRoomAvatar(room,name){
 return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(room.avatar_url||"")?`<img class="ilm-room-icon" style="object-fit:cover" src="${safeText(room.avatar_url)}" alt="">`:`<span class="ilm-room-icon">${safeText(name?.trim().charAt(0)||"#")}</span>`;
}
function chatMentionText(value){
 return String(value||"").split(/(@[a-zA-Z0-9_.-]{3,40})/g).map((part,i)=>{
 if(i%2===0)return safeText(part);
 const user=DB.users.find(u=>String(u.login||"").toLowerCase()===part.slice(1).toLowerCase());
 return user?`<button type="button" data-id="${safeText(user.id)}" onclick="startDirectChat(this.dataset.id)" style="color:inherit;text-decoration:underline;background:none;border:0;padding:0;font:inherit;cursor:pointer">${safeText(part)}</button>`:safeText(part);
 }).join("");
}

const regSubject = document.getElementById("regSubject");
const regRole = document.getElementById("regRole");
if(regSubject) for (const subject of SUBJECTS) regSubject.add(new Option(subject, subject));
function syncRegistrationSubject() {
  const visible = regRole.value === "teacher";
  document.getElementById("regClassWrap").classList.toggle("hidden", visible);
  document.getElementById("regClass").disabled = visible;
  regSubject.disabled = !visible;
  regSubject.required = visible;
  document.getElementById("regSubjectWrap").classList.toggle("hidden", !visible);
}
if(regRole){
regRole.addEventListener("change", syncRegistrationSubject);
regRole.form.addEventListener("reset", () => queueMicrotask(syncRegistrationSubject));
window.addEventListener("pageshow", syncRegistrationSubject);
syncRegistrationSubject();

}

function recoveryEmail(id){
  const email=formValue(id).toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)||email.endsWith(".invalid")||email.length>254)throw Error("Haqiqiy email manzilingizni kiriting.");
  return email;
}

async function openRecoveryEmail(){
  const actor=currentUser.id;
  try{
    const {user}=await checked(client.auth.getUser());
    if(user.id!==actor)return;
    if(user.email&&!user.email.endsWith(".invalid")){
      openModal(`<div class="manager"><h2>Tiklash uchun email</h2><p>Hisobingizga ulangan manzil</p><strong>${safeText(user.email)}</strong><button class="btn-secondary" onclick="closeModal()">Yopish</button></div>`);
      return;
    }
    openModal(`<form class="manager" id="linkMail">
      <h2>Tiklash uchun email</h2>
      <p>Faqat o‘zingiz foydalanadigan pochtani kiriting. Manzilni saqlashdan oldin tekshiring.</p>
      <label>Elektron pochta<input required type="email" id="linkAddress" autocomplete="email" maxlength="254"></label>
      <label>Emailni takrorlang<input required type="email" id="linkRepeat" maxlength="254"></label>
      <label>Joriy parol<input required type="password" autocomplete="current-password" id="linkPassword"></label>
      <p role="alert"></p><div class="manager-actions"><button type="button" class="btn-secondary" onclick="closeModal()">Bekor qilish</button><button type="submit" class="btn-primary">Emailni ulash</button></div></form>`);
    document.getElementById("linkMail").onsubmit=async event=>{
      event.preventDefault();
      const form=event.target,btn=form.querySelector('[type=submit]');
      btn.disabled=true;
      try{
        const email=recoveryEmail("linkAddress");
        if(email!==recoveryEmail("linkRepeat"))throw Error("Email manzillari mos emas.");
        const tokens=await usernameSession(currentUser.login,rawValue("linkPassword"));
        const identity=await checked(client.auth.getUser(tokens.access_token));
        if(identity.user.id!==actor||sessionId!==actor||!form.isConnected)return;
        const res=await fetch(supabaseUrl+"/functions/v1/account-recovery",{method:"POST",headers:{apikey:publishableKey,Authorization:"Bearer "+tokens.access_token,"Content-Type":"application/json"},body:JSON.stringify({action:"link",email})});
        if(!res.ok)throw Error("Emailni ulab bo‘lmadi. Manzilni tekshiring.");
        if(form.isConnected)closeModal();
        notify("Email ulandi.","success");
      }catch(e){form.querySelector("[role=alert]").textContent=e.message}
      finally{btn.disabled=false}
    };
  }catch{notify("Emailni tekshirib bo‘lmadi.","error")}
}

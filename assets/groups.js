function mayCreateGroup() {
  return ["teacher","homeroom"].includes(currentUser?.role);
}
function canManageSpace(type) {
  return type==="group" ? mayCreateGroup() : type==="channel" && (mayCreateGroup() || currentUser?.role==="admin");
}

async function groupEditor(id=null) {
  const room=DB.rooms.find(r=>r.id===id);
  if(!canManageSpace(room?.type || "group") || (id && room?.creatorId!==currentUser.id))return;
  const students=DB.users.filter(u=>u.id!==currentUser.id&&!u.banned&&!room?.members.includes(u.id))
    .sort((a,b)=>a.name.localeCompare(b.name,"uz"));
  openModal(`<form id="groupEditor"><h3>${id?"Guruhni boshqarish":"Guruh yaratish"}</h3>
    ${id?"":'<label class="form-group">Guruh nomi<input name="label" maxlength="120" required></label>'}
    <label class="form-group">Guruh username’i<input name="handle" placeholder="masalan, fizika_9" autocapitalize="none" spellcheck="false" pattern="@?[A-Za-z][A-Za-z0-9_]{3,31}" value="${safeText(room?.username||"")}" required><small>4–32 belgi. Lotin harfi bilan boshlang.</small></label>
    ${id?'<section class="group-inbox"><h4>Qo‘shilish so‘rovlari</h4><div data-inbox aria-live="polite">Yuklanmoqda…</div></section>':""}
    <fieldset><legend>A’zolarni tanlash</legend><input type="search" data-filter placeholder="Ism, familiya yoki sinf" aria-label="O‘quvchilarni qidirish">
    <div class="group-picks">${students.map(u=>`<label><input type="checkbox" name="student" value="${safeText(u.id)}"><span>${memberIdentity(u)}<small>${safeText(u.grade||"Sinf belgilanmagan")}</small></span></label>`).join("")||"Qo‘shish uchun foydalanuvchi yo‘q."}</div></fieldset>
    <div class="member-actions"><button type="button" class="btn-secondary" onclick="closeModal()">Yopish</button><button class="btn-primary">${id?"Saqlash":"Guruh yaratish"}</button></div></form>`);
  const form=document.getElementById("groupEditor");
  form.querySelector("[data-filter]").oninput=e=>form.querySelectorAll(".group-picks label").forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()));
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form);
    change(()=>rpc("group_manage",{rid:id,handle:data.get("handle"),label:data.get("label"),students:data.getAll("student"),decision:"add"}),{
      after:async rid=>{await navigate("chats");selectRoom(rid);},message:"Guruh saqlandi."
    });
  };
  if(!id)return;
  const inbox=form.querySelector("[data-inbox]");
  try {
    const rows=await checked(client.from("group_requests").select("user_id").eq("room_id",id).order("created_at"));
    inbox.innerHTML=rows.map(r=>{
      const u=DB.users.find(u=>u.id===r.user_id);
      return `<div class="group-request"><span>${u ? memberIdentity(u) : "Foydalanuvchi"} · ${safeText(u?.grade||u?.subject||"")}</span><button type="button" data-user="${safeText(r.user_id)}" value="accept">Qabul qilish</button><button type="button" data-user="${safeText(r.user_id)}" value="reject">Rad etish</button></div>`;
    }).join("")||"Hozircha so‘rov yo‘q.";
    inbox.onclick=async e=>{
      const b=e.target.closest("button[data-user]");if(!b||b.disabled)return;
      const line=b.parentElement;line.querySelectorAll("button").forEach(x=>x.disabled=true);
      try{await rpc("group_manage",{rid:id,handle:null,label:null,students:[b.dataset.user],decision:b.value});line.remove();if(!inbox.children.length)inbox.textContent="Hozircha so‘rov yo‘q.";await pullForPage();}
      catch(err){notify(err.message,"error");line.querySelectorAll("button").forEach(x=>x.disabled=false);}
    };
  }catch(err){inbox.textContent="So‘rovlarni yuklab bo‘lmadi.";notify(err.message,"error");}
}

const groupSearchTimers=new WeakMap();
function lookupGroup(input,host) {
  clearTimeout(groupSearchTimers.get(input));
  const handle=input.value.trim().replace(/^@/,"").toLowerCase();
  host.replaceChildren();
  if(!/^[a-z][a-z0-9_]{3,31}$/.test(handle))return;
  const current=()=>host.isConnected && input.value.trim().replace(/^@/,"").toLowerCase()===handle;
  groupSearchTimers.set(input,setTimeout(async()=>{
    try{
      const [group]=await rpc("group_lookup",{handle});
      if(!current()||!group)return;
      const button=document.createElement("button");button.type="button";button.className="btn-secondary";
      button.textContent=group.state==="pending"?"So‘rov yuborilgan":group.state==="member"?"Suhbatni ochish":"Qo‘shilish so‘rovini yuborish";
      button.disabled=group.state==="pending";
      const name=document.createElement("strong");name.textContent=group.name+" · @"+group.username;
      host.replaceChildren(name,button);
      button.onclick=async()=>{
        button.disabled=true;
        try{
          if(group.state==="member"){closeModal();await navigate("chats");selectRoom(group.room_id);}
          else{await rpc("group_request",{handle});button.textContent="So‘rov yuborilgan";}
        }catch(err){button.disabled=false;notify(err.message,"error");}
      };
    }catch(err){if(current())host.textContent="Guruh qidiruviga ulanib bo‘lmadi.";}
  },250));
}

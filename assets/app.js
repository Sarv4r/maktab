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

function notify(msg, type = "info") {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast" + (type === "success" ? " success" : type === "error" ? " error" : "");
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-8px)";
    el.style.transition = "all 0.22s ease";
    setTimeout(() => el.remove(), 240);
  }, 3000);
}

const CLASSES = ["5-sinf", "6-sinf", "7-sinf", "8-sinf", "9-sinf", "10-sinf", "11-sinf"];
const SUBJECTS = [
  "Matematika", "Fizika", "Kimyo", "Biologiya", "Informatika va IT",
  "Ona tili", "Adabiyot", "Ingliz tili", "Rus tili",
  "O'zbekiston tarixi", "Jahon tarixi", "Geografiya",
  "Huquqshunoslik", "Iqtisodiyot asoslari", "Astronomiya"
];

const STORE_CATALOG = [
  {
    "id": "diploma_1",
    "type": "certificate",
    "name": "“Ilm nuri” bilimdoni",
    "price": 1200
  },
  {
    "id": "diploma_2",
    "type": "certificate",
    "name": "IlmNuri Afsonasi",
    "price": 1500
  },
  {
    "id": "diploma_3",
    "type": "certificate",
    "name": "IlmNuri Master",
    "price": 2000
  },
  {
    "id": "fr_ring_steel",
    "type": "frame",
    "name": "Po‘lat",
    "price": 200,
    "gifKey": "ring_steel"
  },
  {
    "id": "fr_ring_jade",
    "type": "frame",
    "name": "Nefrit",
    "price": 350,
    "gifKey": "ring_jade"
  },
  {
    "id": "fr_ring_azure",
    "type": "frame",
    "name": "Lojuvard",
    "price": 500,
    "gifKey": "ring_azure"
  },
  {
    "id": "fr_ring_amber",
    "type": "frame",
    "name": "Qahrabo",
    "price": 650,
    "gifKey": "ring_amber"
  },
  {
    "id": "fr_ring_violet",
    "type": "frame",
    "name": "Binafsha billur",
    "price": 800,
    "gifKey": "ring_violet"
  },
  {
    "id": "fr_ring_ruby",
    "type": "frame",
    "name": "Yoqut",
    "price": 950,
    "gifKey": "ring_ruby"
  },
  {
    "id": "fr_ring_ice",
    "type": "frame",
    "name": "Muz kristali",
    "price": 1100,
    "gifKey": "ring_ice"
  },
  {
    "id": "fr_ring_onyx",
    "type": "frame",
    "name": "Oltin oniks",
    "price": 1200,
    "gifKey": "ring_onyx"
  },
  {
    "id": "ti_1",
    "type": "title",
    "name": "Yosh Tadqiqotchi",
    "price": 400
  },
  {
    "id": "ti_ziyo",
    "type": "title",
    "name": "Ziyo sohibi",
    "price": 550
  },
  {
    "id": "ti_mentor",
    "type": "title",
    "name": "Bilim sardori",
    "price": 700
  },
  {
    "id": "title_star",
    "type": "title",
    "name": "IlmNuri yulduzi",
    "price": 850
  },
  {
    "id": "ti_master",
    "type": "title",
    "name": "Master",
    "price": 1000
  },
  {
    "id": "ti_5",
    "type": "title",
    "name": "IlmNuri Afsonasi",
    "price": 1200
  },
  {
    "id": "ti_legend",
    "type": "title",
    "name": "Legend (Afsona)",
    "price": 1500
  },
  {
    "id": "mission_collection",
    "type": "title",
    "name": "Kolleksioner",
    "price": 0,
    "mission": true
  },
  {
    "id": "mission_tests",
    "type": "title",
    "name": "Katta usta",
    "price": 0,
    "mission": true
  },
  {
    "id": "mission_elite",
    "type": "title",
    "name": "Elite",
    "price": 0,
    "mission": true
  }
];

const AI_TOPICS = [
  {
    title: "Kvadrat tenglama formulasi",
    matches: /kvadrat tenglama|diskriminant/,
    answer: "ax² + bx + c = 0 tenglamada a ≠ 0. Avval D = b² − 4ac ni hisoblang. D > 0 bo‘lsa, ikkita ildiz bor: x₁,₂ = (−b ± √D) / (2a). D = 0 bo‘lsa, x = −b / (2a). D < 0 bo‘lsa, haqiqiy ildiz yo‘q.\nMasalan, x² − 5x + 6 = 0 uchun D = 25 − 24 = 1. Ildizlar 2 va 3."
  },
  {
    title: "Pifagor teoremasi",
    matches: /pifagor|gipotenuza/,
    answer: "To‘g‘ri burchakli uchburchakda a va b — katetlar, c — gipotenuza. Ular orasidagi bog‘lanish: a² + b² = c².\nMasalan, katetlar 3 sm va 4 sm bo‘lsa, c = √(9 + 16) = 5 sm."
  },
  {
    title: "Nyuton qonunlari",
    matches: /n[yi]uton|newton/,
    answer: "1. Natijaviy kuch nol bo‘lsa, jism tinch qoladi yoki tekis va to‘g‘ri chiziq bo‘ylab harakat qiladi.\n2. Natijaviy kuch massaning tezlanishga ko‘paytmasiga teng: F = ma. Masalan, 2 kg jismga 6 N natijaviy kuch ta’sir etsa, tezlanish 3 m/s² bo‘ladi.\n3. Ikki jism bir-biriga miqdori teng, yo‘nalishi qarama-qarshi kuchlar bilan ta’sir qiladi. Bu kuchlar turli jismlarga ta’sir qiladi."
  },
  {
    title: "Kimyoviy bog‘lanish turlari",
    matches: /kimyoviy boglanish|kovalent|ion boglanish|metall boglanish/,
    answer: "Ion bog‘lanish qarama-qarshi zaryadlangan ionlarning tortilishidan hosil bo‘ladi, masalan, NaCl da.\nKovalent bog‘lanishda atomlar umumiy elektron juftini hosil qiladi, masalan, H₂ da.\nMetall bog‘lanishda musbat metall ionlari va erkin harakatlanuvchi elektronlar orasida tortishish bor, masalan, misda."
  },
  {
    title: "Insho rejasi tuzish",
    matches: /insho|esse rejasi/,
    answer: "«Kitob o‘qishning foydasi» mavzusini olaylik.\n1. Kirish. Kitob o‘qish siz uchun nega muhimligini ayting.\n2. Asosiy qism. Bir fikr va bitta aniq misol keltiring: qaysi kitob qaysi masalaga qarashingizni o‘zgartirdi?\n3. Xulosa. Misolingizdan qanday xulosa chiqardingiz? Uni bir-ikki jumlada yozing."
  },
  {
    title: "Ingliz tili zamonlari",
    matches: /ingliz (tili |tilidagi )?zamon|present simple|past simple|future simple/,
    answer: "Oddiy zamonlarni bir xil fe’l bilan solishtiring.\nPresent Simple — odat: I play football every day. Men har kuni futbol o‘ynayman.\nPast Simple — o‘tgan ish: I played football yesterday. Men kecha futbol o‘ynadim.\nFuture Simple — kelasi ish: I will play football tomorrow. Men ertaga futbol o‘ynayman."
  }
];

function questionPoints(question) {
  return Number.isInteger(question.points) && question.points >= 5 && question.points <= 10 ? question.points : 10;
}

function testPoints(questions) {
  return questions.reduce((total, question) => total + questionPoints(question), 0);
}

function emptyModel() {
  return {users:[],rooms:[],messages:{},tasks:[],announcements:[],certificates:[],customTests:[]};
}
let DB = emptyModel();
let currentUser = null;
let currentView = "dashboard";
let navigationVersion = 0;
let chatThreadOpen = false;
let activeRoomId = "";
let replyTarget = null;
let rankingTab = "weekly";
let adminTab = "users";
let adminSearch = "";
let adminRoleFilter = "all";

function calculateSpentPoints(user) {
  if (typeof user.spentPoints === "number") return user.spentPoints;
  let sum = 0;
  (user.owned || []).forEach(id => {
    const it = STORE_CATALOG.find(x => x.id === id);
    if (it) sum += it.price;
  });
  return sum;
}

function getTotalEarnedPoints(user) {
  return (user.points || 0) + calculateSpentPoints(user);
}

function getAllTests() { return DB.customTests; }

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[ch]));
}

function memberTitle(user) {
  return user?.activeTitle ? `<span class="earned-title ${user.activeTitle==="Legend (Afsona)"?"legend-badge":""}">${safeText(user.activeTitle)}</span>` : "";
}

function memberIdentity(user, includeAvatar = true) {
  const avatar = includeAvatar ? renderAvatarHTML(user,30,12,false) : "";
  return `<span class="member-identity">${avatar}<span class="identity-copy">${safeText(user.name)}${memberTitle(user)}</span></span>`;
}

function memberLink(id, label, includeAvatar = true) {
  const matches = id ? DB.users.filter(u => u.id === id) : DB.users.filter(u => u.name === label);
  if (matches.length !== 1) return safeText(label || "Sobiq foydalanuvchi");
  const user = matches[0];
  return `<button type="button" class="member-name" data-member="${safeText(user.id)}">${memberIdentity(user,includeAvatar)}</button>`;
}

function renderAvatarHTML(user, sizePx = 42, fontPx = 16, interactive = true) {
  const frame = user.activeFrame && STORE_CATALOG.find(i => i.type === "frame" && i.gifKey === user.activeFrame);
  const inner = user.avatarImg
    ? `<img src="${safeText(user.avatarImg)}" alt="" />` : safeText(user.name.charAt(0).toUpperCase());
  const tag = interactive ? "button" : "span";
  const attrs = interactive ? `type="button" data-member="${safeText(user.id)}" aria-label="${safeText(user.name)} profilini ochish"` : "";
  return `<${tag} ${attrs} ${frame ? `title="${safeText(frame.name)} ramkasi"` : ""} class="avatar-circle member-avatar ${frame ? frame.gifKey : ""}" style="width:${sizePx}px;height:${sizePx}px;font-size:${fontPx}px">${inner}</${tag}>`;
}

const profileFields = [
  ["school", "Maktab"], ["interests", "Qiziqishlar"], ["subjects", "Sevimli fanlar"],
  ["goals", "O‘quv maqsadlari"], ["about", "O‘zim haqimda"]
];

const extraProfileFields = [["birthday", "Tug‘ilgan kun", "date"], ["languages", "Tillar", "text"], ["club", "To‘garak", "text"]];

function localProfileExtras() {
  try { return JSON.parse(localStorage.getItem("ilmnuri.profile." + currentUser.id)) || {}; }
  catch { return {}; }
}

function ownProfileExtras() {
  return {...localProfileExtras(), ...currentUser.sharedExtras};
}


function openMember(id) {
  if (!currentUser) return;
  const u = DB.users.find(person => person.id === id);
  if (!u) return;
  const values = {...u.profileInfo, ...u.sharedExtras};
  const info = [...profileFields, ...extraProfileFields].filter(([key]) => values[key]);
  const role = {student:"O‘quvchi",teacher:"O‘qituvchi",homeroom:"Sinf rahbari",admin:"Administrator"}[u.role];
  openModal(`<header class="member-head">${renderAvatarHTML(u,64,24,false)}<div><h2>${safeText(u.name)}</h2>
    <p>${[role,u.grade,u.subject].filter(Boolean).map(safeText).join(" · ")}</p>${memberTitle(u)}</div></header>
    <dl class="member-stats"><div><dt>Ball</dt><dd>${Number(u.points)||0}</dd></div><div><dt>Yechilgan testlar</dt><dd>${u.solvedTests?.length||0}</dd></div></dl>
    ${info.length ? `<dl class="member-info">${info.map(([k,l]) => `<div><dt>${l}</dt><dd>${safeText(values[k])}</dd></div>`).join("")}</dl>` : ""}
    <div id="memberAwards" aria-live="polite">Mukofotlar yuklanmoqda…</div>
    ${currentUser.role==="admin" ? `<button class="btn-secondary manage-awards" onclick="openAwardManager('${u.id}')">Mukofotlarni boshqarish</button>` : ""}
    <div class="member-actions"><button class="btn-secondary" onclick="closeModal()">Yopish</button>
    ${id === currentUser.id ? '<button class="btn-primary" onclick="openEditProfileModal()">Profilni tahrirlash</button>' : `<button class="btn-primary" data-chat="${safeText(id)}">Chat yozish</button>`}</div>`);
  loadMemberAwards(u,document.getElementById("memberAwards"));
}

async function loadMemberAwards(user, host) {
  try {
    const data = await rpc("member_awards",{target:user.id});
    if (!host.isConnected) return;
    if (!data) { host.textContent = "Profil topilmadi."; return; }
    const earned = STORE_CATALOG.filter(item=>data.rewards.includes(item.id));
    const certificates = data.certificates;
    const canViewPdf = currentUser.id === user.id || currentUser.role !== "student";
    const rows = canViewPdf ? DB.certificates.filter(c=>c.studentId===user.id) : [];
    const sameRecords = rows.length === certificates.length && certificates.every(c=>rows.some(r=>r.title===c.title));
    host.innerHTML = `<h3>Ramkalar va unvonlar</h3>
      <div class="award-list">${earned.map(item=>`<span class="badge">${item.type==="frame"?"Ramka":"Unvon"} · ${safeText(item.name)}</span>`).join("") || "<p>Hozircha mukofot yo‘q.</p>"}</div>
      <h3>Sertifikatlar (${certificates.length})</h3>
      ${(sameRecords ? rows : certificates).map(c=>`<div class="award-record">${ICONS.cert}<span>${safeText(c.title)}<small>${safeText(c.date)}</small></span>
        ${sameRecords ? `<button class="btn-secondary" data-certificate="${safeText(c.id)}">PDF</button>` : ""}</div>`).join("") || "<p>Hozircha sertifikat yo‘q.</p>"}`;
  } catch {
    if (!host.isConnected) return;
    host.innerHTML = '<p>Mukofotlar yuklanmadi.</p><button type="button" class="btn-secondary">Qayta urinish</button>';
    host.querySelector("button").onclick = () => loadMemberAwards(user,host);
  }

}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-member],[data-chat],[data-certificate]");
  if (!button || !currentUser) return;
  if (button.dataset.member) openMember(button.dataset.member);
  else if (button.dataset.chat) startDirectChat(button.dataset.chat);
  else openCertPdfModal(button.dataset.certificate);
});


function togglePassword(button) {
  const field=document.getElementById(button.getAttribute("aria-controls"));
  const reveal=field.type === "password";
  field.type=reveal ? "text" : "password";

  button.setAttribute("aria-pressed", String(reveal));
  button.setAttribute("aria-label", reveal ? "Parolni yashirish" : "Parolni ko‘rsatish");
}
function concealPasswords(container) {
  container.querySelectorAll('.auth-reveal[aria-pressed="true"]').forEach(togglePassword);
}
function switchAuthTab(tab) {
  const panels = document.querySelector(".access-panels");
  const start = panels.offsetHeight;
  concealPasswords(document.getElementById("authScreen"));
  document.getElementById("tabRegBtn").setAttribute("aria-pressed",String(tab==="register"));
  document.getElementById("tabLoginBtn").setAttribute("aria-pressed",String(tab==="login"));
  document.querySelectorAll(".auth-feedback").forEach(el=>{el.hidden=true;});

  document.getElementById("tabRegBtn").classList.toggle("active", tab === "register");
  document.getElementById("tabLoginBtn").classList.toggle("active", tab === "login");
  document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
  document.getElementById("loginForm").classList.toggle("hidden", tab !== "login");
  if (panels.animate && motionEnabled()) {
    panels.getAnimations().forEach(animation => animation.cancel());
    const end = panels.offsetHeight;
    if (start !== end) panels.animate([{height:start+"px"}, {height:end+"px"}],
      {id:"ilm-tabs", duration:210, easing:"ease-out"});
  }
}


function enterApp(firstView="dashboard") {
  if(currentUser?.role==="admin" && new URLSearchParams(location.search).get("admin")==="1"){
    location.replace("./admin/");
    return;
  }
  queueMicrotask(() => window.openPendingAnnouncements?.());
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appScreen").classList.remove("hidden");
  return navigate(firstView);
}

function toggleMobileSidebar() {
  const opened = document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("show", opened);
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", String(opened));
}

function updateTopbar() {
  currentUser = DB.users.find(u => u.id === currentUser.id) || currentUser;
  document.getElementById("topUserName").innerHTML = memberLink(currentUser.id, currentUser.name, false);
  let sub = "";
  let roleTxt = "";
  if (currentUser.role === "student") {
    sub = `${currentUser.points} ball • ${currentUser.streak || 1} kun seriya`;
    roleTxt = currentUser.activeTitle || `${currentUser.grade} o'quvchisi`;
  } else if (currentUser.role === "teacher") {
    sub = `${currentUser.subject}`;
    roleTxt = "Fan o'qituvchisi";
  } else if (currentUser.role === "homeroom") {
    sub = `${currentUser.grade} rahbari`;
    roleTxt = "Sinf rahbari";
  } else {
    sub = "Super Admin";
    roleTxt = "Boshqaruv markazi";
  }
  document.getElementById("topUserSub").textContent = sub;
  document.getElementById("topRoleBadge").textContent = roleTxt;
  document.getElementById("topRoleBadge").classList.toggle("legend-badge",roleTxt==="Legend (Afsona)");
  document.getElementById("topAvatarHolder").innerHTML = renderAvatarHTML(currentUser, 36, 14);
}

function markCurrentView(nav) {
  for (const item of nav.querySelectorAll("button")) {
    const selected = (item.dataset.view || item.dataset.mosView) === currentView;
    item.classList.toggle("active", selected);
    if (selected) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }
}

function renderSidebarMenu() {
  const nav = document.getElementById("navMenu");
  const r = currentUser.role;
  const pendingCerts = DB.certificates.filter(c => !c.delivered).length;

  const items = [
    { id: "dashboard", label: "Bosh sahifa", icon: ICONS.home },
    { id: "chats", label: "Chatlar", icon: ICONS.chat },
    { id: "tasks", label: "Vazifalar", icon: ICONS.task, badge: DB.tasks.length || null },
    { id: "tests", label: "Fan testlari", icon: ICONS.test },
    { id: "ai", label: "AI ustoz", icon: ICONS.ai },
    { id: "ranking", label: "Reyting", icon: ICONS.rank }
  ];

  if (r === "student") {
    items.push({ id: "store", label: "Mukofotlar", icon: ICONS.store });
  }
  if (r === "teacher" || r === "homeroom" || r === "admin") {
    items.push({ id: "student_certs", label: "Sertifikatlar", icon: ICONS.cert, badge: pendingCerts || null });
  }
  items.push({ id: "announcements", label: "E’lonlar", icon: ICONS.news });
  items.push({ id: "profile", label: "Profil", icon: ICONS.user });
  if (r === "admin") {
    items.push({ id: "admin", label: "Admin paneli", icon: ICONS.admin, badge: DB.users.length });
  }

  const model = items.map(item => item.id + ":" + (item.badge || 0)).join("|");
  if (nav.dataset.model === model) {
    markCurrentView(nav);
    return;
  }
  nav.dataset.model = model;
  const previousScroll = nav.scrollTop;
  nav.innerHTML = items.map(it => `
    <button data-view="${it.id}" class="nav-item ${currentView === it.id ? 'active' : ''}" ${currentView === it.id ? 'aria-current="page"' : ""} onclick="navigate('${it.id}')">
      <div class="nav-item-left">${it.icon}<span>${it.label}</span></div>
      ${it.badge ? `<span class="nav-pill">${it.badge}</span>` : ''}
    </button>
  `).join("");
  nav.scrollTop = previousScroll;
}

function renderBottomNav() {
  const bnav = document.getElementById("mobileBottomNav");
  if (bnav.dataset.role === currentUser.role) {
    markCurrentView(bnav);
    return;
  }
  bnav.dataset.role = currentUser.role;
  const quick = currentUser.role === "admin"
    ? [
        { id: "dashboard", label: "Asosiy", icon: ICONS.home },
        { id: "admin", label: "Admin", icon: ICONS.admin },
        { id: "chats", label: "Chatlar", icon: ICONS.chat },
        { id: "ranking", label: "Reyting", icon: ICONS.rank },
        { id: "profile", label: "Profil", icon: ICONS.user }
      ]
    : [
        { id: "dashboard", label: "Asosiy", icon: ICONS.home },
        { id: "chats", label: "Chatlar", icon: ICONS.chat },
        { id: "ranking", label: "Reyting", icon: ICONS.rank },
        { id: "tests", label: "Testlar", icon: ICONS.test },
        { id: "profile", label: "Profil", icon: ICONS.user }
      ];
  bnav.innerHTML = quick.map(q => `
    <button data-view="${q.id}" class="bnav-btn ${currentView === q.id ? 'active' : ''}" ${currentView === q.id ? 'aria-current="page"' : ""} onclick="navigate('${q.id}')">
      ${q.icon}
      <span>${q.label}</span>
      <span class="bnav-bar"></span>
    </button>
  `).join("");
}

function resetViewLoader() {
  document.getElementById("viewLoader").hidden = true;
  return ++navigationVersion;
}

function showViewLoader(label) {
  const host = document.getElementById("viewLoader");
  if (!host.firstElementChild) host.append(document.querySelector("#bootLoader .ilm-loader").cloneNode(true));
  host.querySelector(".ilm-loader-message").textContent = label;
  host.hidden = false;
}

async function navigate(viewId, openChat = false) {
  resetViewLoader();
  if (viewId !== "chats" || currentView !== "chats") chatThreadOpen = openChat;
  currentView = viewId;
  glassCloseDrawer();
  renderSidebarMenu();
  renderBottomNav();
  updateTopbar();
  const box = document.getElementById("mainContent");

  // Show the current session immediately. A slow refresh must not hold navigation.
  if(viewId==="chats")refreshPrivacy();
  if(!hasFreshSnapshot() && !busyWrite)refreshInBackground();

  if (currentView !== viewId) return;
  if (viewId === "tests") return renderTests(box);
  const changed = box.dataset.page !== viewId;
  box.dataset.page = viewId;
  if (viewId === "dashboard") renderDashboard(box);
  else if (viewId === "chats") renderChats(box);
  else if (viewId === "tasks") renderTasks(box);
  else if (viewId === "ai") renderAI(box);
  else if (viewId === "ranking") renderRanking(box);
  else if (viewId === "store") renderStore(box);
  else if (viewId === "student_certs") renderStudentCertsForTeacher(box);
  else if (viewId === "announcements") renderAnnouncements(box);
  else if (viewId === "profile") renderProfile(box);
  else if (viewId === "admin") renderAdmin(box);
  finishPage(box, changed);
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function motionEnabled() {
  return document.documentElement.dataset.lessMotion !== "true" && !reducedMotion.matches;
}

function stopPageMotion() {
  if (motionEnabled()) return;
  for (const animation of document.getAnimations?.() || []) {
    if (animation.id === "ilm-reveal" || animation.id === "ilm-tabs") animation.cancel();
  }
}

reducedMotion.addEventListener?.("change", stopPageMotion);

function revealPanel(element) {
  if (!element?.animate) return;
  element.getAnimations().filter(animation => animation.id === "ilm-reveal").forEach(animation => animation.cancel());
  if (!motionEnabled()) return;
  element.animate([
    {opacity: .68, transform: "translateY(6px)"},
    {opacity: 1, transform: "none"}
  ], {id: "ilm-reveal", duration: 200, easing: "cubic-bezier(.2,.7,.2,1)"});
}

function finishPage(box, changed) {
  const label = document.querySelector("#navMenu .nav-item.active .nav-item-left>span:last-child");
  document.getElementById("pageName").textContent = label?.textContent || "IlmNuri";
  if (!changed) return;
  window.scrollTo({top:0, behavior:"instant"});
  revealPanel(box);
}

/* ================= 1. BOSH SAHIFA ================= */
const homeMonths = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

function homeDeadline(value, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return {order:Infinity,label:"Muddat belgilanmagan"};
  const time = Date.parse(value+"T00:00:00Z");
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0,10) !== value) return {order:Infinity,label:"Muddat belgilanmagan"};
  const days = (time-today)/86400000;
  const label = days < 0 ? `${-days} kun kechikkan` : days === 0 ? "Bugun" : days === 1 ? "Ertaga" :
    `${Number(value.slice(8))}-${homeMonths[Number(value.slice(5,7))-1]} ${value.slice(0,4)}`;
  return {order:time,label};
}

async function openDashboardTask(id) {
  await navigate("tasks");
  const task = document.getElementById("home-task-"+id);
  if (!task) return;
  task.scrollIntoView({block:"center", behavior:motionEnabled() ? "smooth" : "instant"});
  task.focus({preventScroll:true});
}

function homeTaskList(items, heading, empty, action) {
  return `<section class="card home-agenda">
    <div class="home-section-head"><h3>${heading} <span>${items.length}</span></h3><button type="button" class="member-name" onclick="navigate('tasks')" aria-label="Barcha vazifalarni ko‘rish">Barchasi</button></div>
    ${items.length ? `<ul>${items.slice(0,3).map(({task,detail})=>`<li>
      <div><strong>${safeText(task.title)}</strong><small>${safeText(task.subject)} · ${safeText(detail)}</small></div>
      <button type="button" class="btn-secondary" data-task="${safeText(task.id)}" onclick="openDashboardTask(this.dataset.task)">${action}</button></li>`).join("")}</ul>` : `<p class="home-empty">${empty}</p>`}
  </section>`;
}

function homeStats(items) {
  return `<dl class="home-stats">${items.map(([label,value,note])=>`<div><dt>${safeText(label)}</dt><dd>${safeText(value)}${note ? `<small>${safeText(note)}</small>` : ""}</dd></div>`).join("")}</dl>`;
}

async function openDashboardForm(view, openForm) {
  const pending = navigate(view);
  const version = navigationVersion;
  await pending;
  if (navigationVersion === version && currentView === view && currentUser) openForm();
}

function renderDashboard(box) {
  const r = currentUser.role;
  const date = new Date();
  const today = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate());
  const weekdays = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
  const displayDate = `${date.getDate()}-${homeMonths[date.getMonth()]}, ${weekdays[date.getDay()]}`;
  const action = (view,label,icon) => `<button type="button" data-view="${view}" class="home-shortcut" onclick="navigate('${view}')">${ICONS[icon]} ${label}</button>`;
  let subtitle, shortcuts, primaryAction, stats, agenda = "", missionsPanel = "";
  if (r === "student") {
    const earned = getTotalEarnedPoints(currentUser);
    const students = rankedStudents(false);
    const rank = students.findIndex(({user})=>user.id===currentUser.id)+1;
    const tasks = DB.tasks.filter(t=>!t.submissions?.some(s=>s.studentId===currentUser.id)).map(task=>{
      const deadline=homeDeadline(task.deadline,today);
      return {task,order:deadline.order,detail:deadline.label};
    }).sort((a,b)=>a.order-b.order);
    subtitle = [currentUser.grade, `${Math.floor(earned/150)+1}-daraja`, `${currentUser.streak||1} kunlik seriya`].filter(Boolean).join(" · ");
    primaryAction = action("tests","Test yechish","test");
    agenda = homeTaskList(tasks,"Vazifalarim","Hozircha topshiriladigan vazifa yo‘q.","Ochish");
    shortcuts = action("announcements","E’lonlar","news") + action("store","Mukofotlar","store") + action("ai","AI ustoz","ai");
    stats = homeStats([["Balans",`${currentUser.points} ball`,`Jami ${earned} ball`],["Reyting",`${rank}-o‘rin`,`${students.length} o‘quvchi orasida`],["Sertifikat",`${Math.min(100,Math.round(currentUser.points/1200*100))}%`,"Maqsad · 1 200 ball"]]);
    missionsPanel = dailyMissionList();
  } else if (r==="teacher" || r==="homeroom") {
    const own=DB.tasks.filter(t=>t.teacherId===currentUser.id);
    const reviews=own.map(task=>({task,count:(task.submissions||[]).filter(x=>x.grade===null).length}))
      .filter(x=>x.count).sort((a,b)=>b.count-a.count).map(x=>({...x,detail:`${x.count} ta ish baholanmagan`}));
    subtitle = r==="teacher" ? `${currentUser.subject || "Fan"} o‘qituvchisi` : `${currentUser.grade || "Sinf"} rahbari`;
    agenda = homeTaskList(reviews,"Tekshirish navbati","Tekshiriladigan ishlar yo‘q.","Tekshirish");
    primaryAction = `<button class="home-shortcut" onclick="openDashboardForm('tasks',openCreateTaskModal)">${ICONS.task} Vazifa berish</button>`;
    shortcuts = `<button class="home-shortcut" onclick="openDashboardForm('tests',openCreateTestModal)">${ICONS.test} Test tuzish</button>${action("student_certs","Sertifikatlar","cert")}${action("announcements","E’lonlar","news")}`;
    stats = homeStats([["Baholanmagan",`${reviews.reduce((n,x)=>n+x.count,0)} ta`],["Topshiriladigan sertifikat",`${DB.certificates.filter(c=>!c.delivered).length} ta`],["Mualliflik testlari",`${(DB.customTests||[]).filter(t=>t.authorId===currentUser.id).length} ta`]]);
  } else {
    const learners = DB.users.filter(u=>u.role==="student").length;
    const teachers = DB.users.filter(u=>["homeroom","teacher"].includes(u.role)).length;
    subtitle = "Ma’muriyat kabineti";
    primaryAction = action("admin","Admin paneli","admin");
    shortcuts = `<button class="home-shortcut" onclick="openDashboardForm('admin',openAdminCreateUserModal)">${ICONS.user} Hisob yaratish</button><button class="home-shortcut" onclick="openDashboardForm('admin',openAdminBroadcastModal)">${ICONS.news} E’lon berish</button>${action("tests","Fan testlari","test")}`;
    stats = homeStats([["Foydalanuvchilar",`${DB.users.length} nafar`,`${learners} o‘quvchi · ${teachers} ustoz`],["Suhbatlar",`${DB.rooms.length} ta`],["Berilgan sertifikat",`${DB.certificates.length} ta`]]);
  }
  const leaders = rankedStudents(true).slice(0,4);
  const latest = DB.announcements[0];
  box.innerHTML = `<div class="overview">
    <header class="welcome">
      <time>${safeText(displayDate)}</time>
      <div class="welcome-person">${renderAvatarHTML(currentUser,46,18)}<div><h1>Salom, ${safeText(currentUser.name)}!</h1>${memberTitle(currentUser)}</div></div>
      <p>${safeText(subtitle)}</p>
      ${primaryAction}
    </header>
    <section class="card progress-card">
      <h3>${r==="student" ? "Natijalarim" : "Ko‘rsatkichlar"}</h3>
      ${stats}
    </section>
    <nav class="home-shortcuts" aria-label="Tezkor o‘tish">${shortcuts}</nav>
    <div class="overview-main">
      ${agenda}${missionsPanel}
      <section class="card latest-news">
        <div class="home-section-head"><h3>So‘nggi e’lon</h3>
          <button type="button" class="member-name" aria-label="Barcha e’lonlarni ko‘rish" onclick="navigate('announcements')">Barchasi</button>
        </div>
        ${latest ? `<h4>${safeText(latest.title)}</h4><p class="news-excerpt">${safeText(latest.body)}</p>
          <small>${memberLink(latest.authorId,latest.author)} · ${safeText(latest.date)}</small>` : '<p class="home-empty">Hozircha e’lon yo‘q.</p>'}
      </section>
    </div>
    <section class="card weekly-leaders">
      <div class="home-section-head">
        <h3>Haftalik reyting</h3>
        <button type="button" class="member-name" aria-label="Haftalik reytingni to‘liq ko‘rish" onclick="rankingTab='weekly';navigate('ranking')">Barchasi</button>
      </div>
      ${leaders.length ? `<ol>${leaders.map(({user,score},index)=>`
        <li><span class="place">${index+1}</span>${renderAvatarHTML(user,36,14)}
          <div>${memberLink(user.id,user.name,false)}<small>${safeText(user.grade)}</small></div>
          <strong>${safeText(score)} ball</strong>
        </li>`).join("")}</ol>` : '<p class="home-empty">Reytingda hozircha o‘quvchilar yo‘q.</p>'}
    </section>
  </div>`;

}


/* ================= 2. CHATLAR VA KANALLAR ================= */
function visibleChatRooms() {
  return DB.rooms.filter(room => currentUser.role === "admin" || room.is_public || room.creatorId===currentUser.id || room.members?.includes(currentUser.id));
}

function lastChatActivity(room) {
  return Date.parse(DB.messages[room.id]?.at(-1)?.createdAt || "") || 0;
}

function chatListVersion() {
  return JSON.stringify(visibleChatRooms().map(room => {
    const messages = DB.messages[room.id] || [];
    return [room.id, room.name, room.pinned, messages.length, messages.at(-1)?.id];
  }));
}

function chatDraftKey(roomId) {
  return "ilmnuri.chatDraft." + JSON.stringify([currentUser.id,roomId]);
}

function readChatDraft(roomId) {
  try { return localStorage.getItem(chatDraftKey(roomId)) || ""; }
  catch { return ""; }
}

function updateChatDraft(input) {
  const value = input.value;
  try {
    const key = chatDraftKey(input.dataset.room);
    if (value) localStorage.setItem(key,value);
    else localStorage.removeItem(key);
  } catch { /* The composer stays usable when local storage is unavailable. */ }
  input.form.querySelector(".ilm-send").disabled = !value.trim();
  const row = input.closest(".ilm-chat").querySelector(".ilm-room.selected");
  if (row) {
    const preview = row.querySelector("[data-draft-preview]");
    preview.hidden = !value.trim();
    preview.lastElementChild.textContent = value.trim();
    row.querySelector("[data-last-preview]").hidden = !preview.hidden;
  }
}

function chatRoomType(room) {
  if (room.type === "direct" || room.type === "channel") return room.type;
  return "group";
}

function filterChatList(control) {
  const sidebar = control.closest(".chat-sidebar");
  const input = sidebar.querySelector("#chatRoomSearch");
  const query = input.value.trim().toLocaleLowerCase("uz");
  const activeFilter = control.dataset.filter || sidebar.dataset.filter;
  sidebar.dataset.filter = activeFilter;
  sidebar.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
  });
  let matches = 0;
  sidebar.querySelectorAll(".ilm-room").forEach(button => {
    const inCategory = activeFilter === "all" || button.dataset.kind === activeFilter;
    button.hidden = !inCategory || !button.dataset.search.includes(query);
    if (!button.hidden) matches++;
  });
  const empty = sidebar.querySelector(".ilm-no-matches");
  empty.hidden = matches > 0;
  empty.textContent = query ? "Qidiruvga mos suhbat topilmadi." :
    activeFilter === "all" ? "Hozircha suhbat yo‘q." : "Bu bo‘limda hozircha suhbat yo‘q.";
  if (control.dataset.filter) sidebar.querySelector(".chat-list").scrollTop = 0;
}

function revealCreatedChat(type) {
  const sidebar = document.querySelector(".ilm-chat .chat-sidebar");
  if (!sidebar) return;
  sidebar.querySelector("#chatRoomSearch").value = "";
  if (sidebar.dataset.filter !== "all") sidebar.dataset.filter = type;
}

function openChatCreateMenu() {
  openModal(`<section class="ilm-new-chat" role="dialog" aria-modal="true" aria-labelledby="newChatHeading">
    <h3 id="newChatHeading">Yangi suhbat</h3>
    <button type="button" onclick="openDirectChatModal()">${ICONS.user}<span>Shaxsiy chat</span></button>
    ${mayCreateGroup()?`<button type="button" onclick="openChatSpaceEditor('group')">${ICONS.chat}<span>Guruh yaratish</span></button>`:""}
    ${["teacher","homeroom","admin"].includes(currentUser.role)?`<button type="button" onclick="openChatSpaceEditor('channel')">${ICONS.news}<span>Kanal yaratish</span></button>`:""}
    <button type="button" class="btn-secondary" onclick="closeModal();document.querySelector('.ilm-chat-fab')?.focus()">Bekor qilish</button>
  </section>`);
  document.querySelector(".ilm-new-chat button").focus();
}

function renderChats(box, incremental = false) {
  const rooms = visibleChatRooms().sort((a,b) => lastChatActivity(b) - lastChatActivity(a));
  const activeRoom = rooms.find(r => r.id === activeRoomId) || rooms[0];
  const restriction=activeRoom?.type==="direct"?chatRestriction(activeRoom.id):"";
  const blockedDirect=!!restriction;
  const canPost=activeRoom && !blockedDirect && (activeRoom.type!=="channel" || activeRoom.creatorId===currentUser.id || currentUser.role==="admin");
  if (activeRoom && activeRoom.id !== activeRoomId) { activeRoomId = activeRoom.id; replyTarget = null; }
  const msgs = activeRoom ? DB.messages[activeRoomId] || [] : [];
  const oldInput = box.querySelector("#chatInput");
  const sameRoom = box.querySelector(".chat-layout")?.dataset.room === activeRoomId;
  const draft = sameRoom && oldInput ? oldInput.value : readChatDraft(activeRoomId);
  const previousList = sameRoom && box.querySelector("#chatMsgList");
  const readingHistory = previousList?.clientHeight > 0 && previousList.scrollHeight - previousList.clientHeight - previousList.scrollTop > 60;
  const scrollTop = readingHistory ? previousList.scrollTop : null;
  const filters = [["all","Barchasi"],["direct","Shaxsiy"],["group","Guruhlar"],["channel","Kanallar"]];
  const counts = {all:rooms.length, direct:0, group:0, channel:0};
  for (const room of rooms) counts[chatRoomType(room)]++;
  const oldSidebar = box.querySelector(".chat-sidebar");
  const activeFilter = oldSidebar?.dataset.filter || "all";
  const focusedFilter = oldSidebar?.contains(document.activeElement) ? document.activeElement.dataset.filter : null;
  const filterScroll = oldSidebar?.querySelector(".ilm-chat-filters")?.scrollLeft || 0;
  const oldSearch = box.querySelector("#chatRoomSearch");
  const query = oldSearch?.value || "";
  const searching = oldSearch && oldSearch === document.activeElement;
  const sideScroll = box.querySelector(".chat-list")?.scrollTop || 0;
  const typing = sameRoom && !!oldInput && document.activeElement === oldInput;
  const peer = room => room.type === "direct" && room.members?.includes(currentUser.id)
    ? DB.users.find(u => u.id === room.members.find(id => id !== currentUser.id)) : null;
  const kind = room => room.type === "channel" ? "Kanal" : room.type === "direct" ? "Shaxsiy suhbat" : "Guruh";
  const contact = activeRoom && peer(activeRoom);
  const markup = `
    <section data-room="${safeText(activeRoomId)}" class="chat-layout ilm-chat ${chatThreadOpen && activeRoom ? "thread-open" : ""}">
      <aside class="chat-sidebar" data-filter="${activeFilter}">
        <header class="ilm-chat-title" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2>Chatlar</h2><button type="button" onclick="openChatSettings()" aria-label="Chat sozlamalari" title="Chat sozlamalari" style="display:grid;place-items:center;width:38px;height:38px;border:0;background:transparent;color:var(--muted);cursor:pointer;border-radius:10px"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2.1 2.1m9.8 9.8L19 19M19 5l-2.1 2.1m-9.8 9.8L5 19"/><circle cx="12" cy="12" r="8"/></svg></button></header>
        <label class="ilm-room-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          <input id="chatRoomSearch" class="ilm-chat-search" type="search" aria-label="Chatlarni qidirish" placeholder="Chat yoki @username" oninput="filterChatList(this);lookupGroup(this,document.getElementById('groupMatch'))"></label><div id="groupMatch" class="group-match" aria-live="polite"></div>
        <div class="ilm-chat-filters" role="group" aria-label="Chat turi">${filters.map(([key,label]) => 
          `<button type="button" data-filter="${key}" aria-pressed="${key===activeFilter}" onclick="filterChatList(this)">${label}${counts[key] ? ` <span>${counts[key]}</span>` : ""}</button>`).join("")}</div>
        <div class="chat-list">
          ${rooms.map(r => {
            const person = peer(r), name = person?.name || r.name;
            const last = (DB.messages[r.id] || []).at(-1);
            const roomDraft = readChatDraft(r.id).trim();
            return `<button type="button" data-kind="${chatRoomType(r)}" data-search="${safeText(String(name || "").toLocaleLowerCase("uz"))}" class="ilm-room ${r.id===activeRoomId ? "selected" : ""}" data-id="${safeText(r.id)}" onclick="selectRoom(this.dataset.id)">
              ${person ? `<span style="position:relative;display:inline-flex">${renderAvatarHTML(person,42,16,false)}${chatPresenceLabel(person.id)?'<span style="position:absolute;bottom:0;right:0;width:11px;height:11px;background:#22c55e;border:2px solid white;border-radius:50%"></span>':""}</span>` : chatRoomAvatar(r,name)}
              <span class="ilm-room-copy"><strong>${safeText(name)}</strong>${memberTitle(person)}<small><span data-draft-preview ${roomDraft ? "" : "hidden"}><b class="ilm-draft-label">Qoralama</b> · <span>${safeText(roomDraft)}</span></span><span data-last-preview ${roomDraft ? "hidden" : ""}>${safeText(last?.text || kind(r))}</span></small></span>
              <span style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><time>${safeText(last?.time)}</time>${chatUnreadCount(r.id)>0?`<span aria-label="${chatUnreadCount(r.id)} ta o‘qilmagan xabar" style="background:#2563eb;color:white;border-radius:999px;min-width:21px;height:21px;padding:0 5px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${chatUnreadCount(r.id)>99?"99+":chatUnreadCount(r.id)}</span>`:""}</span></button>`;
          }).join("")}
          <p class="ilm-no-matches" role="status" hidden></p>
        </div>
        <button type="button" class="ilm-chat-fab" aria-label="Yangi suhbat ochish" title="Yangi suhbat ochish" aria-haspopup="dialog" onclick="openChatCreateMenu()"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button>
      </aside>
      <div class="chat-main">
        ${activeRoom ? `
          <header class="chat-header">
            <button type="button" class="ilm-chat-back" aria-label="Suhbatlar ro‘yxatiga qaytish" onclick="backToChatList()">‹</button>
            <div class="ilm-thread-title"><strong>${contact ? memberLink(contact.id,contact.name) : safeText(activeRoom.name)}</strong>
              <small>${kind(activeRoom)}${contact ? (chatBlocks.includes(contact.id) ? " · Bloklangan" : safeText(chatPresenceLabel(contact.id))) : ""}${activeRoom.type==="direct" ? "" : " · "+(activeRoom.id===generalId ? DB.users.length : activeRoom.members?.length || 0)+" a’zo"}${activeRoom.desc && activeRoom.desc !== kind(activeRoom) ? " · "+safeText(activeRoom.desc) : ""}</small></div>
            <details class="ilm-chat-menu"><summary aria-label="Suhbat amallari">⋮</summary><div>
              ${canManageSpace(activeRoom.type) && activeRoom.creatorId===currentUser.id && !activeRoom.is_public ? `<button data-id="${safeText(activeRoom.id)}" onclick="openChatSpaceEditor('${activeRoom.type}',this.dataset.id)">Profilni tahrirlash</button><button data-id="${safeText(activeRoom.id)}" onclick="groupEditor(this.dataset.id)">A’zolar va so‘rovlar</button>`:""}<button data-id="${safeText(activeRoom.id)}" onclick="viewRoomMembers(this.dataset.id)">A’zolar</button>${canPost ? '<button onclick="openPollModal()">So‘rovnoma</button>' : ""}${contact ? `<button type="button" data-id="${safeText(contact.id)}" onclick="setChatBlock(this.dataset.id,${!chatBlocks.includes(contact.id)})">${chatBlocks.includes(contact.id)?"Blokdan chiqarish":"Bloklash"}</button>`:""}
            </div></details>
          </header>
          ${activeRoom.pinned ? `
            <div class="ilm-pinned">
              <strong>Mahkamlangan xabar</strong> ${safeText(activeRoom.pinned)}
            </div>
          ` : ''}

          <div id="chatMsgList" class="chat-messages">
            ${msgs.map(m => {
              const ajoyibUsers = (m.reactedBy && Array.isArray(m.reactedBy["Ajoyib"])) ? m.reactedBy["Ajoyib"] : [];
              const foydaliUsers = (m.reactedBy && Array.isArray(m.reactedBy["Foydali"])) ? m.reactedBy["Foydali"] : [];
              const hasAjoyib = ajoyibUsers.includes(currentUser.id);
              const hasFoydali = foydaliUsers.includes(currentUser.id);
              const ajoyibCount = m.reactedBy ? ajoyibUsers.length : (m.reactions?.["Ajoyib"] || 0);
              const foydaliCount = m.reactedBy ? foydaliUsers.length : (m.reactions?.["Foydali"] || 0);

              return `
              <div data-message-id="${safeText(m.id)}" class="msg-bubble ${m.senderId === currentUser.id ? 'mine' : ''}">
                <div class="msg-meta">
                  <span>${memberLink(m.senderId,m.senderName)}</span>
                  ${m.senderId !== currentUser.id ? `<span style="color:var(--muted);font-weight:500;">${safeText(m.time)}</span>` : ""}
                </div>
                ${m.replyTo ? `<div style="font-size:11.5px;background:rgba(37,99,235,0.05);padding:4px 9px;border-left:2.5px solid var(--primary);margin-bottom:6px;border-radius:6px;color:var(--muted);">Javob: ${safeText(m.replyTo)}</div>` : ''}
                ${m.mediaType === 'image' ? `<img data-msg-media="${safeText(m.id)}" style="max-width:220px;border-radius:10px;margin-bottom:6px;display:block;" />` : ''}
                ${m.mediaType === 'audio' ? `<audio controls data-msg-media="${safeText(m.id)}" style="max-width:220px;margin-bottom:6px;display:block;"></audio>` : ''}
                ${m.mediaType === 'video' ? `<video controls data-msg-media="${safeText(m.id)}" style="max-width:220px;border-radius:10px;margin-bottom:6px;display:block;"></video>` : ''}
                <div class="ilm-chat-text" style="${chatPrivacy.compact_messages?"font-size:.82rem;line-height:1.25":""}">${chatMentionText(m.text)}</div>
                <details class="ilm-msg-options"><summary>Xabar amallari</summary><div class="msg-actions">
                  <button class="react-btn ${hasAjoyib ? 'reacted' : ''}" onclick="reactMsg('${m.id}', 'Ajoyib')">Ajoyib (${ajoyibCount})</button>
                  <button class="react-btn ${hasFoydali ? 'reacted' : ''}" onclick="reactMsg('${m.id}', 'Foydali')">Foydali (${foydaliCount})</button>
                  <button class="react-btn" data-text="${safeText(m.text)}" onclick="setReply(this.dataset.text)">Javob</button>
                  ${(activeRoom.creatorId===currentUser.id || currentUser.role==="admin") ? `<button class="react-btn" data-text="${safeText(m.text)}" onclick="pinMsg(this.dataset.text)">Mahkamlash</button>` : ""}
                  ${(m.senderId === currentUser.id || currentUser.role === 'admin') ? `<button class="react-btn" style="color:#E11D48;" onclick="deleteMsg('${m.id}')">Hamma uchun o‘chirish</button>` : ''}
                </div></details>
                ${m.senderId === currentUser.id ? `<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:3px;color:#fff;font-size:11px;line-height:16px;white-space:nowrap"><span>${safeText(m.time)}</span>${chatReceipt(m,activeRoomId)}</div>` : ""}
              </div>
            `;
            }).join("") || '<p class="ilm-chat-empty">Hozircha xabar yo‘q.</p>'}
          </div>

          <div id="replyBar" class="hidden" style="background:#F8FAFC;padding:6px 14px;font-size:12px;display:flex;justify-content:space-between;border-top:1px solid var(--border);">
            <span id="replyText" style="color:var(--muted);"></span>
            <button onclick="clearReply()" style="background:none;font-weight:700;color:var(--muted);">✕</button>
          </div>

          ${canPost ? `<form class="chat-input-bar" onsubmit="sendMessage(event)">
            <details class="ilm-chat-menu ilm-attach"><summary aria-label="Fayl biriktirish">＋</summary><div>
              ${[["image","Rasm"],["audio","Audio"],["video","Video"]].map(([type,label])=>`<label>${label}<input type="file" aria-label="${label}" accept="${type}/*" onchange="sendMediaFile(event,'${type}')"></label>`).join("")}
            </div></details>
            <input type="text" id="chatInput" oninput="updateChatDraft(this)" data-room="${safeText(activeRoomId)}" aria-label="Xabar matni" placeholder="Xabar yozing…" />
            <button type="submit" class="ilm-send" aria-label="Xabarni yuborish">➤</button>
          </form>` : `<div class="ilm-chat-restriction" style="text-align:center;padding:17px;background:var(--surface);border-top:1px solid var(--border);color:var(--muted);font-weight:600">${safeText(restriction||"Bu kanalga faqat mas’ullar xabar joylaydi.")}</div>`}
        ` : ''}
      </div>
    </section>
  `;
  if (incremental && sameRoom && previousList && box.querySelector(".chat-layout")) {
    const template = document.createElement("template");
    template.innerHTML = markup;
    const next = template.content;
    const nextList = next.querySelector("#chatMsgList");
    if (nextList && !!next.querySelector("#chatInput") === !!oldInput) {
      const existing = new Map([...previousList.children].map(n => [n.dataset.messageId || "", n]));
      let cursor = previousList.firstElementChild;
      for (const fresh of [...nextList.children]) {
        const key = fresh.dataset.messageId || "";
        const old = existing.get(key);
        existing.delete(key);
        // Keep unchanged media, open menus, and message nodes alive.
        const comparable = n => {
          const copy = n.cloneNode(true);
          copy.querySelectorAll("[data-msg-media]").forEach(el => el.removeAttribute("src"));
          copy.querySelectorAll("details").forEach(el => el.removeAttribute("open"));
          return copy.outerHTML;
        };
        const node = old && (old.isEqualNode(fresh) ||
          (old.querySelector("[data-msg-media],details[open]") && comparable(old)===comparable(fresh))) ? old : fresh;
        if (old && old !== node) {
          if (cursor === old) cursor = old.nextElementSibling;
          old.remove();
        }
        if (node !== cursor) previousList.insertBefore(node, cursor);
        cursor = node.nextElementSibling;
      }
      for (const stale of existing.values()) stale.remove();
      const oldRooms = box.querySelector(".chat-list");
      const newRooms = next.querySelector(".chat-list");
      if (oldRooms && newRooms) {
        const oldButtons = [...oldRooms.querySelectorAll(".ilm-room")];
        const newButtons = [...newRooms.querySelectorAll(".ilm-room")];
        const signature = nodes => nodes.map(n => n.outerHTML).join("\n");
        if (signature(oldButtons) !== signature(newButtons)) {
          oldRooms.replaceChildren(...newRooms.children);
          filterChatList(oldSearch);
          oldRooms.scrollTop = sideScroll;
        }
      }
      const filtersNow = box.querySelector(".ilm-chat-filters");
      const filtersNext = next.querySelector(".ilm-chat-filters");
      if (filtersNow && filtersNext && filtersNow.innerHTML !== filtersNext.innerHTML) filtersNow.innerHTML = filtersNext.innerHTML;
      for (const selector of [".chat-header", ".ilm-pinned"]) {
        const old = box.querySelector(selector), fresh = next.querySelector(selector);
        if (old && fresh && (old.textContent !== fresh.textContent || old.querySelector(".member-identity")?.outerHTML !== fresh.querySelector(".member-identity")?.outerHTML)) old.replaceWith(fresh);
        else if (old && !fresh) old.remove();
        else if (!old && fresh) previousList.before(fresh);
      }
      const oldRestriction=box.querySelector(".ilm-chat-restriction"),newRestriction=next.querySelector(".ilm-chat-restriction");
      if(oldRestriction&&newRestriction)oldRestriction.textContent=newRestriction.textContent;
      previousList.scrollTop = readingHistory ? scrollTop : previousList.scrollHeight;
      hydrateMedia();
      scheduleChatRead();
      return;
    }
  }
  box.innerHTML = markup;
  const input = box.querySelector("#chatInput");
  if (input) {
    input.value = draft;
    input.form.querySelector(".ilm-send").disabled = !draft.trim();
    if (typing) {
      input.focus({preventScroll:true});
      input.setSelectionRange(oldInput.selectionStart,oldInput.selectionEnd);
    }
    if (replyTarget) setReply(replyTarget);
  }
  const search = box.querySelector("#chatRoomSearch");
  search.value = query;
  if(query)lookupGroup(search,box.querySelector("#groupMatch"));
  filterChatList(search);
  const filterBar = box.querySelector(".ilm-chat-filters");
  filterBar.scrollLeft = filterScroll;
  if (focusedFilter) filterBar.querySelector(`[data-filter="${focusedFilter}"]`)?.focus({preventScroll:true});
  if (searching && search.getClientRects().length) search.focus({preventScroll:true});
  box.querySelector(".chat-list").scrollTop = sideScroll;
  const list = document.getElementById("chatMsgList");
  if (list) list.scrollTop = scrollTop ?? list.scrollHeight;
  hydrateMedia();
  scheduleChatRead();
}

function selectRoom(id) {
  const changed = !chatThreadOpen || id !== activeRoomId;
  if (id !== activeRoomId) replyTarget = null;
  chatThreadOpen = true;
  activeRoomId = id;
  const box = document.getElementById("mainContent");
  renderChats(box);
  if (changed) revealPanel(box.querySelector(".chat-main"));
}

function backToChatList() {
  chatThreadOpen = false;
  const box = document.getElementById("mainContent");
  renderChats(box);
  revealPanel(box.querySelector(".chat-sidebar"));
}




function setReply(txt) {
  replyTarget = txt;
  document.getElementById("replyBar").classList.remove("hidden");
  document.getElementById("replyText").textContent = "Javob: " + txt;
}
function clearReply() {
  replyTarget = null;
  document.getElementById("replyBar").classList.add("hidden");
}

function openCreateRoomModal(type = "group") {
  openModal(`
    <h3 style="margin-bottom:14px;color:var(--text);">Yangi kanal</h3>
    <div class="form-group"><label>Nomi</label><input id="newRoomName" placeholder="Masalan: 9-sinf Fizika klubi" /></div>
    <div class="form-group"><label>Turi</label>
      <select id="newRoomType">
        
        ${currentUser.role!=="student" ? '<option value="channel" '+(type==="channel"?"selected":"")+'>Kanal</option>' : ""}
      </select>
    </div>
    <div class="form-group"><label>Tavsif</label><input id="newRoomDesc" placeholder="Guruh haqida qisqacha" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="createRoom()">Yaratish</button>
    </div>
  `);
}


function openDirectChatModal() {
  const others = DB.users.filter(u => u.id !== currentUser.id);
  openModal(`
    <h3 style="margin-bottom:6px;color:var(--text);">Shaxsiy Chat Boshlash</h3>
    <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Sinfdoshlar yoki o'qituvchilar bilan 1-ga-1 muloqot</p>
    ${others.length === 0 ? '<p style="font-size:13px;">Hozircha boshqa foydalanuvchilar ro\'yxatdan o\'tmagan.</p>' : others.map(u => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-soft);">
        <div style="display:flex;align-items:center;gap:10px;">
          ${renderAvatarHTML(u, 34, 13)}
          <div><strong style="font-size:13.5px;">${memberLink(u.id, u.name,false)}</strong> <span class="badge">${safeText(u.role === 'student' ? u.grade : u.subject || u.role)}</span></div>
        </div>
        <button class="btn-primary" style="width:auto;margin:0;padding:7px 14px;font-size:12px;" onclick="startDirectChat('${u.id}')">Yozish</button>
      </div>
    `).join("")}
    <div style="margin-top:14px;text-align:right;"><button class="btn-secondary" onclick="closeModal()">Yopish</button></div>
  `);
}


function viewRoomMembers(roomId) {
  const room = DB.rooms.find(r => r.id === roomId);
  const members = room.id === generalId ? DB.users : DB.users.filter(u => room.members.includes(u.id));
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">${safeText(room.name)} (${members.length} a'zo)</h3>
    ${members.map(m => `
      <div style="padding:9px 0;border-bottom:1px solid var(--border-soft);display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${renderAvatarHTML(m, 32, 13)}
          <strong style="font-size:13.5px;">${memberLink(m.id, m.name,false)}</strong>
        </div>
        <span class="badge">${safeText(m.role === 'student' ? m.grade : m.subject || m.role)}</span>
      </div>
    `).join("")}
    <div style="margin-top:14px;text-align:right;"><button class="btn-secondary" onclick="closeModal()">Yopish</button></div>
  `);
}

function openPollModal() {
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">So'rovnoma Yaratish</h3>
    <div class="form-group"><label>Savol matni</label><input id="pollQ" placeholder="Masalan: Ertaga qo'shimcha dars soat nechada bo'lsin?" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="postPoll()">Yuborish</button>
    </div>
  `);
}


/* ================= 3. VAZIFALAR ================= */
function renderTasks(box) {
  const canCreate = currentUser.role === "teacher" || currentUser.role === "homeroom" || currentUser.role === "admin";
  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.task} Vazifalar</h2>
        <p class="page-sub" style="margin:0;">${canCreate ? "Topshiriqlar va topshirilgan ishlar" : "Topshiriq sharti, muddati va natijasi"}</p>
      </div>
      ${canCreate ? `<button class="btn-primary" style="width:auto;margin:0;" onclick="openCreateTaskModal()">+ Vazifa Berish</button>` : ''}
    </header>

    ${DB.tasks.length === 0 ? `<div class="card"><p style="color:var(--muted);font-size:13.5px;">Hozircha faol vazifalar mavjud emas.</p></div>` : DB.tasks.map(t => {
      const mySub = t.submissions.find(s => s.studentId === currentUser.id);
      return `
        <article class="card ilm-task" id="home-task-${safeText(t.id)}" tabindex="-1" aria-label="${safeText(t.title)}">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="badge badge-blue">${safeText(t.subject)}</span>
              ${t.maxPoints != null ? `<span class="badge badge-gold">${safeText(t.maxPoints)} ballgacha</span>` : ""}
              <h3 style="margin-top:8px;color:var(--text);font-size:16px;">${safeText(t.title)}</h3>
            </div>
            <div style="font-size:12px;color:var(--muted);">
              <div><strong>Ustoz:</strong> ${memberLink(t.teacherId,t.teacherName)}</div>
              <div>${t.deadline ? "Muddat: "+safeText(t.deadline) : "Muddat belgilanmagan"}</div>
            </div>
          </div>
          <p class="ilm-body-copy">${safeText(t.desc)}</p>
          <strong>${safeText(t.grade||"Barcha sinflar")}</strong>
          ${canManageTask(t)?`<div class="manager-actions">
            <button class="btn-secondary" onclick="taskReport('${t.id}')">Hisobot</button>
            <button class="btn-secondary" onclick="openCreateTaskModal('${t.id}')">Tahrirlash</button>
            <button class="btn-secondary" onclick="openCreateTaskModal('${t.id}',true)">Nusxa olish</button>
          </div>`:""}

          ${currentUser.role === "student" ? `
            ${mySub ? `
              <div class="ilm-submission">
                <strong>Yuborilgan javob:</strong> ${safeText(mySub.answer)}<br/>
                <strong>Natija:</strong> ${mySub.grade !== null ? `+${mySub.grade} ball berildi` : "Ustoz tekshirmoqda..."}
              </div>
            ` : `
              <div class="ilm-task-submit">
                <input data-task-draft="${t.id}" id="ans_${t.id}" placeholder="Javobingizni yozing..." aria-label="Vazifaga javob" />
                <button class="btn-primary" style="width:auto;margin:0;" onclick="submitTask('${t.id}')">Topshirish</button>
              </div><small aria-live="polite" class="draft-status"></small>
            `}
          ` : !canManageTask(t) ? "" : `
            <div style="margin-top:12px;border-top:1px solid var(--border-soft);padding-top:10px;">
              <strong style="font-size:12.5px;color:var(--muted);">Topshirilgan ishlar (${t.submissions.length}):</strong>
              ${t.submissions.map(s => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-soft);gap:8px;flex-wrap:wrap;">
                  <div style="font-size:13px;"><strong>${memberLink(s.studentId,s.studentName)}:</strong> ${safeText(s.answer)}</div>
                  ${s.grade !== null ? `<span class="badge badge-green">${s.grade} ball</span>` : `
                    <div style="display:flex;gap:6px;align-items:center;">
                      <input type="number" id="grd_${t.id}_${s.studentId}" min="0" max="${t.maxPoints}" placeholder="0-${t.maxPoints}" style="width:85px;padding:7px;" />
                      <button class="btn-primary" style="width:auto;margin:0;padding:7px 12px;" onclick="gradeTask('${t.id}', '${s.studentId}')">Baholash</button>
                    </div>
                  `}
                </div>
              `).join("")}
            </div>
          `}
        </article>
      `;
    }).join("")}
  `;
  for (const input of box.querySelectorAll("[data-task-draft]")) {
    const key = taskDraftKey(input.dataset.taskDraft);
    const status = input.parentElement.nextElementSibling;
    try {
      input.value = localStorage.getItem(key) || "";
      if (input.value) status.textContent = "Qoralama tiklandi.";
    } catch {
      status.textContent = "Brauzer qoralamani saqlay olmayapti.";
    }
    input.addEventListener("input", () => {
      try {
        if (input.value) localStorage.setItem(key, input.value);
        else localStorage.removeItem(key);
        status.textContent = input.value ? "Qoralama shu qurilmada saqlandi." : "";
      } catch {
        status.textContent = "Qoralama saqlanmadi.";
      }
    });
  }
}

function taskDraftKey(taskId) {
  return "mos_task_draft:" + JSON.stringify([currentUser.id, taskId]);
}

function canManageTask(t) {
  return currentUser.role==="admin" || (["teacher","homeroom"].includes(currentUser.role) && t.teacherId===currentUser.id);
}

function taskReport(id) {
  const t=DB.tasks.find(x=>x.id===id);
  if (!t || !canManageTask(t)) return;
  const rows=DB.users.filter(u=>u.role==="student" && !u.banned && (!t.grade || u.grade===t.grade)).map(u=>{
    const s=t.submissions.find(a=>a.studentId===u.id);
    return {u,status:!s?"Topshirmagan":s.grade==null?"Tekshirilmagan":"Baholangan",score:s?.grade};
  });
  openModal(`<div class="manager"><header><h2>Vazifa hisoboti</h2><button aria-label="Yopish" onclick="closeModal()">×</button></header>
    <strong>${safeText(t.title)}</strong>
    <label>Sinf<select id="reportClass"><option value="">Barcha sinflar</option>${CLASSES.map(g=>`<option>${g}</option>`).join("")}</select></label>
    <label>Holat<select id="reportStatus"><option value="">Barcha holatlar</option><option>Topshirmagan</option><option>Tekshirilmagan</option><option>Baholangan</option></select></label>
    <div id="reportRows" aria-live="polite"></div></div>`);
  const grade=document.getElementById("reportClass"), status=document.getElementById("reportStatus");
  grade.value=t.grade||"";
  grade.disabled=!!t.grade;
  function show(){
    const result=rows.filter(r=>(!grade.value||r.u.grade===grade.value)&&(!status.value||r.status===status.value));
    document.getElementById("reportRows").innerHTML=`<p>${result.length} nafar o‘quvchi</p>`+result.map(({u,status,score})=>
      `<div class="award-record"><div>${memberLink(u.id,u.name)}<small>${safeText(u.grade)}</small></div><span>${score==null?status:score+" / "+t.maxPoints+" ball"}</span></div>`).join("");
  }
  grade.onchange=status.onchange=show;
  show();
}

function openCreateTaskModal(id="",copy=false) {
  const t=DB.tasks.find(x=>x.id===id);
  if (!["teacher","homeroom","admin"].includes(currentUser.role) || (id && (!t || !canManageTask(t)))) return;
  const editing=t&&!copy;
  const subj=t?.subject||currentUser.subject||SUBJECTS[0];
  const grade=t?.grade??(currentUser.role==="homeroom"?currentUser.grade:"");
  const due=new Date(Date.now()+7*86400000+5*3600000).toISOString().slice(0,10);
  openModal(`<form class="manager" id="taskEditor">
    <header><h2>${editing?"Vazifani tahrirlash":copy?"Vazifa nusxasi":"Yangi vazifa"}</h2><button type="button" aria-label="Yopish" onclick="closeModal()">×</button></header>
    <label>Fan<select id="taskSubj" ${editing||currentUser.role==="teacher"?"disabled":""}>${[...new Set([...SUBJECTS,subj])].map(s=>`<option ${s===subj?"selected":""}>${safeText(s)}</option>`).join("")}</select></label>
    <label>Sinf<select id="taskGrade" ${editing?"disabled":""}><option value="">Barcha sinflar</option>${CLASSES.map(g=>`<option ${g===grade?"selected":""}>${g}</option>`).join("")}</select></label>
    <label>Sarlavha<input required id="taskTitle" value="${safeText(t?.title||"")}"></label>
    <label>Vazifa sharti<textarea required id="taskDesc" rows="4">${safeText(t?.desc||"")}</textarea></label>
    <label>Maksimal ball<input required type="number" min="1" max="60" id="taskMax" value="${t?.maxPoints??10}" ${editing?"disabled":""}></label>
    <label>Muddat<input type="date" id="taskDate" value="${editing?t.deadline||"":due}"></label>
    <button class="btn-primary">Saqlash</button></form>`);
  document.getElementById("taskEditor").onsubmit=async e=>{
    e.preventDefault();
    const button=e.submitter||e.target.querySelector(".btn-primary");
    button.disabled=true;
    try {await createTask(editing?id:"");} finally {button.disabled=false;}
  };
}
/* ================= 4. FAN TESTLARI (5–10 BALL) ================= */
let filterTestGrade = "9-sinf";
let filterTestSubj = "Matematika";

function paintTests(box) {
  const canCreate = ["teacher","homeroom","admin"].includes(currentUser.role);
  const tests = getAllTests().filter(t => (!t.grade || t.grade === filterTestGrade) && t.subject === filterTestSubj);
  const solved = currentUser.solvedTests || [];
  const options = (items,selected) => items.map(item => `<option ${item === selected ? "selected" : ""}>${safeText(item)}</option>`).join("");
  box.innerHTML = `<section class="ilm-tests">
    <header class="ilm-test-head"><div><h2>Fan testlari</h2><p>Har bir to‘g‘ri javob uchun murakkabligiga qarab 5–10 ball</p></div>
      ${canCreate ? '<button class="ilm-gold" onclick="openCreateTestModal()">+ Test tuzish</button>' : ""}</header>
    <div class="ilm-filters">
      <label>Sinf<select onchange="filterTestGrade=this.value;renderTests(document.getElementById('mainContent'))">${options(canCreate?CLASSES:[currentUser.grade||filterTestGrade],filterTestGrade)}</select></label>
      <label>Fan<select onchange="filterTestSubj=this.value;renderTests(document.getElementById('mainContent'))">${options(SUBJECTS,filterTestSubj)}</select></label>
    </div>
    <div class="ilm-list-heading"><h3>${safeText(filterTestSubj)}</h3><span>${tests.length} ta test${canCreate ? "" : ` · ${tests.filter(t=>solved.includes(t.id)).length} ta yechilgan`}</span></div>
    ${tests.map(t=>{
      const done=solved.includes(t.id), misses=currentUser.testMistakes?.[t.id]?.length || 0;
      return `<article class="ilm-test-row"><div><h4>${safeText(t.title)}</h4>
        <p>${t.questions.length} ta savol · ${testPoints(t.questions)} ballgacha</p>
        ${t.authorName ? `<p>Ustoz · ${memberLink(t.authorId,t.authorName)}</p>` : ""}</div>
        ${canCreate ? "" : done && !misses ? '<span class="ilm-done">✓ Yechilgan</span>' :
          `<button class="ilm-gold" data-id="${safeText(t.id)}" onclick="startTestModal(this.dataset.id, ${done})">${done ? `Xatolarni yechish (${misses})` : "Boshlash"}</button>`}</article>`;
    }).join("") || '<p class="ilm-empty">Bu sinf va fan uchun hali test yo‘q. Boshqa fan yoki sinfni tanlang.</p>'}
  </section>`;
}

async function startTestModal(testId, practice = false) {
  if(!await checkTestAccess())return;
  const test = getAllTests().find(t => t.id === testId);
  if (!test || currentUser.role !== "student") return;
  const solved = (currentUser.solvedTests || []).includes(testId);
  const indices = practice ? currentUser.testMistakes?.[testId] : test.questions.map((_, i) => i);
  if (solved !== practice || !indices?.length) return;
  openModal(`<div class="ilm-quiz"><header class="ilm-test-head"><div><h3>${safeText(test.title)}</h3>
    <p>${practice ? "Xatolar ustida mashq · Ball o‘zgarmaydi" : "Har bir to‘g‘ri javob uchun murakkabligiga qarab 5–10 ball · Bir marta topshiriladi"}</p></div></header>
    ${indices.map((idx,order)=>{
      const question=test.questions[idx];
      return `<fieldset class="ilm-question"><legend><span class="quiz-prompt">${order+1}. ${safeText(question.q)}</span> <span class="quiz-points">${questionPoints(question)} ball</span></legend>
        ${question.options.map((opt,i)=>`<label><input type="radio" name="q_${idx}" value="${i}"><span>${safeText(opt)}</span></label>`).join("")}</fieldset>`;
    }).join("")}
    <div class="ilm-quiz-actions"><button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="ilm-gold" data-id="${safeText(test.id)}" onclick="finishTest(this.dataset.id, ${practice})">Yakunlash</button></div></div>`);
}


function openCreateTestModal() {
  const defaultSubj = currentUser.role === "teacher" ? currentUser.subject : SUBJECTS[0];
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">Yangi test · 10 ta savol</h3>
    <div class="form-group"><label>Sinf</label>
      <select id="ctGrade">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Fan</label>
      <select id="ctSubj" ${currentUser.role === 'teacher' ? 'disabled' : ''}>
        ${SUBJECTS.map(s => `<option value="${s}" ${s === defaultSubj ? 'selected' : ''}>${s}</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>Test Nomi</label><input id="ctTitle" placeholder="Test sarlavhasi" /></div>
    ${Array.from({length:10},(_,i)=>`<fieldset class="ilm-question" data-teacher-question><legend>${i+1}-savol</legend>
      <label>Savol matni<input data-prompt required></label>
      <label>To‘g‘ri javob<input data-answer required></label>
      <label>Noto‘g‘ri variant 1<input data-answer required></label>
      <label>Noto‘g‘ri variant 2<input data-answer required></label>
      <label>Murakkablik<select data-weight>${["5 · Oson","6 · Oson","7 · O‘rtacha","8 · O‘rtacha","9 · Qiyin","10 · Qiyin"].map(label=>`<option value="${parseInt(label)}">${label} (ball)</option>`).join("")}</select></label>
    </fieldset>`).join("")}
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveTeacherTest()">Saqlash</button>
    </div>
  `);
}

function saveTeacherTest() {
  const title = document.getElementById("ctTitle").value.trim();
  if (!title) return notify("Test nomini kiriting.", "error");
  const questions = [];
  for (const field of document.querySelectorAll("[data-teacher-question]")) {
    const q = field.querySelector("[data-prompt]").value.trim();
    const options = Array.from(field.querySelectorAll("[data-answer]"), input => input.value.trim());
    const points = Number(field.querySelector("[data-weight]").value);
    if (!q || options.some(option => !option) || new Set(options).size !== options.length) {
      field.scrollIntoView({block:"center"});
      return notify((questions.length + 1) + "-savol matni va uchta turli javobni kiriting.", "error");
    }
    const correct = Math.floor(Math.random() * options.length);
    [options[0], options[correct]] = [options[correct], options[0]];
    questions.push({q, options, correct, points});
  }
  if (questions.length !== 10) return notify("Testda 10 ta savol bo‘lishi kerak.", "error");

  return change(async () => {
    await rpc("create_test",{title_in:title,subject_in:formValue("ctSubj"),grade_in:formValue("ctGrade"),
      questions_in:questions.map(q=>({question:q.q,options:q.options,points:q.points})), answers_in:questions.map(q=>q.correct)});
    testCache=null;
  },{message:"Test saqlandi."});
}

/* ================= 5. AI USTOZ ================= */
function renderAI(box) {
  const suggestions = ["Fotosintez nima?", "Pifagor teoremasi", "JavaScript massivlari", "Present Perfect", "Insho rejasi", "80 ning 15 foizi"];
  box.innerHTML = `
    <header class="ilm-page-head"><div><h2 class="page-title">${ICONS.ai} AI Ustoz</h2>
    <p class="page-sub">Mavzuni tushuning, misollar bilan mashq qiling.</p></div></header>
    <section class="card tutor-panel">
      <div class="tutor-suggestions" aria-label="Namunaviy savollar">
        ${suggestions.map(title => `<button type="button">${title}</button>`).join("")}
      </div>
      <div id="aiHistory" class="ilm-ai-thread" role="log" aria-label="Yordamchi bilan suhbat" aria-live="polite">
        <div class="tutor-note"><strong>IlmNuri</strong>Qaysi mavzuni tushuntirib beray? Savolingizni to‘liq yozing yoki yuqoridagi misollardan birini tanlang.</div>
      </div>
      <form onsubmit="askAI(event)" class="tutor-form">
        <input aria-label="Savol yoki misol" aria-describedby="aiHelp" id="aiPrompt" maxlength="800" autocomplete="off" placeholder="Savol yoki misol yozing…" required>
        <button type="submit" class="btn-primary">So‘rash</button>
      </form>
      <small id="aiHelp">Parol, telefon raqami yoki email yozmang. AI javobini darslik bilan solishtiring.</small>
    </section>`;
  box.querySelector(".tutor-suggestions").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) showTutorAnswer(button.textContent);
  });
}

// Precedence climbing keeps arithmetic independent of JavaScript evaluation.
function calculateTutorExpression(expression) {
  const tokens = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)|\*\*|[^\s]/g) || [];
  if (!tokens.length || tokens.length > 256) throw new Error("Ifodani qisqartirib, qayta yozing.");
  const precedence = {"+":1, "-":1, "*":2, "/":2, "^":4, "**":4};
  const invalid = () => new Error("Ifodadagi sonlar, amallar va qavslarni tekshiring.");
  let index = 0;
  function parse(minimum) {
    const token = tokens[index++];
    let value;
    if (token === "(") {
      value = parse(0);
      if (tokens[index++] !== ")") throw invalid();
    } else if (token === "+" || token === "-") {
      value = (token === "-" ? -1 : 1) * parse(3);
    } else if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
      value = Number(token);
    } else {
      throw invalid();
    }
    while (precedence[tokens[index]] >= minimum) {
      const op = tokens[index++];
      const power = op === "^" || op === "**";
      const right = parse(precedence[op] + (power ? 0 : 1));
      if (op === "/" && right === 0) throw new Error("Nolga bo‘lish mumkin emas.");
      if (power) value = value ** right;
      else if (op === "*") value *= right;
      else if (op === "/") value /= right;
      else if (op === "+") value += right;
      else value -= right;
    }
    if (!Number.isFinite(value)) throw new Error("Bu natijani hisoblash imkoni bo‘lmadi.");
    return value;
  }
  const result = parse(0);
  if (index !== tokens.length) throw invalid();
  return Number(result.toPrecision(15));
}

function tutorAnswer(question) {
  const text = question.toLowerCase().replace(/['‘’ʻʼ`]/g, "");
  const expression = text.replace(/^\s*hisobla(?:ng)?\s*:?\s*/, "")
    .replace(/[×·]/g, "*").replace(/[÷:]/g, "/").replace(/−/g, "-")
    .replace(/(\d),(?=\d)/g, "$1.").replace(/\s*(?:=\s*)?\?*\s*$/, "").trim();
  if (/^[\d+*/().^\s-]+$/.test(expression)) {
    try { return `${question.replace(/[=?\s]+$/, "")} = ${calculateTutorExpression(expression)}`; }
    catch (error) { return error.message; }
  }
  const topic = AI_TOPICS.find(item => item.matches.test(text));
  return topic ? topic.answer : "Bu savol uchun tayyor javob yo‘q. Internetni tekshiring yoki 18 ÷ (2 + 4) kabi misol yozing.";
}

async function tutorResponse(question) {
  const percent=question.match(/^(\d{1,9}(?:[.,]\d+)?)\s*ning\s*(\d{1,5}(?:[.,]\d+)?)\s*(?:foizi|%)(?:\s*(?:nech[at]?a?|nechchi|qancha))?\s*\??$/i);
  if(percent){
    const [a,b]=percent.slice(1).map(n=>Number(n.replace(",",".")));
    return ["Hisoblash", `${a} × ${b} ÷ 100 = ${Number((a*b/100).toPrecision(12))}`];
  }
  if(/^(?:hisobla(?:ng)?\s*:?\s*)?[\d+*/().,^×·÷:−=?\s-]+$/i.test(question))return ["Hisoblash", tutorAnswer(question)];
  if(/\S+@\S+|(?:\d[ ()-]*){9,}|\b(?:parolim|password|api[_ ]?key)\b/i.test(question))
    return ["Maxfiylik", "Shaxsiy ma’lumotlarni olib tashlab, savolni qayta yozing."];
  const offline=()=>["Oflayn yordam", tutorAnswer(question)];
  if(!navigator.onLine)return offline();
  try {
    const {data,error}=await client.functions.invoke("ai-ustoz",{body:{question}});
    const status=error?.context?.status;
    if(status===429)return ["So‘rovlar chegarasi", "Daqiqasiga 6 ta, kuniga 50 ta savol berish mumkin. Keyinroq urinib ko‘ring."];
    if(status===401||status===403)return ["IlmNuri","Hisobingizga qayta kiring."];
    if(status===400||status===413)return ["IlmNuri","Savolni shaxsiy ma’lumotlarsiz, 800 belgigacha yozing."];
    if(error)return offline();
    if(data?.mode==="no_match")return ["IlmNuri", "Mos dars topilmadi. Fan va mavzuni aniqroq yozing. Masalan, «Fizikada Om qonuni nima?»"];
    if(typeof data?.answer!=="string")return offline();
    return [data.mode==="generative"?"AI Ustoz":"AI qidiruvi · IlmNuri darslari",data.answer];
  } catch {return offline();}
}

async function showTutorAnswer(question) {
  const history=document.getElementById("aiHistory");
  if(!history || history.ariaBusy==="true")return;
  const buttons=history.parentNode.querySelectorAll("button");
  const note=(label,text,mine=false)=>{
    const item=document.createElement("div");
    item.className="tutor-note"+(mine?" tutor-question":"");
    const title=document.createElement("strong");
    title.textContent=label;
    item.append(title,document.createTextNode(text));
    history.append(item);
    history.scrollTop=history.scrollHeight;
    return item;
  };
  history.ariaBusy="true";
  buttons.forEach(button=>button.disabled=true);
  note("Siz",question,true);
  const wait=note("AI Ustoz","Javob tayyorlanmoqda…");
  try {
    const [label,text]=await tutorResponse(question);
    if(history.isConnected)note(label,text);
  } finally {
    wait.remove();
    history.ariaBusy="false";
    buttons.forEach(button=>button.disabled=false);
    history.scrollTop=history.scrollHeight;
  }
}

function askAI(event) {
  event.preventDefault();
  const input=document.getElementById("aiPrompt");
  const question=input.value.trim();
  if(!question || document.getElementById("aiHistory").ariaBusy==="true")return;
  showTutorAnswer(question);
  input.value="";
}


function animateRankingScores(panel, formatter) {
  if (!motionEnabled()) return;
  const counters = Array.from(panel.querySelectorAll("[data-ranking-score]"), node => ({
    node, target:Number(node.dataset.rankingScore), value:0
  })).filter(counter => Number.isFinite(counter.target) && counter.target !== 0);
  if (!counters.length) return;
  for (const {node} of counters) node.textContent = "0 ball";
  const start = performance.now();
  function tick(now) {
    if (!panel.isConnected) return;
    const progress = motionEnabled() ? Math.min(1, Math.max(0, (now - start) / 1000)) : 1;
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

function rankedStudents(weekly) {
  return DB.users.filter(user => user.role === "student")
    .map(user => ({user, score:weekly ? user.weeklyPoints || 0 : getTotalEarnedPoints(user)}))
    .sort((a,b) => b.score - a.score || a.user.name.localeCompare(b.user.name,"uz"));
}

function renderRanking(box) {
  const weekly = rankingTab === "weekly";
  const entries = rankedStudents(weekly);
  const number = new Intl.NumberFormat("uz-UZ");
  box.innerHTML = `<section class="ilm-ranking">
    <header class="ilm-ranking-head"><h2>Maktab reytingi</h2><p>${weekly ? "Haftalik" : "Jami"} yig‘ilgan ball · ${entries.length} o‘quvchi</p></header>
    <nav class="ilm-ranking-period" aria-label="Reyting davri">${[["weekly","Haftalik"],["all","Umumiy"]].map(([period,label]) =>
      `<button type="button" aria-pressed="${rankingTab === period}" onclick="rankingTab='${period}';renderRanking(document.getElementById('mainContent'))">${label}</button>`).join("")}</nav>
    ${entries.length ? `<ol class="ilm-podium" aria-label="Birinchi uch o‘rin">${entries.slice(0,3).map(({user,score},i) =>
      `<li class="ilm-medal medal-${i+1}" aria-label="${i+1}-o‘rin">
        ${i===0 ? '<svg class="ilm-crown" viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" d="m2 3 6 4 4-7 4 7 6-4-3 12H5zM5 16h14v2H5z"/></svg>' : ""}
        <div class="ilm-medal-avatar">${renderAvatarHTML(user,i===0?62:50,20)}<b aria-hidden="true">${i+1}</b></div>
        <div class="ilm-medal-name">${memberLink(user.id,user.name,false)}</div>
        <strong data-ranking-score="${Number(score)}">${number.format(score)} ball</strong><small>${safeText(user.grade || "")}</small>
        <div class="ilm-medal-step" aria-hidden="true">${i+1}</div>
      </li>`).join("")}</ol>` : "<p>Hozircha reytingda o‘quvchilar yo‘q.</p>"}
    ${entries.length>3 ? `<ol class="ilm-ranking-list" start="4">${entries.slice(3).map(({user,score},i) =>
      `<li><span class="ilm-place">${i+4}</span>${renderAvatarHTML(user,36,14)}
        <div class="ilm-rank-name">${memberLink(user.id,user.name,false)}<small>${safeText(user.grade)}</small></div>
        <strong class="ilm-rank-score" data-ranking-score="${Number(score)}">${number.format(score)} ball</strong></li>`).join("")}</ol>` : ""}
  </section>`;
  animateRankingScores(box.firstElementChild, number);
}

/* ================= 7. MUKOFOTLAR DO'KONI ================= */
function dailyMissionList(){
    const dayKey = new Date().toISOString().slice(0,10);
    const missions = [
      {id:"m_login_"+dayKey,title:"Kunlik tashrif",reward:15,done:true},
      {id:"m_test_"+dayKey,title:"Fan testini yechish",reward:25,done:currentUser.testedToday},
      {id:"m_chat_"+dayKey,title:"Ochiq chatda qatnashish",reward:15,done:DB.rooms.filter(room=>room.is_public).flatMap(room=>DB.messages[room.id]||[]).some(m=>m.senderId===currentUser.id && m.createdAt.startsWith(dayKey))}
    ];
    const claimed = currentUser.claimedMissions || [];
    return `<section class="card daily-missions"><h3>Kunlik topshiriqlar</h3>${missions.map(m=>`<div class="ilm-work-row"><div>${m.title}<small class="home-reward">+${m.reward} ball</small></div>
      ${claimed.includes(m.id)?'<span class="badge badge-green">Olingan</span>':m.done?`<button class="btn-gold" onclick="claimMission('${m.id}',${m.reward})">Ballni olish</button>`:'<span class="badge">Jarayonda</span>'}</div>`).join("")}</section>`;
}
let storeTab="shop";
const saleItems=()=>STORE_CATALOG.filter(i=>!i.mission&&!i.archived);
const fmtBall=n=>Number(n).toLocaleString("ru-RU");
function ownedReward(item){
  return currentUser.owned.includes(item.id) || (item.type==="certificate" && DB.certificates.some(c=>c.studentId===currentUser.id&&c.title===item.name));
}
function shopAction(item) {
  const name=safeText(item.name);
  if(ownedReward(item)){
    if(item.type==="certificate"){
      const cert=DB.certificates.find(c=>c.studentId===currentUser.id&&c.title===item.name);
      return cert?`<button class="shop-action" data-certificate="${safeText(cert.id)}">PDF ochish</button>`:"Olingan";
    }
    const isFrame=item.type==="frame";
    const active=isFrame?currentUser.activeFrame===item.gifKey:currentUser.activeTitle===item.name;
    return `<button class="shop-action" ${active?"disabled":""} data-key="${isFrame?item.gifKey:name}" onclick="${isFrame?"equipFrame":"equipTitle"}(this.dataset.key)">${active?"✓ Faol":"Profilga qo‘yish"}</button>`;
  }
  const gap=item.price-currentUser.points;
  return `<button class="shop-action" ${gap>0?"disabled":""} onclick="confirmStorePurchase('${item.id}')">${gap>0?fmtBall(gap)+" ball yetmaydi":"Sotib olish"}</button>`;
}

function confirmStorePurchase(id){
  const item=saleItems().find(i=>i.id===id);
  if(!item||ownedReward(item))return;
  openModal(`<div class="manager"><h2>Xaridni tasdiqlash</h2>
    <strong>${{title:"Unvon",frame:"Ramka",certificate:"Sertifikat"}[item.type]} · ${safeText(item.name)}</strong>
    <p>${fmtBall(item.price)} ball yechiladi. Balansingizda ${fmtBall(currentUser.points-item.price)} ball qoladi.</p>
    <div class="manager-actions"><button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
    <button class="btn-primary" onclick="buyItem('${item.id}')">Sotib olish</button></div></div>`);
}

function storeItem(item){
  const legend=item.id==="ti_legend";
  let art="";
  if(item.type==="certificate"){
    art=`<div class="diploma-preview ${item.id}" aria-hidden="true"><span>IlmNuri</span><i></i><i></i>${ICONS.cert}</div>`;
  }else if(item.type==="frame"){
    art=renderAvatarHTML({...currentUser,activeFrame:item.gifKey},58,21,false);
  }else{
    art=memberTitle({activeTitle:item.name});
  }
  return `<article class="prize ${legend?"legend-prize":""}">
    ${legend?'<small>MAXSUS UNVON</small>':""}
    <div class="prize-art">${art}</div>
    ${item.type==="title"?"":`<h4>${safeText(item.name)}</h4>`}
    <strong>${fmtBall(item.price)} ball</strong>
    ${shopAction(item)}
  </article>`;
}

function storeSelect(tab){
  storeTab=tab;
  const box=document.getElementById("mainContent");
  renderStore(box);
  revealPanel(box.querySelector(".shop-pane"));
}
function renderStore(box){
  const items=saleItems();
  const categories=[["certificate","PDF sertifikatlar"],["frame","Ramkalar"],["title","Unvonlar"]];
  box.innerHTML=`<section class="reward-hub">
    <header><div><small>O‘quv balansi</small><h2>${fmtBall(currentUser.points)} ball</h2></div><div><small>Kolleksiya</small><strong>${items.filter(ownedReward).length} / ${items.length}</strong></div></header>
    <nav aria-label="Mukofotlar va missiyalar">${[["shop","Mukofotlar"],["missions","Missiyalar"]].map(([id,name])=>`<button aria-pressed="${storeTab===id}" onclick="storeSelect('${id}')">${name}</button>`).join("")}</nav>
    <div class="shop-pane">${storeTab==="shop"?categories.map(([type,label])=>{
      const rows=items.filter(item=>item.type===type);
      return `<h3>${label} <small>${rows.length}</small></h3><div class="prizes ${type}-prizes">${rows.map(storeItem).join("")}</div>`;
    }).join(""):`<h3>Maxsus unvonlar</h3><p>Shartni bajaring. Unvon avtomatik beriladi va balansingizdan ball yechilmaydi.</p><div id="missionTrack" aria-live="polite">Natijalar yuklanmoqda…</div>${dailyMissionList()}`}</div>
  </section>`;
  if(storeTab==="missions")loadMissionTrack(box.querySelector("#missionTrack"));
}
async function loadMissionTrack(host){
  try{
    const p=await rpc("my_missions",{});
    if(!host.isConnected)return;
    const jobs=[
      ["collection",p.collected,p.catalog,"Do‘kondagi barcha sertifikat, ramka va unvonlarni oling."],
      ["tests",p.solved,p.tests,"O‘z sinfingizdagi barcha IlmNuri testlarini yakunlang. Xato javoblar ham hisoblanadi. Ustozlar qo‘shgan testlar kirmaydi."],
      ["elite",p.earned,5000,"Joriy balansingizni 5 000 ballga yetkazing. Sarflangan ballar hisoblanmaydi."]
    ];
    host.innerHTML=jobs.map(([id,n,max,note])=>{
      const item=STORE_CATALOG.find(i=>i.id==="mission_"+id);
      return `<article class="mission-row"><div>${memberTitle({activeTitle:item.name})}<strong>${fmtBall(n)} / ${fmtBall(max)}</strong></div>
        <progress value="${Math.min(n,max)}" max="${max||1}" aria-label="${item.name}"></progress>
        <p>${note}</p>${ownedReward(item)?shopAction(item):""}</article>`;
    }).join("");
  }catch{
    if(host.isConnected)host.innerHTML='<button class="btn-secondary" onclick="storeSelect(\'missions\')">Natijalarni qayta yuklash</button>';
  }
}

/* ================= 8. PROFIL ================= */
function switchProfileSection(id) {
  document.querySelectorAll("[data-profile-section]").forEach(panel => {
    const opening = panel.hidden && panel.dataset.profileSection === id;
    panel.hidden = panel.dataset.profileSection !== id;
    if (opening) revealPanel(panel);
  });
  document.querySelectorAll("[data-profile-choice]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.profileChoice === id)));
}

function renderProfile(box) {
  const active = box.querySelector(".account-profile")?.dataset.owner === String(currentUser.id)
    ? box.querySelector('[data-profile-choice][aria-pressed="true"]')?.dataset.profileChoice : null;
  const extras = ownProfileExtras();
  const ownedFrames = STORE_CATALOG.filter(i => i.type === "frame" && (currentUser.owned || []).includes(i.id));
  const ownedTitles = STORE_CATALOG.filter(i => i.type === "title" && (currentUser.owned || []).includes(i.id));
  const myCerts = DB.certificates.filter(c => c.studentId === currentUser.id);
  const myAllItems = STORE_CATALOG.filter(ownedReward);

  const roles = {student:"O‘quvchi", teacher:"O‘qituvchi", homeroom:"Sinf rahbari", admin:"Administrator"};
  const rows = [
    ["Foydalanuvchi nomi", "@" + currentUser.login],
    ["Vazifasi", roles[currentUser.role]],
    ["Sinf", currentUser.grade],
    ["Fan", currentUser.subject],
    ...extraProfileFields.map(([key, label]) => [label, extras[key]]),
    ...profileFields.map(([key, label]) => [label, currentUser.profileInfo?.[key]])
  ];
  box.innerHTML = `
    ${currentUser.staffRequest && currentUser.staffRequest.status !== "approved" ? `<p class="card" role="status">Arizangiz ${currentUser.staffRequest.status === "pending" ? "ko‘rib chiqilmoqda" : "rad etildi"}.</p>` : ""}

    <article class="account-profile" data-owner="${safeText(currentUser.id)}">
      <header class="profile-summary">
        <div class="profile-heading">
          <div class="profile-brand"><img src="./assets/icon-48.png" srcset="./assets/icon-48.png 1x, ./assets/icon-192.png 3x" width="24" height="24" alt="">IlmNuri</div>
          <label class="profile-camera" title="Profil rasmini almashtirish">${ICONS.camera}<span>Rasm</span>
            <input type="file" aria-label="Profil rasmini tanlash" accept="image/*" onchange="uploadProfilePhoto(event)">
          </label>
        </div>
        <div class="profile-idline">
          <div class="profile-portrait">${renderAvatarHTML(currentUser,72,27)}</div>
          <div class="profile-name"><p>${[roles[currentUser.role],currentUser.grade || currentUser.subject].filter(Boolean).map(safeText).join(" · ")}</p>
            <h2>${safeText(currentUser.name)}</h2>
            ${memberTitle(currentUser)}</div>
        </div>
        <div class="profile-actions">
          <button type="button" class="profile-tile" onclick="openEditProfileModal()"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5 4 4M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12z"/></svg><span>Tahrirlash</span></button>
          <button type="button" class="profile-tile" aria-haspopup="dialog" aria-controls="profileSettings" onclick="openProfileSettings()"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 3 .5-1h4l.7 2.4 1.7 1 2.4-.6 2 3.5-1.7 1.8v2.2l1.7 1.8-2 3.5-2.4-.6-1.7 1-.7 2.4h-4L9.3 18l-1.7-1-2.4.6-2-3.5 1.7-1.8v-2.2L3.2 8.3l2-3.5 2.4.6 1.7-1z"/><circle cx="12" cy="11.3" r="3"/></svg><span>Sozlamalar</span></button>
        </div>
      </header>
      ${currentUser.role === "student" ? `<div class="profile-points"><span>O‘quv balansi</span><strong>${Number(currentUser.points)||0} ball</strong></div>` : ""}

      ${currentUser.role === "student" ? `<nav class="profile-sections" aria-label="Profil bo‘limlari">
        ${[["info","Ma’lumotlar"],["awards","Mukofotlar"],["certs","Sertifikatlar"]].map(([key,label]) => `<button type="button" data-profile-choice="${key}" aria-pressed="${key === "info"}" onclick="switchProfileSection('${key}')">${label}</button>`).join("")}
      </nav>` : ""}
      <section data-profile-section="info" class="account-panel profile-details" aria-label="Profil ma’lumotlari">
        <dl>${rows.filter(([, value]) => value).map(([label, value]) => `<div><dt>${label}</dt><dd>${safeText(value)}</dd></div>`).join("")}</dl>
      </section>
      ${currentUser.role === "student" ? `
        <div class="card" data-profile-section="awards" hidden>
          <h3 style="margin-bottom:12px;color:var(--text);font-size:16px;">Ramkalar va unvonlar</h3>
          <div style="margin-bottom:14px;">
            <strong style="font-size:11px;color:var(--muted);">Ramkalar</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn-secondary" onclick="equipFrame('')">Oddiy</button>
              ${ownedFrames.map(f => `
                <button class="btn-secondary" style="${currentUser.activeFrame === f.gifKey ? 'border:1.5px solid var(--primary);background:#EFF6FF;color:var(--primary);' : ''}" onclick="equipFrame('${f.gifKey}')">
                  ${renderAvatarHTML({...currentUser,activeFrame:f.gifKey},28,11,false)} ${safeText(f.name)}
                </button>
              `).join("")}
            </div>
          </div>

          <div>
            <strong style="font-size:11px;color:var(--muted);">UNVONLAR:</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn-secondary" onclick="equipTitle('')">Unvonsiz</button>
              ${ownedTitles.map(t => `
                <button class="btn-secondary" style="${currentUser.activeTitle === t.name ? 'border:1.5px solid var(--primary);background:#EFF6FF;color:var(--primary);' : ''}" data-title="${safeText(t.name)}" onclick="equipTitle(this.dataset.title)">
                  ${memberTitle({activeTitle:t.name})}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      ` : ''}

    ${currentUser.role === "student" ? `
      <div class="card" data-profile-section="certs" hidden style="margin-bottom:16px;">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:4px;display:flex;align-items:center;gap:8px;">${ICONS.cert} PDF Sertifikatlarim (${myCerts.length})</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">Rasmiy hujjatlarni PDF formatda yuklab oling</p>
        ${myCerts.length === 0 ? `<p style="font-size:13px;color:var(--muted);">Hali sertifikat olmadingiz. 1200 ball yig'ib Mukofotlar do'konidan oling.</p>` : `
          <div class="grid-2" style="margin-bottom:0;">
            ${myCerts.map(c => `
              <div style="padding:14px;border-radius:14px;border:1px solid #FDE68A;background:#FFFDF5;">
                <span class="badge ${c.delivered ? 'badge-green' : 'badge-gold'}">${c.delivered ? 'Ustoz topshirgan' : 'Ustozga yuborilgan'}</span>
                <h4 style="margin:8px 0 4px;color:var(--text);">${safeText(c.title)}</h4>
                <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">ID: ${c.id} • Sana: ${c.date}</div>
                <button class="btn-gold" style="width:100%;" onclick="openCertPdfModal('${c.id}')">PDF Sertifikatni Ochish / Yuklash</button>
              </div>
            `).join("")}
          </div>
        `}
      </div>

      <div class="card" data-profile-section="awards" hidden>
        <h3 style="color:var(--text);font-size:16px;margin-bottom:10px;">Mukofotlarim (${myAllItems.length})</h3>
        ${myAllItems.length === 0 ? `<p style="font-size:13px;color:var(--muted);">Hozircha mukofot yo‘q.</p>` : `
          <div class="grid-3" style="margin-bottom:0;">
            ${myAllItems.map(it => `
              <div style="padding:12px;border-radius:12px;background:var(--bg);border:1px solid var(--border-soft);">
                <strong style="font-size:13.5px;color:var(--text);">${safeText(it.name)}</strong>
                <div style="font-size:12px;color:var(--muted);margin-top:4px;">${it.mission?"Missiya unvoni":({certificate:"Sertifikat",title:"Unvon",frame:"Ramka"})[it.type]}</div>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    ` : ''}
    </article>
  `;
  if (active && currentUser.role === "student") switchProfileSection(active);
}

const displayPreferences = ["largeText", "lessMotion"];
for (const key of displayPreferences) {
  document.documentElement.dataset[key] = localStorage.getItem("ilm." + key) || "false";
}

function saveDisplayPreference(input) {
  const key = input.dataset.pref;
  document.documentElement.dataset[key] = String(input.checked);
  if (key === "lessMotion") stopPageMotion();
  localStorage.setItem("ilm." + key, String(input.checked));
}

function openProfileSettings() {
  openModal(`<section id="profileSettings" role="dialog" aria-modal="true" aria-labelledby="settingsTitle"><header><h2 id="settingsTitle">Profil sozlamalari</h2><button type="button" aria-label="Yopish" onclick="closeModal()">×</button></header>
        <fieldset class="profile-sharing"><legend>Boshqalarga profilda ko‘rsatish</legend>
          ${extraProfileFields.map(([key,label]) => `<label><span>${label}</span><input type="checkbox" ${Object.hasOwn(currentUser.sharedExtras || {},key) ? "checked" : ""} onchange="setExtraVisibility('${key}',this)"></label>`).join("")}
        </fieldset>
        <fieldset class="profile-sharing"><legend>Ushbu qurilmada</legend>
        <label>Kattaroq matn<input type="checkbox" data-pref="largeText" onchange="saveDisplayPreference(this)"></label>
        <label>Animatsiyalarni kamaytirish<input type="checkbox" data-pref="lessMotion" onchange="saveDisplayPreference(this)"></label></fieldset>
        <button type="button" class="account-action" onclick="openPasswordModal()"><span class="account-icon"><svg class="lock-icon" aria-hidden="true"><use href="#password-key"></use></svg></span>Parolni almashtirish</button>
        <button type="button" class="account-action" onclick="openRecoveryEmail()"><span class="account-icon" aria-hidden="true">@</span>Tiklash uchun email</button>
        <button type="button" class="account-action" id="profileNightMode" aria-pressed="${document.documentElement.dataset.theme === 'dark'}" onclick="document.getElementById('themeToggleBtn').click()">
          <span class="account-icon"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.7 13A9 9 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/></svg></span>Tungi rejim<span class="profile-switch" aria-hidden="true"></span>
        </button>
        <button class="account-action" id="profileInstallBtn" onclick="installMaktabApp()" ${appInstalled() ? "disabled" : ""}>
          <span class="account-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></span>
          <span>${appInstalled() ? "Ilova o‘rnatilgan" : "Ilovani o‘rnatish"}</span>
        </button>
        ${currentUser.avatarImg ? '<button class="account-action" onclick="removeProfilePhoto()">Profil rasmini o‘chirish</button>' : ""}
        <button type="button" class="account-action" onclick="closeModal();logout()">
          <span class="account-icon" aria-hidden="true"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m5-13 5 5-5 5m5-5H9"/></svg></span>
          <span>Tizimdan chiqish</span>
        </button>
      </section>`);
  const panel = document.getElementById("profileSettings");
  panel.querySelectorAll("[data-pref]").forEach(input => {
    input.checked = document.documentElement.dataset[input.dataset.pref] === "true";
  });
  panel.querySelector("header button").focus();
  panel.onkeydown = event => {
    if (event.key === "Escape") closeModal();
    if (event.key !== "Tab") return;
    const items = panel.querySelectorAll("button:enabled, input:enabled");
    const edge = event.shiftKey ? 0 : items.length - 1;
    if (document.activeElement === items[edge]) {
      event.preventDefault();
      items[event.shiftKey ? items.length - 1 : 0].focus();
    }
  };
}

function openPasswordModal() {
  openModal(`<form id="changePasswordForm" onsubmit="changePassword(event)">
    <h3>Parolni almashtirish</h3>
    <input type="text" class="visually-hidden" name="username" autocomplete="username" value="${safeText(currentUser.login)}" tabindex="-1" aria-hidden="true">
    <div class="form-group"><label for="currentPass">Amaldagi parol</label><div class="auth-password"><input type="password" id="currentPass" autocomplete="current-password" required><button type="button" class="auth-reveal" aria-controls="currentPass" aria-label="Parolni ko‘rsatish" aria-pressed="false" onclick="togglePassword(this)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use class="show-icon" href="#eye-open"></use><use class="hide-icon" href="#eye-hidden"></use></svg></button></div></div>
    <div class="form-group"><label for="newPass">Yangi parol</label><div class="auth-password"><input type="password" id="newPass" autocomplete="new-password" minlength="8" maxlength="128" aria-describedby="newPasswordHint" required><button type="button" class="auth-reveal" aria-controls="newPass" aria-label="Parolni ko‘rsatish" aria-pressed="false" onclick="togglePassword(this)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use class="show-icon" href="#eye-open"></use><use class="hide-icon" href="#eye-hidden"></use></svg></button></div><small class="auth-hint" id="newPasswordHint">Kamida 8 belgi kiriting.</small></div>
    <p class="auth-feedback" role="alert" hidden></p>
    <div class="password-actions"><button type="button" class="btn-secondary" onclick="closeModal()">Bekor qilish</button><button type="submit" class="btn-primary">Parolni saqlash</button></div>
  </form>`);
  document.getElementById("currentPass").focus();
}

function openEditProfileModal() {
  const extras = ownProfileExtras();
  const today = new Date();
  const lastDate = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">Profil Ma'lumotlarini O'zgartirish</h3>
    <p class="page-sub">Tug‘ilgan kun, tillar va to‘garak ixtiyoriy. Ular shu qurilmada saqlanadi. Boshqalarga ko‘rsatish uchun profil sozlamalaridan foydalaning.</p>
    ${extraProfileFields.map(([key,label,type]) => `<div class="form-group"><label for="extra-${key}">${label}</label><input id="extra-${key}" type="${type}" ${type === "date" ? 'max="'+lastDate+'"' : 'maxlength="100"'} value="${safeText(extras[key] || "")}"></div>`).join("")}
    ${profileFields.map(([k,label]) => `<div class="form-group"><label for="profile-${k}">${label}</label><textarea rows="2" maxlength="320" id="profile-${k}">${safeText(currentUser.profileInfo?.[k])}</textarea></div>`).join("")}
    <div class="form-group"><label>Ism va Familiya</label><input id="edName" value="${safeText(currentUser.name)}" /></div>
    <div class="form-group"><label>Login</label><input id="edLogin" minlength="3" maxlength="40" autocapitalize="none" value="${safeText(currentUser.login)}" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveProfileEdit()">Saqlash</button>
    </div>
  `);
}


/* ================= PDF SERTIFIKAT MODAL ================= */
function certificateVerifyUrl(id) {
  const url = new URL("./", document.baseURI);
  url.searchParams.set("verify", id);
  return url.href;
}

async function showCertificateVerification(id) {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appScreen").classList.add("hidden");
  document.title = "Sertifikatni tekshirish · IlmNuri";
  const screen = document.createElement("main");
  screen.className = "ilm-public-verify";
  screen.innerHTML = `<header><a href="./"><img src="./assets/icon-48.png" width="36" height="36" alt="">IlmNuri</a>
      <h1>Sertifikatni tekshirish</h1></header>
    <p role="status">Sertifikat tekshirilmoqda…</p>
    <div class="ilm-document"></div>`;
  document.body.appendChild(screen);
  const status = screen.querySelector('[role="status"]');
  try {
    const validId = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id);
    const [row] = validId ? await rpc("certificate_document",{target:id}) : [];
    if (!row) {
      status.textContent = "Sertifikat topilmadi yoki bekor qilingan. QR-kodni tekshiring.";
      return;
    }
    renderCertificate(screen.querySelector(".ilm-document"),{
      id:id.toLowerCase(), title:row.title, studentName:row.student_name, grade:row.grade, date:row.issued
    });
    status.classList.add("verified");
    status.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg> Sertifikat tasdiqlandi';
  } catch (err) {
    status.textContent = "Sertifikatni ochib bo‘lmadi. Internetni tekshirib, sahifani yangilang.";
    console.error("Certificate lookup",err);
  }
}

function openCertPdfModal(certId) {
  const cert = DB.certificates.find(c => c.id === certId);
  if (!cert) return;
  openModal('<div class="ilm-document"></div>');
  renderCertificate(document.querySelector("#modalCard .ilm-document"),cert,true);
}

// QRCode.js 1.0.0 exposes the generated matrix. Keep each module sharp at any zoom.
function certificateQr(url) {
  const qr = new QRCode(document.createElement("div"), {
    text:url, width:256, height:256, correctLevel:QRCode.CorrectLevel.M
  })._oQRCode;
  const n = qr.getModuleCount();
  let path = "";
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) {
    if(qr.isDark(y,x)) path += `M${x+4} ${y+4}h1v1h-1z`;
  }
  return `<a href="${safeText(url)}" target="_blank" rel="noopener" aria-label="Sertifikatni tekshirish">
    <svg x="710" y="592" width="168" height="168" viewBox="0 0 ${n+8} ${n+8}">
      <rect width="100%" height="100%" fill="white"/><path d="${path}" fill="#10243c" shape-rendering="crispEdges"/>
    </svg></a>`;
}

// One A4 layout for the profile, public QR page, print and file download.
function renderCertificate(container,cert,modal=false) {
  const kind = cert.title || "Faxriy sertifikat";
  const heading = /diplom/i.test(kind) ? "DIPLOM" : /tashakkur/i.test(kind) ? "TASHAKKURNOMA" : /yorliq/i.test(kind) ? "FAXRIY YORLIQ" : "SERTIFIKAT";
  const url = certificateVerifyUrl(cert.id);
  container.innerHTML = `
    <div class="ilm-cert-scroll">
    <svg id="certPrintArea" class="ilm-cert-paper" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1188 840" role="img" aria-labelledby="certTitle" text-anchor="middle" font-family="Georgia,serif" fill="#10243c">
      <title id="certTitle">${safeText(cert.studentName)} · ${safeText(kind)} · ${safeText(cert.date)}</title>
      <rect width="1188" height="840" fill="white"/>
      <rect x="14" y="14" width="1160" height="812" stroke="#10243c" stroke-width="4" fill="none"/>
      <rect x="28" y="28" width="1132" height="784" stroke="#bb943c" stroke-width="2" fill="none"/>
      <path d="M40 78V40h38M1110 800h38v-38" stroke="#bb943c" stroke-width="4" fill="none"/>
      <image href="./assets/icon-192.png" x="562" y="54" width="64" height="64"/>
      <text x="594" y="158" font-size="38" font-weight="bold">IlmNuri</text>
      <text x="594" y="186" font-family="Arial,sans-serif" font-size="14" font-weight="bold" letter-spacing="4">TA’LIM PLATFORMASI</text>
      <text x="594" y="268" font-size="68" font-weight="bold" letter-spacing="3">${heading}</text>
      <path d="M444 293H744L735 311L744 329H444L453 311Z" fill="#10243c" stroke="#bb943c" stroke-width="2"/>
      <text x="594" y="316" font-family="Arial,sans-serif" font-size="14" letter-spacing="3" font-weight="bold" fill="white">AKADEMIK YUTUQ</text>
      <text x="594" y="373" font-family="Arial,sans-serif" font-size="17" letter-spacing="3" fill="#344965">SERTIFIKAT SOHIBI</text>
      <text x="594" y="440" data-fit="994" font-size="54" font-style="italic" font-weight="bold">${safeText(cert.studentName)}</text>
      <path d="M288 458H900" stroke="#bb943c" stroke-width="1.6"/>
      <text x="594" y="483" font-family="Arial,sans-serif" font-size="18" fill="#455972">${safeText(cert.grade)}</text>
      <text x="594" y="522" font-size="23" fill="#354458">IlmNuri platformasida erishgan yutuqlari va ta’limdagi faolligi uchun</text>
      <text x="594" y="553" data-fit="1000" font-size="24" fill="#354458"><tspan font-weight="bold">«${safeText(kind)}»</tspan> nominatsiyasida taqdirlandi.</text>
      <path d="M78 577H1110" stroke="#d6be8d"/>
      <svg x="143" y="590" width="222" height="118" viewBox="0 0 322 172" role="img" aria-label="Sarvar Xasanov imzosi" fill="none" stroke="#143d75" stroke-linecap="round" stroke-linejoin="round">
        <g transform="translate(161 92) rotate(15) translate(-253 -102)">
          <path stroke-width="5" d="M238 54C243 32 248 8 237 20C221 37 212 54 228 59C283 72 242 125 200 157C174 177 118 213 124 202C132 187 200 129 232 105"/>
          <path stroke-width="2.3" d="M132 198Q212 146 237 119L320 55"/>
          <path stroke-width="5.6" d="M264 97L268 79Q270 97 279 66L280 81Q286 78 285 55L288 70Q291 68 293 44Q295 70 301 52L304 35Q298 69 320 52C340 39 366 13 384 3"/>
          <path stroke-width="2" d="M292 73L384 0M328 48L364 13"/>
          <circle cx="329" cy="22" r="3.2" fill="#143d75"/>
        </g>
      </svg>
      <path d="M114 713H394" stroke="#b18c47" stroke-width="1.4"/>
      <text x="254" y="744" font-size="26" font-weight="bold">Sarvar Xasanov</text>
      <text x="254" y="770" font-size="17" font-family="Arial,sans-serif" fill="#455972">IlmNuri asoschisi</text>
      <g transform="translate(486 592) rotate(-8 90 90)">
        <svg width="180" height="180" viewBox="0 0 160 160" role="img" aria-label="IlmNuri ta’lim platformasi muhri">
          <defs>
            <path id="sealTop" d="M20 80a60 60 0 0 1 120 0"/>
            <path id="sealBottom" d="M13 80a67 67 0 0 0 134 0"/>
          </defs>
          <g fill="none" stroke="#17486b">
            <circle cx="80" cy="80" r="77" stroke-width="2.7"/>
            <circle cx="80" cy="80" r="72.5"/>
            <circle cx="80" cy="80" r="53" stroke-width="1.7"/>
            <circle cx="80" cy="80" r="49" stroke="#b38741" stroke-width="1.7" stroke-dasharray="1.6 2.3"/>
          </g>
          <g fill="#17486b" text-anchor="middle">
            <text font-family="Arial,sans-serif" font-size="11" font-weight="bold" letter-spacing="1.5"><textPath href="#sealTop" startOffset="50%">TA’LIM PLATFORMASI</textPath></text>
            <text font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" letter-spacing="2"><textPath href="#sealBottom" startOffset="50%">ILMNURI</textPath></text>
            <text x="80" y="99" font-family="Georgia,serif" font-size="21" font-weight="bold">IlmNuri</text>
            <path d="M80 75Q66 64 52 66V48Q67 46 80 57Q93 46 108 48V66Q94 64 80 75" fill="none" stroke="#17486b" stroke-width="2.7" stroke-linejoin="round"/>
            <path d="M80 57V75M47 52V71Q66 69 80 79Q94 69 113 71V52" fill="none" stroke="#17486b" stroke-width="2"/>
            <path fill="#ad8039" d="M80 36l3 8 8 2-8 2-3 7-3-7-8-2 8-2ZM17 75l5 6-5 6-5-6ZM143 75l5 6-5 6-5-6ZM60 108h16l4-3 4 3h16l-16 2-4 3-4-3Z"/>
          </g>
        </svg>
      </g>
      ${certificateQr(url)}
      <g text-anchor="start" font-family="Arial,sans-serif" font-size="14" fill="#795d25" letter-spacing="1">
        <text x="889" y="630">BERILGAN SANA</text>
        <text x="889" y="661" font-size="22" font-weight="bold" fill="#10243c">${safeText(cert.date)}</text>
        <text x="889" y="700">SERTIFIKAT RAQAMI</text>
        <text x="889" y="726" font-size="16" letter-spacing="0" fill="#10243c">${safeText(cert.id.slice(0,19))}</text>
        <text x="889" y="748" font-size="16" letter-spacing="0" fill="#10243c">${safeText(cert.id.slice(19))}</text>
      </g>
    </svg>
    </div>
    <div class="ilm-cert-actions">
      ${modal ? '<button class="btn-secondary" type="button" data-close>Yopish</button>' : ''}
      <button class="btn-secondary" type="button" data-zoom aria-pressed="false">Kattalashtirish</button>
      <button class="btn-secondary" type="button" data-print>Chop etish</button>
      <button class="btn-primary" type="button" data-download>
        <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
        <span>PDF yuklab olish</span>
      </button>
    </div>
    <p class="ilm-cert-error" role="alert" hidden></p>`;
  const paper = container.querySelector(".ilm-cert-paper");
  for(const text of paper.querySelectorAll("[data-fit]")) {
    const max = Number(text.dataset.fit);
    const width = text.getComputedTextLength();
    if(width>max) text.setAttribute("font-size",Math.floor(max*Number(text.getAttribute("font-size"))/width));
  }
  if(modal) container.querySelector("[data-close]").onclick=closeModal;
  container.querySelector("[data-print]").onclick=()=>window.print();
  container.querySelector("[data-zoom]").onclick=({currentTarget:button})=>{
    const enlarged=paper.parentElement.classList.toggle("enlarged");
    button.setAttribute("aria-pressed",String(enlarged));
    button.textContent=enlarged?"Kichraytirish":"Kattalashtirish";
    paper.parentElement.scrollLeft=(paper.scrollWidth-paper.parentElement.clientWidth)/2;
  };
  container.querySelector("[data-download]").onclick=async ({currentTarget:button})=>{
    const error = container.querySelector(".ilm-cert-error");
    error.hidden=true;
    button.disabled=true;
    button.querySelector("span").textContent="Tayyorlanmoqda…";
    try {
      const pdf = await certificatePdf(paper,url);
      const link = document.createElement("a");
      link.download = `IlmNuri-${cert.id}.pdf`;
      link.href = URL.createObjectURL(pdf);
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    } catch(err) {
      console.error("Certificate PDF",err);
      error.textContent="PDF tayyorlanmadi. «Chop etish» orqali PDF sifatida saqlang.";
      error.hidden=false;
    } finally {
      button.disabled=false;
      button.querySelector("span").textContent="PDF yuklab olish";
    }
  };
}

// Rasterise only on download at a fixed resolution, independent of screen size.
async function certificatePdf(paper,url) {
  const svg = paper.cloneNode(true);
  const logo = new Image();
  logo.src = svg.querySelector("image").getAttribute("href");
  await logo.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 192;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(logo,0,0,192,192);
  svg.querySelector("image").setAttribute("href",canvas.toDataURL());
  canvas.width=1188*3;
  canvas.height=840*3;
  svg.setAttribute("width",canvas.width);
  svg.setAttribute("height",canvas.height);
  const img = new Image();
  img.src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml;charset=utf-8"}));
  try {
    await img.decode();
    ctx.drawImage(img,0,0);
  } finally { URL.revokeObjectURL(img.src); }
  const jpg = await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.97));
  if(!jpg || jpg.type!=="image/jpeg") throw Error("JPEG export failed");
  const pdf = singlePagePdf(jpg,canvas.width,canvas.height,url);
  canvas.width=canvas.height=0;
  return pdf;
}

// Single A4 landscape page with one embedded JPEG and a clickable QR region.
// All syntax is ASCII. Offsets include the original JPEG's binary byte count.
function singlePagePdf(jpg,width,height,url) {
  const chunks=[], offsets=[];
  let size=0;
  function append(part) {
    chunks.push(part);
    size+=typeof part==="string"?part.length:part.size;
  }
  function object(...parts) {
    offsets.push(size);
    append(`${offsets.length} 0 obj\n`);
    parts.forEach(append);
    append("\nendobj\n");
  }
  append("%PDF-1.4\n");
  object("<< /Type /Catalog /Pages 2 0 R >>");
  object("<< /Type /Pages /Count 1 /Kids [3 0 R] >>");
  object("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Cert 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>");
  object(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.size} >>\nstream\n`,jpg,"\nendstream");
  const draw="q 841.89 0 0 595.28 0 0 cm /Cert Do Q";
  object(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
  const uri=Array.from(new TextEncoder().encode(url),byte=>byte.toString(16).padStart(2,"0")).join("");
  object(`<< /Type /Annot /Subtype /Link /Rect [503 57 622 176] /Border [0 0 0] /A << /S /URI /URI <${uri}> >> >>`);
  const start=size;
  append(`xref\n0 ${offsets.length+1}\n0000000000 65535 f \n`);
  for(const offset of offsets) append(String(offset).padStart(10,"0")+" 00000 n \n");
  append(`trailer\n<< /Size ${offsets.length+1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(chunks,{type:"application/pdf"});
}

/* ================= 9. O'QITUVCHI UCHUN O'QUVCHILAR SERTIFIKATLARI ================= */
function renderStudentCertsForTeacher(box) {
  box.innerHTML = `
    <header class="ilm-page-head"><div><h2 class="page-title">${ICONS.cert} O‘quvchilar sertifikatlari</h2>
    <p class="page-sub">Sertifikat olgan o‘quvchilar ro‘yxati</p></div></header>
    <div class="card">
      ${DB.certificates.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha sertifikat olgan o'quvchilar yo'q.</p>` : DB.certificates.map(c => `
        <div class="ilm-work-row">
          <div>
            <strong>${memberLink(c.studentId,c.studentName)}</strong> (${safeText(c.grade)}) — <span style="color:var(--primary);font-weight:700;">${safeText(c.title)}</span>
            <div style="font-size:12px;color:var(--muted);">Sana: ${c.date} • ID: ${c.id}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="btn-secondary" onclick="openCertPdfModal('${c.id}')">PDF Ko'rish</button>
            ${c.delivered
              ? `<span class="badge badge-green">Topshirilgan</span>`
              : `<button class="btn-primary" style="width:auto;margin:0;padding:8px 12px;" onclick="markCertDelivered('${c.id}')">Topshirildi</button>`
            }
          </div>
        </div>
      `).join("")}
    </div>
  `;
}


/* ================= 10. MAKTAB E'LONLARI ================= */
function renderAnnouncements(box) {
  const canManage = currentUser.role === "teacher" || currentUser.role === "homeroom" || currentUser.role === "admin";
  const unseen=DB.announcements.filter(a=>!a.views.includes(currentUser.id));
  if(unseen.length){
    const actor=currentUser.id;
    checked(client.from("announcement_views").upsert(unseen.map(a=>({announcement_id:a.id,user_id:actor})),{ignoreDuplicates:true,onConflict:"announcement_id,user_id"}))
      .then(()=>unseen.forEach(a=>{if(!a.views.includes(actor))a.views.push(actor);})).catch(e=>notify(e.message,"error"));
  }
  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.news} Maktab e’lonlari</h2>
        <p class="page-sub" style="margin:0;">Rasmiy xabarlar va ko'rishlar statistikasi</p>
      </div>
      <button class="btn-secondary" onclick="configurePhoneAlerts()">${localStorage.getItem("mos_phone_" + currentUser.id) ? "Telefon xabarlarini o‘chirish" : "Telefonda xabar olish"}</button>
      ${canManage ? `<button class="btn-primary" style="width:auto;margin:0;" onclick="openAnnModal()">+ E'lon Qo'shish</button>` : ''}
    </header>

    ${DB.announcements.map(a => `
      <article class="card ilm-notice">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <h3 style="color:var(--text);font-size:16px;">${safeText(a.title)}</h3>
            <div style="font-size:12px;color:var(--muted);margin-top:2px;">Muallif: ${memberLink(a.authorId,a.author)} • ${safeText(a.date)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="badge">Ko'rildi: ${a.views.length} kishi</span>
            ${canManage ? `
              <button class="btn-secondary" style="padding:6px 10px;font-size:12px;" onclick="openAnnModal('${a.id}')">Tahrirlash</button>
              <button class="btn-accent" style="padding:6px 10px;font-size:12px;" onclick="deleteAnn('${a.id}')">O'chirish</button>
            ` : ''}
          </div>
        </div>
        <p class="ilm-body-copy">${safeText(a.body)}</p>
      </article>
    `).join("") || '<p class="card">Hozircha e’lon yo‘q.</p>'}
  `;
}

function openAnnModal(editId = null) {
  const item = editId ? DB.announcements.find(a => a.id === editId) : null;
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">${item ? "E'lonni Tahrirlash" : "Yangi E'lon"}</h3>
    <div class="form-group"><label>Sarlavha</label><input id="annTitle" value="${safeText(item ? item.title : '')}" /></div>
    <div class="form-group"><label>Matn</label><textarea id="annBody" rows="4">${safeText(item ? item.body : '')}</textarea></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveAnn('${editId || ''}')">Saqlash</button>
    </div>
  `);
}



/* ================= 11. SUPER ADMIN PANELI ================= */
function filterAdminUsers(input) {
  adminSearch = input.value;
  const cursor = input.selectionStart;
  const box = document.getElementById("mainContent");
  renderAdmin(box);
  const field = box.querySelector("[oninput='filterAdminUsers(this)']");
  if (field) {
    field.focus({preventScroll:true});
    field.setSelectionRange(cursor,cursor);
  }
}

function renderAdmin(box) {
  if (currentUser?.role!=="admin" || currentUser.banned) return box.replaceChildren();
  const studentsCount = DB.users.filter(u => u.role === "student").length;
  const teachersCount = DB.users.filter(u => u.role === "teacher" || u.role === "homeroom").length;
  const bannedCount = DB.users.filter(u => u.banned).length;

  const filteredUsers = DB.users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
                          u.login.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesRole = adminRoleFilter === "all" || u.role === adminRoleFilter ||
      (adminRoleFilter === "banned" && u.banned) ||
      (adminRoleFilter === "awards" && (u.owned.length || DB.certificates.some(c=>c.studentId===u.id)));
    return matchesSearch && matchesRole;
  });

  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.admin} Boshqaruv paneli</h2>
        <p class="page-sub" style="margin:0;">Barcha foydalanuvchilar, ballar va tizim boshqaruvi</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${document.getElementById("adminPortal")?"":'<a class="btn-secondary" href="./admin/" target="_blank" rel="noopener">Alohida panel ↗</a>'}
        <button class="btn-secondary" onclick="manualCloudPull()">Yangilash</button>
        <button class="btn-gold" onclick="openAdminCreateUserModal()">+ Yangi Foydalanuvchi</button>
        <button class="btn-primary" style="width:auto;margin:0;" onclick="openAdminBroadcastModal()">Ommaviy E'lon</button>
      </div>
    </header>
    ${DB.users.some(u => u.staffRequest?.status === "pending") ? `<section class="card"><h3>Rol uchun arizalar</h3>
      ${DB.users.filter(u => u.staffRequest?.status === "pending").map(u => `<div class="form-group">
        <strong>${memberLink(u.id,u.name)} (@${safeText(u.login)})</strong>
        <span>${u.staffRequest.requested_role === "teacher" ? "O‘qituvchi" : "Sinf rahbari"} · ${safeText(u.grade || "")}${u.staffRequest.requested_subject ? " · " + safeText(u.staffRequest.requested_subject) : ""}</span>
        <div><button class="btn-secondary" onclick="reviewStaffRequest('${u.id}',false)">Rad etish</button>
        <button class="btn-gold" onclick="reviewStaffRequest('${u.id}',true)">Tasdiqlash</button></div></div>`).join("")}</section>` : ""}


    <div class="grid-3">
      <div class="card">
        <div class="stat-label">Jami Foydalanuvchilar</div>
        <div class="stat-val">${DB.users.length} nafar</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${studentsCount} o'quvchi • ${teachersCount} ustoz • ${bannedCount} bloklangan</div>
      </div>
      <div class="card">
        <div class="stat-label">Tizim Faolligi</div>
        <div class="stat-val">${DB.rooms.length} kanal / ${DB.tasks.length} vazifa</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">Testlar bazasi: ${getAllTests().length} ta</div>
      </div>
      <div class="card">
        <div class="stat-label">Tezkor Amallar</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <button class="btn-secondary" style="font-size:12px;padding:7px 10px;" onclick="confirmResetWeekly()">Haftalikni 0 qilish</button>
          <button class="btn-secondary" style="font-size:12px;padding:7px 10px;" onclick="exportDatabaseBackup()">Zaxira (JSON)</button>
        </div>
      </div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      <button class="${adminTab === 'users' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='users';renderAdmin(document.getElementById('mainContent'))">Foydalanuvchilar (${DB.users.length})</button>
      <button class="${adminTab === 'rooms' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='rooms';renderAdmin(document.getElementById('mainContent'))">Guruh va Kanallar (${DB.rooms.length})</button>
      <button class="${adminTab === 'certs' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='certs';renderAdmin(document.getElementById('mainContent'))">Sertifikatlar (${DB.certificates.length})</button>
      <button class="${adminTab === 'tasks' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='tasks';renderAdmin(document.getElementById('mainContent'))">Vazifalar (${DB.tasks.length})</button>
    </div>

    ${adminTab === 'users' ? `
      <div class="card" style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;">
        <input type="text" placeholder="Ism yoki login bo'yicha qidirish..." aria-label="Foydalanuvchini qidirish" value="${safeText(adminSearch)}" oninput="filterAdminUsers(this)" style="flex:2;min-width:200px;" />
        <select onchange="adminRoleFilter=this.value;renderAdmin(document.getElementById('mainContent'))" style="flex:1;min-width:150px;">
          <option value="awards" ${adminRoleFilter==='awards'?'selected':''}>Mukofot olganlar</option>
          <option value="banned" ${adminRoleFilter==='banned'?'selected':''}>Bloklanganlar</option>
          <option value="all" ${adminRoleFilter === 'all' ? 'selected' : ''}>Barcha rollar</option>
          <option value="student" ${adminRoleFilter === 'student' ? 'selected' : ''}>O'quvchilar</option>
          <option value="teacher" ${adminRoleFilter === 'teacher' ? 'selected' : ''}>Fan o'qituvchilari</option>
          <option value="homeroom" ${adminRoleFilter === 'homeroom' ? 'selected' : ''}>Sinf rahbarlari</option>
        </select>
      </div>

      <div class="card" style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;min-width:760px;">
          <thead>
            <tr style="border-bottom:1.5px solid var(--border);color:var(--muted);font-size:12px;">
              <th style="padding:10px;">Foydalanuvchi</th>
              <th style="padding:10px;">Rol / Sinf</th>
              <th style="padding:10px;">Login</th>
              <th style="padding:10px;">Balans / Jami</th>
              <th style="padding:10px;">Holat</th>
              <th style="padding:10px;">Boshqaruv</th>
            </tr>
          </thead>
          <tbody>
            ${filteredUsers.map(u => `
              <tr style="border-bottom:1px solid var(--border-soft);${u.banned ? 'background:#FFF1F2;' : ''}">
                <td style="padding:10px;display:flex;align-items:center;gap:8px;">
                  ${renderAvatarHTML(u, 32, 12)}
                  <div>
                    <strong>${memberLink(u.id, u.name,false)}</strong>

                  </div>
                </td>
                <td style="padding:10px;">${safeText(u.role)} ${safeText(u.grade || u.subject || '')}</td>
                <td style="padding:10px;"><code>${safeText(u.login)}</code></td>
                <td style="padding:10px;"><strong>${u.points}</strong> / ${getTotalEarnedPoints(u)}</td>
                <td style="padding:10px;">
                  ${u.banned ? `<span class="badge badge-red">Bloklangan</span>` : `<span class="badge badge-green">Faol</span>`}
                </td>
                <td style="padding:10px;display:flex;gap:5px;flex-wrap:wrap;">
                  <button class="btn-secondary" style="padding:6px 9px;" onclick="openAdminEditUserModal('${u.id}')">Tahrirlash</button>
                  <button class="btn-secondary" onclick="openAwardManager('${u.id}')">Mukofotlar</button>
                  ${u.role === 'student' ? `
                    <button class="btn-secondary" style="padding:6px 9px;" onclick="openAdminPointsModal('${u.id}')">Ball</button>
                    <button class="btn-gold" style="padding:6px 9px;" onclick="openAdminGrantCertModal('${u.id}')">+Sertifikat</button>
                  ` : ''}
                  ${u.id !== currentUser.id && u.role !== 'admin' ? `
                    <button class="btn-secondary" style="padding:6px 9px;" onclick="toggleUserBan('${u.id}')">${u.banned ? 'Ochish' : 'Bloklash'}</button>
                    <button class="btn-accent" style="padding:6px 9px;" onclick="confirmDeleteUser('${u.id}')">O'chirish</button>
                  ` : ''}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : ''}

    ${adminTab === 'rooms' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Guruh va Kanallar</h3>
        ${DB.rooms.map(r => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${safeText(r.name)}</strong> <span class="badge">${r.type}</span>
              <div style="font-size:12px;color:var(--muted);">Yaratuvchi: ${memberLink(r.creatorId,r.creator)} • A'zolar: ${r.id === generalId ? DB.users.length : r.members.length} nafar</div>
            </div>
            ${r.id !== generalId ? `<button class="btn-accent" onclick="adminDeleteRoom('${r.id}')">O'chirish</button>` : `<span class="badge badge-green">Asosiy kanal</span>`}
          </div>
        `).join("")}
      </div>
    ` : ''}

    ${adminTab === 'certs' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Sertifikatlar</h3>
        ${DB.certificates.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha sertifikatlar yo'q.</p>` : DB.certificates.map(c => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${memberLink(c.studentId,c.studentName)}</strong> (${safeText(c.grade)}) — <strong>${safeText(c.title)}</strong>
              <div style="font-size:12px;color:var(--muted);">ID: ${c.id} • Sana: ${c.date}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn-secondary" onclick="openCertPdfModal('${c.id}')">Ko'rish</button>
              <button class="btn-accent" onclick="confirmAwardRemoval('${c.studentId}','${c.id}',true)">Sertifikatni bekor qilish</button>
            </div>
          </div>
        `).join("")}
      </div>
    ` : ''}

    ${adminTab === 'tasks' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Berilgan Vazifalar</h3>
        ${DB.tasks.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha vazifalar yo'q.</p>` : DB.tasks.map(t => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${safeText(t.title)}</strong> <span class="badge">${safeText(t.subject)}</span>
              <div style="font-size:12px;color:var(--muted);">Ustoz: ${memberLink(t.teacherId,t.teacherName)} • Topshirdi: ${t.submissions.length} o'quvchi</div>
            </div>
            <button class="btn-accent" onclick="adminDeleteTask('${t.id}')">O'chirish</button>
          </div>
        `).join("")}
      </div>
    ` : ''}
  `;
}

function openAdminCreateUserModal() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:12px;">Yangi Foydalanuvchi Qo'shish</h3>
    <div class="form-group"><label>Ism va Familiya</label><input id="admNewName" placeholder="To'liq ism" /></div>
    <div class="form-group"><label>Maqomi</label>
      <select id="admNewRole">
        <option value="student">O'quvchi</option>
        <option value="teacher">Fan O'qituvchisi</option>
        <option value="homeroom">Sinf Rahbari</option>
      </select>
    </div>
    <div class="form-group"><label>Sinf (O'quvchi / Sinf rahbari uchun)</label>
      <select id="admNewGrade">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Fan (O'qituvchi uchun)</label>
      <select id="admNewSubj">${SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Login</label><input id="admNewLogin" placeholder="Login" /></div>
    <div class="form-group"><label for="admEmail">Tiklash uchun email</label><input id="admEmail" required type="email" placeholder="ism@example.com" maxlength="254"></div>
    <div class="form-group"><label for="admNewPass">Parol</label><div class="auth-password"><input type="password" id="admNewPass" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Kamida 8 belgi" required><button type="button" class="auth-reveal" aria-controls="admNewPass" aria-label="Parolni ko‘rsatish" aria-pressed="false" onclick="togglePassword(this)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use class="show-icon" href="#eye-open"></use><use class="hide-icon" href="#eye-hidden"></use></svg></button></div></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="adminCreateUser()">Yaratish</button>
    </div>
  `);
}


function openAdminEditUserModal(uid) {
  const u = DB.users.find(x => x.id === uid);
  if (!u) return;
  openModal(`
    <h3 style="color:var(--text);margin-bottom:12px;">Foydalanuvchini Tahrirlash</h3>
    <div class="form-group"><label>Ism Familiya</label><input id="admEdName" value="${safeText(u.name)}" /></div>
    <div class="form-group"><label>Login</label><input id="admEdLogin" value="${safeText(u.login)}" /></div>
    ${u.role !== 'admin' ? `
      <div class="form-group"><label>Sinf</label>
        <select id="admEdGrade">${CLASSES.map(c => `<option value="${c}" ${c === u.grade ? 'selected' : ''}>${c}</option>`).join("")}</select>
      </div>
      <div class="form-group"><label>Fan</label>
        <select id="admEdSubj">${SUBJECTS.map(s => `<option value="${s}" ${s === u.subject ? 'selected' : ''}>${s}</option>`).join("")}</select>
      </div>
    ` : ''}
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="adminSaveUserEdit('${u.id}')">Saqlash</button>
    </div>
  `);
}


function adminTarget(id) {
  if (currentUser?.role !== "admin") return null;
  return DB.users.find(u=>u.id===id);
}

function openAwardManager(id) {
  const user = adminTarget(id);
  if (!user) return;
  const items = STORE_CATALOG.filter(i=>i.type==="frame" || i.type==="title");
  const available = items.filter(i=>!i.archived&&!i.mission&&!user.owned.includes(i.id));
  const certificates = DB.certificates.filter(c=>c.studentId===id);
  function row(item, certificate=false) {
    const active = item.type==="frame" ? user.activeFrame===item.gifKey : user.activeTitle===item.name;
    return `<div class="award-record"><div>${safeText(item.title || item.name)}
      <small>${certificate ? safeText(item.date) : active ? "Profilda faol" : "Olingan"}</small></div>
      <button class="remove-item" data-id="${safeText(item.id)}" onclick="confirmAwardRemoval('${id}',this.dataset.id,${certificate})">Olib tashlash</button></div>`;
  }
  openModal(`<div class="manager">
    <header><h2>Mukofotlar</h2><button type="button" aria-label="Yopish" onclick="closeModal()">×</button></header>
    ${memberIdentity(user)}
    ${[["frame","Ramkalar"],["title","Unvonlar"]].map(([kind,name])=>{
      const owned = items.filter(i=>i.type===kind && user.owned.includes(i.id));
      return `<h3>${name} (${owned.length})</h3>${owned.map(item=>row(item)).join("") || '<p>Hozircha yo‘q.</p>'}`;
    }).join("")}
    <h3>Sertifikatlar (${certificates.length})</h3>
    ${certificates.map(c=>row(c,true)).join("") || '<p>Hozircha yo‘q.</p>'}
    ${available.length ? `<label>Ramka yoki unvon berish
      <select id="grantReward">${available.map(item=>`<option value="${safeText(item.id)}">${item.type==="frame"?"Ramka":"Unvon"} · ${safeText(item.name)}</option>`).join("")}</select></label>
      <button class="btn-primary" onclick="changeAward('${id}','grant',formValue('grantReward'))">Bepul berish</button>` : ""}
    ${user.role==="student" ? `<button class="btn-secondary" onclick="openAdminGrantCertModal('${id}')">Sertifikat berish</button>` : ""}
  </div>`);
}

function confirmAwardRemoval(id, itemId, certificate) {
  const user = adminTarget(id);
  if (!user) return;
  const item = certificate ? DB.certificates.find(c=>c.id===itemId && c.studentId===id)
    : STORE_CATALOG.find(item=>item.id===itemId && user.owned.includes(item.id));
  if (!item) return;
  openModal(`<div class="manager"><h2>Mukofot olib tashlansinmi?</h2>
    <p>${safeText(user.name)} · @${safeText(user.login)}</p>
    <strong>${safeText(item.name || item.title)} ${certificate ? " · "+safeText(item.date) : ""}</strong>
    <p>${certificate ? "Sertifikatning tasdiqlash havolasi ham bekor qilinadi." : "Faol bo‘lsa, profildan ham olib tashlanadi."} Ball qaytarilmaydi.</p>
    <div class="manager-actions"><button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
    <button class="btn-accent" data-item="${safeText(itemId)}" onclick="changeAward('${id}','${certificate?"revoke_certificate":"revoke"}',this.dataset.item)">Olib tashlash</button></div></div>`);
}

function openAdminPointsModal(id) {
  const user = adminTarget(id);
  if (!user || user.role!=="student") return;
  openModal(`<div class="manager">
    <header><h2>Ball boshqaruvi</h2><button aria-label="Yopish" onclick="closeModal()">×</button></header>
    ${memberIdentity(user)}
    <dl class="admin-counts"><div><dt>Balans</dt><dd>${user.points}</dd></div><div><dt>Umumiy</dt><dd>${getTotalEarnedPoints(user)}</dd></div><div><dt>Haftalik</dt><dd>${user.weeklyPoints}</dd></div></dl>
    <form onsubmit="event.preventDefault();applyAdminPoints('${id}')">
      <label>Amal<select id="pointAction"><option value="add">Ball qo‘shish</option><option value="subtract">Ball ayirish</option></select></label>
      <label>Ball miqdori<input id="admPtsDelta" type="number" inputmode="numeric" min="1" max="100000" step="1" required></label>
      <label>Izoh (ixtiyoriy)<input id="pointNote" maxlength="180" placeholder="Masalan, olimpiada natijasi"></label>
      <button class="btn-primary">Saqlash</button>
    </form>
    <button class="btn-secondary" onclick="showPointHistory('${id}')">Ballar tarixi</button>
    <button class="remove-item" onclick="confirmPointsReset('${id}')">Nolga tushirish…</button>
  </div>`);
}

function confirmPointsReset(id) {
  const user = adminTarget(id);
  if (!user || user.role!=="student") return;
  openModal(`<form class="manager" id="resetPoints">
    <h2>Ballni nolga tushirish</h2>
    <p>${safeText(user.name)} · @${safeText(user.login)}</p>
    <label class="reset-choice"><input type="radio" name="scope" value="balance" required>
      <span>Faqat balans (${user.points} ball)<small>Umumiy va haftalik reyting saqlanadi.</small></span></label>
    <label class="reset-choice"><input type="radio" name="scope" value="all" required>
      <span>Balans va ikkala reyting<small>Umumiy ${getTotalEarnedPoints(user)} ball, haftalik ${user.weeklyPoints} ball ham nolga tushadi.</small></span></label>
    <p>Test natijalari va mukofotlar saqlanadi.</p>
    <div class="manager-actions"><button type="button" class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-accent">Nolga tushirish</button></div>
  </form>`);
  const form = document.getElementById("resetPoints");
  form.onsubmit = event => {
    event.preventDefault();
    const include = form.elements.scope.value==="all";
    return change(()=>rpc("admin_reset_points",{target:id,include_ranking:include,
      expected_balance:user.points,expected_week:user.weeklyPoints,expected_spent:user.spentPoints}),
      {message:"Ballar yangilandi."});
  };
}

async function showPointHistory(id) {
  const user = adminTarget(id);
  if (!user) return;
  openModal(`<div class="manager"><header><h2>Oxirgi 30 ta amal</h2><button aria-label="Yopish" onclick="closeModal()">×</button></header>
    ${memberIdentity(user)}<section id="pointHistory">Yuklanmoqda…</section>
    <button class="btn-secondary" onclick="openAdminPointsModal('${id}')">Orqaga</button></div>`);
  const area = document.getElementById("pointHistory");
  try {
    const rows = await checked(client.from("point_events").select("delta,created_at,reason")
      .eq("user_id",id).order("created_at",{ascending:false}).limit(30));
    if (!area.isConnected) return;
    area.innerHTML = rows.map(row=>{
      const reward = STORE_CATALOG.find(i=>row.reason==="reward:"+i.id);
      const label = reward ? reward.name : row.reason.startsWith("m_") ? "Kunlik topshiriq" : row.reason;
      return `<div class="award-record"><div>${safeText(label)}<small>${safeText(new Date(row.created_at).toLocaleString("uz-UZ"))}</small></div>
        <strong>${row.delta>0?"+":""}${row.delta}</strong></div>`;
    }).join("") || "<p>Hali amal yo‘q.</p>";
  } catch { area.textContent = "Tarixni yuklab bo‘lmadi."; }
}

function openAdminGrantCertModal(uid) {
  const u = DB.users.find(x => x.id === uid);
  const certs = saleItems().filter(i => i.type === "certificate");
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Sertifikat Taqdim Etish</h3>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">O'quvchi: <strong>${memberLink(u.id, u.name,false)}</strong> (${safeText(u.grade)})</p>
    <div class="form-group"><label>Sertifikat turini tanlang</label>
      <select id="admCertSelect">
        ${certs.map(c => `<option value="${c.id}">${safeText(c.name)}</option>`).join("")}
      </select>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-gold" onclick="adminGrantCert('${u.id}')">Sertifikatni Berish</button>
    </div>
  `);
}



function openAdminBroadcastModal() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Barcha Kanallarga Ommaviy Xabar</h3>
    <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Ushbu xabar tizimdagi barcha guruh va kanallarga bir vaqtda yuboriladi</p>
    <div class="form-group"><label>Xabar matni</label><textarea id="admBroadMsg" rows="3" placeholder="Muhim xabar matnini yozing..."></textarea></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="sendAdminBroadcast()">Barchaga Yuborish</button>
    </div>
  `);
}





function exportDatabaseBackup() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(DB, null, 2));
  const dl = document.createElement("a");
  dl.setAttribute("href", dataStr);
  dl.setAttribute("download", `IlmNuri_Backup_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(dl);
  dl.click();
  dl.remove();
  notify("Tizim zaxira fayli yuklab olindi!", "success");
}

function confirmResetWeekly() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Haftalik Reytingni Yangilash</h3>
    <p style="font-size:14px;color:var(--muted);margin-bottom:16px;">Barcha o'quvchilarning haftalik ballarini 0 ga tushirmoqchimisiz? Umumiy ballar saqlanib qoladi.</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="executeResetWeekly()">Tasdiqlash</button>
    </div>
  `);
}


function confirmDeleteUser(uid) {
  const user = adminTarget(uid);
  if (!user || user.role==="admin" || user.id===currentUser.id) return;
  const uname = user.name+" (@"+user.login+")";
  openModal(`
    <h3 style="color:var(--accent);margin-bottom:8px;">Foydalanuvchini O'chirish</h3>
    <p style="font-size:14px;color:var(--muted);margin-bottom:16px;"><strong>${safeText(uname)}</strong> hisobini o‘chirasizmi? Ballari, mukofotlari, sertifikatlari va topshirgan ishlari ham o‘chadi. Buni ortga qaytarib bo‘lmaydi.</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-accent" onclick="executeDeleteUser('${uid}')">O'chirish</button>
    </div>
  `);
}


/* Modal Helpers */
function openModal(html) {
  const card = document.getElementById("modalCard");
  card.innerHTML = html;
  card.scrollTop = 0;
  document.getElementById("modalBackdrop").classList.remove("hidden");
  revealPanel(card);
}
function closeModal() {
  const card=document.getElementById("modalCard");
  concealPasswords(card);
  card.querySelectorAll('input[type="password"]').forEach(input=>{input.value="";});
  document.getElementById("modalBackdrop").classList.add("hidden");
  if (card.querySelector("#profileSettings")) {
    card.replaceChildren();
    document.querySelector('[aria-controls="profileSettings"]')?.focus();
  }
}
function closeModalOnBg(e) { if (e.target.id === "modalBackdrop") closeModal(); }

/* IlmNuri premium theme switch */
(function(){
 const root=document.documentElement;
 function paint(btn){
  const dark=root.dataset.theme==="dark";
  btn.innerHTML='<span class="theme-toggle-icon" aria-hidden="true">'+(dark?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/></svg>')+'</span><span class="theme-toggle-copy"><strong>'+(dark?'Yorug‘ rejim':'Tungi rejim')+'</strong><small>'+(dark?'Kunduzgi ko‘rinishga o‘tish':'Tungi ko‘rinishga o‘tish')+'</small></span><span class="theme-toggle-track" aria-hidden="true"><i></i></span>';
  btn.setAttribute("aria-label",dark?"Yorug‘ rejimga o‘tish":"Tungi rejimga o‘tish");
  btn.setAttribute("aria-pressed",dark?"true":"false");
  btn.title=dark?"Yorug‘ rejimga o‘tish":"Tungi rejimga o‘tish";
 }
 function mount(){
  const topbar=document.querySelector(".topbar"),right=topbar&&topbar.lastElementChild;
  if(!right||document.getElementById("themeToggleBtn"))return;
  const btn=document.createElement("button");
  btn.type="button";btn.id="themeToggleBtn";btn.className="theme-toggle";
  paint(btn);
  btn.addEventListener("click",function(){
   const next=root.dataset.theme==="dark"?"light":"dark";
   root.dataset.theme=next;
   try{localStorage.setItem("maktabos_theme_v1",next);}catch(e){}
   paint(btn);
   document.getElementById("profileNightMode")?.setAttribute("aria-pressed", String(next === "dark"));
  });
  right.insertBefore(btn,right.firstChild);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();


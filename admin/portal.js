"use strict";
const mainPanel=document.getElementById("mainContent");
const gate=document.getElementById("gate");
const leave=document.getElementById("leave");
function lockPortal(message,link,label){
  document.querySelector(".portal-bar small").hidden=true;
  mainPanel.hidden=leave.hidden=true;
  mainPanel.replaceChildren();
  closeModal();
  document.getElementById("modalCard").replaceChildren();
  gate.hidden=false;
  document.getElementById("gateInfo").textContent=message;
  const button=document.getElementById("gateLink");
  button.href=link;
  button.textContent=label;
  button.hidden=false;
  currentUser=null;
  sessionId=null;
  DB=emptyModel();
}
function signedOut(){
  lockPortal("Davom etish uchun hisobingizga kiring.","./?admin=1","IlmNuri orqali kirish");
}
function denied(){
  lockPortal("Bu sahifa siz uchun mavjud emas.","./","IlmNuri’ga qaytish");
}
currentView="admin";
updateTopbar=()=>{};
navigate=async view=>{
  if(!currentUser || currentUser.role!=="admin" || currentUser.banned)return denied();
  if(view!=="admin"){location.assign("./");return;}
  document.querySelector(".portal-bar small").hidden=false;
  renderAdmin(mainPanel);
  gate.hidden=true;
  mainPanel.hidden=leave.hidden=false;
};
startDirectChat=()=>notify("Yozishmalar uchun IlmNuri’da Chatlar bo‘limini oching.");
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});
window.addEventListener("pageshow",e=>{if(e.persisted)location.reload();});
async function bootPortal(){
  try{
    connectBackend();
    client.auth.onAuthStateChange((event,session)=>{
      if(event==="SIGNED_OUT" || (sessionId && session?.user.id!==sessionId)) signedOut();
    });
    if(!(await checked(client.auth.getSession())).session)return signedOut();
    const {user}=await checked(client.auth.getUser());
    const profile=await checked(client.from("profiles").select("role,banned").eq("id",user.id).maybeSingle());
    if(profile?.role!=="admin" || profile.banned)return denied();
    sessionId=user.id;
    if(await pullForPage())await navigate("admin");
  }catch{
    lockPortal("Seansni tekshirib bo‘lmadi. Internetni tekshirib qayta urinib ko‘ring.","./admin/","Qayta urinish");
  }
}
bootPortal();

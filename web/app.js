// VIBEKO local profile persistence. Data is saved in this browser on this device.
const STORAGE_KEY = "vibeko.account.v1";
const defaults = { email:"", username:"smerk3r", nickname:"smerk3r", bio:"Создатель VIBEKO. Добро пожаловать!", theme:"light", language:"ru", notifications:true };
let account;
try { account = {...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")}; }
catch { account = {...defaults}; }
function saveAccount(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(account)); renderAccount(); }
function renderAccount(){
  const nickname=document.getElementById("profileNickname");
  nickname.innerHTML="";
  nickname.append(document.createTextNode(account.nickname+" "));
  const badge=document.createElement("span"); badge.className="owner-badge"; badge.textContent="✦ OWNER"; nickname.append(badge);
  document.getElementById("profileUsername").textContent="@"+account.username;
  document.getElementById("profileBio").textContent=account.bio;
  document.getElementById("profileEmail").textContent=account.email ? "✉ "+account.email : "Почта не указана";
  document.querySelectorAll(".mini-avatar,.profile-avatar").forEach(el=>{ if(el.classList.contains("mini-avatar")) el.textContent=(account.nickname[0]||"V").toUpperCase(); else el.firstChild.textContent=(account.nickname[0]||"V").toUpperCase(); });
  document.documentElement.dataset.theme=account.theme==="dark"?"dark":"light";
  document.getElementById("themeToggle").textContent=account.theme==="dark"?"☼":"◐";
  document.getElementById("themeValue").textContent=account.theme==="dark"?"Тёмная":"Светлая";
}
function editAccount(){
  const email=prompt("Почта (email):",account.email); if(email===null)return;
  const username=prompt("Уникальный username без @:",account.username); if(username===null)return;
  const nickname=prompt("Отображаемый ник:",account.nickname); if(nickname===null)return;
  if(username.trim() && /^[a-zA-Z0-9_.]{3,24}$/.test(username.trim())){
    account.email=email.trim(); account.username=username.trim(); account.nickname=nickname.trim()||username.trim(); saveAccount();
  } else alert("Username: 3–24 символа, только латиница, цифры, _ и .");
}
document.getElementById("editProfile").addEventListener("click",editAccount);
document.getElementById("editAccount").addEventListener("click",editAccount);
document.getElementById("editBio").addEventListener("click",()=>{const v=prompt("Описание профиля:",account.bio);if(v!==null){account.bio=v.trim();saveAccount();}});
document.getElementById("toggleThemeSetting").addEventListener("click",()=>{account.theme=account.theme==="dark"?"light":"dark";saveAccount();});
document.getElementById("resetSettings").addEventListener("click",()=>{if(confirm("Сбросить профиль и настройки на этом устройстве?")){account={...defaults};saveAccount();}});
document.getElementById("themeToggle").addEventListener("click",()=>{account.theme=account.theme==="dark"?"light":"dark";saveAccount();});
renderAccount();

const tabs=[...document.querySelectorAll(".tab")],views=[...document.querySelectorAll(".view")];
function showView(name){tabs.forEach(t=>t.classList.toggle("active",t.dataset.tab===name));views.forEach(v=>v.classList.toggle("active",v.id===name+"View"));document.getElementById("chatPanel")?.classList.remove("open");document.getElementById("chatList")?.classList.remove("hidden");}
tabs.forEach(t=>t.addEventListener("click",()=>showView(t.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.querySelectorAll(".chat-item").forEach(item=>item.addEventListener("click",()=>{document.getElementById("chatPanel").classList.add("open");document.getElementById("chatList").classList.add("hidden");}));
document.getElementById("backChats").addEventListener("click",()=>{document.getElementById("chatPanel").classList.remove("open");document.getElementById("chatList").classList.remove("hidden");});
const MESSAGE_KEY="vibeko.messages.mason.v1";
let savedMessages=[];try{savedMessages=JSON.parse(localStorage.getItem(MESSAGE_KEY)||"[]");}catch{savedMessages=[];}
function appendMessage(text,time){const bubble=document.createElement("div");bubble.className="bubble outgoing";bubble.textContent=text;const stamp=document.createElement("small");stamp.textContent=time;bubble.append(stamp);document.getElementById("messages").append(bubble);}
savedMessages.forEach(m=>appendMessage(m.text,m.time));
document.getElementById("messageForm").addEventListener("submit",e=>{e.preventDefault();const input=document.getElementById("messageInput"),value=input.value.trim();if(!value)return;const time=new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});appendMessage(value,time);savedMessages.push({text:value,time});localStorage.setItem(MESSAGE_KEY,JSON.stringify(savedMessages));input.value="";document.getElementById("messages").scrollTop=99999;});
document.getElementById("chatSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".chat-item").forEach(i=>i.style.display=i.textContent.toLowerCase().includes(q)?"flex":"none");});
document.querySelectorAll(".join-btn").forEach(b=>b.addEventListener("click",()=>b.textContent=b.textContent==="Войти"?"Вы в группе":"Войти"));
document.querySelectorAll(".buy-btn").forEach(b=>b.addEventListener("click",()=>b.textContent="Скоро"));

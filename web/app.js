"use strict";
const ACCOUNT_KEY="vibeko.account.v3";
const MESSAGE_KEY="vibeko.messages.v2";
const CHANNEL_KEY="vibeko.channels.v1";
const defaults={email:"",username:"",nickname:"",bio:"",theme:"light",language:"ru",notifications:true,registered:false};
let account={...defaults};
try{account={...defaults,...JSON.parse(localStorage.getItem(ACCOUNT_KEY)||"{}")};}catch{}
const $=id=>document.getElementById(id);
function persist(){localStorage.setItem(ACCOUNT_KEY,JSON.stringify(account));renderAccount();}
function renderAccount(){
 if(account.registered){
  $("profileNickname").textContent=account.nickname;
  if(account.username.toLowerCase()==="smerk3r"){const badge=document.createElement("span");badge.className="owner-badge";badge.textContent="✦ OWNER";$("profileNickname").append(" ",badge);}
  $("profileUsername").textContent="@"+account.username;
  $("profileBio").textContent=account.bio||"Профиль VIBEKO";
  $("profileEmail").textContent="✉ "+account.email;
  document.querySelectorAll(".mini-avatar,.profile-avatar").forEach(el=>{const initial=(account.nickname[0]||"V").toUpperCase();if(el.classList.contains("mini-avatar"))el.textContent=initial;else el.firstChild.textContent=initial;});
 }
 document.documentElement.dataset.theme=account.theme==="dark"?"dark":"light";
 $("themeToggle").textContent=account.theme==="dark"?"☼":"◐";
 $("themeValue").textContent=account.theme==="dark"?"Тёмная":"Светлая";
 const needsRegistration=!account.registered;$("authScreen").classList.toggle("visible",needsRegistration);document.body.classList.toggle("auth-required",needsRegistration);
}
function showView(name){
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===name+"View"));
 $("chatPanel").classList.remove("open");$("chatList").classList.remove("hidden");
}
$("registerForm").addEventListener("submit",e=>{
 e.preventDefault();
 const email=$("regEmail").value.trim().toLowerCase(),username=$("regUsername").value.trim().replace(/^@/,""),nickname=$("regNickname").value.trim(),password=$("regPassword").value,passwordConfirm=$("regPasswordConfirm").value;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert("Проверь адрес электронной почты.");return;}
 if(!/^[a-zA-Z0-9_.]{3,24}$/.test(username)){alert("Username должен содержать 3–24 символа: латиница, цифры, _ или .");return;}
 if(password.length<8){alert("Пароль должен быть не короче 8 символов.");return;}
 if(password!==passwordConfirm){alert("Пароли не совпадают. Проверь оба поля.");return;}
 // Passwords are deliberately not saved in local storage. Real authentication and email verification require a secure server.
 account={...account,email,username,nickname,bio:"",registered:true};
 $("regPassword").value="";$("regPasswordConfirm").value="";persist();alert("Профиль создан на этом устройстве. Подтверждение email пока недоступно — почтовый сервер ещё не подключён.");
});
function editAccount(){
 const email=prompt("Почта:",account.email);if(email===null)return;
 const username=prompt("Username без @:",account.username);if(username===null)return;
 const nickname=prompt("Отображаемый ник:",account.nickname);if(nickname===null)return;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){alert("Некорректная почта.");return;}
 if(!/^[a-zA-Z0-9_.]{3,24}$/.test(username.trim())){alert("Некорректный username.");return;}
 account.email=email.trim();account.username=username.trim();account.nickname=nickname.trim()||username.trim();persist();
}
$("editProfile").addEventListener("click",editAccount);
$("editAccount").addEventListener("click",editAccount);
$("editBio").addEventListener("click",()=>{const v=prompt("Описание профиля:",account.bio);if(v!==null){account.bio=v.trim();persist();}});
function toggleTheme(){account.theme=account.theme==="dark"?"light":"dark";persist();}
$("toggleThemeSetting").addEventListener("click",toggleTheme);$("themeToggle").addEventListener("click",toggleTheme);
$("resetSettings").addEventListener("click",()=>{if(confirm("Удалить локальный профиль и настройки?")){localStorage.removeItem(ACCOUNT_KEY);account={...defaults};renderAccount();}});
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showView(t.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.querySelectorAll(".chat-item").forEach(item=>item.addEventListener("click",()=>{$("chatPanel").classList.add("open");$("chatList").classList.add("hidden");}));
$("backChats").addEventListener("click",()=>{$("chatPanel").classList.remove("open");$("chatList").classList.remove("hidden");});
let messages=[];try{messages=JSON.parse(localStorage.getItem(MESSAGE_KEY)||"[]");}catch{}
function addMessage(m){const bubble=document.createElement("div");bubble.className="bubble outgoing";bubble.textContent=m.text;const time=document.createElement("small");time.textContent=m.time;bubble.append(time);$("messages").append(bubble);}
messages.forEach(addMessage);
$("messageForm").addEventListener("submit",e=>{e.preventDefault();const input=$("messageInput"),value=input.value.trim();if(!value)return;const m={text:value,time:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})};messages.push(m);localStorage.setItem(MESSAGE_KEY,JSON.stringify(messages));addMessage(m);input.value="";});
$("chatSearch").addEventListener("input",e=>{const note=$("chatList").querySelector(".empty-note");if(note)note.textContent=e.target.value?"Чаты не найдены.":"Пока нет чатов. Здесь появятся реальные диалоги после подключения сервера.";});
document.querySelectorAll(".feed-actions button").forEach(b=>b.addEventListener("click",()=>{b.classList.toggle("selected");const count=b.querySelector("span");if(count){const n=parseInt(count.textContent,10)||0;count.textContent=String(n+(b.classList.contains("selected")?1:-1));}}));
document.querySelectorAll(".story").forEach(b=>b.addEventListener("click",()=>alert("Истории появятся после подключения сервера VIBEKO.")));

document.querySelectorAll(".buy-btn").forEach(b=>b.addEventListener("click",()=>alert("Магазин пока демонстрационный. Покупки будут доступны после подключения аккаунтов и платёжной системы.")));

let channels=[];try{channels=JSON.parse(localStorage.getItem(CHANNEL_KEY)||"[]");}catch{}
function renderChannels(){
 const list=$("channelList");list.replaceChildren();
 if(!channels.length){const empty=document.createElement("div");empty.className="empty-note";empty.textContent="Каналов пока нет. Создай первый канал.";list.append(empty);return;}
 channels.forEach(channel=>{
  const card=document.createElement("article");card.className="channel-card glass";
  const mark=document.createElement("div");mark.className="channel-mark";mark.textContent=(channel.name[0]||"V").toUpperCase();
  const copy=document.createElement("div");copy.className="channel-copy";
  const title=document.createElement("b");title.textContent=channel.name+(channel.badge?"  ✓":"");
  const desc=document.createElement("span");desc.textContent=channel.description||"Канал VIBEKO";
  const meta=document.createElement("small");meta.textContent="@"+account.username+" · создан на этом устройстве";
  copy.append(title,desc,meta);card.append(mark,copy);list.append(card);
 });
}
$("createChannelBtn").addEventListener("click",()=>{
 const name=prompt("Название канала (до 40 символов):");if(name===null)return;
 const cleanName=name.trim().slice(0,40);if(cleanName.length<2){alert("Название должно содержать хотя бы 2 символа.");return;}
 const description=prompt("Описание канала (необязательно):","")||"";
 const badge=confirm("Добавить декоративную галочку рядом с названием? Она не является официальной проверкой личности.");
 channels.unshift({id:crypto.randomUUID(),name:cleanName,description:description.trim().slice(0,140),badge,createdAt:new Date().toISOString()});
 localStorage.setItem(CHANNEL_KEY,JSON.stringify(channels));renderChannels();
});
renderChannels();
$("ownerPanelBtn").addEventListener("click",()=>alert("Панель OWNER будет подключена к серверу в следующем этапе."));
document.querySelector(".text-btn").addEventListener("click",()=>showView("home"));
renderAccount();

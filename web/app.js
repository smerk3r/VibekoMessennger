const tabs = [...document.querySelectorAll(".tab")];
const views = [...document.querySelectorAll(".view")];
function showView(name) {
  tabs.forEach(tab => tab.classList.toggle("active", tab.dataset.tab === name));
  views.forEach(view => view.classList.toggle("active", view.id === name + "View"));
  document.getElementById("chatPanel")?.classList.remove("open");
  document.getElementById("chatList")?.classList.remove("hidden");
}
tabs.forEach(tab => tab.addEventListener("click", () => showView(tab.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showView(button.dataset.go)));
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.textContent = dark ? "☼" : "◐";
});
document.querySelectorAll(".chat-item").forEach(item => item.addEventListener("click", () => {
  document.getElementById("chatPanel").classList.add("open");
  document.getElementById("chatList").classList.add("hidden");
}));
document.getElementById("backChats").addEventListener("click", () => {
  document.getElementById("chatPanel").classList.remove("open");
  document.getElementById("chatList").classList.remove("hidden");
});
document.getElementById("messageForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("messageInput");
  const value = input.value.trim();
  if (!value) return;
  const bubble = document.createElement("div");
  bubble.className = "bubble outgoing";
  bubble.textContent = value;
  const time = document.createElement("small");
  time.textContent = new Date().toLocaleTimeString("ru-RU", {hour:"2-digit",minute:"2-digit"});
  bubble.append(time);
  document.getElementById("messages").append(bubble);
  input.value = "";
  document.getElementById("messages").scrollTop = 99999;
});
document.getElementById("chatSearch").addEventListener("input", event => {
  const query = event.target.value.toLowerCase();
  document.querySelectorAll(".chat-item").forEach(item => item.style.display = item.textContent.toLowerCase().includes(query) ? "flex" : "none");
});
document.querySelectorAll(".join-btn").forEach(button => button.addEventListener("click", () => {
  button.textContent = button.textContent === "Войти" ? "Вы в группе" : "Войти";
}));
document.querySelectorAll(".buy-btn").forEach(button => button.addEventListener("click", () => {
  button.textContent = "Скоро";
}));

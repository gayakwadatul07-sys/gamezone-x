const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

$("#year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// News category filters and search
let activeFilter = "all";
function filterNews() {
  const term = $("#searchInput").value.trim().toLowerCase();
  $$(".news-card").forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesText = card.textContent.toLowerCase().includes(term);
    card.hidden = !(matchesCategory && matchesText);
  });
}
$$(".filter").forEach(button => button.addEventListener("click", () => {
  $$(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  filterNews();
}));
$("#searchInput").addEventListener("input", filterNews);

// Sensitivity scaler
function updateSensitivity() {
  const raw = Number($("#sensValue").value);
  const factor = Number($("#sensScale").value);
  const result = Number.isFinite(raw) ? Math.max(0, Math.round(raw * factor)) : 0;
  $("#sensResult").textContent = result;
}
$("#sensValue").addEventListener("input", updateSensitivity);
$("#sensScale").addEventListener("change", updateSensitivity);

// Session planner
$("#planButton").addEventListener("click", () => {
  const total = Number($("#sessionTime").value);
  const warm = Math.round(total * .2);
  const drills = Math.round(total * .6);
  const review = total - warm - drills;
  $("#sessionResult").innerHTML = `<strong>${total}-minute plan</strong><br>Warm-up: ${warm} min · Skill drills: ${drills} min · Review: ${review} min`;
});

// Local-only community board. It is deliberately not presented as a public forum.
const STORAGE_KEY = "gamezone-x-local-posts";
function loadPosts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function renderPosts() {
  const posts = loadPosts();
  $("#postCount").textContent = `${posts.length} POST${posts.length === 1 ? "" : "S"}`;
  const list = $("#postList");
  list.replaceChildren();
  if (!posts.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No posts yet. Be the first to start the conversation.";
    list.append(empty);
    return;
  }
  posts.slice().reverse().forEach(post => {
    const article = document.createElement("article");
    article.className = "post-item";
    const heading = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = post.name;
    const time = document.createElement("time");
    time.textContent = new Date(post.created).toLocaleString();
    const message = document.createElement("p");
    message.textContent = post.message;
    heading.append(name, time);
    article.append(heading, message);
    list.append(article);
  });
}
$("#postForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#playerName").value.trim();
  const message = $("#postText").value.trim();
  if (!name || !message) return;
  const posts = loadPosts();
  posts.push({ name, message, created: Date.now() });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts.slice(-30)));
    $("#postText").value = "";
    renderPosts();
  } catch {
    alert("Could not save this post in your browser. Check your device storage settings.");
  }
});
renderPosts();

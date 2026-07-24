/* ============================================================
   Ember — a local-first PWA for capturing and building ideas.
   No frameworks, no build step. State lives in localStorage;
   Claude is called directly from the browser with the user's key.
   ============================================================ */

/* ---------- Icons (24x24 Material-style paths) ---------- */
const ICONS = {
  search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.5 6.5 0 1 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5",
  settings: "M3 17v2h6v-2H3M3 5v2h10V5H3m10 16v-2h8v-2h-8v-2h-2v6h2M7 9v2H3v2h4v2h2V9H7m14 4v-2H11v2h10m0-6V5h-6v2h6z",
  chevron: "M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z",
  back: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  star: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  bubble: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
  trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12M19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  arrowUp: "M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z",
  arrowRight: "M4 11v2h12l-5.5 5.5 1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5 16 11H4z",
  send: "M2 21l21-9L2 3v7l15 2-15 2v7z",
  lightbulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  briefcase: "M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6 0h-4V4h4v2z",
  box: "M12 2 4 6v12l8 4 8-4V6l-8-4zm0 2.24L17.76 7 12 9.76 6.24 7 12 4.24zM6 8.47l5 2.5v6.53l-5-2.5V8.47zm13 6.53-5 2.5v-6.53l5-2.5v6.53z",
  grid: "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z",
  pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  sparkles: "M12 2l1.6 4.6L18 8l-4.4 1.4L12 14l-1.6-4.6L6 8l4.4-1.4L12 2zm6 10l.9 2.6L21 15l-2.1.4L18 18l-.9-2.6L15 15l2.1-.4L18 12zM6 14l.9 2.6L9 17l-2.1.4L6 20l-.9-2.6L3 17l2.1-.4L6 14z",
  sparkle: "M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z",
  wrench: "M22 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L8 5 5 8 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1 3.1-3.1z",
  archive: "M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z",
  flag: "M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z",
  cpu: "M9 2v2H7v2H5v2H3v2h2v2H3v2h2v2h2v2h2v2h2v-2h2v2h2v-2h2v-2h2v-2h-2v-2h2v-2h-2V8h2V6h-2V4h-2V2h-2v2h-2V2h-2v2H9V2zm0 6h6v6H9V8z",
  check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  warning: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
};
function svg(name, size = 20) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${ICONS[name] || ''}"/></svg>`;
}

/* ---------- Domain metadata ---------- */
const CATEGORIES = [
  { key: "Invention", color: "#fa9e29", icon: "lightbulb" },
  { key: "Business",  color: "#33a685", icon: "briefcase" },
  { key: "Product",   color: "#5c8cf0", icon: "box" },
  { key: "App",       color: "#8c6bee", icon: "grid" },
  { key: "Content",   color: "#eb6690", icon: "pencil" },
  { key: "Personal",  color: "#f27d5c", icon: "heart" },
  { key: "Other",     color: "#8c94a3", icon: "sparkles" },
];
const STATUSES = [
  { key: "Spark",     color: "#fa9e29", icon: "sparkle" },
  { key: "Exploring", color: "#5c8cf0", icon: "search" },
  { key: "Building",  color: "#8c6bee", icon: "wrench" },
  { key: "Shipped",   color: "#33b37a", icon: "send" },
  { key: "Archived",  color: "#8c94a3", icon: "archive" },
];
const catMeta = k => CATEGORIES.find(c => c.key === k) || CATEGORIES[6];
const statMeta = k => STATUSES.find(s => s.key === k) || STATUSES[0];
const statOrder = k => Math.max(0, STATUSES.findIndex(s => s.key === k));

const MODELS = [
  { id: "claude-sonnet-5", name: "Claude Sonnet 5", blurb: "Balanced speed and depth — a great default." },
  { id: "claude-opus-4-8", name: "Claude Opus 4.8", blurb: "Deepest reasoning for hard build problems." },
  { id: "claude-haiku-4-5-20251001", name: "Claude Haiku 4.5", blurb: "Fastest and lightest for quick brainstorming." },
];

/* ---------- Storage ---------- */
const LS = {
  ideas: "ember.ideas.v1",
  apiKey: "ember.apiKey",
  model: "ember.model",
  installTip: "ember.installTipDismissed",
};
function loadIdeas() {
  try { return JSON.parse(localStorage.getItem(LS.ideas)) || []; }
  catch { return []; }
}
function saveIdeas() { localStorage.setItem(LS.ideas, JSON.stringify(state.ideas)); }
const getKey = () => localStorage.getItem(LS.apiKey) || "";
const setKey = k => k ? localStorage.setItem(LS.apiKey, k) : localStorage.removeItem(LS.apiKey);
const getModel = () => localStorage.getItem(LS.model) || MODELS[0].id;
const setModel = m => localStorage.setItem(LS.model, m);

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2));

/* ---------- App state ---------- */
const state = {
  ideas: loadIdeas(),
  route: { view: "list", ideaId: null },
  search: "",
  categoryFilter: null,
  favoritesOnly: false,
};

const findIdea = id => state.ideas.find(i => i.id === id);

/* ---------- Utilities ---------- */
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}
function fmtDate(ts) {
  try { return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); }
  catch { return ""; }
}
function fmtDateTime(ts) {
  try { return new Date(ts).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }
  catch { return ""; }
}
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; }, 1600);
  setTimeout(() => t.remove(), 2000);
}

/* ---------- Navigation (history-backed) ---------- */
function navigate(view, ideaId = null, replace = false) {
  state.route = { view, ideaId };
  const entry = { view, ideaId };
  if (replace) history.replaceState(entry, "");
  else history.pushState(entry, "");
  render();
}
window.addEventListener("popstate", e => {
  state.route = e.state || { view: "list", ideaId: null };
  // Guard against a stale idea id (e.g. after deletion).
  if (state.route.view !== "list" && !findIdea(state.route.ideaId)) {
    state.route = { view: "list", ideaId: null };
  }
  render();
});

/* ============================================================
   Rendering
   ============================================================ */
const app = () => document.getElementById("app");
const fab = () => document.getElementById("fab");

function render() {
  const { view } = state.route;
  app().className = "view-" + view;
  if (view === "detail") return renderDetail();
  if (view === "chat") return renderChat();
  return renderList();
}

/* ---------- List view ---------- */
function renderList() {
  fab().hidden = false;
  const ideas = state.ideas;

  let inner;
  if (ideas.length === 0) {
    inner = emptyState();
  } else {
    const filtered = filterIdeas(ideas);
    inner = `
      <div class="search">
        ${svg("search", 18)}
        <input id="searchInput" type="text" inputmode="search" placeholder="Search ideas" value="${esc(state.search)}" />
      </div>
      <div class="filters" id="filters">${filterChips()}</div>
      <div class="cards">
        ${filtered.length ? filtered.map(ideaCard).join("") :
          `<div class="empty"><p class="muted">No ideas match your filters.</p></div>`}
      </div>`;
  }

  app().innerHTML = `
    <div class="topbar">
      <div class="brand"><img class="flame" src="icons/icon-192.png" alt="" /> Ember</div>
      <div class="spacer"></div>
      <button class="icon-btn" data-action="settings" aria-label="Settings">${svg("settings")}</button>
    </div>
    ${installTip()}
    ${inner}`;

  // Wire up
  const s = document.getElementById("searchInput");
  if (s) {
    s.addEventListener("input", e => {
      state.search = e.target.value;
      refreshCards();
    });
  }
}

function filterIdeas(ideas) {
  const q = state.search.trim().toLowerCase();
  return ideas
    .filter(i => {
      const matchQ = !q || i.title.toLowerCase().includes(q) || (i.summary || "").toLowerCase().includes(q);
      const matchC = !state.categoryFilter || i.category === state.categoryFilter;
      const matchF = !state.favoritesOnly || i.favorite;
      return matchQ && matchC && matchF;
    })
    .sort((a, b) => {
      if (!!b.favorite !== !!a.favorite) return b.favorite ? 1 : -1;
      if (statOrder(a.status) !== statOrder(b.status)) return statOrder(a.status) - statOrder(b.status);
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
}

function refreshCards() {
  const container = document.querySelector(".cards");
  if (!container) return;
  const filtered = filterIdeas(state.ideas);
  container.innerHTML = filtered.length ? filtered.map(ideaCard).join("")
    : `<div class="empty"><p class="muted">No ideas match your filters.</p></div>`;
}

function filterChips() {
  const parts = [];
  parts.push(chipBtn("Favorites", "star", state.favoritesOnly, "#e74a1b", "fav"));
  parts.push(chipBtn("All", "grid", !state.categoryFilter, "#fa941e", "all"));
  for (const c of CATEGORIES) {
    parts.push(chipBtn(c.key, c.icon, state.categoryFilter === c.key, c.color, "cat:" + c.key));
  }
  return parts.join("");
}
function chipBtn(label, icon, selected, color, key) {
  const style = selected ? `style="background:${color}"` : "";
  return `<button class="chip ${selected ? "selected" : ""}" ${style} data-filter="${esc(key)}">${svg(icon, 14)}${esc(label)}</button>`;
}

function ideaCard(i) {
  const c = catMeta(i.category), st = statMeta(i.status);
  const tcount = (i.thoughts || []).length;
  return `
    <button class="card fade-in" data-open="${i.id}">
      <div class="tile" style="background:linear-gradient(135deg, ${c.color}, ${c.color}99)">${svg(c.icon, 24)}</div>
      <div class="body">
        <div class="title">
          <span class="name">${esc(i.title)}</span>
          ${i.favorite ? `<span class="star">${svg("star", 14)}</span>` : ""}
        </div>
        ${i.summary ? `<div class="summary">${esc(i.summary)}</div>` : ""}
        <div class="meta">
          <span class="pill" style="color:${st.color};background:${st.color}22">${svg(st.icon, 12)}${esc(i.status)}</span>
          ${tcount ? `<span class="count">${svg("bubble", 13)}${tcount}</span>` : ""}
          ${(i.messages || []).length ? `<span class="count">${svg("sparkle", 13)}${(i.messages||[]).length}</span>` : ""}
        </div>
      </div>
      <span class="chev">${svg("chevron", 20)}</span>
    </button>`;
}

function emptyState() {
  return `
    <div class="empty fade-in">
      <div class="orb">${svg("sparkles", 42)}</div>
      <h2>Capture your first spark</h2>
      <p>Every big thing starts as a fleeting idea. Jot it down before it slips away.</p>
      <button class="link" data-action="add">+ New Idea</button>
    </div>`;
}

function installTip() {
  const isiOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.navigator.standalone || window.matchMedia("(display-mode: standalone)").matches;
  if (!isiOS || standalone || localStorage.getItem(LS.installTip)) return "";
  return `
    <div class="setting-group" style="margin:8px 0 14px" id="installTip">
      <div style="display:flex;gap:10px;align-items:flex-start">
        <div style="flex:1">
          <h3 style="margin-bottom:4px">Add Ember to your Home Screen</h3>
          <p class="hint" style="margin:0">Tap the Share button in Safari, then <strong>“Add to Home Screen”</strong> to launch Ember full-screen like a native app.</p>
        </div>
        <button class="icon-btn" data-action="dismiss-tip" aria-label="Dismiss">${svg("close", 18)}</button>
      </div>
    </div>`;
}

/* ---------- Detail view ---------- */
function renderDetail() {
  fab().hidden = true;
  const i = findIdea(state.route.ideaId);
  if (!i) return navigate("list", null, true);
  const c = catMeta(i.category);
  const thoughts = [...(i.thoughts || [])].sort((a, b) => b.createdAt - a.createdAt);

  app().innerHTML = `
    <div class="topbar">
      <button class="back" data-action="back">${svg("back", 18)} Ideas</button>
      <div class="spacer"></div>
      <button class="icon-btn" data-action="fav-toggle" aria-label="Favorite">${svg("star")}</button>
      <button class="icon-btn" data-action="edit" aria-label="Edit">${svg("pencil")}</button>
    </div>

    <div class="hero fade-in" style="background:linear-gradient(135deg, ${c.color}, ${c.color}88)">
      <div class="bg-icon">${svg(c.icon, 72)}</div>
      <span class="hpill">${svg(c.icon, 13)} ${esc(i.category)}</span>
      <h1>${esc(i.title)}</h1>
    </div>
    ${i.summary ? `<p class="muted" style="margin:14px 2px 0">${esc(i.summary)}</p>` : ""}
    <p class="subtle" style="margin:8px 2px 0">Captured ${fmtDate(i.createdAt)}${i.favorite ? " · ★ Favorite" : ""}</p>

    <div class="section">
      <div class="section-h">${svg("flag", 18)} Status</div>
      <div class="filters">${STATUSES.map(s => {
        const sel = i.status === s.key;
        return `<button class="chip ${sel ? "selected" : ""}" ${sel ? `style="background:${s.color}"` : ""} data-status="${s.key}">${svg(s.icon, 14)}${s.key}</button>`;
      }).join("")}</div>
    </div>

    <div class="section">
      <button class="build-cta fade-in" data-action="build">
        <span class="spark">${svg("sparkles", 22)}</span>
        <span>
          <div class="b-title">Build with Claude</div>
          <div class="b-sub">${(i.messages || []).length
            ? `Continue your collaboration — ${(i.messages||[]).length} messages`
            : "Turn this idea into a plan, a spec, or an MVP."}</div>
        </span>
        <span class="arrow">${svg("arrowRight", 22)}</span>
      </button>
    </div>

    <div class="section">
      <div class="section-h">${svg("bubble", 18)} Thoughts <span class="n">${thoughts.length || ""}</span></div>
      <div class="composer">
        <textarea id="thoughtInput" rows="1" placeholder="Add a thought…"></textarea>
        <button class="send" id="addThought" disabled aria-label="Add thought">${svg("arrowUp", 22)}</button>
      </div>
      <div id="thoughtList">
        ${thoughts.length ? thoughts.map(thoughtRow).join("")
          : `<p class="muted" style="margin-top:14px">No thoughts yet. Capture what you're mulling over — patterns, risks, features, names.</p>`}
      </div>
    </div>`;

  // Favorite button reflects state
  const favBtn = document.querySelector('[data-action="fav-toggle"]');
  if (favBtn && i.favorite) favBtn.style.color = "#e74a1b";

  wireThoughtComposer(i);
}

function thoughtRow(t) {
  return `
    <div class="thought fade-in" data-thought="${t.id}">
      <button class="del" data-del-thought="${t.id}" aria-label="Delete">${svg("trash", 16)}</button>
      <div style="white-space:pre-wrap;padding-right:24px">${esc(t.content)}</div>
      <div class="t-time">${fmtDateTime(t.createdAt)}</div>
    </div>`;
}

function wireThoughtComposer(idea) {
  const ta = document.getElementById("thoughtInput");
  const btn = document.getElementById("addThought");
  if (!ta || !btn) return;
  const grow = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 160) + "px"; };
  ta.addEventListener("input", () => { grow(); btn.disabled = !ta.value.trim(); });
  const add = () => {
    const val = ta.value.trim();
    if (!val) return;
    idea.thoughts = idea.thoughts || [];
    idea.thoughts.push({ id: uid(), content: val, createdAt: Date.now() });
    idea.updatedAt = Date.now();
    saveIdeas();
    ta.value = ""; grow(); btn.disabled = true;
    renderDetail();
  };
  btn.addEventListener("click", add);
  ta.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); add(); }
  });
}

/* ---------- Chat view (Build with Claude) ---------- */
let chatStreaming = false;

function renderChat() {
  fab().hidden = true;
  const i = findIdea(state.route.ideaId);
  if (!i) return navigate("list", null, true);
  const messages = [...(i.messages || [])].sort((a, b) => a.createdAt - b.createdAt);

  const intro = messages.length ? "" : `
    <div class="intro fade-in">
      <h3>${svg("sparkles", 18)} Your build partner</h3>
      <p>Claude has read “${esc(i.title)}” and all ${(i.thoughts||[]).length} of your thoughts. Ask for a plan, a name, a pitch, an MVP spec, tech choices, or your next three steps.</p>
    </div>
    <div class="suggestions">
      ${["Draft an MVP plan","Who is this for?","What are the biggest risks?","Suggest a name & tagline","What should I do first?"]
        .map(s => `<button class="suggestion" data-suggest="${esc(s)}">${esc(s)}</button>`).join("")}
    </div>`;

  app().innerHTML = `
    <div class="chat-wrap">
      <div class="topbar">
        <button class="back" data-action="back-detail">${svg("back", 18)} ${esc(i.title)}</button>
        <div class="spacer"></div>
        <button class="icon-btn" data-action="model" aria-label="Model">${svg("cpu")}</button>
      </div>
      <div class="chat-scroll" id="chatScroll">
        ${intro}
        ${messages.map(bubble).join("")}
      </div>
      <div class="chat-composer">
        <textarea id="chatInput" rows="1" placeholder="Message Claude…"></textarea>
        <button class="send" id="chatSend" disabled aria-label="Send">${svg("send", 22)}</button>
      </div>
    </div>`;

  wireChat(i);
  scrollChatToBottom();
}

function bubble(m) {
  if (m.role === "user") {
    return `<div class="bubble user">${esc(m.content)}</div>`;
  }
  return `<div class="bubble assistant"><div class="who">${svg("sparkle", 13)} Claude</div>${formatMarkdown(m.content)}</div>`;
}

function wireChat(idea) {
  const ta = document.getElementById("chatInput");
  const btn = document.getElementById("chatSend");
  const grow = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 140) + "px"; };
  ta.addEventListener("input", () => { grow(); btn.disabled = !ta.value.trim() || chatStreaming; });
  const send = () => submitChat(idea, ta.value);
  btn.addEventListener("click", send);
  ta.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); send(); }
  });
}

function scrollChatToBottom() {
  requestAnimationFrame(() => {
    // Only scroll when the transcript actually overflows the viewport, so a
    // short conversation doesn't slide its first message under the header.
    if (document.body.scrollHeight > window.innerHeight + 4) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  });
}

async function submitChat(idea, rawText) {
  const text = (rawText || "").trim();
  if (!text || chatStreaming) return;

  if (!getKey()) {
    openSettings(true);
    toast("Add your Anthropic API key first");
    return;
  }

  // Persist user message
  idea.messages = idea.messages || [];
  const userMsg = { id: uid(), role: "user", content: text, createdAt: Date.now() };
  const history = [...idea.messages, userMsg].map(m => ({ role: m.role, content: m.content }));
  idea.messages.push(userMsg);
  idea.updatedAt = Date.now();
  saveIdeas();

  // Reset input, remove intro/suggestions, add the user bubble + a live assistant bubble
  const ta = document.getElementById("chatInput");
  if (ta) { ta.value = ""; ta.style.height = "auto"; }
  document.getElementById("chatSend").disabled = true;
  const scroll = document.getElementById("chatScroll");
  const intro = scroll.querySelector(".intro"); if (intro) intro.remove();
  const sugg = scroll.querySelector(".suggestions"); if (sugg) sugg.remove();

  scroll.insertAdjacentHTML("beforeend", `<div class="bubble user">${esc(text)}</div>`);
  const live = document.createElement("div");
  live.className = "bubble assistant";
  live.innerHTML = `<div class="who">${svg("sparkle", 13)} Claude</div><div class="typing"><span></span><span></span><span></span></div>`;
  scroll.appendChild(live);
  scrollChatToBottom();

  chatStreaming = true;
  let acc = "";
  const body = document.createElement("div");

  try {
    await streamClaude({
      system: buildSystemPrompt(idea),
      messages: history,
      model: getModel(),
      apiKey: getKey(),
      onDelta: chunk => {
        acc += chunk;
        if (!body.isConnected) {
          live.innerHTML = `<div class="who">${svg("sparkle", 13)} Claude</div>`;
          live.appendChild(body);
        }
        body.innerHTML = formatMarkdown(acc);
        // keep pinned to bottom if user hasn't scrolled up
        const nearBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 160;
        if (nearBottom) window.scrollTo(0, document.body.scrollHeight);
      },
    });

    if (acc.trim()) {
      idea.messages.push({ id: uid(), role: "assistant", content: acc, createdAt: Date.now() });
      idea.updatedAt = Date.now();
      saveIdeas();
    } else {
      live.remove();
    }
  } catch (err) {
    live.innerHTML = `<div class="chat-error">${svg("warning", 18)}<span>${esc(err.message || "Something went wrong.")}</span></div>`;
  } finally {
    chatStreaming = false;
    const btn = document.getElementById("chatSend");
    if (btn) btn.disabled = !document.getElementById("chatInput")?.value.trim();
  }
}

/* ---------- Claude streaming (direct browser call) ---------- */
async function streamClaude({ system, messages, model, apiKey, onDelta }) {
  let res;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({ model, max_tokens: 2048, stream: true, system, messages }),
    });
  } catch (e) {
    throw new Error("Network problem reaching Claude. Check your connection and try again.");
  }

  if (!res.ok) {
    let msg = "";
    try { const j = await res.json(); msg = j?.error?.message || ""; } catch {}
    if (res.status === 401) throw new Error("Your API key was rejected (401). Double-check it in Settings.");
    if (res.status === 429) throw new Error("Rate limited by Anthropic (429). Wait a moment and try again.");
    throw new Error(`Claude returned an error (${res.status})${msg ? ": " + msg : ""}.`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      let evt;
      try { evt = JSON.parse(data); } catch { continue; }
      if (evt.type === "content_block_delta" && evt.delta && typeof evt.delta.text === "string") {
        onDelta(evt.delta.text);
      } else if (evt.type === "error") {
        throw new Error(evt.error?.message || "Claude reported a streaming error.");
      }
    }
  }
}

function buildSystemPrompt(idea) {
  const lines = [];
  lines.push(
`You are the user's creative co-founder and technical build partner inside Ember, an app where they collect their inventions, business ideas, and creative projects. Your job is to help them move this specific idea forward — from a spark into something real.

How to help:
- Be concrete, encouraging, and honest. Push back thoughtfully when something is risky or unclear.
- When asked to plan, give a crisp, ordered plan with clear next steps the user can act on today.
- Tailor the depth to what they ask for: a pitch, a name, a market read, an MVP spec, a tech stack, or actual code.
- Prefer short paragraphs and tight bulleted lists. Lead with the answer, then the reasoning.
- Ask a clarifying question only when it genuinely changes your recommendation.

Here is the idea you're working on together:`);
  lines.push(`Title: ${idea.title}`);
  lines.push(`Category: ${idea.category}`);
  lines.push(`Current stage: ${idea.status}`);
  if (idea.summary) lines.push(`Summary: ${idea.summary}`);
  const thoughts = [...(idea.thoughts || [])].sort((a, b) => b.createdAt - a.createdAt);
  if (!thoughts.length) {
    lines.push("\nThe user hasn't recorded any separate thoughts yet.");
  } else {
    lines.push("\nThe user's saved thoughts about this idea (most recent first):");
    thoughts.forEach((t, idx) => lines.push(`${idx + 1}. ${t.content}`));
  }
  return lines.join("\n");
}

/* ---------- Tiny Markdown renderer (safe: escapes first) ---------- */
function formatMarkdown(src) {
  const text = String(src || "");
  // Split out fenced code blocks first.
  const parts = text.split(/```/);
  let html = "";
  for (let p = 0; p < parts.length; p++) {
    if (p % 2 === 1) {
      const body = parts[p].replace(/^[a-zA-Z0-9]*\n/, "");
      html += `<pre><code>${esc(body)}</code></pre>`;
    } else {
      html += renderInlineBlocks(parts[p]);
    }
  }
  return html;
}
function renderInlineBlocks(chunk) {
  const lines = chunk.split("\n");
  let out = "", listType = null, para = [];
  const flushPara = () => { if (para.length) { out += `<p>${inline(para.join(" "))}</p>`; para = []; } };
  const closeList = () => { if (listType) { out += `</${listType}>`; listType = null; } };
  for (let raw of lines) {
    const line = raw.trimEnd();
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    const h = line.match(/^\s*(#{1,4})\s+(.*)$/);
    if (h) { flushPara(); closeList(); out += `<p><strong>${inline(h[2])}</strong></p>`; continue; }
    if (ul) {
      flushPara();
      if (listType !== "ul") { closeList(); out += "<ul>"; listType = "ul"; }
      out += `<li>${inline(ul[1])}</li>`; continue;
    }
    if (ol) {
      flushPara();
      if (listType !== "ol") { closeList(); out += "<ol>"; listType = "ol"; }
      out += `<li>${inline(ol[1])}</li>`; continue;
    }
    if (!line.trim()) { flushPara(); closeList(); continue; }
    para.push(line);
  }
  flushPara(); closeList();
  return out;
}
function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  return out;
}

/* ============================================================
   Modals: Add / Edit idea, Settings, Model picker
   ============================================================ */
const modalRoot = () => document.getElementById("modal-root");
function closeModal() { modalRoot().innerHTML = ""; }
function openModal(html) {
  modalRoot().innerHTML = `<div class="overlay" data-overlay><div class="sheet" role="dialog" aria-modal="true"><div class="grabber"></div>${html}</div></div>`;
}

function categoryGrid(selected) {
  return `<div class="cat-grid">${CATEGORIES.map(c => {
    const sel = c.key === selected;
    return `<button type="button" class="cat-opt ${sel ? "selected" : ""}" ${sel ? `style="background:${c.color}"` : ""} data-pick-cat="${c.key}">${svg(c.icon, 15)}${c.key}</button>`;
  }).join("")}</div>`;
}
function statusSelect(selected) {
  return `<select id="ideaStatus">${STATUSES.map(s => `<option value="${s.key}" ${s.key === selected ? "selected" : ""}>${s.key}</option>`).join("")}</select>`;
}

function openAddIdea() {
  let pickedCat = "Invention";
  openModal(`
    <h2>New Idea</h2>
    <div class="field">
      <label>What's the idea?</label>
      <textarea id="ideaTitle" rows="2" placeholder="e.g. Solar-charging backpack"></textarea>
    </div>
    <div class="field">
      <label>One-line summary (optional)</label>
      <textarea id="ideaSummary" rows="2" placeholder="A daypack that tops up your phone on the trail."></textarea>
    </div>
    <div class="field">
      <label>Category</label>
      ${categoryGrid(pickedCat)}
    </div>
    <div class="field">
      <label>Status</label>
      ${statusSelect("Spark")}
    </div>
    <div class="row-actions">
      <button class="btn ghost" data-action="close-modal">Cancel</button>
      <button class="btn primary" id="saveIdea" disabled>Save Idea</button>
    </div>`);

  const title = document.getElementById("ideaTitle");
  const saveBtn = document.getElementById("saveIdea");
  title.focus();
  title.addEventListener("input", () => saveBtn.disabled = !title.value.trim());

  modalRoot().querySelectorAll("[data-pick-cat]").forEach(el => {
    el.addEventListener("click", () => {
      pickedCat = el.getAttribute("data-pick-cat");
      modalRoot().querySelectorAll("[data-pick-cat]").forEach(x => {
        const on = x === el;
        x.classList.toggle("selected", on);
        x.style.background = on ? catMeta(pickedCat).color : "";
      });
    });
  });

  saveBtn.addEventListener("click", () => {
    const t = title.value.trim();
    if (!t) return;
    const now = Date.now();
    const idea = {
      id: uid(), title: t,
      summary: document.getElementById("ideaSummary").value.trim(),
      category: pickedCat,
      status: document.getElementById("ideaStatus").value,
      favorite: false, createdAt: now, updatedAt: now,
      thoughts: [], messages: [],
    };
    state.ideas.push(idea);
    saveIdeas();
    closeModal();
    navigate("detail", idea.id);
  });
}

function openEditIdea(idea) {
  let pickedCat = idea.category;
  openModal(`
    <h2>Edit Idea</h2>
    <div class="field">
      <label>Title</label>
      <textarea id="ideaTitle" rows="2">${esc(idea.title)}</textarea>
    </div>
    <div class="field">
      <label>Summary</label>
      <textarea id="ideaSummary" rows="2">${esc(idea.summary || "")}</textarea>
    </div>
    <div class="field">
      <label>Category</label>
      ${categoryGrid(pickedCat)}
    </div>
    <div class="row-actions">
      <button class="btn danger" id="deleteIdea">Delete</button>
      <button class="btn primary" id="saveIdea">Done</button>
    </div>`);

  modalRoot().querySelectorAll("[data-pick-cat]").forEach(el => {
    el.addEventListener("click", () => {
      pickedCat = el.getAttribute("data-pick-cat");
      modalRoot().querySelectorAll("[data-pick-cat]").forEach(x => {
        const on = x === el;
        x.classList.toggle("selected", on);
        x.style.background = on ? catMeta(pickedCat).color : "";
      });
    });
  });

  document.getElementById("saveIdea").addEventListener("click", () => {
    const t = document.getElementById("ideaTitle").value.trim();
    if (!t) { toast("Title can't be empty"); return; }
    idea.title = t;
    idea.summary = document.getElementById("ideaSummary").value.trim();
    idea.category = pickedCat;
    idea.updatedAt = Date.now();
    saveIdeas();
    closeModal();
    renderDetail();
  });

  document.getElementById("deleteIdea").addEventListener("click", () => {
    if (!confirm(`Delete “${idea.title}”? This can't be undone.`)) return;
    state.ideas = state.ideas.filter(x => x.id !== idea.id);
    saveIdeas();
    closeModal();
    navigate("list", null, true);
  });
}

function openSettings(focusKey = false) {
  const hasKey = !!getKey();
  const model = getModel();
  openModal(`
    <h2>Settings</h2>
    <div class="setting-group">
      <h3>Anthropic API Key</h3>
      <p class="hint">Ember talks to Claude directly from your browser using your own key. It's stored only on this device (in local storage) and sent solely to Anthropic. Get one at <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a>.</p>
      <div id="keyArea">
        ${hasKey ? `
          <div class="saved-key">${svg("check", 18)} API key saved</div>
          <div class="row-actions">
            <button class="btn ghost" id="changeKey">Change</button>
            <button class="btn danger" id="removeKey">Remove</button>
          </div>` : keyInputHtml()}
      </div>
    </div>
    <div class="setting-group">
      <h3>Claude Model</h3>
      ${MODELS.map(m => `
        <label class="model-opt ${m.id === model ? "selected" : ""}">
          <input type="radio" name="model" value="${m.id}" ${m.id === model ? "checked" : ""} />
          <span><span class="m-name">${m.name}</span><br/><span class="m-blurb">${m.blurb}</span></span>
        </label>`).join("")}
    </div>
    <div class="setting-group">
      <h3>Your data</h3>
      <p class="hint">Every idea and thought is stored privately in this browser. Clearing site data or browser history will remove them.</p>
      <button class="btn ghost" id="exportData">Export ideas as JSON</button>
    </div>
    <div class="row-actions">
      <button class="btn primary" data-action="close-modal">Done</button>
    </div>`);

  wireSettings();
  if (focusKey && !hasKey) document.getElementById("apiKeyInput")?.focus();
}
function keyInputHtml() {
  return `
    <div class="field" style="margin-bottom:8px">
      <input id="apiKeyInput" type="password" inputmode="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="sk-ant-…" style="font-family:ui-monospace,Menlo,monospace" />
    </div>
    <button class="btn primary" id="saveKey" disabled>Save key</button>`;
}
function wireSettings() {
  const bindKeyInput = () => {
    const input = document.getElementById("apiKeyInput");
    const save = document.getElementById("saveKey");
    if (!input || !save) return;
    input.addEventListener("input", () => save.disabled = !input.value.trim());
    save.addEventListener("click", () => {
      setKey(input.value.trim());
      toast("API key saved");
      openSettings();
    });
  };
  bindKeyInput();

  document.getElementById("changeKey")?.addEventListener("click", () => {
    document.getElementById("keyArea").innerHTML = keyInputHtml();
    bindKeyInput();
    document.getElementById("apiKeyInput").focus();
  });
  document.getElementById("removeKey")?.addEventListener("click", () => {
    setKey("");
    toast("API key removed");
    openSettings();
  });
  modalRoot().querySelectorAll('input[name="model"]').forEach(r => {
    r.addEventListener("change", () => {
      setModel(r.value);
      modalRoot().querySelectorAll(".model-opt").forEach(o => o.classList.toggle("selected", o.contains(r) && r.checked));
    });
  });
  document.getElementById("exportData")?.addEventListener("click", exportData);
}
function openModelPicker() {
  const model = getModel();
  openModal(`
    <h2>Choose a model</h2>
    ${MODELS.map(m => `
      <label class="model-opt ${m.id === model ? "selected" : ""}">
        <input type="radio" name="model" value="${m.id}" ${m.id === model ? "checked" : ""} />
        <span><span class="m-name">${m.name}</span><br/><span class="m-blurb">${m.blurb}</span></span>
      </label>`).join("")}
    <div class="row-actions"><button class="btn primary" data-action="close-modal">Done</button></div>`);
  modalRoot().querySelectorAll('input[name="model"]').forEach(r => {
    r.addEventListener("change", () => {
      setModel(r.value);
      modalRoot().querySelectorAll(".model-opt").forEach(o => o.classList.toggle("selected", o.contains(r) && r.checked));
    });
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify(state.ideas, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "ember-ideas.json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ============================================================
   Global event delegation
   ============================================================ */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-action],[data-open],[data-filter],[data-status],[data-del-thought],[data-suggest],[data-overlay]");
  if (!t) return;

  // Overlay backdrop closes modal (but clicks inside the sheet don't).
  if (t.hasAttribute("data-overlay")) { if (e.target === t) closeModal(); return; }

  const open = t.getAttribute("data-open");
  if (open) return navigate("detail", open);

  const filter = t.getAttribute("data-filter");
  if (filter) return applyFilter(filter);

  const status = t.getAttribute("data-status");
  if (status) return setIdeaStatus(status);

  const delT = t.getAttribute("data-del-thought");
  if (delT) return deleteThought(delT);

  const suggest = t.getAttribute("data-suggest");
  if (suggest) { const i = findIdea(state.route.ideaId); if (i) submitChat(i, suggest); return; }

  const action = t.getAttribute("data-action");
  switch (action) {
    case "add": return openAddIdea();
    case "settings": return openSettings();
    case "close-modal": return closeModal();
    case "back": return history.length > 1 ? history.back() : navigate("list", null, true);
    case "back-detail": return history.back();
    case "build": return navigate("chat", state.route.ideaId);
    case "edit": { const i = findIdea(state.route.ideaId); if (i) openEditIdea(i); return; }
    case "fav-toggle": return toggleFavorite();
    case "model": return openModelPicker();
    case "dismiss-tip": {
      localStorage.setItem(LS.installTip, "1");
      document.getElementById("installTip")?.remove();
      return;
    }
  }
});

document.getElementById("fab").addEventListener("click", openAddIdea);

/* ---------- Actions ---------- */
function applyFilter(key) {
  if (key === "fav") state.favoritesOnly = !state.favoritesOnly;
  else if (key === "all") state.categoryFilter = null;
  else if (key.startsWith("cat:")) {
    const c = key.slice(4);
    state.categoryFilter = state.categoryFilter === c ? null : c;
  }
  // Re-render just the filter row + cards
  const filters = document.getElementById("filters");
  if (filters) filters.innerHTML = filterChips();
  refreshCards();
}
function setIdeaStatus(status) {
  const i = findIdea(state.route.ideaId);
  if (!i) return;
  i.status = status;
  i.updatedAt = Date.now();
  saveIdeas();
  renderDetail();
}
function toggleFavorite() {
  const i = findIdea(state.route.ideaId);
  if (!i) return;
  i.favorite = !i.favorite;
  i.updatedAt = Date.now();
  saveIdeas();
  renderDetail();
}
function deleteThought(id) {
  const i = findIdea(state.route.ideaId);
  if (!i) return;
  i.thoughts = (i.thoughts || []).filter(t => t.id !== id);
  i.updatedAt = Date.now();
  saveIdeas();
  renderDetail();
}

/* ---------- Boot ---------- */
history.replaceState(state.route, "");
render();

/* ---------- Service worker ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

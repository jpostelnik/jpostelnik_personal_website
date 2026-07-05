/* main.js — renders every page from js/data.js. You shouldn't need to edit this.
   Which page is which is set by <body data-page="...">. */

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const slugify = (s) =>
  String(s).toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const itemSlug = (item) => item.slug || slugify(item.title);
const detailUrl = (type, item) =>
  `detail.html?type=${type}&id=${encodeURIComponent(itemSlug(item))}`;

const COLLECTIONS = {
  projects: { data: () => PROJECTS, label: "Projects", listPage: "projects.html" },
  research: { data: () => RESEARCH, label: "Research", listPage: "research.html" },
  personal: { data: () => PERSONAL, label: "Personal", listPage: "personal.html" },
};

/* ================= shared chrome ================= */
function renderChrome() {
  const page = document.body.dataset.page;

  // active nav link
  document.querySelectorAll(".site-nav a[data-nav]").forEach((a) => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
  });

  const footer = $("#footer-line");
  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} ${SITE.name} · Built by hand, hosted on Cloudflare Pages`;
  }
}

/* ================= home ================= */
function renderHome() {
  document.title = `${SITE.name} — Field Notes`;
  $("#hero-name").textContent = SITE.name;
  $("#hero-tagline").textContent = SITE.tagline;
  $("#hero-intro").textContent = SITE.intro;
  $("#hero-date").textContent =
    "LAST UPDATED — " +
    new Date(document.lastModified)
      .toLocaleDateString("en-US", { year: "numeric", month: "long" })
      .toUpperCase();

  $("#hero-links").innerHTML = SITE.links
    .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`)
    .join("");

  // the home page shows every section
  renderProjectFilters();
  renderProjectGrid();
  renderResearchList();
  renderCoursework();
  renderPersonalGrid();
  renderContact();
}

/* ================= projects ================= */
let activeTag = "all";

function projectCard(p) {
  const tags = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  return `
    <a class="card" href="${detailUrl("projects", p)}">
      <span class="card-date">${esc(p.date)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <span class="card-more mono">Read more →</span>
      <div class="tag-row">${tags}</div>
    </a>`;
}

function renderProjectGrid() {
  const shown =
    activeTag === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => (p.tags || []).includes(activeTag));
  $("#project-grid").innerHTML = shown.length
    ? shown.map(projectCard).join("")
    : `<p class="section-lede">Nothing under this tag yet.</p>`;
}

function renderProjectFilters() {
  const tags = [...new Set(PROJECTS.flatMap((p) => p.tags || []))].sort();
  const row = $("#project-filters");
  row.innerHTML = ["all", ...tags]
    .map((t) => `<button class="filter-btn" data-tag="${esc(t)}" aria-pressed="${t === activeTag}">${esc(t)}</button>`)
    .join("");
  row.querySelectorAll(".filter-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      activeTag = btn.dataset.tag;
      renderProjectFilters();
      renderProjectGrid();
    })
  );
}

/* ================= research ================= */
function renderResearchList() {
  $("#research-list").innerHTML = RESEARCH.map(
    (r) => `
    <li class="research-item">
      <h3><a class="quiet-link" href="${detailUrl("research", r)}">${esc(r.title)}</a></h3>
      <p class="research-venue">${esc(r.venue)}</p>
      <p>${esc(r.summary)}</p>
      <a class="card-link" href="${detailUrl("research", r)}">Full write-up →</a>
    </li>`
  ).join("");
}

/* ================= coursework ================= */
function renderCoursework() {
  $("#coursework-terms").innerHTML = COURSEWORK.map((term) => {
    const rows = term.courses
      .map((c) => {
        const note = c.note ? `<span class="course-note">${esc(c.note)}</span>` : "";
        const link = c.link
          ? `<a href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">write-up →</a>`
          : "";
        return `<li><span class="course-name">${esc(c.name)}</span>${note}${link}</li>`;
      })
      .join("");
    return `
      <div class="term-block">
        <h3 class="term-title">${esc(term.term)}</h3>
        <ul class="course-list">${rows}</ul>
      </div>`;
  }).join("");
}

/* ================= personal ================= */
function renderPersonalGrid() {
  $("#personal-grid").innerHTML = PERSONAL.map(
    (item) => `
    <a class="card" href="${detailUrl("personal", item)}">
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.description)}</p>
      <span class="card-more mono">Read more →</span>
    </a>`
  ).join("");
}

/* ================= detail page ================= */
function renderBlock(block) {
  if (typeof block === "string") return `<p>${esc(block)}</p>`;
  if (block.h) return `<h2 class="detail-h">${esc(block.h)}</h2>`;
  if (block.quote) return `<blockquote class="detail-quote">${esc(block.quote)}</blockquote>`;
  if (block.list)
    return `<ul class="detail-list">${block.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
  if (block.img) {
    const cap = block.caption ? `<figcaption class="mono">${esc(block.caption)}</figcaption>` : "";
    return `<figure class="detail-figure"><img src="${esc(block.img)}" alt="${esc(block.alt || "")}" loading="lazy" />${cap}</figure>`;
  }
  return "";
}

function renderDetail() {
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  const id = params.get("id");
  const col = COLLECTIONS[type];
  const item = col ? col.data().find((it) => itemSlug(it) === id) : null;
  const root = $("#detail-root");

  if (!item) {
    document.title = "Not found — Field Notes";
    root.innerHTML = `
      <p class="mono eyebrow">NOT FOUND</p>
      <h1>That page isn't in the notebook.</h1>
      <p class="section-lede">The link may be old, or the entry was removed.</p>
      <p><a class="card-link" href="index.html">← Back home</a></p>`;
    return;
  }

  document.title = `${item.title} — ${SITE.name}`;

  const meta = [item.date, item.venue].filter(Boolean).map(esc).join(" · ");
  const tags = (item.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const body = (item.details || []).map(renderBlock).join("");
  const links = (item.links || [])
    .filter((l) => l.url)
    .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`)
    .join("");

  root.innerHTML = `
    <p class="mono eyebrow">
      <a class="back-link" href="${col.listPage}">← ${esc(col.label)}</a>
    </p>
    <h1>${esc(item.title)}</h1>
    ${meta ? `<p class="detail-meta mono">${meta}</p>` : ""}
    ${tags ? `<div class="tag-row detail-tags">${tags}</div>` : ""}
    ${item.summary || item.description ? `<p class="detail-lede">${esc(item.summary || item.description)}</p>` : ""}
    <div class="detail-body">${body || "<p>Details coming soon.</p>"}</div>
    ${links ? `<div class="hero-links detail-links">${links}</div>` : ""}`;
}

/* ================= contact ================= */
function renderContact() {
  const email = $("#contact-email");
  email.textContent = SITE.email;
  email.href = `mailto:${SITE.email}`;

  const form = $("#contact-form");
  const status = $("#cf-status");
  const submit = $("#cf-submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status mono";
    status.textContent = "";

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      status.textContent = "Please fill in all three fields.";
      status.classList.add("err");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        status.textContent = "Message sent. Thanks for reaching out!";
        status.classList.add("ok");
        form.reset();
      } else {
        status.textContent = data.error || "Something went wrong — try emailing me directly.";
        status.classList.add("err");
      }
    } catch {
      status.textContent = "Network error — try emailing me directly.";
      status.classList.add("err");
    } finally {
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
}

/* ================= init ================= */
renderChrome();
switch (document.body.dataset.page) {
  case "home":       renderHome(); break;
  case "projects":   renderProjectFilters(); renderProjectGrid(); break;
  case "research":   renderResearchList(); break;
  case "coursework": renderCoursework(); break;
  case "personal":   renderPersonalGrid(); break;
  case "contact":    renderContact(); break;
  case "detail":     renderDetail(); break;
}

/* main.js — renders everything from js/data.js. You shouldn't need to edit this. */

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- hero ---------- */
function renderHero() {
  document.title = `${SITE.name} — Field Notes`;
  $("#hero-name").textContent = SITE.name;
  $("#hero-tagline").textContent = SITE.tagline;
  $("#hero-intro").textContent = SITE.intro;
  $("#hero-date").textContent =
    "LAST UPDATED — " +
    new Date(document.lastModified).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    }).toUpperCase();

  $("#hero-links").innerHTML = SITE.links
    .map(
      (l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
    )
    .join("");

  const email = $("#contact-email");
  email.textContent = SITE.email;
  email.href = `mailto:${SITE.email}`;

  $("#footer-line").textContent =
    `© ${new Date().getFullYear()} ${SITE.name} · Built by hand, hosted on Cloudflare Pages`;
}

/* ---------- projects + tag filter ---------- */
let activeTag = "all";

function projectCard(p) {
  const tags = (p.tags || [])
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join("");
  const link =
    p.link
      ? `<a class="card-link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${esc(p.linkLabel || "View project")} →</a>`
      : "";
  return `
    <article class="card">
      <span class="card-date">${esc(p.date)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      ${link}
      <div class="tag-row">${tags}</div>
    </article>`;
}

function renderProjects() {
  const grid = $("#project-grid");
  const shown =
    activeTag === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => (p.tags || []).includes(activeTag));
  grid.innerHTML = shown.length
    ? shown.map(projectCard).join("")
    : `<p class="section-lede">Nothing under this tag yet.</p>`;
}

function renderFilters() {
  const tags = [...new Set(PROJECTS.flatMap((p) => p.tags || []))].sort();
  const row = $("#project-filters");
  row.innerHTML = ["all", ...tags]
    .map(
      (t) =>
        `<button class="filter-btn" data-tag="${esc(t)}" aria-pressed="${t === activeTag}">${esc(t)}</button>`
    )
    .join("");
  row.querySelectorAll(".filter-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      activeTag = btn.dataset.tag;
      renderFilters();
      renderProjects();
    })
  );
}

/* ---------- research ---------- */
function renderResearch() {
  $("#research-list").innerHTML = RESEARCH.map((r) => {
    const link = r.link
      ? `<a href="${esc(r.link)}" target="_blank" rel="noopener noreferrer">${esc(r.linkLabel || "Read more")} →</a>`
      : "";
    return `
      <li class="research-item">
        <h3>${esc(r.title)}</h3>
        <p class="research-venue">${esc(r.venue)}</p>
        <p>${esc(r.summary)} ${link}</p>
      </li>`;
  }).join("");
}

/* ---------- coursework ---------- */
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

/* ---------- personal ---------- */
function renderPersonal() {
  $("#personal-grid").innerHTML = PERSONAL.map((item) => {
    const link = item.link
      ? `<a class="card-link" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel || "More")} →</a>`
      : "";
    return `
      <article class="card">
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description)}</p>
        ${link}
      </article>`;
  }).join("");
}

/* ---------- contact form → Cloudflare Pages Function ---------- */
function wireContactForm() {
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

/* ---------- init ---------- */
renderHero();
renderFilters();
renderProjects();
renderResearch();
renderCoursework();
renderPersonal();
wireContactForm();

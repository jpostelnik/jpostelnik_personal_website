# Field Notes — Personal Portfolio

A personal portfolio site for showing off projects, research, coursework, and personal work. Static frontend, with a Cloudflare Pages Function acting as the backend for the contact form. Hosted for free: code lives on GitHub, Cloudflare Pages builds and serves it on every push.

## Project structure

```
portfolio/
├── index.html              # home page (name, intro, table of contents)
├── projects.html           # projects listing
├── research.html           # research listing
├── coursework.html         # coursework listing
├── personal.html           # personal listing
├── contact.html            # contact form
├── detail.html             # template for every item's own page
├── css/styles.css          # all styling
├── js/data.js              # ★ YOUR CONTENT LIVES HERE — edit this file
├── js/main.js              # renders data.js onto every page
├── functions/
│   └── api/contact.js      # Cloudflare Pages Function (contact form backend)
└── README.md
```

## 1. Put in your content

Open `js/data.js` and replace the placeholders: your name, tagline, intro, links, projects, research items, coursework, and personal items. Add or remove entries freely — every listing page, tag filter, and detail page regenerates automatically.

### Detail pages

Every project, research, and personal item automatically gets its own page (e.g. `detail.html?type=projects&id=example-project-one` — the id comes from the title, or set a custom `slug`). The long-form content for that page goes in the item's `details` array, which supports:

```js
details: [
  "A plain string is a paragraph.",
  { h: "A section heading" },
  { list: ["a bulleted", "list"] },
  { img: "images/photo.jpg", alt: "what it shows", caption: "optional caption" },
  { quote: "A pull quote." },
],
links: [{ label: "View on GitHub", url: "https://..." }],  // shown at the bottom
```

Put image files in an `images/` folder in the repo root.

Optional: drop a `resume.pdf` in the repo root so the Resume button works.

## 2. Push to GitHub

```bash
cd jpostelnik_personal_website
git init
git add .
git commit -m "Initial jpostelnik_personal_website"
```

Create a new repository on github.com (e.g. `jpostelnik_personal_website`), then:

```bash
git remote add origin https://github.com/YOURUSERNAME/jpostelnik_personal_website.git
git branch -M main
git push -u origin main
```

## 3. Deploy on Cloudflare Pages

1. Sign in at dash.cloudflare.com (a free account is fine).
2. Go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Authorize GitHub and select your `jpostelnik_personal_website` repository.
4. Build settings — this is a plain static site, so:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
5. Click **Save and Deploy**.

You'll get a URL like `jpostelnikpersonalwebsite.jonathan-775.workers.dev`. From now on, every `git push` to `main` redeploys the site automatically. The `functions/` directory is picked up automatically too — no extra config needed for the contact form endpoint.

### Custom domain (optional)

In your Pages project → **Custom domains** → add your domain. If the domain's DNS is already on Cloudflare it's one click; otherwise follow the CNAME instructions shown.

## 4. Contact form backend

The form posts to `/api/contact`, served by `functions/api/contact.js`. It works out of the box (submissions show in the deployment's real-time logs), but you'll want one of these so messages actually reach you:

### Option A — email via Resend (recommended)

1. Create a free account at resend.com and generate an API key.
2. In your Pages project → **Settings → Variables and Secrets**, add:
   - `RESEND_API_KEY` — your key (mark as secret)
   - `CONTACT_TO_EMAIL` — where messages should be delivered
   - `CONTACT_FROM_EMAIL` — optional; defaults to Resend's onboarding sender. Set this once you've verified your own domain in Resend.
3. Redeploy (or push any commit). Submissions now land in your inbox.

### Option B — store in Cloudflare KV

1. In the Cloudflare dashboard: **Workers & Pages → KV → Create namespace** (e.g. `jpostelnik_personal_website-messages`).
2. In your Pages project → **Settings → Bindings → Add → KV namespace**:
   - Variable name: `MESSAGES`
   - Namespace: the one you created
3. Redeploy. Submissions are stored as JSON; browse them in the KV dashboard.

You can enable both — it will email *and* archive.

## 5. Previewing locally

Any static server works for the frontend:

```bash
npx serve .
```

To test the contact form function locally, use Cloudflare's CLI:

```bash
npm install -g wrangler
wrangler pages dev .
```

## Customizing the look

All design tokens are at the top of `css/styles.css` (`:root` block): paper color, grid color, the red margin rule, accent colors, and fonts. Change a hex value there and it flows through the whole site.

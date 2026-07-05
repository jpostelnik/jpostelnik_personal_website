/* ============================================================
   data.js — THIS IS THE ONLY FILE YOU NEED TO EDIT REGULARLY.
   All pages (home, projects, research, coursework, personal,
   and every detail page) render from the objects below.

   DETAIL PAGES:
   Projects, research, and personal items each open their own
   page. The long-form content for that page goes in the item's
   `details` array. Each entry in `details` can be:

     "A plain string"                → a paragraph
     { h: "Section heading" }       → a sub-heading
     { list: ["one", "two"] }       → a bulleted list
     { img: "images/pic.jpg",
       alt: "what it shows",
       caption: "optional" }        → an image (put files in /images)
     { quote: "Something quotable" }→ a pull quote

   Optional per item:
     slug:  "custom-url-name"       → otherwise generated from the title
     links: [{ label, url }]        → external links shown on the detail page
   ============================================================ */

const SITE = {
  name: "Jonathan Postelnik",                 // ← your name
  tagline: "Student · Builder · Researcher",
  intro:
    "Welcome to my field notes. I'm a student who likes building things, " +
    "asking questions, and writing down what I learn. This site collects " +
    "my projects, research, coursework, and a few personal side quests.",
  email: "you@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/jpostelnik" },
    { label: "LinkedIn", url: "https://linkedin.com/in/jonathan-postelnik" },
    { label: "Resume", url: "/resume.pdf" }, // drop resume.pdf in the repo root
  ],
};

/* ---------- PROJECTS ---------- */
const PROJECTS = [
  {
    title: "Example Project One",
    date: "2026",
    tags: ["web", "python"],
    description:
      "A one- or two-sentence summary shown on the card. Click the card to " +
      "see the full write-up.",
    links: [
      { label: "View on GitHub", url: "https://github.com/yourusername/project-one" },
    ],
    details: [
      "Open with the story: what problem you noticed, why it bugged you, and what you decided to build about it.",
      { h: "How it works" },
      "A paragraph or two on the architecture, the stack, and the interesting decisions. Write like you're explaining it to a curious classmate.",
      { list: [
        "Key feature or technical detail number one",
        "Another detail worth calling out",
        "A tradeoff you made and why",
      ]},
      { h: "What I learned" },
      "Close with the takeaway — the thing you'd do differently, or the skill this project unlocked.",
    ],
  },
  {
    title: "Example Project Two",
    date: "2025",
    tags: ["hardware"],
    description:
      "Replace me with a real project. Mention the problem, your approach, " +
      "and one result you're proud of.",
    links: [],
    details: [
      "Every item gets its own page automatically — just fill in this details array.",
      { img: "images/example.jpg", alt: "Describe the image", caption: "Add photos by dropping files into an /images folder." },
    ],
  },
  {
    title: "Example Project Three",
    date: "2025",
    tags: ["web", "data"],
    description:
      "Cards are generated automatically — add or remove entries in " +
      "js/data.js and the grid and filters update on their own.",
    links: [{ label: "Live demo", url: "https://example.com" }],
    details: [
      "If you leave `details` short, the page will just be short — that's fine too.",
    ],
  },
];

/* ---------- RESEARCH ---------- */
// const RESEARCH = [
//   {
//     title: "Title of a Paper, Poster, or Lab Project",
//     venue: "Course / Lab / Conference · 2026",
//     summary:
//       "One or two sentences on the question you investigated and what you found.",
//     links: [{ label: "Read the paper (PDF)", url: "" }],
//     details: [
//       { h: "Question" },
//       "What were you trying to find out, and why does it matter?",
//       { h: "Method" },
//       "How you approached it: data, experiments, analysis, tools.",
//       { h: "Findings" },
//       "What you found, stated plainly. Charts and figures can go in as images.",
//       { quote: "A memorable one-line takeaway from the work." },
//     ],
//   },
//   {
//     title: "Another Research Item",
//     venue: "Independent study · 2025",
//     summary:
//       "Keep these short — the goal is to make someone curious enough to click.",
//     links: [],
//     details: [
//       "Full write-up goes here.",
//     ],
//   },
// ];

/* ---------- COURSEWORK ----------
   (Coursework stays as a single list page — no detail pages.) */
const COURSEWORK = [
  {
    term: "Winter 2026",
    courses: [
      { name: "EECS 470: Computer Architecture", note: "", link: "" },
      { name: "EECS 427: Very Large Scale Integrated Design", note: "", link: "" },
    ],
  },
  // {
  //   term: "Fall 2025",
  //   courses: [
  //     { name: "Example Course 150", note: "Term paper on something cool", link: "" },
  //   ],
  // },
];

/* ---------- PERSONAL ---------- */
const PERSONAL = [
  {
    title: "A Hobby or Side Quest",
    description: "Photography, climbing, chess, a band — whatever makes you, you.",
    links: [],
    details: [
      "Tell the story of this hobby: how you got into it, what keeps you at it.",
      { img: "images/hobby.jpg", alt: "Describe the photo", caption: "Photos make personal pages come alive." },
    ],
  },
  {
    title: "Another Personal Item",
    description: "These render as small cards — click one for its full page.",
    links: [],
    details: [
      "More detail about this one.",
    ],
  },
];

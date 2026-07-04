/* ============================================================
   data.js — THIS IS THE ONLY FILE YOU NEED TO EDIT REGULARLY.
   Everything on the site (name, projects, research, coursework,
   personal items) is rendered from the objects below.
   ============================================================ */

const SITE = {
  name: "Your Name",                 // ← your name
  tagline: "Student · Builder · Researcher", // short line under your name
  intro:
    "Welcome to my field notes. I'm a student who likes building things, " +
    "asking questions, and writing down what I learn. This site collects " +
    "my projects, research, coursework, and a few personal side quests.",
  email: "you@example.com",          // shown in the contact section
  links: [
    { label: "GitHub", url: "https://github.com/yourusername" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
    { label: "Resume", url: "/resume.pdf" }, // drop resume.pdf in the repo root
  ],
};

/* ---------- PROJECTS ----------
   tags are free-form; the filter buttons are generated from them. */
const PROJECTS = [
  {
    title: "Example Project One",
    date: "2026",
    tags: ["web", "python"],
    description:
      "A one- or two-sentence summary of what this project does and why it " +
      "was interesting to build.",
    link: "https://github.com/yourusername/project-one",
    linkLabel: "View on GitHub",
  },
  {
    title: "Example Project Two",
    date: "2025",
    tags: ["hardware"],
    description:
      "Replace me with a real project. Mention the problem, your approach, " +
      "and one result you're proud of.",
    link: "",
    linkLabel: "",
  },
  {
    title: "Example Project Three",
    date: "2025",
    tags: ["web", "data"],
    description:
      "Cards are generated automatically — add or remove entries in " +
      "js/data.js and the grid and filters update on their own.",
    link: "https://example.com",
    linkLabel: "Live demo",
  },
];

/* ---------- RESEARCH ----------
   Papers, posters, lab work, independent studies. */
const RESEARCH = [
  {
    title: "Title of a Paper, Poster, or Lab Project",
    venue: "Course / Lab / Conference · 2026",
    summary:
      "One or two sentences on the question you investigated and what you found.",
    link: "",
    linkLabel: "Read the paper",
  },
  {
    title: "Another Research Item",
    venue: "Independent study · 2025",
    summary:
      "Keep these short — the goal is to make someone curious enough to click.",
    link: "",
    linkLabel: "",
  },
];

/* ---------- COURSEWORK ----------
   Grouped by term. Add notable assignments or write-ups as links. */
const COURSEWORK = [
  {
    term: "Fall 2026",
    courses: [
      { name: "Example Course 101", note: "Favorite topic or final project", link: "" },
      { name: "Example Course 202", note: "", link: "" },
    ],
  },
  {
    term: "Winter 2026",
    courses: [
      { name: "Example Course 150", note: "Term paper on something cool", link: "" },
    ],
  },
];

/* ---------- PERSONAL ----------
   Hobbies, photography, music, clubs, anything else. */
const PERSONAL = [
  {
    title: "A Hobby or Side Quest",
    description: "Photography, climbing, chess, a band — whatever makes you, you.",
    link: "",
    linkLabel: "",
  },
  {
    title: "Another Personal Item",
    description: "These render as small cards in the Personal section.",
    link: "",
    linkLabel: "",
  },
];

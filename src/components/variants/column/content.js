/* Content for the one-column home page.
   Roles, repos and links come from src/data/portfolio.js where they exist;
   the bio, one-line project notes, Wajo, Generative AI at Berkeley and the
   awards live only here. */
import { experience, projects, openSource, socialLinks, hero } from "@/data/portfolio";

// "Jan 2026 — May 2026" -> "2026", "Dec 2025 — Mar 2026" -> "2025 - 2026"
const years = (period) => {
  const [a, b] = period.split("—").map((s) => s.trim().match(/\d{4}|Present/)?.[0]);
  return a === b ? a : `${a} - ${b}`;
};

const role = (company) => experience.items.find((x) => x.company === company);
const repo = (title) => projects.items.find((x) => x.title === title).repo;
const oss = (name) => openSource.items.find((x) => x.name === name).repo;
const social = (id) => socialLinks.find((x) => x.id === id).href;

export const meta = {
  name: hero.brand,
  role: "Computer Science + Business",
  school: "UC Berkeley",
  location: "Berkeley, CA",
};

export const bio =
  "I build AI software that people can rely on, pairing language models with deterministic checks, clear failure boundaries, and careful evaluation. Currently a contract software engineer at Wajo and a developer with Generative AI at Berkeley.";

const industry = [
  { name: "Wajo", note: "Software Engineer (Contract)", year: "2026 - Present" },
  ...["Matrix Power", "Google", "AfterQuery", "Mastercard", "Kinjo Insurance & Financial Services"].map((company) => {
    const r = role(company);
    return { name: company, note: r.role, year: years(r.period) };
  }),
];
industry.find((x) => x.name === "Matrix Power").year = "2026";

const hbsa = role("Haas Business Student Association");

export const tabs = [
  {
    id: "work",
    label: "Work",
    groups: [
      { label: "Industry", items: industry },
      {
        label: "Projects",
        items: [
          { name: "Government Workflows", note: "Fail-closed AI finance workflows; 60% less ERP lookup time." },
          { name: "College Explorer", note: "Co-founded; AWS college search serving 7,600 users." },
          { name: "AI Backtest Lab", note: "Event-driven backtester with a natural-language strategy builder." },
          { name: "Vantage", note: "Prediction-market signals from price, sentiment, and whale flow." },
          { name: "CombatRL", note: "Deterministic 2v2 arena for PPO and multi-agent research." },
        ].map((p) => ({ ...p, href: repo(p.name) })),
      },
      {
        label: "Education",
        items: [{ name: "UC Berkeley", note: "Computer Science, B.A. + Business Administration, B.S.; 3.96 GPA" }],
      },
    ],
  },
  {
    id: "leadership",
    label: "Leadership",
    groups: [
      {
        label: "Leadership",
        items: [
          {
            name: "Haas Business Student Association",
            note: hbsa.role,
            year: years(hbsa.period),
            href: "https://www.berkeleyhbsa.org/",
          },
          {
            name: "Generative AI at Berkeley",
            note: "Developer",
            year: "2026 - Present",
            href: "https://berkeleygenai.org/",
          },
        ],
      },
      {
        label: "Awards",
        items: [{ name: "National Merit Scholar" }, { name: "1590 SAT" }],
      },
    ],
  },
  {
    id: "oss",
    label: "Open Source",
    groups: [
      {
        label: "Merged",
        items: [
          { name: "Ponytail", note: "Process-group cleanup for timed-out agent benchmarks.", href: oss("Ponytail") },
          { name: "PixelRAG", note: "Auto/MPS CLI overrides for Apple Silicon, with tests.", href: oss("PixelRAG") },
        ],
      },
    ],
  },
];

export const links = [
  { label: "GitHub", href: social("github") },
  { label: "LinkedIn", href: social("linkedin") },
  { label: "Resume", href: hero.resumeHref },
  { label: "Email", href: social("email") },
];

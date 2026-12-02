import type { LinkItem } from "./types";

/**
 * Everything personal lives here. An item without `url` is shown as plain text
 * (not clickable). Add the link and it becomes clickable automatically.
 */

export const profile = {
  name: "Bekturgan Dyussembaiuly",
  role: "Data Science and Statistics student",
  bio: "Third-year Data Science and Statistics student at SDU University, Kazakhstan. I like working with data that starts out messy, especially online listings and catalogs, and turning it into clear answers to practical questions. I’m looking for an entry-level role in data analysis or data science.",
  /** Phrases rotated in the hero. */
  doing: [
    "scrape and clean messy listings",
    "write SQL that joins seven tables",
    "fit regression models",
    "check models on held-out data",
  ],
};

export const facts = [
  { value: 4, decimals: 0, label: "end-to-end projects with code" },
  { value: 2, decimals: 0, label: "data analyst internships" },
  { value: 3.71, decimals: 2, label: "GPA out of 4.0" },
];

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { title: "Programming", items: ["Python", "SQL", "SQLite"] },
  {
    title: "Data work",
    items: ["pandas", "NumPy", "Web scraping", "requests", "BeautifulSoup", "Data cleaning"],
  },
  {
    title: "Statistics & ML",
    items: [
      "Linear regression",
      "Logistic regression",
      "Hypothesis testing",
      "SciPy",
      "scikit-learn",
      "Random forest",
      "Model validation",
    ],
  },
  {
    title: "Visualization & tools",
    items: ["Matplotlib", "Jupyter", "Google Colab", "Excel", "Git & GitHub"],
  },
];

export interface Role {
  title: string;
  org: string;
  orgUrl?: string;
  text: string;
}

export const experience: Role[] = [
  {
    title: "Data Analyst Intern",
    org: "Tengizchevroil (TCO)",
    orgUrl: "https://tengizchevroil.com",
    text: "Practical experience with data analysis workflows in a large industrial company.",
  },
  {
    title: "Data Analyst Intern",
    org: "Kerneu Group",
    // orgUrl: add the company website here to make the name clickable
    text: "Data-related tasks that built my foundational professional experience.",
  },
];

export const education = {
  degree: "B.Sc. in Data Science and Statistics",
  school: "SDU University (Suleyman Demirel University)",
  schoolUrl: "https://sdu.edu.kz",
  period: "2024 – present",
  note: "3rd year · GPA 3.71 / 4.0",
};

export interface CertificateGroup {
  provider: string;
  items: LinkItem[];
}

/** Add `url` (certificate link) to any item to make it clickable. */
export const certificates: CertificateGroup[] = [
  {
    provider: "Coursera",
    items: [
      { label: "Python for Data Science" },
      { label: "SQL for Data Science" },
      { label: "Data Science and Data Analytics Fundamentals" },
    ],
  },
  {
    provider: "Stepik",
    items: [{ label: "Python Programming" }, { label: "Data Analysis" }],
  },
];

export const languages = [
  { name: "Kazakh", level: "native" },
  { name: "Russian", level: "fluent" },
  { name: "English", level: "B1" },
];

/** Used by the hero chart (numbers come from project 2). */
export const heroChart = {
  title: "Low ratings (1–2 stars) by delivery time",
  source: "Project 2 · 95,824 Olist orders",
  bars: [
    { label: "On the promised day", value: 12.4 },
    { label: "1–3 days late", value: 32.1 },
    { label: "4–7 days late", value: 67.7 },
  ],
};

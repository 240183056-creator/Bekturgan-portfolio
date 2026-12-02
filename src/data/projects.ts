import config from "../../site.config.json";
import type { Project } from "./types";

export const GITHUB = config.github;
export const BRANCH = config.branch;

export const projects: Project[] = [
  {
    slug: "01-book-print-runs",
    repo: "https://github.com/240183056-creator/Print-runs-of-Russian-language-books",
    notebook: "book_print_runs.ipynb",
    number: 1,
    title: "Print runs of Russian-language books",
    finding:
      "In one online catalog, the median print run fell from 100,000 copies in 1992 to 12,000 in 1997.",
    tags: ["Web scraping", "Data cleaning", "OLS regression"],
    image: "print_runs_by_year.png",
    imageAlt: "Annual median print run in copies with the middle half of editions shaded",
  },
  {
    slug: "02-late-deliveries-sql",
    repo: "https://github.com/240183056-creator/late-deliveries-sql",
    notebook: "late_deliveries_sql.ipynb",
    number: 2,
    title: "Late deliveries and low customer ratings",
    finding:
      "Low ratings appeared on 12.4% of orders delivered on the promised day and 67.7% of orders delivered 4–7 days late.",
    tags: ["SQL", "Window functions", "Logistic regression"],
    image: "bad_reviews_by_delivery.png",
    imageAlt: "Percentage of reviewed orders rated one or two stars in each delivery group",
  },
  {
    slug: "03-kazakhstan-apartment-prices",
    repo: "https://github.com/240183056-creator/kazakhstan-apartment-prices",
    notebook: "apartment_prices.ipynb",
    number: 3,
    title: "Apartment asking prices in Kazakhstan",
    finding:
      "For listings with similar recorded features, the model estimated 31.2% higher asking prices in Almaty than in Astana.",
    tags: ["Web scraping", "Log-log regression", "Random forest"],
    image: "price_effects.png",
    imageAlt: "Adjusted percentage differences in city asking prices relative to Astana",
    team: "Team project with Dastan, Arman and Nursultan",
  },
  {
    slug: "04-aircraft-wildlife-strikes",
    repo: "https://github.com/240183056-creator/aircraft-wildlife-strikes",
    notebook: "wildlife_strikes.ipynb",
    number: 4,
    title: "Wildlife strikes and aircraft damage",
    finding:
      "Damage appeared in 40.4% of reports involving ducks, geese or swans and 2.1% of those involving perching birds.",
    tags: ["Data preparation", "Logistic regression", "Model validation"],
    image: "damage_by_animal.png",
    imageAlt: "Percentage of reported strikes with aircraft damage for each animal group",
    team: "Team project with Aziza Zhuman",
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Public URL of the key chart copied by the content script. */
export const imageUrl = (p: Project) => `/projects/${p.slug}/${p.image}`;
/** Public URL of the notebook copy used for the download button. */
export const notebookUrl = (p: Project) => `/projects/${p.slug}/${p.notebook}`;
/** Each project has its own repository with the notebook, `data/` and `images/` at the root. */
export const githubNotebookUrl = (p: Project) => `${p.repo}/blob/${BRANCH}/${p.notebook}`;
export const githubDataUrl = (p: Project) => `${p.repo}/tree/${BRANCH}/data`;
export const githubFolderUrl = (p: Project) => p.repo;

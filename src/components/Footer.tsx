import { GITHUB } from "../data/projects";
import { profile } from "../data/profile";
import { ArrowUpIcon, GithubIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-muted">
          <p className="font-semibold text-fg">© 2026 {profile.name}</p>
          <p className="mt-1 max-w-md">
            Data Science portfolio. Every analysis page is generated from the project’s Jupyter notebook, so the code you
            read here is the code that produced the results.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-brand hover:text-link"
          >
            <GithubIcon /> Repository
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-brand hover:text-link active:scale-95"
          >
            <ArrowUpIcon /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

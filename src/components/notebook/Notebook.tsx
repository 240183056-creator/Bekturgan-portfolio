import { useState } from "react";
import type { Project, ProjectContent } from "../../data/types";
import { githubDataUrl, githubNotebookUrl, notebookUrl } from "../../data/projects";
import { useInView } from "../../lib/hooks";
import { cx } from "../../lib/cx";
import { ButtonLink } from "../ButtonLink";
import { CodeIcon, DownloadIcon, EyeOffIcon, GithubIcon } from "../icons";
import { Cell } from "./Cell";

function CodeToggle({ showCode, onToggle, className }: { showCode: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={showCode}
      className={cx(
        "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 active:scale-95",
        showCode
          ? "border-brand bg-brand text-brand-ink hover:shadow-[0_10px_30px_-8px_var(--brand)]"
          : "border-line bg-surface text-fg hover:border-brand hover:text-link",
        className,
      )}
    >
      {showCode ? <EyeOffIcon /> : <CodeIcon />}
      {showCode ? "Hide code" : "Show code"}
    </button>
  );
}

/** The whole notebook: toolbar, floating code toggle and all cells. */
export function Notebook({ project, content }: { project: Project; content: ProjectContent }) {
  const [showCode, setShowCode] = useState(true);
  const [sectionRef, inView] = useInView<HTMLElement>({ once: false, threshold: 0.02, rootMargin: "0px" });
  const codeCells = content.cells.filter((c) => c.kind === "code").length;

  return (
    <section id="notebook" ref={sectionRef} className="mx-auto max-w-4xl px-5 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-link uppercase">
            <span className="h-px w-8 bg-brand" />
            Notebook
          </p>
          <h2 className="text-3xl font-bold tracking-tight">Full code and outputs</h2>
          <p className="mt-2 text-sm text-muted">
            {codeCells} code cells, run top to bottom. The outputs below are saved from that run.
          </p>
        </div>
        <CodeToggle showCode={showCode} onToggle={() => setShowCode((v) => !v)} />
      </div>

      <div className="mb-10 flex flex-wrap gap-3">
        <ButtonLink href={notebookUrl(project)} download size="sm">
          <DownloadIcon /> Download notebook (.ipynb)
        </ButtonLink>
        <ButtonLink href={githubNotebookUrl(project)} size="sm">
          <GithubIcon /> View on GitHub
        </ButtonLink>
        <ButtonLink href={githubDataUrl(project)} size="sm">
          <GithubIcon /> Data folder
        </ButtonLink>
      </div>

      <div className="space-y-5">
        {content.cells.map((cell, i) => (
          <Cell key={i} cell={cell} showCode={showCode} />
        ))}
      </div>

      {/* Floating toggle: follows the reader while the notebook is on screen. */}
      <div
        className={cx(
          "fixed right-5 bottom-5 z-30 transition-all duration-300",
          inView ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <CodeToggle showCode={showCode} onToggle={() => setShowCode((v) => !v)} className="shadow-xl shadow-black/30" />
      </div>
    </section>
  );
}

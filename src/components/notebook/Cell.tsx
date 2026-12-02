import type { NotebookCell } from "../../data/types";
import { CopyButton } from "../CopyButton";
import { Prose } from "../Prose";
import { OutputView } from "./OutputView";

/** A markdown cell, or a code cell with its outputs. `showCode` hides the code but keeps the results. */
export function Cell({ cell, showCode }: { cell: NotebookCell; showCode: boolean }) {
  if (cell.kind === "markdown") {
    return <Prose html={cell.html} className="py-2" />;
  }

  return (
    <div className="space-y-3">
      {showCode ? (
        <div className="animate-fade-in overflow-hidden rounded-xl border border-line bg-[var(--code-bg)]">
          <div className="flex items-center justify-between border-b px-4 py-1.5">
            <span className="font-mono text-xs text-muted">In [{cell.n ?? " "}]</span>
            <CopyButton text={cell.source} label="Copy code" />
          </div>
          <pre className="hljs overflow-x-auto p-4 font-mono text-[13px] leading-6">
            <code dangerouslySetInnerHTML={{ __html: cell.html }} />
          </pre>
        </div>
      ) : null}

      {cell.outputs.length > 0 ? (
        <div className="space-y-3 border-l-2 border-brand/50 pl-3 sm:pl-5">
          {cell.outputs.map((output, i) => (
            <OutputView key={i} output={output} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

import type { CellOutput } from "../../data/types";
import { cx } from "../../lib/cx";

/** One output of a notebook cell: printed text, a chart, or an HTML table. */
export function OutputView({ output }: { output: CellOutput }) {
  if (output.kind === "image") {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-white p-2">
        <img
          src={output.src}
          alt={output.alt}
          width={output.width}
          height={output.height}
          loading="lazy"
          className="mx-auto h-auto max-w-full"
        />
      </div>
    );
  }
  if (output.kind === "html") {
    return <div className="nb-html rounded-xl border border-line bg-surface/60 p-3" dangerouslySetInnerHTML={{ __html: output.html }} />;
  }
  return (
    <pre
      className={cx(
        "max-h-96 overflow-auto rounded-xl border border-line bg-surface/60 p-4 font-mono text-[13px] leading-6 whitespace-pre",
        output.stream === "stderr" ? "text-accent" : "text-fg/90",
      )}
    >
      {output.text}
    </pre>
  );
}

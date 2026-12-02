import { useEffect, useState } from "react";
import { copyToClipboard } from "../lib/hooks";
import { CheckIcon, CopyIcon } from "./icons";
import { cx } from "../lib/cx";

/** Copies `text` to the clipboard and shows a check mark for two seconds. */
export function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 2000);
    return () => window.clearTimeout(id);
  }, [done]);

  return (
    <button
      type="button"
      onClick={async () => setDone(await copyToClipboard(text))}
      className={cx(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface/80 px-2.5 py-1 text-xs font-medium transition hover:border-brand hover:text-link active:scale-95",
        done ? "text-link" : "text-muted",
        className,
      )}
      aria-label={done ? "Copied" : label}
    >
      {done ? <CheckIcon /> : <CopyIcon />}
      {done ? "Copied" : label}
    </button>
  );
}

import { cx } from "../lib/cx";

/** Small label. Not clickable on purpose. */
export function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-line bg-surface-2/70 px-3 py-1 text-xs font-medium text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

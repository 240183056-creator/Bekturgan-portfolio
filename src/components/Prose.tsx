import type { MouseEvent } from "react";
import { useRouter } from "../lib/router";
import { cx } from "../lib/cx";

/**
 * Renders HTML produced by scripts/build-content.ts (README sections, notebook markdown).
 * Internal links ("/...") use client-side navigation; everything else behaves normally.
 */
export function Prose({ html, className }: { html: string; className?: string }) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest("a");
    if (!anchor || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = anchor.getAttribute("href");
    if (href && href.startsWith("/") && anchor.target !== "_blank") {
      e.preventDefault();
      navigate(href);
    }
  };

  return <div className={cx("prose-nb", className)} onClick={handleClick} dangerouslySetInnerHTML={{ __html: html }} />;
}

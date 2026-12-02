import type { ReactNode } from "react";
import { Link } from "../lib/router";
import { cx } from "../lib/cx";

interface ButtonLinkProps {
  href: string;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  /** Adds the `download` attribute (file links). */
  download?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * One component for every call-to-action:
 *  - "/path" or "/#id"  -> client-side navigation
 *  - "#id"              -> scroll to a section of the current page
 *  - "https://..."      -> opens in a new tab
 *  - download           -> downloads a file
 */
export function ButtonLink({ href, variant = "ghost", size = "md", download, className, children }: ButtonLinkProps) {
  const classes = cx(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-95",
    size === "md" ? "px-5 py-2.5 text-sm" : "px-4 py-2 text-[13px]",
    variant === "primary"
      ? "bg-brand text-brand-ink hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_var(--brand)]"
      : "border border-line bg-surface/70 text-fg backdrop-blur hover:-translate-y-0.5 hover:border-brand hover:text-link",
    className,
  );

  if (href.startsWith("/") && !download) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(download ? { download: true } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

import { useState } from "react";
import { Link, useRouter } from "../lib/router";
import { useActiveSection, useScrollProgress } from "../lib/hooks";
import { GITHUB } from "../data/projects";
import { profile } from "../data/profile";
import { cx } from "../lib/cx";
import { ThemeToggle } from "./ThemeToggle";
import { CloseIcon, GithubIcon, MenuIcon } from "./icons";

const NAV = [
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
];

export function Header() {
  const { path } = useRouter();
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(path === "/" ? NAV.map((n) => n.id) : []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="group flex items-center gap-3 font-semibold" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[var(--g1)] to-[var(--g2)] text-sm font-extrabold text-brand-ink transition duration-300 group-hover:rotate-12 group-hover:scale-110">
            BD
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className={cx(
                "relative rounded-full px-4 py-2 text-sm transition-colors hover:text-link",
                active === item.id ? "text-link" : "text-muted",
              )}
            >
              {item.label}
              <span
                className={cx(
                  "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300",
                  active === item.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-link"
          >
            <GithubIcon /> GitHub
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface/70 text-lg text-muted transition hover:border-brand hover:text-link active:scale-90 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="animate-fade-in border-t bg-bg/95 px-5 py-3 backdrop-blur-xl md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base text-fg transition hover:bg-surface-2 hover:text-link"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg px-3 py-3 text-base text-fg transition hover:bg-surface-2 hover:text-link"
          >
            <GithubIcon /> GitHub
          </a>
        </nav>
      ) : null}

      <div
        className="absolute bottom-[-1px] left-0 h-0.5 w-full origin-left bg-linear-to-r from-[var(--g1)] via-[var(--g2)] to-[var(--g3)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}

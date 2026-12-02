import { useTheme } from "../lib/hooks";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  const [theme, toggle] = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface/70 text-lg text-muted transition hover:rotate-12 hover:border-brand hover:text-link active:scale-90"
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

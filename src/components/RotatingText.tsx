import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../lib/hooks";

/** Cycles through phrases with a fade-up transition. */
export function RotatingText({ phrases, interval = 2800 }: { phrases: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || phrases.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval);
    return () => window.clearInterval(id);
  }, [reduced, phrases.length, interval]);

  return (
    <span key={index} className="inline-block animate-fade-up text-link">
      {phrases[index]}
    </span>
  );
}

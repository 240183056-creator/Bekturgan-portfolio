import { facts, heroChart, profile } from "../data/profile";
import { GITHUB, projects } from "../data/projects";
import { Link } from "../lib/router";
import { ButtonLink } from "./ButtonLink";
import { CountUp } from "./CountUp";
import { RotatingText } from "./RotatingText";
import { ArrowRightIcon, GithubIcon } from "./icons";

const [firstName, ...rest] = profile.name.split(" ");
const lastName = rest.join(" ");

/** The hero chart reads its numbers from project 2, so it links there. */
const chartProject = projects.find((p) => p.slug === "02-late-deliveries-sql") ?? projects[0];

export function Hero() {
  const maxValue = 100; // percentages, so the scale is 0–100 %

  return (
    <section className="relative pt-32 pb-20 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur"
            style={{ animationDelay: "50ms" }}
          >
            <span className="relative flex size-2">
              <span className="animate-ping-slow absolute inline-flex size-full rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Data Science Portfolio · open to entry-level roles
          </p>

          <h1
            className="animate-fade-up mt-6 text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "150ms" }}
          >
            {firstName}
            <br />
            <span className="text-gradient">{lastName}</span>
          </h1>

          <p
            className="animate-fade-up mt-6 flex flex-wrap items-baseline gap-x-2 text-xl font-medium text-fg sm:text-2xl"
            style={{ animationDelay: "280ms" }}
          >
            <span className="text-muted">I</span>
            <span className="inline-block min-h-[1.6em]">
              <RotatingText phrases={profile.doing} />
              <span className="animate-blink ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-brand" />
            </span>
          </p>

          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-muted" style={{ animationDelay: "400ms" }}>
            {profile.bio}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "520ms" }}>
            <ButtonLink href="/#projects" variant="primary">
              See projects
              <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href={GITHUB}>
              <GithubIcon /> GitHub repository
            </ButtonLink>
          </div>

          <dl className="animate-fade-up mt-12 grid max-w-xl grid-cols-3 gap-4" style={{ animationDelay: "650ms" }}>
            {facts.map((fact) => (
              <div key={fact.label} className="border-l-2 border-brand/60 pl-4">
                <dt className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <CountUp value={fact.value} decimals={fact.decimals} />
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          to={`/projects/${chartProject.slug}`}
          className="animate-fade-up group relative block rounded-3xl border border-line bg-surface/80 p-6 shadow-[0_30px_80px_-40px_var(--glow-a)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand/70 sm:p-8"
          style={{ animationDelay: "450ms" }}
          aria-label={`Open project: ${chartProject.title}`}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-px -z-10 rounded-3xl bg-linear-to-br from-[var(--g1)]/30 via-transparent to-[var(--g3)]/30 opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-100"
          />
          <p className="text-xs font-semibold tracking-[0.16em] text-link uppercase">A result from my projects</p>
          <h2 className="mt-2 text-lg font-bold">{heroChart.title}</h2>
          <p className="text-xs text-muted">{heroChart.source}</p>

          <ul className="mt-7 space-y-5">
            {heroChart.bars.map((bar, i) => (
              <li key={bar.label}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="text-muted">{bar.label}</span>
                  <span className="font-mono font-semibold tabular-nums">{bar.value.toFixed(1)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="animate-grow-x h-full origin-left rounded-full bg-brand"
                    style={{
                      width: `${(bar.value / maxValue) * 100}%`,
                      opacity: 0.45 + i * 0.275,
                      animationDelay: `${900 + i * 250}ms`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-7 flex items-center gap-2 text-sm font-semibold text-link">
            Read the analysis and the SQL
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1.5" />
          </p>
        </Link>
      </div>
    </section>
  );
}

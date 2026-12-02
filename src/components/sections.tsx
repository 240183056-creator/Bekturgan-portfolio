import type { ReactNode } from "react";
import { certificates, education, experience, languages, skills } from "../data/profile";
import { GITHUB, projects } from "../data/projects";
import { useInView } from "../lib/hooks";
import { ButtonLink } from "./ButtonLink";
import { CopyButton } from "./CopyButton";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Tag } from "./Tag";
import { ExternalIcon, GithubIcon } from "./icons";

const linkClass =
  "inline-flex items-center gap-1 font-medium text-link underline decoration-brand/40 underline-offset-4 transition hover:decoration-brand";

/** Name that becomes a link only when a URL is known. */
function MaybeLink({ url, children }: { url?: string; children: string }) {
  if (!url) return <span>{children}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <ExternalIcon className="text-[0.85em]" />
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading eyebrow="Projects" title="Four projects, every line of code visible">
            Each project page has the question, data, method, main result and what I learned, followed by the full
            notebook with all code and outputs.
          </SectionHeading>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-y bg-surface/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading eyebrow="Skills" title="Tools I use in the projects" />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100}>
              <div className="h-full rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/60">
                <h3 className="mb-4 text-sm font-bold tracking-wide text-link uppercase">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline({ children }: { children: ReactNode }) {
  const [ref, inView] = useInView<HTMLOListElement>();
  return (
    <ol ref={ref} data-visible={inView} className="group/timeline relative space-y-10 pl-8">
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top scale-y-0 rounded-full bg-linear-to-b from-[var(--g1)] to-[var(--g3)] transition-transform duration-[1400ms] ease-out group-data-[visible=true]/timeline:scale-y-100"
      />
      {children}
    </ol>
  );
}

function TimelineItem({ children }: { children: ReactNode }) {
  return (
    <li className="relative">
      <span className="absolute top-1.5 -left-8 grid size-4 place-items-center">
        <span className="animate-ping-slow absolute size-full rounded-full bg-brand/50" />
        <span className="relative size-3 rounded-full border-2 border-bg bg-brand" />
      </span>
      {children}
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionHeading eyebrow="Experience" title="Where I have worked with data" />
          </Reveal>
          <Reveal delay={100}>
            <Timeline>
              {experience.map((role) => (
                <TimelineItem key={role.org}>
                  <h3 className="text-lg font-bold">{role.title}</h3>
                  <p className="mt-0.5 text-sm font-medium text-link">
                    <MaybeLink url={role.orgUrl}>{role.org}</MaybeLink>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{role.text}</p>
                </TimelineItem>
              ))}
            </Timeline>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <SectionHeading eyebrow="Education" title="Studies and certificates" />
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:border-brand/60">
              <h3 className="text-lg font-bold">{education.degree}</h3>
              <p className="mt-1 text-sm font-medium text-link">
                <MaybeLink url={education.schoolUrl}>{education.school}</MaybeLink>
                <span className="text-muted"> · {education.period}</span>
              </p>
              <p className="mt-2 text-sm text-muted">{education.note}</p>
            </div>
          </Reveal>

          <Reveal delay={150} className="mt-6">
            <h3 className="mb-3 text-sm font-bold tracking-wide text-link uppercase">Certificates</h3>
            <ul className="space-y-4">
              {certificates.map((group) => (
                <li key={group.provider}>
                  <p className="font-semibold">{group.provider}</p>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted">
                    {group.items.map((item) => (
                      <li key={item.label} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                        <MaybeLink url={item.url}>{item.label}</MaybeLink>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="mt-6">
            <h3 className="mb-3 text-sm font-bold tracking-wide text-link uppercase">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <Tag key={l.name}>{`${l.name} · ${l.level}`}</Tag>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const COMMANDS = "python -m pip install -r requirements.txt\npython -m jupyterlab";

export function RunSection() {
  return (
    <section className="border-t bg-surface/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading eyebrow="Reproduce" title="Run the notebooks yourself" />
          <p className="max-w-2xl text-muted">
            Download a project repository from GitHub (<strong className="text-fg">Code → Download ZIP</strong>), open a
            terminal in its folder (the one with{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-sm">requirements.txt</code>) and run:
          </p>
        </Reveal>
        <Reveal delay={100} className="max-w-3xl">
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-[var(--code-bg)]">
            <div className="flex items-center justify-between border-b px-4 py-2">
              <span className="font-mono text-xs text-muted">terminal</span>
              <CopyButton text={COMMANDS} label="Copy commands" />
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-sm leading-7">
              <span className="text-muted select-none">$ </span>python -m pip install -r requirements.txt
              {"\n"}
              <span className="text-muted select-none">$ </span>python -m jupyterlab
            </pre>
          </div>
          <p className="mt-5 text-sm text-muted">
            Open a project notebook and choose <strong className="text-fg">Kernel → Restart Kernel and Run All Cells</strong>.
            Each notebook reads the data saved in its own <code className="font-mono">data</code> folder.
          </p>
          <div className="mt-6">
            <ButtonLink href={GITHUB} variant="primary">
              <GithubIcon /> Open the GitHub repository
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

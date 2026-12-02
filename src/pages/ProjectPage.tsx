import { useEffect, useState } from "react";
import { loadProjectContent } from "../content";
import { findProject, githubFolderUrl, projects } from "../data/projects";
import type { Project, ProjectContent } from "../data/types";
import { Link } from "../lib/router";
import { ButtonLink } from "../components/ButtonLink";
import { Notebook } from "../components/notebook/Notebook";
import { Prose } from "../components/Prose";
import { Reveal } from "../components/Reveal";
import { Tag } from "../components/Tag";
import { ArrowLeftIcon, ArrowRightIcon, CodeIcon, GithubIcon } from "../components/icons";
import { NotFound } from "./NotFound";

export function ProjectPage({ slug }: { slug: string }) {
  const project = findProject(slug);
  if (!project) return <NotFound />;
  // `key` makes React start a fresh page (and fresh loading state) when the project changes
  return <ProjectView key={project.slug} project={project} />;
}

function ProjectView({ project }: { project: Project }) {
  const [content, setContent] = useState<ProjectContent | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    document.title = `${project.title} · Bekturgan Dyussembaiuly`;
    let cancelled = false;
    loadProjectContent(project.slug)
      .then((c) => {
        if (!cancelled) setContent(c);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [project]);

  // Deep links such as /projects/x#notebook: the target only exists once the content has loaded.
  useEffect(() => {
    if (!content || !window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [content]);

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <div className="animate-fade-in">
      <section className="pt-32 pb-12 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5">
          <Link
            to="/#projects"
            className="animate-fade-up group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-link"
          >
            <ArrowLeftIcon className="transition-transform group-hover:-translate-x-1" /> All projects
          </Link>

          <p className="animate-fade-up mt-6 text-xs font-semibold tracking-[0.18em] text-link uppercase" style={{ animationDelay: "80ms" }}>
            Project {project.number} of {projects.length}
          </p>
          <h1
            className="animate-fade-up mt-2 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl"
            style={{ animationDelay: "140ms" }}
          >
            <span className="text-gradient">{project.title}</span>
          </h1>
          {project.team ? (
            <p className="animate-fade-up mt-3 text-sm font-medium text-accent" style={{ animationDelay: "200ms" }}>
              {project.team}
            </p>
          ) : null}
          <p className="animate-fade-up mt-5 max-w-3xl text-lg leading-relaxed text-muted" style={{ animationDelay: "260ms" }}>
            {project.finding}
          </p>
          <div className="animate-fade-up mt-5 flex flex-wrap gap-2" style={{ animationDelay: "320ms" }}>
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <div className="animate-fade-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "400ms" }}>
            <ButtonLink href="#notebook" variant="primary">
              <CodeIcon /> Read the code
            </ButtonLink>
            <ButtonLink href={githubFolderUrl(project)}>
              <GithubIcon /> Project folder on GitHub
            </ButtonLink>
          </div>
        </div>
      </section>

      {failed ? (
        <p className="mx-auto max-w-4xl px-5 py-20 text-muted">
          The notebook content could not be loaded. Reload the page, or open the project folder on GitHub.
        </p>
      ) : content === null ? (
        <LoadingSkeleton />
      ) : (
        <>
          <section className="mx-auto max-w-4xl space-y-5 px-5 pb-8">
            {content.sections.map((section, i) => (
              <Reveal key={section.id}>
                <article
                  id={section.id}
                  className={
                    section.id === "main-result"
                      ? "rounded-3xl border border-brand/50 bg-surface p-6 shadow-[0_24px_60px_-34px_var(--glow-a)] sm:p-8"
                      : "rounded-3xl border border-line bg-surface/80 p-6 sm:p-8"
                  }
                >
                  <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
                    <span className="grid size-8 place-items-center rounded-full bg-brand/15 font-mono text-sm text-link">
                      {i + 1}
                    </span>
                    {section.title}
                  </h2>
                  <Prose html={section.html} />
                </article>
              </Reveal>
            ))}
          </section>

          <Notebook project={project} content={content} />
        </>
      )}

      <nav className="mx-auto grid max-w-4xl gap-4 px-5 pb-20 sm:grid-cols-2" aria-label="Other projects">
        {prev ? (
          <Link
            to={`/projects/${prev.slug}`}
            className="group rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/60"
          >
            <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted uppercase">
              <ArrowLeftIcon className="transition-transform group-hover:-translate-x-1" /> Previous project
            </span>
            <span className="mt-2 block font-bold group-hover:text-link">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="group rounded-2xl border border-line bg-surface p-5 text-right transition duration-300 hover:-translate-y-1 hover:border-brand/60"
          >
            <span className="flex items-center justify-end gap-2 text-xs font-semibold tracking-wide text-muted uppercase">
              Next project <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block font-bold group-hover:text-link">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-5 px-5 pb-20" aria-busy="true" aria-label="Loading notebook">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-40 animate-pulse rounded-3xl border border-line bg-surface/60" />
      ))}
    </div>
  );
}

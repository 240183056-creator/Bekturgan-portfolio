import type { Project } from "../data/types";
import { imageUrl, notebookUrl } from "../data/projects";
import { Link } from "../lib/router";
import { ButtonLink } from "./ButtonLink";
import { Tag } from "./Tag";
import { ArrowRightIcon, DownloadIcon, GithubIcon } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  const to = `/projects/${project.slug}`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-brand/70 hover:shadow-[0_28px_70px_-30px_var(--glow-a)]">
      <Link
        to={to}
        className="relative block aspect-[16/9] overflow-hidden border-b bg-white"
        aria-label={`Open project ${project.number}: ${project.title}`}
      >
        <img
          src={imageUrl(project)}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-bg/85 px-3 py-1 text-xs font-bold text-link backdrop-blur">
          Project {project.number}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl leading-snug font-bold">
          <Link to={to} className="transition-colors group-hover:text-link">
            {project.title}
          </Link>
        </h3>
        {project.team ? <p className="mt-1 text-xs font-medium text-accent">{project.team}</p> : null}
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.finding}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <ButtonLink href={to} variant="primary" size="sm">
            Project and code
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href={notebookUrl(project)} size="sm" download>
            <DownloadIcon /> .ipynb
          </ButtonLink>
          <ButtonLink href={project.repo} size="sm">
            <GithubIcon /> Repo
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

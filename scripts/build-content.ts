/**
 * Converts every project's Jupyter notebook and README into JSON that the site renders.
 *
 *   npm run content
 *
 * For each project it writes:
 *   src/content/<slug>.json                 README sections + notebook cells (code highlighted)
 *   public/notebooks/<slug>/fig-<n>.png     chart images extracted from notebook outputs
 *   public/projects/<slug>/<image>.png      key chart of the project
 *   public/projects/<slug>/<notebook>.ipynb notebook for the download button
 *
 * The generated files are committed, so `npm run build` (Vercel) does not need to run this.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import katex from "katex";
import config from "../site.config.json";
import { projects } from "../src/data/projects";
import type { CellOutput, NotebookCell, Project, ProjectContent, SummarySection } from "../src/data/types";

hljs.registerLanguage("python", python);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const marked = new Marked({ gfm: true, breaks: false });

// ------------------------------------------------------------------ helpers

type Source = string | string[];
const join_ = (s: Source | undefined): string => (Array.isArray(s) ? s.join("") : (s ?? ""));
const stripAnsi = (s: string): string => s.replace(/\x1b\[[0-9;]*m/g, "");

/** Markdown -> HTML. $...$ and $$...$$ are rendered with KaTeX at build time. */
function renderMarkdown(text: string): string {
  const store: { tex: string; display: boolean }[] = [];
  const keep = (tex: string, display: boolean) => {
    store.push({ tex, display });
    return `@@MATH${store.length - 1}@@`;
  };
  let src = text.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex: string) => keep(tex, true));
  src = src.replace(/(?<![A-Za-z\\$])\$(?!\s)([^$\n]+?)(?<!\s)\$(?!\d)/g, (_m, tex: string) => keep(tex, false));

  const html = (marked.parse(src, { async: false }) as string).replace(
    /<a href="(https?:\/\/[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"',
  );

  return html.replace(/@@MATH(\d+)@@/g, (_m, i: string) => {
    const { tex, display } = store[Number(i)];
    return katex.renderToString(tex, { displayMode: display, throwOnError: false });
  });
}

function pngSize(buf: Buffer): { width: number; height: number } {
  // PNG header: 8-byte signature, IHDR chunk: length(4) "IHDR"(4) width(4) height(4)
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// ------------------------------------------------------------------ notebook

interface RawOutput {
  output_type: string;
  name?: string;
  text?: Source;
  traceback?: string[];
  data?: Record<string, Source>;
}
interface RawCell {
  cell_type: "markdown" | "code" | "raw";
  source: Source;
  execution_count?: number | null;
  outputs?: RawOutput[];
}

function convertOutput(o: RawOutput, p: Project, figures: { count: number }): CellOutput | null {
  if (o.output_type === "stream") {
    return { kind: "text", stream: o.name === "stderr" ? "stderr" : "stdout", text: join_(o.text) };
  }
  if (o.output_type === "error") {
    return { kind: "text", stream: "stderr", text: stripAnsi((o.traceback ?? []).join("\n")) };
  }
  const data = o.data ?? {};
  if (data["image/png"]) {
    figures.count += 1;
    const buf = Buffer.from(join_(data["image/png"]).replace(/\n/g, ""), "base64");
    const name = `fig-${figures.count}.png`;
    writeFileSync(join(ROOT, "public", "notebooks", p.slug, name), buf);
    const { width, height } = pngSize(buf);
    return { kind: "image", src: `/notebooks/${p.slug}/${name}`, alt: "Chart output of the notebook cell", width, height };
  }
  if (data["text/html"]) {
    // drop pandas' scoped <style> block; tables are styled by the site
    const html = join_(data["text/html"]).replace(/<style[^>]*>[\s\S]*?<\/style>/g, "");
    return { kind: "html", html };
  }
  if (data["text/markdown"]) {
    return { kind: "html", html: renderMarkdown(join_(data["text/markdown"])) };
  }
  if (data["text/plain"]) {
    return { kind: "text", stream: "stdout", text: join_(data["text/plain"]) };
  }
  return null;
}

function convertNotebook(p: Project): NotebookCell[] {
  const nb = JSON.parse(readFileSync(join(ROOT, p.slug, p.notebook), "utf-8")) as { cells: RawCell[] };
  const figures = { count: 0 };
  const cells: NotebookCell[] = [];
  for (const cell of nb.cells) {
    const source = join_(cell.source);
    if (cell.cell_type === "markdown") {
      cells.push({ kind: "markdown", html: renderMarkdown(source) });
    } else if (cell.cell_type === "code") {
      const outputs = (cell.outputs ?? [])
        .map((o) => convertOutput(o, p, figures))
        .filter((o): o is CellOutput => o !== null);
      cells.push({
        kind: "code",
        n: cell.execution_count ?? null,
        source,
        html: hljs.highlight(source, { language: "python" }).value,
        outputs,
      });
    }
  }
  return cells;
}

// ------------------------------------------------------------------ README -> summary sections

const repoUrl = (p: Project, file: string) => `${p.repo}/blob/${config.branch}/${file}`;

function rewriteLinks(html: string, p: Project): string {
  return html
    .replace(/<a href="([^"]+)"/g, (_m, href: string) => {
      if (/^https?:\/\//.test(href)) return `<a href="${href}"`; // target already added by renderMarkdown
      if (href === p.notebook) return `<a href="#notebook"`;
      if (href === "../README.md") return `<a href="/"`;
      return `<a href="${repoUrl(p, href)}" target="_blank" rel="noopener noreferrer"`;
    })
    .replace(/<img src="images\/([^"]+)"/g, (_m, file: string) => `<img loading="lazy" src="/projects/${p.slug}/${file}"`);
}

function convertSummary(p: Project): SummarySection[] {
  let readme = readFileSync(join(ROOT, p.slug, "README.md"), "utf-8");
  // the last line only links to the notebook and the portfolio; the page has real buttons for that
  readme = readme.replace(/\n\[Open the analysis notebook\][^\n]*\s*$/, "\n");
  const parts = readme.split(/^## /m).slice(1); // [0] = title + team line
  return parts.map((part) => {
    const nl = part.indexOf("\n");
    const title = part.slice(0, nl).trim();
    const body = part.slice(nl + 1).trim();
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return { id, title, html: rewriteLinks(renderMarkdown(body), p) };
  });
}

// ------------------------------------------------------------------ main

function copyIfExists(from: string, to: string): void {
  if (!existsSync(from)) throw new Error(`Missing file: ${from}`);
  copyFileSync(from, to);
}

mkdirSync(join(ROOT, "src", "content"), { recursive: true });

for (const p of projects) {
  const figDir = join(ROOT, "public", "notebooks", p.slug);
  const projDir = join(ROOT, "public", "projects", p.slug);
  rmSync(figDir, { recursive: true, force: true });
  mkdirSync(figDir, { recursive: true });
  mkdirSync(projDir, { recursive: true });

  copyIfExists(join(ROOT, p.slug, "images", p.image), join(projDir, p.image));
  copyIfExists(join(ROOT, p.slug, p.notebook), join(projDir, p.notebook));

  const content: ProjectContent = {
    slug: p.slug,
    sections: convertSummary(p),
    cells: convertNotebook(p),
  };
  writeFileSync(join(ROOT, "src", "content", `${p.slug}.json`), JSON.stringify(content));

  const code = content.cells.filter((c) => c.kind === "code").length;
  console.log(`${p.slug}: ${content.sections.length} sections, ${content.cells.length} cells (${code} code)`);
}

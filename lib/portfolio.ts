import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

type CaseMeta = {
  id: string;
  title: string;
  file: string;
  url: string;
  language: string;
  visibility: string;
  tier: string;
  readme: boolean;
  tests: boolean;
  updated_at: string;
  stack: string[];
  summary: string;
};

type PublicIndex = {
  generated_at: string;
  account: string;
  cases: CaseMeta[];
  skipped?: unknown[];
};

export type Project = CaseMeta & {
  slug: string;
  teaser: string;
  cover: string | null;
};

const TEASERS: Record<string, string> = {
  "calendar-shift":
    "Календарь рабочих смен: цветные записи, временные диапазоны и тёмная тема.",
  PriceHub:
    "Монорепозиторий маркетплейса: витрина, кабинет продавца, админ-панель и API.",
};

let cachedProjects: Project[] | null = null;

function loadProjects(): Project[] {
  if (cachedProjects) return cachedProjects;

  const root = process.cwd();
  const indexPath = path.join(root, "content", "index.public.json");
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as PublicIndex;

  cachedProjects = index.cases.map((item) => {
    const coverFile = path.join(root, "public", "covers", `${item.id}.png`);
    const teaser =
      TEASERS[item.id] ??
      item.summary.split(/(?<=\.)\s/)[0]?.slice(0, 170) ??
      item.summary;

    return {
      ...item,
      slug: item.id,
      teaser,
      cover: fs.existsSync(coverFile) ? `/covers/${item.id}.png` : null,
    };
  });

  return cachedProjects;
}

export function getProjects(): Project[] {
  return loadProjects();
}

export function getProject(slug: string): Project | undefined {
  return loadProjects().find((project) => project.slug === slug);
}

export function getCaseHtml(project: Project): string {
  const root = process.cwd();
  const fileName = path.basename(project.file);
  const raw = fs.readFileSync(
    path.join(root, "content", "cases", fileName),
    "utf8",
  );

  // Frontmatter is already represented by index.public.json.
  const withoutFrontmatter = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  // The cover Markdown line points at the local portfolio layout; the site
  // renders the same cover as the hero image above the article instead.
  const withoutCover = withoutFrontmatter.replace(/^\s*!\[[^\]]*\]\([^)]+\)\r?\n+/, "");

  return marked.parse(withoutCover.trimStart(), {
    gfm: true,
    async: false,
  }) as string;
}

export function formatCaseDate(value: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

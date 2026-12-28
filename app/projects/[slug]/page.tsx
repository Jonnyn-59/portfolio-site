import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBody } from "@/components/CaseBody";
import { Cover } from "@/components/Cover";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Reveal } from "@/components/Reveal";
import {
  formatCaseDate,
  getCaseHtml,
  getProject,
  getProjects,
} from "@/lib/portfolio";

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

const TIER_LABELS: Record<string, string> = {
  top: "Избранный кейс",
  "code-only": "Только код",
};

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Кейс не найден" };
  }

  const shortTitle = project.title.split(" — ")[0] ?? project.title;

  return {
    title: shortTitle,
    description: project.teaser,
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const html = getCaseHtml(project);
  const tierLabel = TIER_LABELS[project.tier] ?? project.tier;

  return (
    <>
      <ReadingProgress />
      <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
        >
          <span aria-hidden="true">←</span> Все проекты
        </Link>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <Reveal
        className="mt-7 overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/35"
        delay={0.04}
        y={16}
      >
        <Cover
          src={project.cover}
          title={project.title}
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
        />
      </Reveal>

      <Reveal
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted"
        delay={0.09}
        y={10}
      >
        <span className="text-accent-soft">{tierLabel}</span>
        <span aria-hidden="true">·</span>
        <span>{project.language}</span>
        <span aria-hidden="true">·</span>
        <span>обновлено {formatCaseDate(project.updated_at)}</span>
      </Reveal>

      <CaseBody html={html} />

      <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
        >
          Исходный код на GitHub <span aria-hidden="true">↗</span>
        </a>
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-2 text-sm text-soft transition hover:text-accent"
        >
          <span aria-hidden="true">←</span> Вернуться к проектам
        </Link>
      </div>
      </main>
    </>
  );
}

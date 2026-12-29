import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBody } from "@/components/CaseBody";
import { Cover } from "@/components/Cover";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Reveal } from "@/components/Reveal";
import {
  getCommercialCase,
  getCommercialCaseHtml,
  getCommercialCases,
} from "@/lib/portfolio";

type CommercialCasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCommercialCases().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CommercialCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCommercialCase(slug);

  if (!project) {
    return { title: "Кейс не найден" };
  }

  return {
    title: `${project.title} — Commercial / NDA`,
    description: project.teaser,
  };
}

export default async function CommercialCasePage({
  params,
}: CommercialCasePageProps) {
  const { slug } = await params;
  const project = getCommercialCase(slug);

  if (!project) {
    notFound();
  }

  const html = getCommercialCaseHtml(project);

  return (
    <>
      <ReadingProgress />
      <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/commercial"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
          >
            <span aria-hidden="true">←</span> Commercial / NDA
          </Link>
          <span className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/[0.07] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className="h-3 w-3 fill-none stroke-current"
              strokeWidth="1.2"
            >
              <rect x="2.2" y="5.3" width="7.6" height="5.2" rx="1.2" />
              <path d="M4 5.3V3.9a2 2 0 0 1 4 0v1.4" />
            </svg>
            Private · NDA
          </span>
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
          <span className="text-accent-soft">{project.type}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>обезличенный кейс</span>
        </Reveal>

        <CaseBody html={html} />

        <div className="mt-10 rounded-2xl border border-line bg-panel/60 px-5 py-5 sm:px-6">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Конфиденциальность
          </p>
          <p className="mt-2 text-sm leading-relaxed text-soft">
            Кейс опубликован в обезличенном виде: без имён клиентов, исходного
            кода, внутренних адресов и ссылок на приватные репозитории. Стек и
            результаты приведены по фактическим материалам проекта.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/commercial"
            className="inline-flex w-fit items-center gap-2 text-sm text-soft transition hover:text-accent"
          >
            <span aria-hidden="true">←</span> Все Commercial / NDA кейсы
          </Link>
          <a
            href="https://t.me/JONNY_artem"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
          >
            Обсудить похожую задачу <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
    </>
  );
}

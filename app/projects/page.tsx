import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Проекты",
  description: "Публичные проекты портфолио: Work Shift Calendar и PriceHub.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
      >
        <span aria-hidden="true">←</span> На главную
      </Link>

      <div className="mt-10">
        <p className="eyebrow">Проекты · {String(projects.length).padStart(2, "0")}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
          Публичные проекты
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-soft">
          {projects.length} кейса с исходным кодом: календарь рабочих смен и
          монорепозиторий маркетплейс-платформы. Обложки открываются вместе с
          разбором.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            total={projects.length}
            priority={index === 0}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-panel/55 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Commercial / NDA
          </p>
          <p className="mt-2 text-sm leading-relaxed text-soft">
            Коммерческие кейсы под NDA вынесены в отдельный раздел: только
            задача, архитектура и результат, без исходного кода, имён клиентов и
            ссылок на репозитории.
          </p>
        </div>
        <Link
          href="/commercial"
          className="inline-flex w-fit flex-none items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition hover:border-accent/70 hover:bg-accent/15"
        >
          Commercial / NDA Work
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}

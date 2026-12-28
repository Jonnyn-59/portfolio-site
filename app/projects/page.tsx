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
    </main>
  );
}

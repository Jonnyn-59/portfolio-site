"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { Cover } from "./Cover";
import type { Project } from "@/lib/portfolio";
import { EASE_OUT } from "@/lib/motion";

const TIER_LABELS: Record<string, string> = {
  top: "Избранный кейс",
  "code-only": "Только код",
};

function shortTitle(title: string): string {
  return title.split(" — ")[0] ?? title;
}

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  priority?: boolean;
};

export function ProjectCard({
  project,
  index,
  total,
  priority = false,
}: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 3);
  const restCount = project.stack.length - visibleStack.length;
  const tierLabel = TIER_LABELS[project.tier] ?? project.tier;

  return (
    <m.div
      className="group relative h-full"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: EASE_OUT }}
      whileHover={{
        y: -4,
        transition: { duration: 0.22, ease: "easeOut", delay: 0 },
      }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/75 transition-colors duration-300 hover:border-accent/55 hover:bg-panel-2"
      >
        <Cover src={project.cover} title={project.title} priority={priority} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]">
            <span className="text-accent-soft">{tierLabel}</span>
            <span className="text-muted">{project.language}</span>
          </div>

          <h3 className="mt-3 text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-ink transition group-hover:text-accent">
            {shortTitle(project.title)}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-soft">
            {project.teaser}
          </p>

          <div className="mb-5 mt-5 flex flex-wrap gap-2">
            {visibleStack.map((item) => (
              <span
                key={item}
                className="rounded-md border border-line-soft bg-white/[0.025] px-2 py-1 font-mono text-[10.5px] text-soft"
              >
                {item}
              </span>
            ))}
            {restCount > 0 && (
              <span className="rounded-md border border-line-soft px-2 py-1 font-mono text-[10.5px] text-muted">
                +{restCount}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-line-soft pt-4">
            <span className="font-mono text-[10px] tracking-[0.14em] text-muted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition group-hover:text-accent">
              Открыть кейс
              <span
                aria-hidden="true"
                className="transition group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[0_24px_60px_-20px_rgba(88,166,255,0.38)] transition-opacity duration-300 group-hover:opacity-100"
      />
    </m.div>
  );
}

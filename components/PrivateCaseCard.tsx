"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { Cover } from "./Cover";
import type { CommercialCase } from "@/lib/portfolio";
import { EASE_OUT } from "@/lib/motion";

function LockIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="h-3 w-3 fill-none stroke-current"
      strokeWidth="1.2"
    >
      <rect x="2.2" y="5.3" width="7.6" height="5.2" rx="1.2" />
      <path d="M4 5.3V3.9a2 2 0 0 1 4 0v1.4" />
    </svg>
  );
}

type PrivateCaseCardProps = {
  project: CommercialCase;
  index: number;
  total: number;
  priority?: boolean;
};

export function PrivateCaseCard({
  project,
  index,
  total,
  priority = false,
}: PrivateCaseCardProps) {
  const visibleStack = project.stack.slice(0, 3);
  const restCount = project.stack.length - visibleStack.length;

  return (
    <m.article
      className="group relative h-full"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_OUT }}
      whileHover={{
        y: -4,
        transition: { duration: 0.22, ease: "easeOut", delay: 0 },
      }}
    >
      <Link
        href={`/commercial/${project.slug}`}
        aria-label={`Открыть кейс: ${project.title}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/75 transition-colors duration-300 hover:border-accent/55 hover:bg-panel-2"
      >
        <div className="relative">
          <Cover src={project.cover} title={project.title} priority={priority} />
          <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0d1117]/85 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
            <LockIcon />
            Commercial / NDA
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]">
            <span className="text-accent-soft">{project.category}</span>
            <span className="text-muted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-3 text-[1.3rem] font-bold leading-tight tracking-[-0.02em] text-ink transition group-hover:text-accent">
            {project.title}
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

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-soft pt-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
              <LockIcon />
              Private · NDA
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition group-hover:border-accent group-hover:bg-accent group-hover:text-[#061225]">
              Details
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
    </m.article>
  );
}

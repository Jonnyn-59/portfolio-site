import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/portfolio";

const STACK = ["Vue 3", "TypeScript", "CEF", "React", "SolidJS", "WebSocket"];

export default function HomePage() {
  const projects = getProjects();

  return (
    <main>
      <section className="relative overflow-hidden border-b border-line-soft">
        <div
          aria-hidden="true"
          className="grid-backdrop pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="glow-accent pointer-events-none absolute -right-36 -top-56 h-[620px] w-[620px] rounded-full opacity-80"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
          <p className="eyebrow">Портфолио · Jonnyn-59</p>

          <h1 className="mt-5 max-w-4xl text-[2.65rem] font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
            Артём <span className="text-accent">/</span> JonnyDev
            <span className="mt-4 block text-2xl font-semibold tracking-[-0.03em] text-soft sm:text-3xl lg:text-[2.35rem]">
              разработчик интерфейсов
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-soft sm:text-lg">
            Игровые и настольные интерфейсы на Vue 3, TypeScript и CEF: HUD,
            инвентари и системы управления. Публичные проекты — на React и
            TypeScript.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-line bg-white/[0.025] px-3 py-1.5 font-mono text-[11px] text-soft"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
            >
              Смотреть проекты
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="https://github.com/Jonnyn-59"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel/60 px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
            >
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://t.me/JONNY_artem"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-soft transition hover:text-accent"
            >
              Telegram
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-11 flex flex-wrap gap-x-8 gap-y-2 border-t border-line-soft pt-6 font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted">
            <span>
              <span className="text-accent-soft">01</span> 2 публичных кейса
            </span>
            <span>
              <span className="text-accent-soft">02</span> CEF · SPA · HUD
            </span>
            <span>
              <span className="text-accent-soft">03</span> открытый код на GitHub
            </span>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">01 — Проекты</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Избранные проекты
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-soft transition hover:text-accent"
          >
            Все проекты
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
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

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-dashed border-line bg-panel/35 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-sm leading-relaxed text-soft">
            В портфолио {projects.length} публичных кейса — показаны оба. Исходный
            код и разборы открыты на GitHub.
          </p>
          <Link
            href="/projects"
            className="inline-flex w-fit flex-none items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition hover:border-accent/70 hover:bg-accent/15"
          >
            Открыть все проекты
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-panel px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="glow-accent pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full opacity-70"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">02 — Контакты</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-[2.15rem]">
                Посмотреть код или написать напрямую
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-soft sm:text-base">
                GitHub:{" "}
                <a
                  href="https://github.com/Jonnyn-59"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition hover:text-accent-soft"
                >
                  Jonnyn-59
                </a>{" "}
                · Telegram:{" "}
                <a
                  href="https://t.me/JONNY_artem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition hover:text-accent-soft"
                >
                  @JONNY_artem
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Jonnyn-59"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/70 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://t.me/JONNY_artem"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/70 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
              >
                Telegram <span aria-hidden="true">↗</span>
              </a>
              <Link
                href="/contacts"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
              >
                Контакты <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

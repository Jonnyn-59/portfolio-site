import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PrivateCaseCard } from "@/components/PrivateCaseCard";
import { ProjectCard } from "@/components/ProjectCard";
import { getCommercialCases, getProjects } from "@/lib/portfolio";

export default function HomePage() {
  const projects = getProjects();
  const commercialCases = getCommercialCases();
  const featuredCommercial = commercialCases.slice(0, 3);

  return (
    <main>
      <Hero
        projectCount={projects.length}
        privateCount={commercialCases.length}
      />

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

      <section
        id="commercial"
        className="border-y border-line-soft bg-panel/20"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">02 — Commercial / NDA</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Commercial / NDA Work
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-soft sm:text-base">
                Обезличенные коммерческие кейсы: задача, архитектура и результат
                без исходного кода, имён клиентов и ссылок на репозитории.
              </p>
            </div>
            <Link
              href="/commercial"
              className="inline-flex w-fit flex-none items-center gap-2 text-sm font-semibold text-soft transition hover:text-accent"
            >
              Все NDA-кейсы · {String(commercialCases.length).padStart(2, "0")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredCommercial.map((project, index) => (
              <PrivateCaseCard
                key={project.slug}
                project={project}
                index={index}
                total={commercialCases.length}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-line bg-panel/35 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm leading-relaxed text-soft">
              Показаны 3 из {commercialCases.length} коммерческих кейсов. Полный
              список — в отдельном разделе, публичные проекты остаются в
              «Проектах».
            </p>
            <Link
              href="/commercial"
              className="inline-flex w-fit flex-none items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition hover:border-accent/70 hover:bg-accent/15"
            >
              Открыть Commercial / NDA
              <span aria-hidden="true">→</span>
            </Link>
          </div>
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
              <p className="eyebrow">03 — Контакты</p>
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

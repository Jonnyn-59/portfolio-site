import type { Metadata } from "next";
import Link from "next/link";
import { PrivateCaseCard } from "@/components/PrivateCaseCard";
import { getCommercialCases } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Commercial / NDA Work",
  description:
    "Обезличенные коммерческие кейсы под NDA: задача, архитектура, стек и результат без исходного кода, имён клиентов и ссылок на приватные репозитории.",
};

export default function CommercialPage() {
  const cases = getCommercialCases();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
      >
        <span aria-hidden="true">←</span> На главную
      </Link>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div>
          <p className="eyebrow">
            Commercial / NDA · {String(cases.length).padStart(2, "0")}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
            Commercial / NDA Work
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-soft">
            Обезличенные коммерческие кейсы: только задача, архитектура и
            результат. Имена клиентов, исходный код, внутренние адреса и ссылки
            на приватные репозитории не раскрываются.
          </p>
        </div>

        <aside className="rounded-2xl border border-line bg-panel/70 p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Под NDA
          </p>
          <ul className="mt-3 grid gap-2.5 text-sm leading-relaxed text-soft">
            <li>Только обезличенное описание задачи и решения.</li>
            <li>Реальный стек и подтверждённые результаты.</li>
            <li>Без исходного кода и ссылок на репозитории.</li>
          </ul>
        </aside>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((project, index) => (
          <PrivateCaseCard
            key={project.slug}
            project={project}
            index={index}
            total={cases.length}
            priority={index < 3}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-panel px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="max-w-xl">
          <p className="eyebrow">Связаться</p>
          <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
            Нужен похожий сервис или интеграция?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-soft">
            Напишите в Telegram — обсудим задачу, архитектуру и формат работы.
            Публичные проекты с открытым кодом собраны в отдельном разделе.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://t.me/JONNY_artem"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
          >
            Telegram <span aria-hidden="true">↗</span>
          </a>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/60 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
          >
            Публичные проекты <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

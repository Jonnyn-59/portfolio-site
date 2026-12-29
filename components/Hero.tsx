import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroBackdrop } from "./HeroBackdrop";

const STACK = ["Vue 3", "TypeScript", "CEF", "React", "SolidJS", "WebSocket"];

function delay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

export function Hero({
  projectCount,
  privateCount,
}: {
  projectCount: number;
  privateCount: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line-soft">
      <HeroBackdrop />

      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
        <p className="eyebrow hero-reveal" style={delay(20)}>
          Портфолио · Jonnyn-59
        </p>

        <h1
          className="hero-reveal mt-5 max-w-4xl text-[2.65rem] font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl"
          style={delay(70)}
        >
          Артём <span className="text-accent">/</span> JonnyDev
          <span className="mt-4 block text-2xl font-semibold tracking-[-0.03em] text-soft sm:text-3xl lg:text-[2.35rem]">
            разработчик интерфейсов
          </span>
        </h1>

        <p
          className="hero-reveal mt-6 max-w-2xl text-base leading-8 text-soft sm:text-lg"
          style={delay(150)}
        >
          Игровые и настольные интерфейсы на Vue 3, TypeScript и CEF: HUD,
          инвентари и системы управления. Публичные проекты — на React и
          TypeScript, коммерческие кейсы — в обезличенном разделе Commercial /
          NDA.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {STACK.map((item, index) => (
            <span
              key={item}
              className="hero-reveal rounded-lg border border-line bg-white/[0.025] px-3 py-1.5 font-mono text-[11px] text-soft"
              style={delay(230 + index * 45)}
            >
              {item}
            </span>
          ))}
        </div>

        <div
          className="hero-reveal mt-9 flex flex-wrap items-center gap-3"
          style={delay(480)}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
          >
            Смотреть проекты
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/commercial"
            className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition hover:border-accent/70 hover:bg-accent/15"
          >
            Commercial / NDA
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

        <div
          className="hero-reveal mt-11 flex flex-wrap gap-x-8 gap-y-2 border-t border-line-soft pt-6 font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted"
          style={delay(570)}
        >
          <span>
            <span className="text-accent-soft">01</span> {projectCount} публичных
            кейса
          </span>
          <span>
            <span className="text-accent-soft">02</span> {privateCount}{" "}
            Commercial / NDA
          </span>
          <span>
            <span className="text-accent-soft">03</span> CEF · SPA · HUD
          </span>
        </div>
      </div>
    </section>
  );
}

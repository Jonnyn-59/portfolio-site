import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Контакты Артёма (JonnyDev): Telegram и GitHub.",
};

export default function ContactsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="eyebrow">Контакты</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
        Связаться
      </h1>
      <p className="mt-4 max-w-xl text-base leading-8 text-soft">
        Публичные контакты из профиля: Telegram и GitHub.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <a
          href="https://t.me/JONNY_artem"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-2xl border border-line bg-panel/75 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-panel-2"
        >
          <div className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 font-mono text-xs font-bold tracking-wide text-accent">
              TG
            </span>
            <span
              aria-hidden="true"
              className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
            >
              ↗
            </span>
          </div>
          <p className="mt-6 font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-accent-soft">
            Telegram
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white group-hover:text-accent">
            @JONNY_artem
          </h2>
          <p className="mt-2 font-mono text-xs text-muted">t.me/JONNY_artem</p>
        </a>

        <a
          href="https://github.com/Jonnyn-59"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-2xl border border-line bg-panel/75 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-panel-2"
        >
          <div className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-5 w-5 fill-current">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </span>
            <span
              aria-hidden="true"
              className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
            >
              ↗
            </span>
          </div>
          <p className="mt-6 font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-accent-soft">
            GitHub
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white group-hover:text-accent">
            Jonnyn-59
          </h2>
          <p className="mt-2 font-mono text-xs text-muted">
            github.com/Jonnyn-59
          </p>
        </a>
      </div>

      <p className="mt-8 text-sm text-muted">
        Других контактных данных в профиле нет.
      </p>
    </main>
  );
}

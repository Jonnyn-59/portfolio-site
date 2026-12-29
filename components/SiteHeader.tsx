import Link from "next/link";

const NAV = [
  { href: "/projects", label: "Проекты", shortLabel: "Проекты" },
  {
    href: "/commercial",
    label: "Commercial / NDA",
    shortLabel: "NDA",
  },
  { href: "/contacts", label: "Контакты", shortLabel: "Контакты" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="На главную"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/35 bg-accent/10 font-mono text-[11px] font-bold text-accent transition group-hover:border-accent/70">
            JD
          </span>
          <span className="font-mono text-xs font-bold tracking-[0.16em] text-ink">
            JONNY_DEV
            <span className="ml-1.5 text-accent">/</span>
            <span className="ml-1.5 hidden font-normal tracking-[0.08em] text-muted sm:inline">
              портфолио
            </span>
          </span>
        </Link>

        <nav
          className="flex items-center gap-0.5 sm:gap-2"
          aria-label="Основная навигация"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className="rounded-lg px-2 py-2 text-xs text-soft transition hover:bg-white/5 hover:text-ink sm:px-3 sm:text-sm"
            >
              <span className="lg:hidden">{item.shortLabel}</span>
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          ))}
          <a
            href="https://github.com/Jonnyn-59"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 hidden items-center gap-2 rounded-lg border border-line px-2.5 py-2 font-mono text-xs text-ink transition hover:border-accent/60 hover:text-accent sm:ml-1 sm:inline-flex sm:px-3"
            aria-label="GitHub Jonnyn-59"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 fill-current">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

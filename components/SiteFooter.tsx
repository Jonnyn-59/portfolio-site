import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono tracking-wide">
          © 2026 Артём / JonnyDev
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/projects" className="transition hover:text-ink">
            Проекты
          </Link>
          <Link href="/commercial" className="transition hover:text-ink">
            Commercial / NDA
          </Link>
          <Link href="/contacts" className="transition hover:text-ink">
            Контакты
          </Link>
          <a
            href="https://github.com/Jonnyn-59"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://t.me/JONNY_artem"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-ink"
          >
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-start px-5 py-20 sm:px-8 sm:py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
        Страница не найдена
      </h1>
      <p className="mt-4 max-w-xl text-base leading-8 text-soft">
        Проверьте адрес или вернитесь к списку публичных проектов.
      </p>
      <Link
        href="/projects"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#061225] transition hover:bg-[#79b8ff]"
      >
        Все проекты <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}

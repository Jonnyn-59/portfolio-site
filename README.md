# portfolio-site

Персональный сайт-портфолио на Next.js (App Router) и Tailwind CSS.

## Данные

На сайте используются только публичные материалы из `~/portfolio`:

- `content/index.public.json`
- `content/cases/*.md` — два публичных кейса
- `public/covers/*.png` — обложки публичных кейсов

Приватные кейсы, `index.private.json` и `cases/private` в проект не входят.

## Страницы

- `/` — главная: имя, роль, стек, избранные проекты, контакты
- `/projects` — все публичные кейсы
- `/projects/[slug]` — кейс: обложка, Markdown из портфолио, ссылка на GitHub
- `/contacts` — Telegram и GitHub из профиля

## Запуск

```bash
npm install
npm run dev
npm run build
```

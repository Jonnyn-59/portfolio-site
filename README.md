# portfolio-site

Персональный сайт-портфолио на Next.js (App Router) и Tailwind CSS.

## Данные

Публичные и коммерческие кейсы разделены и лежат в разных наборах файлов.

Публичные материалы:

- `content/index.public.json`
- `content/cases/*.md` — два публичных кейса
- `public/covers/*.png` — обложки публичных кейсов

Обезличенные коммерческие кейсы (Commercial / NDA):

- `content/index.private.json` — отдельный индекс без ссылок на репозитории, имён клиентов и исходных имён файлов
- `content/commercial/*.md` — семь обезличенных кейсов
- `public/covers/private/*.png` — обложки коммерческих кейсов

В `content/index.public.json`, `content/cases/` и `public/covers/` нет приватных материалов. В коммерческих кейсах нет исходного кода, токенов, внутренних адресов, имён клиентов и ссылок на приватные репозитории.

## Страницы

- `/` — главная: имя, роль, стек, публичные проекты, секция Commercial / NDA Work, контакты
- `/projects` — все публичные кейсы
- `/projects/[slug]` — публичный кейс: обложка, Markdown из портфолио, ссылка на GitHub
- `/commercial` — все обезличенные коммерческие кейсы под NDA
- `/commercial/[slug]` — коммерческий кейс: обложка, задача, решение, результат; без ссылки на репозиторий
- `/contacts` — Telegram и GitHub из профиля

## Запуск

```bash
npm install
npm run dev
npm run build
```

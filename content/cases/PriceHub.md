---
id: PriceHub
title: "PriceHub — монорепозиторий маркетплейс-платформы"
visibility: public
tier: code-only
language: TypeScript
readme: false
tests: false
updated_at: "2026-05-05T10:31:38Z"
repo_url: "https://github.com/Jonnyn-59/PriceHub"
stack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Radix UI", "TanStack Query", "Express", "Drizzle ORM", "PostgreSQL", "OpenAPI", "Orval", "pnpm"]
---

![PriceHub Platform — обложка кейса](../../covers/PriceHub.png)

# PriceHub — монорепозиторий маркетплейс-платформы

## Контекст

Публичный TypeScript-монорепозиторий маркетплейс-платформы: в нём объединены большой React-интерфейс, backend API, общие контракты и сгенерированные клиенты. По структуре проекта просматриваются сценарии покупателя, продавца и администратора, а также аналитика, чаты, новости, подписка и настройки.

**Важно:** содержательного корневого README нет. В репозитории есть только `deploy/backend/README.md` с инструкцией по отдельному деплою backend. Поэтому кейс не отнесён к верхнему уровню портфолио, несмотря на большой объём кода.

## Задача

Собрать фронтенд и backend в одном workspace, связать интерфейс с API через общие схемы и типизированные клиенты и подготовить конфигурацию для раздельного деплоя.

## Решение

- Организован `pnpm`-workspace с отдельными пакетами для фронтенда, API и общих библиотек.
- Фронтенд (`artifacts/pricehub`) построен на React, Vite и Tailwind CSS; используются Radix UI, TanStack Query, React Hook Form, Zod, wouter, Recharts и библиотеки анимации.
- Backend (`artifacts/api-server`) реализован на Express с Drizzle ORM и PostgreSQL; сессии хранятся в PostgreSQL, пароли обрабатываются через bcryptjs, логирование — через Pino.
- Контракты API вынесены в OpenAPI-спецификацию (`lib/api-spec`) и используются для генерации Zod-схем и React-клиента.
- В интерфейсе представлены страницы и сценарии для покупателя, продавца и администратора: каталог и объявления, предложения, аналитика, чаты, новости, подписка, настройки и административная консоль.
- Подготовлены конфигурации для Vercel, Render и Docker, а также шаблоны переменных окружения.

## Результат

- В репозитории около 350 файлов; дерево включает 13 модулей API-маршрутов и десятки UI-компонентов.
- Проект демонстрирует навыки работы с крупным монорепозиторием, full-stack TypeScript, OpenAPI-контрактами и генерацией клиентов.
- Корневой README и автоматические тесты отсутствуют; документация ограничена инструкцией по деплою backend.
- Рекомендуется до включения в основной кейс добавить корневой README с архитектурой, скриншотами, ролями и сценариями запуска.

## Стек

- TypeScript
- React, Vite, Tailwind CSS, Radix UI, TanStack Query, React Hook Form, Zod, wouter, Recharts
- Node.js, Express, Drizzle ORM, PostgreSQL, bcryptjs, Pino
- OpenAPI, Orval
- pnpm workspace, Docker, Render, Vercel

## Ссылка

[github.com/Jonnyn-59/PriceHub](https://github.com/Jonnyn-59/PriceHub)

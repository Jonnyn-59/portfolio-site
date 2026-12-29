---
id: serverless-launcher
title: "Serverless-backend игрового лаунчера"
type: Commercial / NDA
visibility: private
confidential: true
category: "Serverless · Backend"
readme: false
tests: false
updated_at: "2026-06-29T15:15:52Z"
stack: ["Node.js","Serverless Functions","Vercel","Mongoose","MongoDB","bcryptjs","crypto"]
---

# Серверная часть игрового лаунчера на бессерверных функциях


## Стек

- Node.js и бессерверные функции Vercel.
- Mongoose и MongoDB.
- bcryptjs для паролей и встроенный модуль crypto.

## Задача

Лаунчеру нужны серверные функции: авторизация и профиль пользователя, друзья, heartbeat, статус и список игровых серверов.

## Решение

Логика разложена по каталогам API, моделей и утилит. Каждый сценарий — отдельный бессерверный обработчик: аутентификация, друзья, heartbeat, статус и список серверов. Модели пользователя и сервера описаны на Mongoose, подключение к MongoDB вынесено в общего помощника. Пароли проверяет bcryptjs, идентификаторы и токены генерирует встроенный crypto. Есть конфигурация Vercel.

## Результат

33 коммита. Корневого README, package.json и автоматических тестов нет — назначение функций и моделей читается по структуре проекта и импортам.

---
name: promo-local-check
description: Для версии PromoSpy с Prisma и SQLite. Проверяет запуск PromoSpy на новом компьютере и живое обновление ВкусВилла и Магнита через общую очередь.
---

# Проверка локального запуска

Запускай команды из корня проекта PromoSpy, где находится `scripts/refresh-official.ts`. Используй Node.js 24+ и pnpm. Установи зависимости через `pnpm install`, создай отсутствующий `.env` из `.env.example`, затем выполни `pnpm db:generate` и `pnpm exec playwright install chromium`. Для новой базы выполни `pnpm db:push`. Сохрани поставленный снимок `db/custom.db`; перед изменением схемы сделай резервную копию.

Выполни `pnpm test` и `pnpm build`, запусти приложение и проверь его через `pnpm test:smoke`. На свободном worker запусти живой сбор из корня проекта:

```sh
node --env-file=.env --import ./scripts/register-ts.mjs scripts/refresh-official.ts 54 201
```

Открой `/company/54` и `/company/201`. Для каждого магазина сверь результат задания, опубликованные коды и показанную дату успешного чтения. Зафиксируй доступность источника именно из проверенного окружения и результат каждой проверки.

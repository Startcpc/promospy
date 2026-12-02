# PromoSpy

Поиск опубликованных промокодов для 11 продуктовых магазинов, ресторанов и сервисов доставки. Выберите магазин и нажмите **«Обновить»**. PromoSpy покажет найденные коды, условия и ссылки на источники. Коды можно копировать и сохранять в избранное.

![Главная страница PromoSpy](docs/design-desktop.png)

## Запуск

1. Скачайте и полностью распакуйте [ZIP с исходниками](https://github.com/Startcpc/promospy/archive/refs/heads/main.zip) или клонируйте репозиторий.
2. Установите [Python 3.9 или новее](https://www.python.org/downloads/). На Windows добавьте Python в PATH. Для первого запуска нужен интернет.
3. В папке проекта выполните `python start.py` на Windows или `python3 start.py` на macOS и Linux.
4. После сборки откройте [http://localhost:3000](http://localhost:3000). Для остановки нажмите **Ctrl+C**.

В VS Code откройте папку проекта и выберите **Terminal → Run Build Task → PromoSpy: запустить**. В Codespaces откройте порт **3000** во вкладке **Ports**. Если порт занят, добавьте `--port 3001` к команде запуска.

### Docker

Установите Docker Desktop или Docker Engine с Compose v2. Выполните `docker compose up -d --build --wait` в папке проекта и откройте [http://localhost:3000](http://localhost:3000).

Остановка — `docker compose down`. Результаты хранятся в томе `promo-data`. Чтобы сменить порт, задайте `PROMO_PORT=3001` в `.env`. Статус сервера проверяется на `/api/health`, логи доступны через `docker compose logs -f promospy`.

## Результаты поиска

После первого поиска сервер обновляет выбранные магазины каждые пять минут. Статусы отдельных источников видны в разделе **«Подробнее об обновлении»**. Применимость к конкретному заказу проверяет магазин в корзине.

Избранное хранится в браузере. Его можно перенести на другое устройство через экспорт и импорт в разделе **«Избранное»**.

## Разработка и тесты

Требуются Node.js 22.18+ и pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Для полной проверки установите Chromium командой `pnpm exec playwright install chromium` и выполните `pnpm check`. Для запуска production-сборки выполните `pnpm build`, затем `pnpm start`.

Живой поиск для ВкусВилла проверяет `pnpm test:live 54`. Для контейнера используйте `docker compose exec -T promospy node scripts/test-container.mjs --live`. Результат зависит от доступности источников и опубликованных акций. Архив зафиксированной версии создаёт `pnpm package:zip` из чистой рабочей копии Git.

<details>
<summary>Развёртывание, прокси и резервное копирование</summary>

- **Сервер.** Для запуска без Docker используйте один процесс Node.js (`pnpm build`, затем `pnpm start`). Для Linux подготовлены шаблоны [systemd](deploy/systemd/promospy.service), [переменных окружения](deploy/promospy.env.example) и [Caddy](deploy/Caddyfile). Служба читает `/etc/promospy.env`, запускается из `/opt/promospy` от пользователя `promospy` и пишет в `/var/lib/promospy`. Направьте HTTPS-прокси на `127.0.0.1:3000`. Если прокси переписывает заголовок `Host`, задайте внешний адрес через `PROMO_PUBLIC_ORIGIN`.
- **Прокси Docker.** Настройте прокси в Docker. Если он использует собственный доверенный сертификат, задайте `PROMO_CA_FILE` абсолютным путём к PEM-файлу и добавьте `-f compose.yaml -f compose.ca.yaml` к командам `docker compose`.
- **Копии кеша.** В локальной установке выполните `python3 start.py --backup`. Для восстановления остановите сервер и выполните `python3 start.py --restore "путь/к/копии.json"`, указав тот же `--port`, если он был изменён. Для установки Node.js доступны `pnpm cache:backup` и `pnpm cache:restore`. Для плановых копий используйте [таймер systemd](deploy/systemd/promospy-backup.timer) и включите его после установки одноимённой [службы резервного копирования](deploy/systemd/promospy-backup.service).

</details>

Фотографии обложки взяты из Unsplash. [Бургер](https://images.unsplash.com/photo-1568901346375-23c9450c58cd) · [Апельсины](https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b)

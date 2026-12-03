# PromoSave MCP

Адрес сервера `https://promosave.ru/mcp`. Транспорт Streamable HTTP. Авторизация для чтения каталога не требуется.

Установите [пакет PromoSave Skills](../README.md#установить-по-ссылке) в совместимом агенте, чтобы подключить каталог вместе со скиллами. Настройки переносимого пакета находятся в [`mcp.json`](../mcp.json). В новой сессии встроенного агента OpenClaw поиск доступен как `promosave__search_offers`, когда плагину разрешено использовать инструменты MCP. [Описание пакетного подключения MCP](https://docs.openclaw.ai/plugins/bundles#mcp-for-embedded-openclaw)

## Подключить через интерфейс

В настройках коннекторов вашего агента добавьте удалённый MCP-сервер с именем **PromoSave** и указанным выше адресом. Если клиент предлагает выбрать авторизацию, укажите отсутствие авторизации. Откройте новый чат и попросите найти предложения PromoSave для конкретного магазина.

[ГигаАгент](https://promosave.ru/agent-skills#gigaagent) · [Grok](https://promosave.ru/agent-skills#grok) · [Claude](https://promosave.ru/agent-skills#claude) · [OpenClaw](https://promosave.ru/agent-skills#openclaw) · [Hermes Agent](https://promosave.ru/agent-skills#hermes) · [Codex](https://promosave.ru/agent-skills#codex) · [Диктатор в Telegram](https://promosave.ru/agent-skills#dictator)

[Как проверить подключение в чате](https://promosave.ru/articles/kak-podklyuchit-promosave-cherez-mcp)

## Готовые настройки

- [`.mcp.json`](../.mcp.json) содержит проектную конфигурацию удалённого сервера для Claude Code. Если в проекте уже есть MCP-серверы, добавьте только запись `promosave`.
- [`codex.toml`](codex.toml) содержит запись для файла конфигурации Codex.
- [`server.json`](../server.json) описывает удалённый сервер в формате MCP Registry.

## Инструменты

| Инструмент | Действие | Пример аргументов |
| --- | --- | --- |
| `search_offers` | Ищет действующие предложения по магазину и ключевому слову | `{"store":"Joom","query":"первый заказ","limit":3}` |
| `check_promo_code` | Сверяет точное написание известного публичного кода с действующими карточками | `{"store":"Tefal","code":"ВАУ20"}` |
| `get_offer_details` | Возвращает опубликованные условия до пяти карточек по `slug` из выдачи | `{"slugs":["slug-из-результата-поиска"]}` |

Все три инструмента читают публичный каталог и возвращают ссылки на карточки PromoSave. Проверка наличия, конечной цены и совместимости скидок происходит на сайте продавца. Открытие предложения выполняет клиент с браузерными инструментами.

Для технической проверки с Node.js 20 или новее запустите `node mcp/check.mjs` из корня репозитория. Скрипт проверяет подключение, список инструментов, поиск предложений и получение условий карточки.

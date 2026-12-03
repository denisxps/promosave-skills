<p align="center">
  <img src="assets/promosave.png" width="92" height="92" alt="Логотип PromoSave">
</p>

<h1 align="center">PromoSave Skills</h1>

<p align="center">
  Скиллы для покупок с ИИ и MCP-сервер с действующими скидками, акциями и промокодами российских магазинов.
</p>

<p align="center">
  <a href="https://github.com/denisxps/promosave-skills/releases/latest/download/PromoSave.zip"><strong>Скачать пакет (ZIP)</strong></a> ·
  <a href="#установить-по-ссылке">Установить по ссылке</a> ·
  <a href="#как-подключить-promosave">Подключить MCP</a> ·
  <a href="https://promosave.ru/">Сайт PromoSave</a> ·
  <a href="https://promosave.ru/agent-skills">Инструкции для агентов</a>
</p>

## Установить по ссылке

Отправьте сообщение своему ИИ-агенту.

> Подключи эти скиллы https://github.com/denisxps/promosave-skills

Установите **пакет PromoSave Skills** штатным установщиком клиента. Манифест [`plugin.json`](plugin.json) определяет переносимый пакет Agent Plugins. В [`skills/`](skills/) находятся семь скиллов, а [`mcp.json`](mcp.json) подключает каталог PromoSave через Streamable HTTP. После установки начните новый чат и проверьте, что скиллы и инструменты доступны.

| ИИ-агент | Как подключить PromoSave |
| --- | --- |
| [OpenClaw](#openclaw-в-telegram) | Установить пакет из этого репозитория |
| [Codex](https://developers.openai.com/plugins/build/plugins#build-your-own-curated-plugin-list) | Добавить репозиторий как источник плагинов и выбрать **`promosave-skills`** в каталоге **PromoSave** |
| [Claude Code](https://code.claude.com/docs/en/plugins/create-marketplace) | В чате Claude Code отправить `/plugin install promosave-skills --marketplace denisxps/promosave-skills` |
| [Hermes Agent, Grok Bot и другие клиенты Agent Plugins](https://agent-plugins.org/compatible-clients) | Импортировать переносимый пакет из репозитория или ZIP выпуска средствами своего клиента |
| [Клиенты с поддержкой удалённых MCP-серверов](#подключение-по-mcp) | Добавить `https://promosave.ru/mcp` для поиска и проверки предложений |

Установка из чата возможна, когда агенту доступен штатный установщик клиента. Если клиент запрашивает подтверждение источника или возможностей пакета, его даёт владелец. По завершении проверьте отдельно, что клиент загрузил все семь скиллов и видит сервер `promosave` с инструментом `search_offers`.

### OpenClaw в Telegram

Источник пакета для штатного установщика OpenClaw — `git:github.com/denisxps/promosave-skills@v1.1.2`. В установках, где владельцу доступна команда `/plugins`, начать установку можно этим сообщением в Telegram.

```text
/plugins install git:github.com/denisxps/promosave-skills@v1.1.2
```

OpenClaw загружает скиллы и MCP из [своего манифеста](openclaw.plugin.json). После установки откройте новый сеанс и попросите найти предложение для выбранного магазина через PromoSave. Чтобы проверить именно короткую команду, сначала назовите магазин или товар, а следующим сообщением отправьте «Найди». [Команда `/plugins`](https://docs.openclaw.ai/tools/slash-commands#plugins-plugin-management)

## Как подключить PromoSave

**Agent Skills** дают готовые сценарии для покупок. **PromoSave MCP** подключает агента к публичному каталогу, где он может найти действующую акцию, проверить известный промокод или прочитать условия нескольких предложений.

### ИИ-агенты для поиска скидок и промокодов

Скопируйте ссылку с карточки в [каталоге PromoSave](https://promosave.ru/stores), чтобы проверить скидку в Алисе AI или Spru. Нажмите на название своего агента, чтобы открыть его инструкцию.

<table>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#alice"><img src="assets/agents/alice.webp" width="132" alt=""><br><strong>Алиса AI</strong></a><br>Проверка по ссылке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#gigaagent"><img src="assets/agents/gigaagent.webp" width="132" alt=""><br><strong>ГигаАгент</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#grok"><img src="assets/agents/grok.webp" width="132" alt=""><br><strong>Grok</strong></a><br>Подключение по MCP</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#claude"><img src="assets/agents/claude.webp" width="132" alt=""><br><strong>Claude</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#openclaw"><img src="assets/agents/openclaw.webp" width="132" alt=""><br><strong>OpenClaw</strong></a><br>MCP в своей установке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#hermes"><img src="assets/agents/hermes.webp" width="132" alt=""><br><strong>Hermes Agent</strong></a><br>MCP в своей установке</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#codex"><img src="assets/agents/codex.webp" width="132" alt=""><br><strong>Codex</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#spru"><img src="assets/agents/spru.webp" width="132" alt=""><br><strong>Spru в Telegram</strong></a><br>Проверка по ссылке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#dictator"><img src="assets/agents/dictator.webp" width="132" alt=""><br><strong>Диктатор в Telegram</strong></a><br>Подключение по MCP на Mac</td>
  </tr>
</table>

В OpenClaw и Hermes Agent можно использовать локальную модель. [Документация OpenClaw](https://docs.openclaw.ai/gateway/local-models) · [Документация Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/local-models)

Диктатор работает с чатом **AI Assistant** в Telegram для macOS. [Документация Диктатора](https://macos.telegram.org/dictator/) · [Открыть Spru](https://t.me/spru)

### Подключение по MCP

Добавьте сервер **PromoSave** в настройках агента. Адрес — `https://promosave.ru/mcp`, транспорт — **Streamable HTTP**. Доступ к каталогу открыт без ключа и аккаунта PromoSave.

[Инструменты MCP](mcp/README.md) · [Пример проверки подключения в чате](https://promosave.ru/articles/kak-podklyuchit-promosave-cherez-mcp)

## Семь скиллов для покупок

| Скилл | Действие | Пример запроса |
| --- | --- | --- |
| [Найти скидку](skills/promosave-find-offers/SKILL.md) | Ищет действующие акции, показывает условия и может открыть подходящее предложение | «В Tefal меня интересует посуда Ingenio. Найди» |
| [Проверить промокод](skills/promosave-verify-code/SKILL.md) | Сверяет точный код, срок, минимальную сумму покупки и ограничения | «Проверь код для моей покупки» |
| [Сравнить выгоду](skills/promosave-compare-savings/SKILL.md) | Сравнивает итог корзины с учётом известной доставки и может открыть самый выгодный вариант | «Сравни лучший» |
| [Собрать список покупок](skills/promosave-plan-shopping/SKILL.md) | Считает количество и стоимость позиций, предлагает замены в рамках бюджета | «Собери покупки на неделю до 5 000 ₽» |
| [Сравнить цену за единицу](skills/promosave-unit-price/SKILL.md) | Сравнивает разные упаковки по цене за 100 г, литр или штуку | «Какую упаковку выгоднее взять, 400 г за 320 ₽ или 700 г за 490 ₽?» |
| [Проверить подписку](skills/promosave-check-subscription/SKILL.md) | Считает стоимость пробного периода, продления и подписки за выбранный срок | «Сколько я заплачу за полгода с учётом пробного периода?» |
| [Проверить распродажу](skills/promosave-check-sale/SKILL.md) | Сравнивает итоговую цену с подтверждённой прошлой или альтернативной ценой | «Выгодна ли эта скидка с доставкой?» |

### Установка в клиенте с поддержкой отдельных Agent Skills

1. [Скачайте архив](https://github.com/denisxps/promosave-skills/releases/latest/download/PromoSave.zip) и распакуйте его.
2. Добавьте нужные папки `promosave-*` из каталога `skills/` в клиент с поддержкой Agent Skills. В каждой папке лежит файл `SKILL.md`.
3. Откройте новый чат. Укажите товар, магазин или ссылку и попробуйте один из запросов из таблицы.

## Частые вопросы

### Как найти промокод с помощью ИИ?

Назовите магазин и товар. Попросите агента найти действующее предложение в PromoSave и показать ссылку на карточку, размер скидки, срок и ограничения. Если код уже известен, напишите его точное название. Фактическое применение можно проверить в корзине продавца.

### Как добавить PromoSave в OpenClaw без терминала?

Начните с [установки пакета из чата](#openclaw-в-telegram). Если доступно только подключение каталога, откройте **Settings → MCP → Add server**. Укажите имя **PromoSave**, адрес `https://promosave.ru/mcp` и транспорт **Streamable HTTP**. [Справка OpenClaw](https://docs.openclaw.ai/tools/mcp#add-a-server-from-settings)

### Откроет ли агент сайт магазина?

Если в клиенте есть браузерные инструменты, команды «Найди», «Проверь код» и «Сравни лучший» могут открыть одно выбранное предложение. В обычном чате агент даёт ссылку. Переход может быть партнёрским, и PromoSave может получить вознаграждение после подтверждённого целевого действия. [Раскрытие аффилированности](https://promosave.ru/legal/affiliate-disclosure)

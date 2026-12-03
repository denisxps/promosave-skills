<p align="center">
  <img src="assets/promosave.png" width="92" height="92" alt="Логотип PromoSave">
</p>

<h1 align="center">PromoSave Skills</h1>

<p align="center">
  Скиллы для покупок с ИИ и MCP-сервер с действующими скидками, акциями и промокодами российских магазинов.
</p>

<p align="center">
  <a href="https://github.com/denisxps/promosave-skills/releases/latest/download/PromoSave.zip"><strong>Скачать скиллы (ZIP)</strong></a> ·
  <a href="#как-подключить-promosave">Подключить MCP</a> ·
  <a href="https://promosave.ru/">Сайт PromoSave</a> ·
  <a href="https://promosave.ru/agent-skills">Инструкции для агентов</a>
</p>

## Как подключить PromoSave

**Agent Skills** дают готовые сценарии для покупок. **PromoSave MCP** подключает агента к публичному каталогу, где он может найти действующую акцию, проверить известный промокод или прочитать условия нескольких предложений.

### ИИ-агенты для поиска скидок и промокодов

Скопируйте ссылку с карточки в [каталоге PromoSave](https://promosave.ru/stores), чтобы проверить скидку в Алисе AI или Spru. Нажмите на название своего агента, чтобы открыть его инструкцию.

<table>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#alice"><img src="assets/agents/alice.webp" width="132" alt=""><br><strong>Алиса AI</strong></a><br>Проверка по ссылке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#gigaagent"><img src="assets/agents/gigaagent.webp" width="132" alt=""><br><strong>ГигаАгент</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#dictator"><img src="assets/agents/dictator.webp" width="132" alt=""><br><strong>Диктатор в Telegram</strong></a><br>Подключение по MCP на Mac</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#openclaw"><img src="assets/agents/openclaw.webp" width="132" alt=""><br><strong>OpenClaw</strong></a><br>MCP в своей установке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#hermes"><img src="assets/agents/hermes.webp" width="132" alt=""><br><strong>Hermes Agent</strong></a><br>MCP в своей установке</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#spru"><img src="assets/agents/spru.webp" width="132" alt=""><br><strong>Spru в Telegram</strong></a><br>Проверка по ссылке</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#codex"><img src="assets/agents/codex.webp" width="132" alt=""><br><strong>Codex</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#claude"><img src="assets/agents/claude.webp" width="132" alt=""><br><strong>Claude</strong></a><br>Подключение по MCP</td>
    <td align="center" width="33%"><a href="https://promosave.ru/agent-skills#grok"><img src="assets/agents/grok.webp" width="132" alt=""><br><strong>Grok</strong></a><br>Подключение по MCP</td>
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

### Установка Agent Skills

1. [Скачайте архив](https://github.com/denisxps/promosave-skills/releases/latest/download/PromoSave.zip) и распакуйте его.
2. Добавьте нужные папки `promosave-*` из каталога `skills/` в клиент с поддержкой Agent Skills. В каждой папке лежит файл `SKILL.md`.
3. Откройте новый чат. Укажите товар, магазин или ссылку и попробуйте один из запросов из таблицы.

## Частые вопросы

### Как найти промокод с помощью ИИ?

Назовите магазин и товар. Попросите агента найти действующее предложение в PromoSave и показать ссылку на карточку, размер скидки, срок и ограничения. Если код уже известен, напишите его точное название. Фактическое применение можно проверить в корзине продавца.

### Как добавить PromoSave в OpenClaw без терминала?

В версиях OpenClaw с разделом MCP откройте **Settings → MCP → Add server**. Укажите имя **PromoSave**, адрес `https://promosave.ru/mcp` и транспорт **Streamable HTTP**. В новом чате попросите найти предложения для выбранного магазина через PromoSave. [Справка OpenClaw](https://docs.openclaw.ai/tools/mcp#add-a-server-from-settings)

### Откроет ли агент сайт магазина?

Если в клиенте есть браузерные инструменты, команды «Найди», «Проверь код» и «Сравни лучший» могут открыть одно выбранное предложение. В обычном чате агент даёт ссылку. Переход может быть партнёрским, и PromoSave может получить вознаграждение после подтверждённого целевого действия. [Раскрытие аффилированности](https://promosave.ru/legal/affiliate-disclosure)

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-hero-en-dark.webp">
  <img src="docs/assets/dsh-certification-hero-en-light.webp" width="100%" alt="dsh-certification: реестр аттестации по пяти измерениям — data/attestations.json фиксирует 1 аттестованный репозиторий (PerryLink/dsh-auto-review, оценка A, снимок 2026-12-15) по манифесту, гигиене сборки, цепочке поставок (Scorecard 5.0), целостности релиза и дымовому тесту установки; check-freshness.mjs проверяет актуальность, sha256 зеркала dsh-cert-mcp и оба маркера README">
</picture>

# dsh-certification

[English](README.md) · [简体中文](README-zh.md) · [繁體中文](README-zh-TW.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

</div>

> **Переименовано из `@perrylink/dsh-plugin-certification`.** Этот репозиторий теперь называется **`dsh-certification`**; старое имя со scope устарело. В npm ничего не публикуется.
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-certification?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-certification?ref=badge)

Общественная сертификация для плагинов DeepSeek Harness: открытая спецификация, машинопроверяемая модель оценки и независимый реестр со значками. Этот проект существует потому, что канонический список экосистемы прямо заявляет, что он «не является судьёй качества плагинов» и «включение в список не является аудитом безопасности» — эту проверку должен выполнять кто-то вне списков, воспроизводимо и без претензий на власть над ними.

**Это репозиторий данных, а не плагин.** Он не содержит плагина Cordis, здесь нечего устанавливать, и в npm ничего не публикуется: `package.json` имеет флаг `private` и существует только для того, чтобы инструменты экосистемы могли читать метаданные (`dsh.manifestVersion`, `engines.dsh` — тот же трёхчастный диапазон, который `dsh-plugin-kit/data/peer-range.json` фиксирует как канонический, приведённый дословно).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-flow-v5-dark.svg">
  <img src="docs/assets/dsh-certification-flow-v5-light.svg" width="100%" alt="Схема структуры dsh-certification: пять измерений A–E (манифест, гигиена сборки, цепочка поставок, целостность релиза, дымовой тест установки) поступают в data/attestations.json; scripts/check-freshness.mjs проверяет актуальность ≤ 30 дней, sha256 зеркала dsh-cert-mcp и маркеры README; scripts/badge.mjs генерирует badges/<owner>__<repo>.svg, а .github/workflows/registry.yml перерисовывает их ежедневно">
</picture>

*Структура: пять измерений → data/attestations.json → проверки check-freshness → значки. Подписи на схеме — это реальные имена скриптов, путей и workflow-файлов, поэтому одна схема подходит для всех языков.*

## Пять измерений

![dsh-certification: реальный запуск node scripts/check-freshness.mjs в терминале — freshness ok (самый старый generatedAt 2026-12-15, 0 дней, лимит 30), mirror ok (sha256 d49531c5d06c3fc7… совпадает), roster-count 98 ok, attested-count 1 ok и текст baseline-batch 98/87/8/3/1 ok, завершается check-freshness: ok](docs/assets/dsh-certification-demo.gif)

*Анимация: повторный запуск `node scripts/check-freshness.mjs` от 2026-12-15 с `DSH_KIT_ROSTER`, указывающим на локальную копию реестра `perrylink-dsh-kit` — реальный stdout, без сетевых запросов.*

| Измерение | Источник доказательств | Проверки |
|---|---|---|
| A. Соответствие манифеста | Статика | манифест `dsh.bundle`, LICENSE (SPDX), соответствие keywords/topics, многоязычные README, engines |
| B. Гигиена сборки | Статика | Полнота белого списка `files`, объявления зависимостей (peer/optional), отсутствие вредоносных шаблонов `postinstall`, наличие проверок lint/typecheck |
| C. Цепочка поставок | OpenSSF Scorecard | 18 upstream-проверок через официальный Scorecard API и значки |
| D. Целостность релиза | npm provenance | Аттестация SLSA, проверяемая командой `npm audit signatures` |
| E. Дымовой тест установки | Записи dsh-test-drive | Реальная установка/загрузка/запуск без ключей в изолированном временном профиле (четыре состояния: `ok` / `load-fail` / `install-fail` / `skip`) |

## Оценки

- **A** — пройдены все пять измерений (E должно быть `ok`), вето не сработало
- **B** — E пройдено и пройдено не менее трёх измерений из A/B/C/D
- **C** — E пройдено, остальные неполные
- **D** — провален любой жёсткий критерий (отсутствует `dsh.bundle`, нет лицензии, обнаружен вредоносный шаблон)
- **Вето безопасности** — обфусцированный код, утечка учётных данных или неожиданное поведение при установке немедленно дают оценку D с публикацией причины
- **E, заблокированное средой** — если E завершается с `install-fail` исключительно из-за ограничения неинтерактивной среды (например, интерактивный `approve-builds` в pnpm невозможно подтвердить в песочнице), запись сохраняет оценку **B** (при пройденных A–D) и фиксирует `environment-blocked` с командой воспроизведения. Ограничения среды никогда не оцениваются как `D`.

## Дисциплина доказательств (опорный принцип)

Каждая оценка должна основываться на реальном воспроизводимом запуске — результате проверки, прогоне Scorecard, проверке provenance или записи test-drive. Отсутствие доказательств даёт `no-evidence`, никогда не догадку. Для каждого измерения сохраняются ссылки на аудит с датой снимка.

## Реестр и значки

- `data/attestations.json` — реестр: одна запись на аттестованный репозиторий (результаты по измерениям + ссылки на доказательства + версия спецификации). **CI перерисовывает значки из него по ежедневному расписанию (`.github/workflows/registry.yml`); сами записи реестра ведутся вручную, а не генерируются CI.**
- Артефакты значков — это закоммиченные SVG в `badges/`, создаваемые `scripts/badge.mjs` из реестра (реестр — единственный источник истины; скрипт никогда не придумывает оценку).
- **Рабочий URL значка** (имя файла использует **двойное подчёркивание** `<owner>__<repo>`):

  ```
  https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg
  ```

  Для вставки:

  ```markdown
  [![dsh-attested](https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg)](https://github.com/PerryLink/dsh-certification#registry-and-badges)
  ```

- ⚠️ Форма `https://perrylink.github.io/dsh-certification/badge/<owner>/<repo>.svg` упоминалась в документации до v0.2, но **возвращает 404**: у этого репозитория никогда не было развёртывания GitHub Pages (`registry.yml` только рендерит и коммитит SVG). Не используйте этот URL, пока Pages действительно не развёрнут; используйте raw-форму выше либо включите Pages и опубликуйте `badges/<owner>__<repo>.svg` по пути `badge/<owner>/<repo>.svg`.
- Оценки: A / B / C / D, а также серый `no-data` для всего, чего нет в реестре.
- Списки и маркетплейсы лишь ссылаются на значок — их позиция «без одобрения» остаётся неизменной.

## Проверки

`node scripts/check-freshness.mjs` — это шлюз данного репозитория (только встроенные модули `node:`, ноль зависимостей), запускаемый при каждом push, pull request и еженедельно:

- **freshness** — поле `generatedAt` реестра и каждый `snapshot` записи должны быть не старше 30 дней. Устаревшие доказательства сертификации ломают сборку, а не описывают плагин по данным месячной давности.
- **mirror** — копия только для чтения, отдаваемая `dsh-cert-mcp`, должна совпадать по содержимому с `data/attestations.json`, чтобы живой MCP URL никогда не выдавал оценки, за которые репозиторий больше не отвечает. Сравнение выполняется по тексту с нормализацией LF, поскольку два репозитория клонируются отдельно со своими `core.autocrlf`, и побайтовое сравнение давало бы ложное расхождение. При отсутствии соседнего репозитория проверка выводит `SKIP` — явное «не сравнивалось», но никогда не успех.
- **markers** — оба счётчика дорожной карты выше сверяются с их источниками, чтобы текст не расходился с реестром.

`DSH_CERT_MIRROR` и `DSH_KIT_ROSTER` переопределяют пути к соседним репозиториям. `.github/workflows/checks.yml` (только чтение, `contents: read`) выгружает `dsh-cert-mcp` и `dsh-plugin-kit` в `_siblings/` и передаёт их через эти переменные, поэтому все три проверки выполняются при каждом push, pull request и раз в неделю — те же переменные используются локально для проверки сценариев устаревания, расхождения, некорректного JSON и отсутствия источника. Запланированный `registry.yml` (которому нужен `contents: write` для коммита значков) запускает только проверку актуальности, так как ничего больше не выгружает.

## Связь с существующими инструментами

- `dsh-test-drive` поставляет записи для измерения E (уже открытый домен `test_drive`)
- `dsh-score` использует записи сертификации как доказательства установки
- `dsh-skill-pack-security` обеспечивает проверку на вредоносные шаблоны для измерения B
- OpenSSF Scorecard целиком покрывает измерение C — этот проект не изобретает его заново
- Пересечение с `dsh-plugin-scorecard`, `dsh-plugin-audit` и аналогичными инструментами: обсуждение управления открыто в [issue #1](../../issues/1); цель — один согласованный стандарт, а не двадцать первый оценщик

## Связь с уровнями DSH

Уровни внедрения DSH определяются вне этого репозитория приватным проектом `dsh-standards` (на момент написания находится в статусе черновика; запросите доступ у мейнтейнера). Публичная учебная копия поддерживается в [dsh-plugin-guide/guide/standards.md](https://github.com/PerryLink/dsh-plugin-guide/blob/main/guide/standards.md): **DSH-ENTRY** (базовая совместимость), **DSH-FLOW** (рекомендуемое внедрение) и **DSH-BOOST** (направляющие практики). Это не оценки данного репозитория, и ничего здесь их не сертифицирует.

- **Оценка vs уровень.** `A`/`B`/`C`/`D` — это оценка качества и доказательств по пяти проверкам выше; `ENTRY`/`FLOW`/`BOOST` — глубина внедрения. Две оси ортогональны: плагин может иметь оценку `A` и при этом `FLOW = not-run`.
- **ENTRY.** Измерения A (манифест) и E (дымовой тест установки) — плюс отсутствие вето безопасности (собственное предусловие этого репозитория, не требование ENTRY) — необходимы, но **недостаточны** для ENTRY `runtime`. Окончательное решение принимают шлюзы G0–G5 стандарта, и данный реестр не фиксирует результаты шлюзов.
- **FLOW и BOOST.** Ни одно измерение здесь не запускает сценарии J1–J8 и не измеряет практики LEV-1..LEV-8; оба указаны как `not-covered` в [`data/standards-crosswalk.json`](./data/standards-crosswalk.json).

Полная таблица соответствия — что доказывает каждое измерение, какой шлюз оно может питать и на что этот репозиторий не претендует — находится в [`STANDARDS.md`](./STANDARDS.md).

## Дорожная карта

1. Опубликовать спецификацию v1 (этот документ)
2. Реестр + CI значков
> **Обновление от 2026-12-29:** реестр теперь выводит **98** не-infra репозиториев — **87 active / 8 frozen / 3 retired** — из `dsh-plugin-kit/data/repos.json` (99 записей с учётом infra-строки kit). Числа ниже обновлены по этому источнику.

3. Аттестовать семейство плагинов PerryLink в качестве первой базовой партии: **98** репозиториев плагинов в реестре семейства — **87** активно поддерживаемых, **8** замороженных и **3** выведенных из эксплуатации (все записи с `role` отличным от `infra`) — и **1** аттестован на данный момент. Оба числа вычисляются автоматически, а не вводятся вручную — `scripts/check-freshness.mjs` сверяет их и выделенные жирным числа в этом предложении с `dsh-plugin-kit/data/repos.json` и этим реестром. <!-- roster-count: 98 --><!-- attested-count: 1 -->
   - ⚠️ **Область значения этого числа 98, чтобы его не путали с размером семейства** — авторитетная таблица находится в [README `perrylink-dsh-kit`, «Family counts — one definition per number»](https://github.com/PerryLink/dsh-kit#family-counts--one-definition-per-number). Это число относится к машиночитаемому файлу реестра: 99 записей = эти 98 плюс infra-запись `dsh-plugin-kit`. Это **не** 45-строчные таблицы семейства (которые сохраняют выведенные из эксплуатации строки) и **не** список install-spec (который исключает выведенных участников).
4. Пилот с другими ведущими авторами плагинов
5. Предложить отображение значков каноническому списку и маркетплейсам (только ссылка, без одобрения)

**Линейка семейства DSH:** этот репозиторий относится к **семейству плагинов PerryLink DeepSeek Harness**, текущая линейка — `dsh-v0.3.0-rc.1`.

## Семейство плагинов PerryLink DSH

Этот проект — одна из **88 активно поддерживаемых** записей DeepSeek Harness от [PerryLink](https://github.com/PerryLink) (87 плагинов + infra-строка kit). Всего в реестре семейства **99** записей — **8 замороженных**, **3 выведенных из эксплуатации** — список свёрнут ниже, чтобы первый экран каждого README оставался компактным. Разверните его, чтобы увидеть все строки и причины в столбце статуса.

<details>
<summary>Развернуть все 99 плагинов</summary>

| Плагин | Краткое описание | Статус |
|---|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | 水产养殖投入品记录核对（按投入品用量、休药期与起捕间隔核对记录自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | 档案归档完整性与保管期限核对（依据《档案法》及配套规定，仅提示差异，不作出定性结论） |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | Second-model auto-review on the approval chain, fail-closed by default |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | Automatic strong/cheap model-tier routing with deterministic risk guards and a `/tier` command | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | Durable background child agents with a Web UI sidebar, messaging and interrupt | 🚫 ВЫВЕДЕН — см. README репозитория |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | 投标文件符合性预检（按招标文件逐条核对响应情况，仅提示差异，不作出定性结论） |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | 投标人资格条件核对（按资格条件与证明材料核对逐条响应，仅提示差异，不作出定性结论） |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | Cost governance for DeepSeek Harness: budgets, carbon, and latency in one panel. | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | Read-only MCP server exposing the certification registry: grades, snapshots and five-dimension evidence | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** | 给合规/审计/质量：一条命令装齐 53 个 PerryLink 合规核查器（Check Pack），覆盖报关、招投标、EHS、医疗、法律、财务等场景。 One-command installer for the 53-checker PerryLink compliance suite. |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | Claude Code /rewind-equivalent: snapshots, session forks, one-shot restore |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | Migrate Claude Code sessions, memory, skills and CLAUDE.md into DSH | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | Cross-platform native desktop control for DeepSeek Harness — Windows first. |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** | Zero-dependency static + sandbox smoke detector for DeepSeek Harness plugins: package-structure gates (R), cordis contract scans (K), keyless-headless sandbox smoke (D), and ecosystem-listing checks (CC). |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** | Plugin-author upgrade skill for DeepSeek Harness, new-generation single package: one corridor index reads the caller peer band and routes it to the matching closed corridor card (dsh 0.1.3-alpha.1 -> 0.1.5-rc.1 and 0.1.5-rc.2 -> 0.1.6-alpha.2), with a zero-dependency seam scanner shipped as a bundle skill and an npx CLI. |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | In-app Community Bench tab for DeepSeek Harness: reads the public, task-conditioned registry and shows the same score everyone sees; no local scoring. | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | Terminal-style input history for the web composer: arrows, Ctrl+R search |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | 合同条款立场台账核对（按立场、风险等级与退让底线核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | 报关单证一致性核对（按公开的报关单填制规范核对单证间字段一致性，仅提示差异，不作出定性结论） |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | Dataset quality checks and citation cross-checks (the optional numeric bridge consumed here) |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | Prompt-injection, jailbreak, and secret-leak defense for DeepSeek Harness. | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | 滞箱费台账核对（按免箱期与费率核对超期天数与金额的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** | TickTick (Dida365) task bridge for DeepSeek Harness: a session-header task panel (list filter, quick add, complete, delete, due dates, drag reorder), eleven curated ticktick_* tools, and a plugin settings card over the official TickTick MCP endpoint. |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | Engineering-discipline guard: requirements grill, test gates, adversary review |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | Unified static-image generation routing for DeepSeek Harness. | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** | 应急演练脚本核对（按阶段、响应分级、指挥与资源要素核对脚本齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** | 环评导则适用性核对（按要素、导则名称与执行标准核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** | 应急预案要素齐备性与条款级页码定位（依据 GB/T 29639-2020 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** | 作文量表评分核对（按评分项、原文定位与分值算术核对评分自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** | 证据清单齐备性核对（按待证事实与证据要素核对清单自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** | 出口管制物项核对（按管制清单、最终用途与许可证核对台账齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** | Read-only performance diagnostics for DeepSeek Harness. |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** | FMEA 分析表要素齐备性与风险顺序数一致性核对（按公开的 FMEA 方法标准核对表内自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** | 预测准确率考核核对（按准确率、门槛与考核单价核对考核费用的算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** | Deterministic research reports for Chinese public mutual funds |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** | GitHub for DeepSeek Harness: PR/issue/repo/file tools, reviews, and CI checks — every write gated by human approval, token never logged. |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** | 公文流转与办理时限核对（按公开的公文处理规范核对环节完整性与时限，仅提示差异，不作出定性结论） |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** | 公文格式要素核对（按公开的党政机关公文格式标准核对版头与主体要素，仅提示差异，不作出定性结论） |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** | 劳动保护与安全防护用品配置表核对（按公开的配备标准核对品名规格与配置数量，仅提示差异，不作出定性结论） |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** | 危险化学品临界量与重大危险源辨识核对（按储存量与临界量核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** | HAZOP 分析表要素齐备性与偏差推导一致性核对（依据公开的危险与可操作性分析标准，仅提示差异，不作出定性结论） |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** | 安全隐患台账→《工贸企业重大事故隐患判定标准》（应急管理部令第10号）条款映射提示（仅提示差异，不作出定性结论） |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** | 商品归类层级一致性核对（按章、品目、子目与商品编号的层级关系核对自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** | ICD 合并编码与星剑号配对提示（依据 GB/T 14396-2016 与公开的 ICD 使用说明，仅提示差异，不作出定性结论） |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** | Industry research orchestration that seals its deliverables through this plugin's `ctx.researchReport.assemble` |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** | 法条引用与文书要素核对（按名称、条号、原文与效力状态核对引用可核验性，仅提示差异，不作出定性结论） |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** | Laya typed decisions (`noul`/`choice`/`score`) as a first-class Cordis service and model-visible tools |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** | 信用证单据条款核对（按单据种类、份数、期限与不符点核对交单自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** | 能力差距与培养计划核对（按能力等级差、培养措施与完成期限核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** | Local document knowledge base for DeepSeek Harness. |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** | Local-model (Ollama) integration for DeepSeek Harness. |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** | LSP diagnostics, formatting, completion, code actions and rename over language servers |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** | PII masking middleware: anonymize at the model boundary, restore at the display layer |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** | Read-only MCP runtime panel: /mcp command + Settings tab with status, tools and errors |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** | 病案首页形式质控与逻辑矛盾提示（依据国卫办医发〔2016〕24号等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | Approval-gated cross-session memory: ctx.memory seam + SQLite + memory tool |  |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** | 国家自然科学基金申请书形式审查与匿名化提示（依据《国家自然科学基金条例》与申请人导入的当年指南，仅提示差异，不作出定性结论） |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** | 护理记录时限、签名与评估表完整性校验（依据《病历书写基本规范》等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** | OpenTelemetry and Langfuse observability exporter for DeepSeek Harness. |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** | 原产地区域价值成分核对（按 RVC 定义式与门槛核对原产地判定自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** | 在线点评回复台账核对（按回复时限、问题分类与整改状态核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** | Claude Code outputStyles-equivalent runtime style switching |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** | 试卷解析结构核对（按题型、答案、分值与 yotta 标识核对试卷结构自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** | Map request parameters across 11 vendor dialects and repair malformed JSON tool output with deterministic, auditable rules. No network, no model call, no invented data. |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** | Claude Code-style declarative allow/deny/ask permission rules with audit |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** | 行政许可办理核对（按申请材料、法定时限与决定记录核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** | Local non-generative decision layer for DeepSeek Harness: phocinae_ask / phocinae_gate tools plus a fail-closed approval gate |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** | The session's inbound phone (WeChat bridge) attachment inbox: list the attachments this conversation actually received and adopt one into the workspace on demand. |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** | 项目全流程文件链条核对（按环节先后与金额口径核对链条自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** | 起诉状要素齐备性核对（按诉请、事实、证据、法条四要素核对文书齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** | 政策专报要素核对（按观点、依据、出处与建议核对专报齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** | 线损电量拆分与考核表核对（依据公开的线损计算口径，仅提示差异，不作出定性结论） |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** | 电力工作票要素齐备性与签发许可顺序核对（依据现行电力安全工作规程，仅提示差异，不作出定性结论） |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** | PPAP 提交要素齐备性核对（按公开的 PPAP 手册与提交等级核对要素齐备与版本填写，仅提示差异，不作出定性结论） |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** | The DSH plugin development guide as an installable skill: packaging, contracts, checks, and a pack verifier for builds. |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** | 质疑与投诉期限核对（按公开的政府采购质疑投诉规定核对期限与台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** | 铁路施工天窗台账核对（按时间窗、时长算术与命令号核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | Multi-channel approval/question bridge: WeChat/Telegram/Feishu, session console | 🧊 ЗАМОРОЖЕН — см. README репозитория |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | 维修工单结算核对（按项目金额、配件工时合计与结算总额核对算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | Verifiable research-report engine: content-addressed evidence ledger and sealed versions |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | 审稿意见逐条回应覆盖核对（按意见与回应一一对应核对覆盖完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | 规则库文件自检核对（按条款引用纪律与效力上限核对规则库自身合规，仅提示差异，不作出定性结论） |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | 安全技术交底记录要素齐备性与签字闭环核对（依据公开的安全生产法规与检查标准，仅提示差异，不作出定性结论） |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** | Shared zero-runtime-dependency toolkit for PerryLink DSH plugins: a pluggable Provider registry seam, fail-closed approval and adaptive session-event gates, mechanical verify scripts, shared sanitize/pricing/judge modules, and a new-plugin skeleton. |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | Multi-dimensional quality scoring for DeepSeek Harness plugins. |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** | Security skill-pack provider: pre-packaged security review skills with a risk card; ships both host and client faces. |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | Pin sessions in the Web sidebar with durable ordering | 🚫 ВЫВЕДЕН — см. README репозитория |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | Cross-device session sync for DeepSeek Harness — a dedicated git mirror of your session store. |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | 监理日志跨日连续性与旁站覆盖提示（依据 GB/T 50319-2013 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | 三重一大决策台账核对（按前置研究、会议审议与决议记录核对程序留痕，仅提示差异，不作出定性结论） |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | 土壤与地下水监测台账核对（按点位、监测项目、限值与超标判定核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | 作业规程与 FMEA／控制计划一致性核对（按编号与版本核对三份文件是否同步，仅提示差异，不作出定性结论） |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | 控制图常数与过程能力指数核对（按 GB/T 4091 的常规控制图常数表核对控制限与 Cp/Cpk 的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | Voice-first session loop for DeepSeek Harness: talk to it, hear it answer. |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | Cross-session team rooms: shared message bus, task board and timeline | 🚫 ВЫВЕДЕН — см. README репозитория |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | 招标文件条款摘录核对（按出处与原文逐字核对摘录完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | 评标因素评分矩阵核对（按分值上限与合计核对矩阵自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | Isolated install-and-smoke test drives for DeepSeek Harness plugins. |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | 质保期与索赔金额核对（按质保期月数与里程、索赔金额算式核对自洽，仅提示差异，不作出定性结论） |  |

</details>



## Лицензия

MIT. См. [LICENSE](./LICENSE).


## Данные HCB

[HCB](https://github.com/PerryLink/dsh-hcb) 0.12.0 — **136 checked + 7 tested / 3 FLOW `manual` / gate 2 blocked · 31 review · 109 pilot · 1 `production-candidate`** — проверщик **143/143 строк на `dsh-standards@1.7.0`** — является каноническим источником заявленной совместимости, треков и рисков. 7 протестированных строк: `dsh-plugin-guide@0.5.9` (единственный production-candidate), а также `dsh-budget@0.4.26`, `dsh-defend@0.3.28`, `dsh-mask@0.2.25`, `dsh-memento@0.5.31`, `dsh-observe@0.2.28`, `dsh-test-drive@0.3.26`; остальные 136 строк не протестированы, поэтому реестр не считается готовым к продакшену. Реестр может ссылаться на строки HCB; **сертификация A–D и шлюз HCB ортогональны**.

## Совместимость с DSH

- Адаптировано для **DeepSeek Harness `0.4.0-rc.1`** (жизненный цикл и контракт плагинов Cordis 4.x, `engines.dsh`: `>=0.3.0-rc.4 <0.5.0-0`).

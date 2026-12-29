<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-hero-en-dark.webp">
  <img src="docs/assets/dsh-certification-hero-en-light.webp" width="100%" alt="dsh-certification: ein fünfdimensionales Attestierungsregister — data/attestations.json verzeichnet 1 attestiertes Repository (PerryLink/dsh-auto-review, Note A, Snapshot 2026-12-15) über Manifest, Build-Hygiene, Lieferkette (Scorecard 5.0), Release-Integrität und Installations-Smoke-Test; check-freshness.mjs prüft Aktualität, den sha256 des dsh-cert-mcp-Spiegels und beide README-Marker">
</picture>

# dsh-certification

[English](README.md) · [简体中文](README-zh.md) · [繁體中文](README-zh-TW.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

</div>

> **Umbenannt von `@perrylink/dsh-plugin-certification`.** Dieses Repository heißt jetzt **`dsh-certification`**; der alte Scoped-Name ist veraltet. Es wird nichts auf npm veröffentlicht.
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-certification?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-certification?ref=badge)

Community-Zertifizierung für DeepSeek-Harness-Plugins: eine öffentliche Spezifikation, ein maschinell prüfbares Bewertungsmodell und ein unabhängiges Register mit Badges. Dieses Projekt existiert, weil die kanonische Liste des Ökosystems ausdrücklich erklärt, sie sei „kein Richter über die Plugin-Qualität“ und „ein Eintrag ist keine Sicherheitsprüfung“ — jemand außerhalb der Listen sollte diese Prüfung reproduzierbar durchführen, ohne Autorität über sie zu beanspruchen.

**Dies ist ein Daten-Repository, kein Plugin.** Es liefert kein Cordis-Plugin aus, nichts hier ist installierbar und nichts wird auf npm veröffentlicht: `package.json` ist `private` und existiert nur, damit Ökosystem-Tools die Metadaten lesen können (`dsh.manifestVersion`, `engines.dsh` — derselbe dreiteilige Bereich, den `dsh-plugin-kit/data/peer-range.json` als kanonisch festhält, wörtlich übernommen statt neu eingetippt).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-flow-v5-dark.svg">
  <img src="docs/assets/dsh-certification-flow-v5-light.svg" width="100%" alt="Strukturdiagramm für dsh-certification: fünf Dimensionen A–E (Manifest, Build-Hygiene, Lieferkette, Release-Integrität, Installations-Smoke-Test) speisen data/attestations.json; scripts/check-freshness.mjs prüft Aktualität ≤ 30 Tage, sha256 des dsh-cert-mcp-Spiegels und README-Marker; scripts/badge.mjs rendert badges/<owner>__<repo>.svg und .github/workflows/registry.yml rendert sie täglich neu">
</picture>

*Struktur: fünf Dimensionen → data/attestations.json → check-freshness-Gates → Badges. Die Beschriftungen im Diagramm sind echte Skriptnamen, Pfade und Workflow-Dateien, sodass eine einzige Grafik alle Sprachen abdeckt.*

## Die fünf Dimensionen

![dsh-certification: echter Terminallauf von node scripts/check-freshness.mjs — freshness ok (ältester generatedAt 2026-12-15, 0 Tage alt, Limit 30), mirror ok (sha256 d49531c5d06c3fc7… identisch), roster-count 98 ok, attested-count 1 ok und baseline-batch-Text 98/87/8/3/1 ok, endend mit check-freshness: ok](docs/assets/dsh-certification-demo.gif)

*Animation: erneuter Lauf von `node scripts/check-freshness.mjs` am 2026-12-15 mit `DSH_KIT_ROSTER` auf den Checkout des `perrylink-dsh-kit`-Registers — echtes stdout, keine Netzwerkaufrufe.*

| Dimension | Nachweisquelle | Prüfungen |
|---|---|---|
| A. Manifest-Konformität | Statisch | `dsh.bundle`-Manifest, LICENSE (SPDX), Abgleich von Keywords/Topics, mehrsprachige READMEs, engines |
| B. Build-Hygiene | Statisch | Vollständigkeit der `files`-Allowlist, Abhängigkeitsdeklarationen (peer/optional), keine bösartigen `postinstall`-Muster, vorhandene Lint-/Typecheck-Gates |
| C. Lieferkette | OpenSSF Scorecard | Die 18 Upstream-Prüfungen über die offizielle Scorecard-API und Badges |
| D. Release-Integrität | npm provenance | SLSA-Attestierung, verifizierbar mit `npm audit signatures` |
| E. Installations-Smoke-Test | dsh-test-drive-Einträge | Reales Installieren/Laden/schlüsselloses Starten in einem isolierten Wegwerf-Profil (vier Zustände: `ok` / `load-fail` / `install-fail` / `skip`) |

## Noten

- **A** — alle fünf bestanden (E muss `ok` sein), kein Veto ausgelöst
- **B** — E bestanden und mindestens drei aus A/B/C/D bestanden
- **C** — E bestanden, der Rest unvollständig
- **D** — ein hartes Gate schlägt fehl (`dsh.bundle` fehlt, keine Lizenz, bösartiges Muster erkannt)
- **Sicherheitsveto** — verschleierter Code, Exfiltration von Zugangsdaten oder überraschendes Verhalten bei der Installation führt sofort zu Note D, mit veröffentlichter Begründung
- **Umgebungsblockiertes E** — wenn E ausschließlich wegen einer Schranke für unbeaufsichtigte Umgebungen mit `install-fail` endet (z. B. wenn das interaktive `approve-builds` von pnpm in einer Sandbox nicht bestätigt werden kann), behält der Eintrag Note **B** (falls A–D bestehen) und verzeichnet `environment-blocked` samt Reproduktionsbefehl. Umgebungsschranken werden niemals als `D` gewertet.

## Nachweisdisziplin (tragend)

Jede Bewertung muss aus einer echten, reproduzierbaren Ausführung stammen — einem Prüfergebnis, einem Scorecard-Lauf, einer Provenance-Prüfung oder einem test-drive-Eintrag. Fehlende Nachweise ergeben `no-evidence`, niemals eine Vermutung. Jede Dimension verzeichnet Audit-Links mit Snapshot-Datum.

## Register und Badges

- `data/attestations.json` — das Register: ein Eintrag pro attestiertem Repository (Dimensionsergebnisse + Nachweis-Links + Spezifikationsversion). **Die CI rendert die Badges daraus per täglichem Cronjob neu (`.github/workflows/registry.yml`); die Registereinträge selbst sind menschliche Kuratierung, keine CI-Ausgabe.**
- Badge-Artefakte sind die eingecheckten SVGs unter `badges/`, erzeugt von `scripts/badge.mjs` aus dem Register (das Register ist die einzige Wahrheitsquelle; das Skript erfindet niemals eine Note).
- **Funktionierende Badge-URL** (der Dateiname nutzt einen **doppelten Unterstrich** `<owner>__<repo>`):

  ```
  https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg
  ```

  Zum Einfügen:

  ```markdown
  [![dsh-attested](https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg)](https://github.com/PerryLink/dsh-certification#registry-and-badges)
  ```

- ⚠️ Die Form `https://perrylink.github.io/dsh-certification/badge/<owner>/<repo>.svg` war vor v0.2 dokumentiert, **liefert aber 404**: Dieses Repository hatte nie ein GitHub-Pages-Deployment (`registry.yml` rendert und committet lediglich SVGs). Bewerben Sie diese URL erst, wenn tatsächlich ein Pages-Deployment existiert; nutzen Sie die Raw-Form oben oder aktivieren Sie Pages und veröffentlichen Sie `badges/<owner>__<repo>.svg` unter `badge/<owner>/<repo>.svg`.
- Noten: A / B / C / D sowie ein graues `no-data` für alles, was nicht im Register steht.
- Listen und Marktplätze verlinken nur das Badge — ihre Haltung „keine Empfehlung“ bleibt unverändert.

## Prüfungen

`node scripts/check-freshness.mjs` ist das Gate für dieses Repository (nur eingebaute `node:`-Module, null Abhängigkeiten) und läuft bei jedem Push, jedem Pull Request und wöchentlich:

- **freshness** — `generatedAt` des Registers und jedes Eintrags-`snapshot` dürfen höchstens 30 Tage alt sein. Veraltete Zertifizierungsnachweise lassen den Build fehlschlagen, statt ein Plugin stillschweigend auf dem Stand von vor einem Monat zu beschreiben.
- **mirror** — die schreibgeschützte Kopie von `dsh-cert-mcp` muss denselben Registerinhalt führen wie `data/attestations.json`, damit die Live-MCP-URL niemals Noten ausliefert, hinter denen dieses Repository nicht mehr steht. Der Vergleich erfolgt über LF-normalisierten Text, weil beide Repositories getrennte Clones mit eigenem `core.autocrlf` sind und ein Rohbyte-Vergleich nicht existierende Drift melden würde. Fehlt das Geschwister-Repository, meldet die Prüfung `SKIP` — ein ausdrückliches „nichts verglichen“, niemals ein Bestanden.
- **markers** — die beiden Roadmap-Zähler oben werden gegen ihre Quellen geprüft, damit der Fließtext nicht vom Register wegdriftet.

`DSH_CERT_MIRROR` und `DSH_KIT_ROSTER` überschreiben die Geschwisterpfade. `.github/workflows/checks.yml` (nur lesend, `contents: read`) checkt `dsh-cert-mcp` und `dsh-plugin-kit` nach `_siblings/` aus und übergibt sie über diese Schalter, sodass alle drei Zusicherungen bei jedem Push, Pull Request und wöchentlich laufen — über dieselben Schalter werden lokal auch Veralterung, Drift, fehlerhaftes JSON und fehlende Quellen getestet. Der geplante Workflow `registry.yml` (der `contents: write` zum Committen von Badges benötigt) führt nur die Aktualitätsprüfung aus, da dieser Job nichts weiter auscheckt.

## Verhältnis zu bestehenden Tools

- `dsh-test-drive` liefert Einträge für Dimension E (bereits offene Domäne `test_drive`)
- `dsh-score` konsumiert Zertifizierungseinträge als Installationsnachweis
- `dsh-skill-pack-security` liefert die Prüfung auf bösartige Muster für Dimension B
- OpenSSF Scorecard deckt Dimension C vollständig ab — dieses Projekt erfindet sie nicht neu
- Überschneidung mit `dsh-plugin-scorecard`, `dsh-plugin-audit` und Verwandten: Die Governance-Diskussion ist in [Issue #1](../../issues/1) offen; Ziel ist ein gemeinsamer Standard, nicht der einundzwanzigste Scorer

## Verhältnis zu den DSH-Stufen

Die DSH-Adoptionsstufen werden außerhalb dieses Repositories vom privaten Projekt `dsh-standards` definiert (zum Zeitpunkt des Schreibens ein Entwurf; Zugang beim Maintainer anfragen). Eine öffentliche Lehrkopie wird in [dsh-plugin-guide/guide/standards.md](https://github.com/PerryLink/dsh-plugin-guide/blob/main/guide/standards.md) gepflegt: **DSH-ENTRY** (Kompatibilitätsbasis), **DSH-FLOW** (empfohlene Adoption) und **DSH-BOOST** (leitende Praxis). Das sind nicht die Noten dieses Repositories, und nichts hier zertifiziert sie.

- **Note vs. Stufe.** `A`/`B`/`C`/`D` ist eine Qualitäts- und Nachweisnote über die fünf Prüfungen oben; `ENTRY`/`FLOW`/`BOOST` ist die Adoptionstiefe. Beide Achsen sind orthogonal — ein Plugin kann Note `A` haben und zugleich `FLOW = not-run`.
- **ENTRY.** Dimension A (Manifest) und E (Installations-Smoke-Test) — plus kein Sicherheitsveto, das eine eigene Vorbedingung dieses Repositories und keine ENTRY-Anforderung ist — sind notwendig, aber **nicht hinreichend** für ENTRY `runtime`. Darüber entscheiden weiterhin die Gates G0–G5 der Standards, und dieses Register hält keine Gate-Ergebnisse fest.
- **FLOW und BOOST.** Keine Dimension hier führt die Journeys J1–J8 aus oder misst die Praktiken LEV-1..LEV-8; beide stehen in [`data/standards-crosswalk.json`](./data/standards-crosswalk.json) als `not-covered`.

Die vollständige Zuordnung — was jede Dimension beweist, welches Gate sie speisen kann und was dieses Repository nicht beansprucht — steht in [`STANDARDS.md`](./STANDARDS.md).

## Roadmap

1. Spezifikation v1 veröffentlichen (dieses Dokument)
2. Register + Badge-CI
> **Update 2026-12-29:** Das Register leitet nun **98** Nicht-Infra-Repositories ab — **87 active / 8 frozen / 3 retired** — aus `dsh-plugin-kit/data/repos.json` (99 Einträge inklusive der Kit-Infra-Zeile). Die Zahlen unten sind auf diese Quelle aktualisiert.

3. Die PerryLink-Plugin-Familie als ersten Baseline-Batch attestieren: **98** Plugin-Repositories im Familienregister — **87** aktiv gepflegt, **8** eingefroren und **3** eingestellt, also jeder Eintrag, dessen `role` nicht `infra` ist — und bisher **1** attestiert. Beide Zähler sind abgeleitet und nicht von Hand eingetragen — `scripts/check-freshness.mjs` prüft sie sowie die fettgedruckten Zahlen in diesem Satz gegen `dsh-plugin-kit/data/repos.json` und gegen dieses Register. <!-- roster-count: 98 --><!-- attested-count: 1 -->
   - ⚠️ **Geltungsbereich dieser 98, damit sie nicht als Gesamtgröße der Familie gelesen wird** — die maßgebliche Tabelle steht im [`perrylink-dsh-kit`-README, „Family counts — one definition per number“](https://github.com/PerryLink/dsh-kit#family-counts--one-definition-per-number). Diese Zahl bezeichnet die maschinenlesbare Registerdatei: 99 Einträge = diese 98 plus der Infra-Eintrag `dsh-plugin-kit`. Sie ist **nicht** identisch mit den 45-zeiligen Familientabellen (die eingestellte Zeilen behalten) und **nicht** mit der install-spec-Liste (die eingestellte Mitglieder ausschließt).
4. Pilot mit weiteren führenden Plugin-Autoren
5. Badge-Anzeige für die kanonische Liste und Marktplätze vorschlagen (nur Link, keine Empfehlung)

**DSH-Familienlinie:** Dieses Repository gehört zur **PerryLink DeepSeek Harness Plugin-Familie**, deren aktuelle Linie `dsh-v0.3.0-rc.1` ist.

## PerryLink DSH Plugin-Familie

Dieses Projekt ist einer der **88 aktiv gepflegten** DeepSeek-Harness-Einträge von [PerryLink](https://github.com/PerryLink) (87 Plugins + die Kit-Infra-Zeile). Das Familienregister umfasst insgesamt **99** Einträge — **8 eingefroren**, **3 eingestellt** — und bleibt unten eingeklappt, damit jedes README eine kompakte erste Ansicht behält. Klappen Sie es auf, um jede Zeile samt Grund in der Spalte Status zu sehen.

<details>
<summary>Alle 99 Plugins anzeigen</summary>

| Plugin | Kurzbeschreibung | Status |
|---|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | 水产养殖投入品记录核对（按投入品用量、休药期与起捕间隔核对记录自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | 档案归档完整性与保管期限核对（依据《档案法》及配套规定，仅提示差异，不作出定性结论） |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | Second-model auto-review on the approval chain, fail-closed by default |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | Automatic strong/cheap model-tier routing with deterministic risk guards and a `/tier` command | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | Durable background child agents with a Web UI sidebar, messaging and interrupt | 🚫 EINGESTELLT — siehe Repo-README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | 投标文件符合性预检（按招标文件逐条核对响应情况，仅提示差异，不作出定性结论） |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | 投标人资格条件核对（按资格条件与证明材料核对逐条响应，仅提示差异，不作出定性结论） |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | Cost governance for DeepSeek Harness: budgets, carbon, and latency in one panel. | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | Read-only MCP server exposing the certification registry: grades, snapshots and five-dimension evidence | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** | 给合规/审计/质量：一条命令装齐 53 个 PerryLink 合规核查器（Check Pack），覆盖报关、招投标、EHS、医疗、法律、财务等场景。 One-command installer for the 53-checker PerryLink compliance suite. |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | Claude Code /rewind-equivalent: snapshots, session forks, one-shot restore |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | Migrate Claude Code sessions, memory, skills and CLAUDE.md into DSH | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | Cross-platform native desktop control for DeepSeek Harness — Windows first. |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** | Zero-dependency static + sandbox smoke detector for DeepSeek Harness plugins: package-structure gates (R), cordis contract scans (K), keyless-headless sandbox smoke (D), and ecosystem-listing checks (CC). |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** | Plugin-author upgrade skill for DeepSeek Harness, new-generation single package: one corridor index reads the caller peer band and routes it to the matching closed corridor card (dsh 0.1.3-alpha.1 -> 0.1.5-rc.1 and 0.1.5-rc.2 -> 0.1.6-alpha.2), with a zero-dependency seam scanner shipped as a bundle skill and an npx CLI. |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | In-app Community Bench tab for DeepSeek Harness: reads the public, task-conditioned registry and shows the same score everyone sees; no local scoring. | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | Terminal-style input history for the web composer: arrows, Ctrl+R search |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | 合同条款立场台账核对（按立场、风险等级与退让底线核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | 报关单证一致性核对（按公开的报关单填制规范核对单证间字段一致性，仅提示差异，不作出定性结论） |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | Dataset quality checks and citation cross-checks (the optional numeric bridge consumed here) |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | Prompt-injection, jailbreak, and secret-leak defense for DeepSeek Harness. | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | 滞箱费台账核对（按免箱期与费率核对超期天数与金额的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** | TickTick (Dida365) task bridge for DeepSeek Harness: a session-header task panel (list filter, quick add, complete, delete, due dates, drag reorder), eleven curated ticktick_* tools, and a plugin settings card over the official TickTick MCP endpoint. |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | Engineering-discipline guard: requirements grill, test gates, adversary review |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | Unified static-image generation routing for DeepSeek Harness. | 🧊 EINGEFROREN — siehe Repo-README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | Multi-channel approval/question bridge: WeChat/Telegram/Feishu, session console | 🧊 EINGEFROREN — siehe Repo-README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | 维修工单结算核对（按项目金额、配件工时合计与结算总额核对算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | Verifiable research-report engine: content-addressed evidence ledger and sealed versions |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | 审稿意见逐条回应覆盖核对（按意见与回应一一对应核对覆盖完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | 规则库文件自检核对（按条款引用纪律与效力上限核对规则库自身合规，仅提示差异，不作出定性结论） |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | 安全技术交底记录要素齐备性与签字闭环核对（依据公开的安全生产法规与检查标准，仅提示差异，不作出定性结论） |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** | Shared zero-runtime-dependency toolkit for PerryLink DSH plugins: a pluggable Provider registry seam, fail-closed approval and adaptive session-event gates, mechanical verify scripts, shared sanitize/pricing/judge modules, and a new-plugin skeleton. |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | Multi-dimensional quality scoring for DeepSeek Harness plugins. |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** | Security skill-pack provider: pre-packaged security review skills with a risk card; ships both host and client faces. |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | Pin sessions in the Web sidebar with durable ordering | 🚫 EINGESTELLT — siehe Repo-README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | Cross-device session sync for DeepSeek Harness — a dedicated git mirror of your session store. |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | 监理日志跨日连续性与旁站覆盖提示（依据 GB/T 50319-2013 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | 三重一大决策台账核对（按前置研究、会议审议与决议记录核对程序留痕，仅提示差异，不作出定性结论） |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | 土壤与地下水监测台账核对（按点位、监测项目、限值与超标判定核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | 作业规程与 FMEA／控制计划一致性核对（按编号与版本核对三份文件是否同步，仅提示差异，不作出定性结论） |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | 控制图常数与过程能力指数核对（按 GB/T 4091 的常规控制图常数表核对控制限与 Cp/Cpk 的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | Voice-first session loop for DeepSeek Harness: talk to it, hear it answer. |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | Cross-session team rooms: shared message bus, task board and timeline | 🚫 EINGESTELLT — siehe Repo-README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | 招标文件条款摘录核对（按出处与原文逐字核对摘录完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | 评标因素评分矩阵核对（按分值上限与合计核对矩阵自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | Isolated install-and-smoke test drives for DeepSeek Harness plugins. |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | 质保期与索赔金额核对（按质保期月数与里程、索赔金额算式核对自洽，仅提示差异，不作出定性结论） |  |

</details>



## Lizenz

MIT. Siehe [LICENSE](./LICENSE).


## HCB-Daten

[HCB](https://github.com/PerryLink/dsh-hcb) 0.12.0 — **136 checked + 7 tested / 3 FLOW `manual` / gate 2 blocked · 31 review · 109 pilot · 1 `production-candidate`** — Checker **143/143 Zeilen auf `dsh-standards@1.7.0`** — ist die kanonische Quelle für deklarierte Kompatibilität, Tracks und Risiko. Die 7 getesteten Zeilen sind `dsh-plugin-guide@0.5.9` (einziger production-candidate) sowie `dsh-budget@0.4.26`, `dsh-defend@0.3.28`, `dsh-mask@0.2.25`, `dsh-memento@0.5.31`, `dsh-observe@0.2.28` und `dsh-test-drive@0.3.26`; die übrigen 136 Zeilen sind nicht getestet, weshalb das Register nicht als produktionsreif gilt. Das Register kann auf HCB-Zeilen verlinken; **Zertifizierung A–D und HCB-Gate sind orthogonal**.

## DSH-Kompatibilität

- Angepasst an **DeepSeek Harness `0.4.0-rc.1`** (Cordis-4.x-Lebenszyklus und Plugin-Vertrag, `engines.dsh`: `>=0.3.0-rc.4 <0.5.0-0`).

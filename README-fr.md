<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-hero-en-dark.webp">
  <img src="docs/assets/dsh-certification-hero-en-light.webp" width="100%" alt="dsh-certification : un registre d'attestation en cinq dimensions — data/attestations.json enregistre 1 dépôt attesté (PerryLink/dsh-auto-review, note A, instantané 2026-12-15) couvrant manifest, hygiène de build, chaîne d'approvisionnement (Scorecard 5.0), intégrité de publication et smoke test d'installation ; check-freshness.mjs vérifie la fraîcheur, le sha256 du miroir dsh-cert-mcp et les deux marqueurs du README">
</picture>

# dsh-certification

[English](README.md) · [简体中文](README-zh.md) · [繁體中文](README-zh-TW.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

</div>

> **Renommé depuis `@perrylink/dsh-plugin-certification`.** Ce dépôt s'appelle désormais **`dsh-certification`** ; l'ancien nom avec scope est déprécié. Rien n'est publié sur npm.
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-certification?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-certification?ref=badge)

Certification communautaire pour les plugins DeepSeek Harness : une spécification publique, un modèle de notation vérifiable automatiquement et un registre indépendant avec badges. Ce projet existe parce que la liste canonique de l'écosystème indique explicitement qu'elle n'est « pas un juge de la qualité des plugins » et que « figurer dans la liste n'est pas un audit de sécurité » — quelqu'un en dehors des listes doit exécuter cette vérification, de manière reproductible, sans revendiquer d'autorité sur elles.

**Ceci est un dépôt de données, pas un plugin.** Il ne fournit aucun plugin Cordis, rien ici n'est installable et rien n'est publié sur npm : `package.json` est `private` et n'existe que pour permettre aux outils de l'écosystème de lire les métadonnées (`dsh.manifestVersion`, `engines.dsh` — la même plage en trois clauses enregistrée comme canonique dans `dsh-plugin-kit/data/peer-range.json`, citée mot pour mot plutôt que ressaisie).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-flow-v5-dark.svg">
  <img src="docs/assets/dsh-certification-flow-v5-light.svg" width="100%" alt="Diagramme de structure de dsh-certification : cinq dimensions A–E (manifest, hygiène de build, chaîne d'approvisionnement, intégrité de publication, smoke test d'installation) alimentent data/attestations.json ; scripts/check-freshness.mjs vérifie la fraîcheur ≤ 30 jours, le sha256 du miroir dsh-cert-mcp et les marqueurs du README ; scripts/badge.mjs génère badges/<owner>__<repo>.svg et .github/workflows/registry.yml les régénère quotidiennement">
</picture>

*Structure : cinq dimensions → data/attestations.json → contrôles check-freshness → badges. Les libellés dans le diagramme sont de vrais noms de scripts, chemins et fichiers de workflow, si bien qu'une seule image sert toutes les langues.*

## Les cinq dimensions

![dsh-certification : exécution réelle dans un terminal de node scripts/check-freshness.mjs — freshness ok (generatedAt le plus ancien 2026-12-15, 0 jour, limite 30), mirror ok (sha256 d49531c5d06c3fc7… identique), roster-count 98 ok, attested-count 1 ok et prose baseline-batch 98/87/8/3/1 ok, conclu par check-freshness: ok](docs/assets/dsh-certification-demo.gif)

*Animation : ré-exécution de `node scripts/check-freshness.mjs` le 2026-12-15 avec `DSH_KIT_ROSTER` pointant vers le checkout du registre `perrylink-dsh-kit` — stdout réel, sans appel réseau.*

| Dimension | Source de preuve | Vérifications |
|---|---|---|
| A. Conformité du manifest | Statique | manifest `dsh.bundle`, LICENSE (SPDX), alignement keywords/topics, README multilingues, engines |
| B. Hygiène de build | Statique | Complétude de la liste blanche `files`, déclarations de dépendances (peer/optional), absence de motifs `postinstall` malveillants, présence de contrôles lint/typecheck |
| C. Chaîne d'approvisionnement | OpenSSF Scorecard | Les 18 vérifications amont, via l'API et les badges officiels Scorecard |
| D. Intégrité de publication | npm provenance | Attestation SLSA vérifiable avec `npm audit signatures` |
| E. Smoke test d'installation | Enregistrements dsh-test-drive | Installation/chargement/démarrage sans clé réels dans un profil jetable isolé (quatre états : `ok` / `load-fail` / `install-fail` / `skip`) |

## Notes

- **A** — les cinq dimensions passent (E doit être `ok`), aucun veto déclenché
- **B** — E passe et au moins trois dimensions parmi A/B/C/D passent
- **C** — E passe, le reste est incomplet
- **D** — échec d'un contrôle bloquant (`dsh.bundle` manquant, absence de licence, motif malveillant détecté)
- **Veto de sécurité** — code obfusqué, exfiltration d'identifiants ou comportement surprenant à l'installation entraîne immédiatement la note D, avec publication du motif
- **E bloqué par l'environnement** — lorsque E se termine sur `install-fail` uniquement à cause d'une barrière d'environnement non interactif (par ex. `approve-builds` interactif de pnpm impossible à confirmer en bac à sable), l'entrée conserve la note **B** (si A–D passent) et enregistre `environment-blocked` avec la commande de reproduction. Les blocages environnementaux ne sont jamais notés `D`.

## Discipline de preuve (fondamentale)

Chaque note doit provenir d'une exécution réelle et reproductible — un résultat de sonde, une exécution Scorecard, une vérification de provenance ou un enregistrement test-drive. L'absence de preuve donne `no-evidence`, jamais une estimation. Chaque dimension enregistre des liens d'audit datés par instantané.

## Registre et badges

- `data/attestations.json` — le registre : un enregistrement par dépôt attesté (résultats par dimension + liens de preuve + version de spécification). **La CI régénère les badges à partir de ce fichier via une tâche cron quotidienne (`.github/workflows/registry.yml`) ; les entrées du registre elles-mêmes relèvent de la curation humaine, pas de la CI.**
- Les badges sont les SVG commités sous `badges/`, générés par `scripts/badge.mjs` depuis le registre (le registre est l'unique source de vérité ; le script n'invente jamais de note).
- **URL de badge fonctionnelle** (le nom du fichier utilise un **double tiret bas** `<owner>__<repo>`) :

  ```
  https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg
  ```

  Prêt à coller :

  ```markdown
  [![dsh-attested](https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg)](https://github.com/PerryLink/dsh-certification#registry-and-badges)
  ```

- ⚠️ La forme `https://perrylink.github.io/dsh-certification/badge/<owner>/<repo>.svg` figurait dans la documentation avant la v0.2 mais **renvoie 404** : ce dépôt n'a jamais eu de déploiement GitHub Pages (`registry.yml` ne fait que générer et commiter les SVG). Ne diffusez pas cette URL tant qu'un déploiement Pages n'existe pas réellement ; utilisez la forme raw ci-dessus, ou activez Pages pour publier `badges/<owner>__<repo>.svg` à l'adresse `badge/<owner>/<repo>.svg`.
- Notes : A / B / C / D, plus un gris `no-data` pour tout ce qui ne figure pas dans le registre.
- Les listes et places de marché se contentent de lier le badge — leur position de « non-approbation » reste inchangée.

## Vérifications

`node scripts/check-freshness.mjs` est le contrôle de ce dépôt (modules natifs `node:` uniquement, zéro dépendance) et s'exécute à chaque push, à chaque pull request et chaque semaine :

- **freshness** — le champ `generatedAt` du registre et chaque `snapshot` d'entrée doivent dater de 30 jours au maximum. Des preuves de certification périmées font échouer le build plutôt que de décrire silencieusement un plugin tel qu'il était un mois plus tôt.
- **mirror** — la copie en lecture seule servie par `dsh-cert-mcp` doit contenir exactement le même registre que `data/attestations.json`, afin que l'URL MCP en ligne ne puisse jamais servir des notes que ce dépôt ne soutient plus. La comparaison s'effectue sur un texte normalisé en LF, car les deux dépôts sont des clones distincts ayant chacun leur `core.autocrlf` et une comparaison brute octet par octet signalerait une dérive inexistante. Lorsque le dépôt voisin est absent, la vérification indique `SKIP` — un « rien comparé » explicite, jamais un succès.
- **markers** — les deux compteurs de la feuille de route ci-dessus sont vérifiés par rapport à leurs sources afin que la prose ne puisse pas dériver par rapport au registre.

`DSH_CERT_MIRROR` et `DSH_KIT_ROSTER` remplacent les chemins voisins. `.github/workflows/checks.yml` (lecture seule, `contents: read`) extrait `dsh-cert-mcp` et `dsh-plugin-kit` dans `_siblings/` et les transmet via ces variables, de sorte que les trois assertions s'exécutent à chaque push, pull request et chaque semaine — les mêmes variables permettent de tester localement l'obsolescence, la dérive, le JSON mal formé et les sources absentes. Le workflow planifié `registry.yml` (qui nécessite `contents: write` pour commiter les badges) n'exécute que l'assertion de fraîcheur, car ce job n'extrait rien d'autre.

## Relation avec les outils existants

- `dsh-test-drive` fournit les enregistrements de la dimension E (domaine `test_drive` déjà ouvert)
- `dsh-score` consomme les enregistrements de certification comme preuves d'installation
- `dsh-skill-pack-security` fournit le filtrage des motifs malveillants pour la dimension B
- OpenSSF Scorecard fournit intégralement la dimension C — ce projet ne la réinvente pas
- Recoupement avec `dsh-plugin-scorecard`, `dsh-plugin-audit` et consorts : la discussion de gouvernance est ouverte dans l'[issue #1](../../issues/1) ; l'objectif est un standard commun, pas un vingt-et-unième outil de notation

## Relation avec les niveaux DSH

Les niveaux d'adoption DSH sont définis hors de ce dépôt, par le projet privé `dsh-standards` (à l'état de brouillon lors de la rédaction ; demandez l'accès au mainteneur). Une copie pédagogique publique est maintenue dans [dsh-plugin-guide/guide/standards.md](https://github.com/PerryLink/dsh-plugin-guide/blob/main/guide/standards.md) : **DSH-ENTRY** (socle de compatibilité), **DSH-FLOW** (adoption recommandée) et **DSH-BOOST** (pratiques d'accompagnement). Ce ne sont pas les notes de ce dépôt, et rien ici ne les certifie.

- **Note vs niveau.** `A`/`B`/`C`/`D` est une note de qualité et de preuve sur les cinq contrôles ci-dessus ; `ENTRY`/`FLOW`/`BOOST` mesure la profondeur d'adoption. Les deux axes sont orthogonaux — un plugin peut obtenir la note `A` tout en ayant `FLOW = not-run`.
- **ENTRY.** Les dimensions A (manifest) et E (smoke test d'installation) — plus l'absence de veto de sécurité, précondition propre à ce dépôt et non exigence d'ENTRY — sont nécessaires mais **non suffisantes** pour ENTRY `runtime`. Les portes G0–G5 des standards en décident toujours, et ce registre n'enregistre aucun résultat de porte.
- **FLOW et BOOST.** Aucune dimension ici n'exécute les parcours J1–J8 ni ne mesure les pratiques LEV-1..LEV-8 ; les deux sont enregistrés comme `not-covered` dans [`data/standards-crosswalk.json`](./data/standards-crosswalk.json).

La table de correspondance complète — ce que chaque dimension prouve, quelle porte elle peut alimenter et ce que ce dépôt ne revendique pas — figure dans [`STANDARDS.md`](./STANDARDS.md).

## Feuille de route

1. Publier la spécification v1 (ce document)
2. Registre + CI de badges
> **Mise à jour du 2026-12-29 :** le registre dérive désormais **98** dépôts hors infra — **87 active / 8 frozen / 3 retired** — depuis `dsh-plugin-kit/data/repos.json` (99 entrées en incluant la ligne infra du kit). Les chiffres ci-dessous sont mis à jour selon cette source.

3. Attester la famille de plugins PerryLink comme premier lot de référence : **98** dépôts de plugins dans le registre familial — **87** activement maintenus, **8** gelés et **3** retirés, soit chaque entrée dont le `role` n'est pas `infra` — et **1** attesté à ce jour. Les deux compteurs sont dérivés et non saisis à la main — `scripts/check-freshness.mjs` les vérifie, ainsi que les chiffres en gras de cette phrase, par rapport à `dsh-plugin-kit/data/repos.json` et à ce registre. <!-- roster-count: 98 --><!-- attested-count: 1 -->
   - ⚠️ **Portée de ce 98, afin qu'il ne soit pas lu comme la taille totale de la famille** — le tableau de référence se trouve dans [le README de `perrylink-dsh-kit`, « Family counts — one definition per number »](https://github.com/PerryLink/dsh-kit#family-counts--one-definition-per-number). Ce chiffre correspond au fichier de registre lisible par machine : 99 entrées = ces 98 plus l'entrée infra `dsh-plugin-kit`. Il ne correspond **ni** aux tableaux familiaux de 45 lignes (qui conservent les lignes retirées sans jamais en supprimer) **ni** à la liste install-spec (qui exclut les membres retirés).
4. Pilote avec d'autres auteurs de plugins majeurs
5. Proposer l'affichage du badge à la liste canonique et aux places de marché (lien uniquement, sans approbation)

**Ligne familiale DSH :** ce dépôt appartient à la **famille de plugins PerryLink DeepSeek Harness**, dont la ligne actuelle est `dsh-v0.3.0-rc.1`.

## Famille de plugins PerryLink DSH

Ce projet fait partie des **88 entrées activement maintenues** pour DeepSeek Harness par [PerryLink](https://github.com/PerryLink) (87 plugins + la ligne infra du kit). Le registre familial compte **99** entrées au total — **8 gelées**, **3 retirées** — et reste replié ci-dessous afin que chaque README garde un premier écran concis. Dépliez-le pour voir chaque ligne et la raison dans la colonne Statut.

<details>
<summary>Afficher les 99 plugins</summary>

| Plugin | Résumé | Statut |
|---|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | 水产养殖投入品记录核对（按投入品用量、休药期与起捕间隔核对记录自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | 档案归档完整性与保管期限核对（依据《档案法》及配套规定，仅提示差异，不作出定性结论） |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | Second-model auto-review on the approval chain, fail-closed by default |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | Automatic strong/cheap model-tier routing with deterministic risk guards and a `/tier` command | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | Durable background child agents with a Web UI sidebar, messaging and interrupt | 🚫 RETIRÉ — voir le README du dépôt |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | 投标文件符合性预检（按招标文件逐条核对响应情况，仅提示差异，不作出定性结论） |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | 投标人资格条件核对（按资格条件与证明材料核对逐条响应，仅提示差异，不作出定性结论） |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | Cost governance for DeepSeek Harness: budgets, carbon, and latency in one panel. | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | Read-only MCP server exposing the certification registry: grades, snapshots and five-dimension evidence | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** | 给合规/审计/质量：一条命令装齐 53 个 PerryLink 合规核查器（Check Pack），覆盖报关、招投标、EHS、医疗、法律、财务等场景。 One-command installer for the 53-checker PerryLink compliance suite. |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | Claude Code /rewind-equivalent: snapshots, session forks, one-shot restore |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | Migrate Claude Code sessions, memory, skills and CLAUDE.md into DSH | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | Cross-platform native desktop control for DeepSeek Harness — Windows first. |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** | Zero-dependency static + sandbox smoke detector for DeepSeek Harness plugins: package-structure gates (R), cordis contract scans (K), keyless-headless sandbox smoke (D), and ecosystem-listing checks (CC). |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** | Plugin-author upgrade skill for DeepSeek Harness, new-generation single package: one corridor index reads the caller peer band and routes it to the matching closed corridor card (dsh 0.1.3-alpha.1 -> 0.1.5-rc.1 and 0.1.5-rc.2 -> 0.1.6-alpha.2), with a zero-dependency seam scanner shipped as a bundle skill and an npx CLI. |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | In-app Community Bench tab for DeepSeek Harness: reads the public, task-conditioned registry and shows the same score everyone sees; no local scoring. | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | Terminal-style input history for the web composer: arrows, Ctrl+R search |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | 合同条款立场台账核对（按立场、风险等级与退让底线核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | 报关单证一致性核对（按公开的报关单填制规范核对单证间字段一致性，仅提示差异，不作出定性结论） |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | Dataset quality checks and citation cross-checks (the optional numeric bridge consumed here) |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | Prompt-injection, jailbreak, and secret-leak defense for DeepSeek Harness. | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | 滞箱费台账核对（按免箱期与费率核对超期天数与金额的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** | TickTick (Dida365) task bridge for DeepSeek Harness: a session-header task panel (list filter, quick add, complete, delete, due dates, drag reorder), eleven curated ticktick_* tools, and a plugin settings card over the official TickTick MCP endpoint. |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | Engineering-discipline guard: requirements grill, test gates, adversary review |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | Unified static-image generation routing for DeepSeek Harness. | 🧊 GELÉ — voir le README du dépôt |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | Multi-channel approval/question bridge: WeChat/Telegram/Feishu, session console | 🧊 GELÉ — voir le README du dépôt |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | 维修工单结算核对（按项目金额、配件工时合计与结算总额核对算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | Verifiable research-report engine: content-addressed evidence ledger and sealed versions |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | 审稿意见逐条回应覆盖核对（按意见与回应一一对应核对覆盖完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | 规则库文件自检核对（按条款引用纪律与效力上限核对规则库自身合规，仅提示差异，不作出定性结论） |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | 安全技术交底记录要素齐备性与签字闭环核对（依据公开的安全生产法规与检查标准，仅提示差异，不作出定性结论） |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** | Shared zero-runtime-dependency toolkit for PerryLink DSH plugins: a pluggable Provider registry seam, fail-closed approval and adaptive session-event gates, mechanical verify scripts, shared sanitize/pricing/judge modules, and a new-plugin skeleton. |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | Multi-dimensional quality scoring for DeepSeek Harness plugins. |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** | Security skill-pack provider: pre-packaged security review skills with a risk card; ships both host and client faces. |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | Pin sessions in the Web sidebar with durable ordering | 🚫 RETIRÉ — voir le README du dépôt |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | Cross-device session sync for DeepSeek Harness — a dedicated git mirror of your session store. |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | 监理日志跨日连续性与旁站覆盖提示（依据 GB/T 50319-2013 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | 三重一大决策台账核对（按前置研究、会议审议与决议记录核对程序留痕，仅提示差异，不作出定性结论） |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | 土壤与地下水监测台账核对（按点位、监测项目、限值与超标判定核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | 作业规程与 FMEA／控制计划一致性核对（按编号与版本核对三份文件是否同步，仅提示差异，不作出定性结论） |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | 控制图常数与过程能力指数核对（按 GB/T 4091 的常规控制图常数表核对控制限与 Cp/Cpk 的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | Voice-first session loop for DeepSeek Harness: talk to it, hear it answer. |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | Cross-session team rooms: shared message bus, task board and timeline | 🚫 RETIRÉ — voir le README du dépôt |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | 招标文件条款摘录核对（按出处与原文逐字核对摘录完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | 评标因素评分矩阵核对（按分值上限与合计核对矩阵自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | Isolated install-and-smoke test drives for DeepSeek Harness plugins. |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | 质保期与索赔金额核对（按质保期月数与里程、索赔金额算式核对自洽，仅提示差异，不作出定性结论） |  |

</details>



## Licence

MIT. Voir [LICENSE](./LICENSE).


## Données HCB

[HCB](https://github.com/PerryLink/dsh-hcb) 0.12.0 — **136 checked + 7 tested / 3 FLOW `manual` / gate 2 blocked · 31 review · 109 pilot · 1 `production-candidate`** — vérificateur **143/143 lignes sur `dsh-standards@1.7.0`** — constitue la source canonique pour la compatibilité déclarée, les pistes et les risques. Les 7 lignes testées sont `dsh-plugin-guide@0.5.9` (seul production-candidate) ainsi que `dsh-budget@0.4.26`, `dsh-defend@0.3.28`, `dsh-mask@0.2.25`, `dsh-memento@0.5.31`, `dsh-observe@0.2.28` et `dsh-test-drive@0.3.26` ; les 136 autres lignes ne sont pas testées, ce qui ne rend donc pas le registre prêt pour la production. Le registre peut lier des lignes HCB ; **la certification A–D et la porte HCB sont orthogonales**.

## Compatibilité DSH

- Adapté à **DeepSeek Harness `0.4.0-rc.1`** (cycle de vie et contrat de plugin Cordis 4.x, `engines.dsh`: `>=0.3.0-rc.4 <0.5.0-0`).

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-hero-zh-dark.webp">
  <img src="docs/assets/dsh-certification-hero-zh-light.webp" width="100%" alt="dsh-certification：五維認證註冊表 —— data/attestations.json 記錄 1 個已認證倉庫（PerryLink/dsh-auto-review，等級 A，快照 2026-12-15），涵蓋 manifest、建置衛生、供應鏈（Scorecard 5.0）、發佈完整性與安裝冒煙五個維度；check-freshness.mjs 斷言時效、dsh-cert-mcp 鏡像 sha256 與兩個 README 標記">
</picture>

# dsh-certification

[English](README.md) · [简体中文](README-zh.md) · [繁體中文](README-zh-TW.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

</div>

> **更名自 `@perrylink/dsh-plugin-certification`。** 本倉庫現為 **`dsh-certification`**；舊的帶 scope 名稱已棄用。本專案不向 npm 發佈任何內容。
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-certification?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-certification?ref=badge)

面向 DeepSeek Harness 外掛的社群認證：一份公開規範、一個機器可校驗的評分模型，以及一個帶徽章的獨立註冊表。這個專案之所以存在，是因為生態的權威清單明確聲明自己「不是外掛品質的裁判」、「收錄不等於安全審查」——這樣的檢查應當由清單之外的第三方來執行，可重現，並且不聲稱對清單擁有裁判權。

**這是一個資料倉庫，不是外掛。** 它不包含任何 Cordis 外掛，這裡沒有任何東西可以安裝，也不向 npm 發佈任何內容：`package.json` 的 `private` 為真，它存在只是為了讓生態工具能讀取中繼資料（`dsh.manifestVersion`、`engines.dsh`——與 `dsh-plugin-kit/data/peer-range.json` 記錄為規範值的同一個三子句範圍，這裡逐字引用而非重新手打）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-flow-v5-dark.svg">
  <img src="docs/assets/dsh-certification-flow-v5-light.svg" width="100%" alt="dsh-certification 結構圖：五個維度 A–E（manifest、建置衛生、供應鏈、發佈完整性、安裝冒煙）匯入 data/attestations.json；scripts/check-freshness.mjs 斷言 30 天時效、dsh-cert-mcp 鏡像 sha256 與 README 標記；scripts/badge.mjs 渲染 badges/<owner>__<repo>.svg，.github/workflows/registry.yml 每日重新渲染">
</picture>

*結構：五個維度 → data/attestations.json → check-freshness 門禁 → 徽章。圖中的標註都是真實的腳本名、路徑與 workflow 檔案，因此一張圖能服務全部語言。*

## 五個維度

![dsh-certification 真實終端執行 node scripts/check-freshness.mjs：freshness ok（最舊 generatedAt 2026-12-15，0 天，上限 30）、mirror ok（sha256 d49531c5d06c3fc7… 一致）、roster-count 98 ok、attested-count 1 ok、baseline-batch 正文 98/87/8/3/1 ok，最後 check-freshness: ok](docs/assets/dsh-certification-demo.gif)

*動圖：本倉庫門禁於 2026-12-15 的重跑，DSH_KIT_ROSTER 指向 perrylink-dsh-kit 名冊副本——真實 stdout，不連網。*

| 維度 | 證據來源 | 檢查項 |
|---|---|---|
| A. manifest 合規 | 靜態 | `dsh.bundle` manifest、LICENSE（SPDX）、keywords/topics 對齊、多語 README、engines |
| B. 建置衛生 | 靜態 | `files` 允許清單完整性、相依宣告（peer/optional）、無惡意 `postinstall` 模式、存在 lint/typecheck 門禁 |
| C. 供應鏈 | OpenSSF Scorecard | 透過官方 Scorecard API 與徽章提供的 18 項上游檢查 |
| D. 發佈完整性 | npm provenance | 可用 `npm audit signatures` 驗證的 SLSA 證明 |
| E. 安裝冒煙 | dsh-test-drive 記錄 | 在隔離的一次性 profile 中真實安裝/載入/無金鑰啟動（四種狀態：`ok` / `load-fail` / `install-fail` / `skip`） |

## 等級

- **A** —— 五項全部通過（E 必須為 `ok`），未命中任何否決項
- **B** —— E 通過，且 A/B/C/D 中至少三項通過
- **C** —— E 通過，其餘不完整
- **D** —— 任一硬門禁失敗（缺少 `dsh.bundle`、無授權條款、命中惡意模式）
- **安全否決** —— 混淆程式碼、憑證外洩或安裝期出現意外行為，立即評為 D，並公開理由
- **環境受限的 E** —— 當 E 僅因無人值守環境的門禁而收尾為 `install-fail`（例如 pnpm 的互動式 `approve-builds` 無法在沙箱中確認）時，該條目保留 **B** 級（若 A–D 通過），並記錄 `environment-blocked` 與重現命令。環境類門禁絕不記為 `D`。

## 證據紀律（承重）

每個分數都必須來自真實、可重現的執行——一次探針結果、一次 Scorecard 執行、一次 provenance 校驗，或一條 test-drive 記錄。沒有證據就是 `no-evidence`，絕不猜測。每個維度都記錄帶快照日期的稽核連結。

## 註冊表與徽章

- `data/attestations.json` —— 註冊表：每個已認證倉庫一條記錄（各維度結果 + 證據連結 + 規範版本）。**CI 按每日排程從它重新渲染徽章（`.github/workflows/registry.yml`）；註冊表條目本身由人工維護，不是 CI 輸出。**
- 徽章產物是 `badges/` 下已提交的 SVG，由 `scripts/badge.mjs` 從註冊表產生（註冊表是唯一真源；腳本絕不編造等級）。
- **可用的徽章 URL**（產物檔名使用**雙底線** `<owner>__<repo>`）：

  ```
  https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg
  ```

  可直接貼上：

  ```markdown
  [![dsh-attested](https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg)](https://github.com/PerryLink/dsh-certification#registry-and-badges)
  ```

- ⚠️ `https://perrylink.github.io/dsh-certification/badge/<owner>/<repo>.svg` 這一形式在 v0.2 之前有過文件，但**回傳 404**：本倉庫從未有過 GitHub Pages 部署（`registry.yml` 只渲染並提交 SVG）。在真正存在 Pages 部署之前，不要宣傳那個 URL；要嘛使用上面的 raw 形式，要嘛啟用 Pages 並把 `badges/<owner>__<repo>.svg` 發佈到 `badge/<owner>/<repo>.svg`。
- 等級：A / B / C / D，外加灰色 `no-data` 表示任何不在註冊表中的對象。
- 清單與市集只連結徽章——其「不背書」的立場保持不變。

## 門禁

`node scripts/check-freshness.mjs` 是本倉庫的門禁（只用 `node:` 內建模組，零相依），在每次 push、每個 pull request 以及每週執行：

- **freshness（時效）** —— 註冊表的 `generatedAt` 與每個條目的 `snapshot` 不得超過 30 天。過期的認證證據會讓建置失敗，而不是悄悄按一個月前的樣子描述某個外掛。
- **mirror（鏡像）** —— `dsh-cert-mcp` 提供的唯讀副本必須與 `data/attestations.json` 攜帶相同的註冊表內容，這樣即時 MCP URL 就永遠不會提供本倉庫已不再背書的等級。比較在 LF 正規化後的文字上進行，因為兩個倉庫是各自獨立的 clone、各有自己的 `core.autocrlf`，按原始位元組比較會報出並不存在的漂移。同級倉庫缺席時，該檢查報告 `SKIP`——明確表示「沒有比較」，絕不算通過。
- **markers（標記）** —— 上面兩個路線圖計數會對照其來源斷言，因此正文不會漂離名冊。

`DSH_CERT_MIRROR` 與 `DSH_KIT_ROSTER` 可覆寫同級路徑。`.github/workflows/checks.yml`（唯讀，`contents: read`）把 `dsh-cert-mcp` 與 `dsh-plugin-kit` 檢出到 `_siblings/`，並透過這些開關傳入，因此三條斷言在每次 push、pull request 以及每週都會執行——同樣的開關也是本地演練過期、漂移、畸形 JSON 與來源缺失等情形的方式。排程的 `registry.yml`（需要 `contents: write` 才能提交徽章）只執行 freshness 斷言，因為該作業不檢出其他內容。

## 與既有工具的關係

- `dsh-test-drive` 提供 E 維記錄（已開放的 `test_drive` 域）
- `dsh-score` 把認證記錄作為安裝證據消費
- `dsh-skill-pack-security` 提供 B 維的惡意模式篩查
- OpenSSF Scorecard 整體提供 C 維——本專案不重新造一套
- 與 `dsh-plugin-scorecard`、`dsh-plugin-audit` 等的重疊：治理討論已在 [issue #1](../../issues/1) 公開；目標是達成一個共識標準，而不是造第二十一個評分器

## 與 DSH 等級的關係

DSH 採用等級由本倉庫之外的私有專案 `dsh-standards` 定義（撰寫時仍是草案；存取權限請洽維護者）。公開的教學副本維護在 [dsh-plugin-guide/guide/standards.md](https://github.com/PerryLink/dsh-plugin-guide/blob/main/guide/standards.md)：**DSH-ENTRY**（相容基線）、**DSH-FLOW**（推薦採用）與 **DSH-BOOST**（引導實踐）。它們不是本倉庫的等級，本倉庫也不為它們做任何認證。

- **等級 vs 層級。** `A`/`B`/`C`/`D` 是對上述五項檢查的品質與證據等級；`ENTRY`/`FLOW`/`BOOST` 是採用深度。兩條軸正交——一個外掛可以評為 `A` 級，同時 `FLOW = not-run`。
- **ENTRY。** A 維（manifest）與 E 維（安裝冒煙）——外加一條明確的安全否決，它是本倉庫自身的前提條件而非 ENTRY 的要求——是 ENTRY `runtime` 的必要條件，但**並不充分**。標準裡的 G0–G5 門禁仍決定該結果，本註冊表不記錄任何門禁結果。
- **FLOW 與 BOOST。** 本倉庫沒有任何維度執行 J1–J8 旅程或度量 LEV-1..LEV-8 實踐；兩者都在 [`data/standards-crosswalk.json`](./data/standards-crosswalk.json) 中記為 `not-covered`。

完整 crosswalk —— 每個維度證明什麼、可以餵給哪道門禁、以及本倉庫不會聲稱什麼 —— 在 [`STANDARDS.md`](./STANDARDS.md)。

## 路線圖

1. 發佈規範 v1（本文件）
2. 註冊表 + 徽章 CI
> **2026-12-29 更新：** 名冊現在從 `dsh-plugin-kit/data/repos.json` 衍生 **98** 個非 infra 倉庫——**87 active / 8 frozen / 3 retired**——（該檔案含 99 條，包括 kit 的 infra 行）。下面的數字已按該來源更新。

3. 認證 PerryLink 外掛家族作為首個基線批次：家族名冊中有 **98** 個外掛倉庫——**87** 個積極維護、**8** 個凍結、**3** 個退役，即所有 `role` 不是 `infra` 的條目——目前已認證 **1** 個。兩個計數都是衍生而非手寫——`scripts/check-freshness.mjs` 會對照 `dsh-plugin-kit/data/repos.json` 與本註冊表斷言它們，以及這句話中的粗體數字。 <!-- roster-count: 98 --><!-- attested-count: 1 -->
   - ⚠️ **這個 98 的範圍，以免被誤讀為家族規模** —— 權威表格在 [`perrylink-dsh-kit` 的 README「Family counts — one definition per number」](https://github.com/PerryLink/dsh-kit#family-counts--one-definition-per-number)一節。這個數字是機器可讀的名冊檔案：那裡 99 條 = 這 98 條加上 `dsh-plugin-kit` 這條 infra 條目。它**不是** 45 行的家族表格（保留退役行、從不刪除任何一行），也**不是**安裝規格清單（排除已退役的名冊成員）。
4. 與其他頭部外掛作者試點
5. 向權威清單與市集提議展示徽章（僅連結，不背書）

**DSH 家族線：** 本倉庫屬於 **PerryLink DeepSeek Harness 外掛家族**，目前家族線為 `dsh-v0.3.0-rc.1`。

## PerryLink DSH 外掛家族

本專案是 [PerryLink](https://github.com/PerryLink) 維護的 **88 個積極維護**的 DeepSeek Harness 條目之一（87 個外掛 + kit 的 infra 行）。家族名冊共 **99** 條——**8 個凍結**、**3 個退役**——預設折疊在下方，讓每份 README 都保持簡短首屏。展開即可看到每一行，理由見「狀態」欄。

<details>
<summary>展開全部 99 個外掛</summary>

| 外掛 | 一句話簡介 | 狀態 |
|---|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | 水产养殖投入品记录核对（按投入品用量、休药期与起捕间隔核对记录自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | 档案归档完整性与保管期限核对（依据《档案法》及配套规定，仅提示差异，不作出定性结论） |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | 審批鏈上的第二模型自動審查，預設 fail-closed |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 強/廉價模型層級的自動路由，帶確定性風險守衛與 `/tier` 命令 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 持久的後台子 agent，帶 Web UI 側欄、訊息傳遞與中斷 | 🚫 已退役 — 見倉庫 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | 投标文件符合性预检（按招标文件逐条核对响应情况，仅提示差异，不作出定性结论） |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | 投标人资格条件核对（按资格条件与证明材料核对逐条响应，仅提示差异，不作出定性结论） |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | DeepSeek Harness 的成本治理：預算、碳排與延遲集於一個面板。 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 唯讀 MCP 伺服器，暴露認證註冊表：等級、快照與五維證據 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** | 一條命令裝齊 53 個 PerryLink 合規核查器（dsh-checkers 套件），並插入 53 條 Cordis 行；涵蓋報關、招投標、EHS、醫療、法律、財務等場景。 |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | 等價於 Claude Code /rewind：快照、工作階段分叉、一鍵還原 |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 把 Claude Code 的工作階段、記憶、技能與 CLAUDE.md 遷移進 DSH | 🧊 已凍結 — 見倉庫 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | 面向 DeepSeek Harness 的跨平台原生桌面控制——Windows 優先。 |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** | DeepSeek Harness 外掛零相依檢測器：套件結構靜態檢查（R）、cordis 契約掃描（K）、無金鑰無頭沙箱冒煙（D）與生態清單校驗（CC）四層。 |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** | 面向 DeepSeek Harness 外掛作者的新一代單套件升級技能：一份走廊索引讀取呼叫方 peer 區間並路由到對應已封版升級卡片（dsh 0.1.3-alpha.1 → 0.1.5-rc.1 與 0.1.5-rc.2 → 0.1.6-alpha.2），零相依接縫掃描器以 bundle 技能與 npx CLI 兩種形態提供。 |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | DSH 應用內社群基準分頁：讀取公開的、按任務條件計算的 registry，展示所有人看到的同一分數；不在本地算分。 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | Web 輸入框的終端式輸入歷史：方向鍵、Ctrl+R 搜尋 |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | 合同条款立场台账核对（按立场、风险等级与退让底线核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | 报关单证一致性核对（按公开的报关单填制规范核对单证间字段一致性，仅提示差异，不作出定性结论） |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 資料集品質檢查與引用交叉核對（此處消費的可選數值橋） |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 面向 DeepSeek Harness 的提示注入、越獄與金鑰外洩防護。 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | 滞箱费台账核对（按免箱期与费率核对超期天数与金额的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** | TickTick（滴答清單）任務橋：工作階段頂部任務面板（清單篩選、快速新增、完成、刪除、截止日期、拖曳排序）、十一個 ticktick_* 工具，以及基於官方 TickTick MCP 端點的外掛設定卡。 |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | 工程紀律守衛：需求質詢、測試門禁、對抗式評審 |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 面向 DeepSeek Harness 的統一靜態圖像生成路由。 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** | 应急演练脚本核对（按阶段、响应分级、指挥与资源要素核对脚本齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** | 环评导则适用性核对（按要素、导则名称与执行标准核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** | 应急预案要素齐备性与条款级页码定位（依据 GB/T 29639-2020 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** | 作文量表评分核对（按评分项、原文定位与分值算术核对评分自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** | 证据清单齐备性核对（按待证事实与证据要素核对清单自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** | 出口管制物项核对（按管制清单、最终用途与许可证核对台账齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** | 面向 DeepSeek Harness 的唯讀效能診斷。 |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** | FMEA 分析表要素齐备性与风险顺序数一致性核对（按公开的 FMEA 方法标准核对表内自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** | 预测准确率考核核对（按准确率、门槛与考核单价核对考核费用的算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** | 面向中國公募基金的確定性研究報告 |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** | GitHub 整合：PR/issue/倉庫/檔案工具、評審與 CI 檢查，每次寫入都需人工審批，token 從不進日誌。 |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** | 公文流转与办理时限核对（按公开的公文处理规范核对环节完整性与时限，仅提示差异，不作出定性结论） |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** | 公文格式要素核对（按公开的党政机关公文格式标准核对版头与主体要素，仅提示差异，不作出定性结论） |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** | 劳动保护与安全防护用品配置表核对（按公开的配备标准核对品名规格与配置数量，仅提示差异，不作出定性结论） |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** | 危险化学品临界量与重大危险源辨识核对（按储存量与临界量核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** | HAZOP 分析表要素齐备性与偏差推导一致性核对（依据公开的危险与可操作性分析标准，仅提示差异，不作出定性结论） |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** | 安全隐患台账→《工贸企业重大事故隐患判定标准》（应急管理部令第10号）条款映射提示（仅提示差异，不作出定性结论） |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** | 商品归类层级一致性核对（按章、品目、子目与商品编号的层级关系核对自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** | ICD 合并编码与星剑号配对提示（依据 GB/T 14396-2016 与公开的 ICD 使用说明，仅提示差异，不作出定性结论） |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** | 產業研究編排，透過本外掛的 `ctx.researchReport.assemble` 封存交付物 |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** | 法条引用与文书要素核对（按名称、条号、原文与效力状态核对引用可核验性，仅提示差异，不作出定性结论） |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** | Laya 型別化決策（`noul`/`choice`/`score`）作為一等 Cordis 服務與模型可見工具 |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** | 信用证单据条款核对（按单据种类、份数、期限与不符点核对交单自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** | 能力差距与培养计划核对（按能力等级差、培养措施与完成期限核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** | 面向 DeepSeek Harness 的本地文件知識庫。 |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** | 面向 DeepSeek Harness 的本地模型（Ollama）整合。 |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** | 基於語言伺服器的 LSP 診斷、格式化、補全、程式碼操作與重新命名 |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** | PII 遮罩中介軟體：在模型邊界匿名化，在展示層還原 |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** | 唯讀 MCP 執行時面板：/mcp 命令 + 設定分頁，顯示狀態、工具與錯誤 |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** | 病案首页形式质控与逻辑矛盾提示（依据国卫办医发〔2016〕24号等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 經審批門禁的跨工作階段記憶：ctx.memory 接縫 + SQLite + memory 工具 |  |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** | 国家自然科学基金申请书形式审查与匿名化提示（依据《国家自然科学基金条例》与申请人导入的当年指南，仅提示差异，不作出定性结论） |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** | 护理记录时限、签名与评估表完整性校验（依据《病历书写基本规范》等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** | 面向 DeepSeek Harness 的 OpenTelemetry 與 Langfuse 可觀測性匯出器。 |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** | 原产地区域价值成分核对（按 RVC 定义式与门槛核对原产地判定自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** | 在线点评回复台账核对（按回复时限、问题分类与整改状态核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** | 等價於 Claude Code outputStyles 的執行時風格切換 |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** | 试卷解析结构核对（按题型、答案、分值与 yotta 标识核对试卷结构自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** | 在 11 家廠商之間映射請求參數，並按固定、可稽核的規則修復損壞的 JSON 工具輸出；不連網、不呼叫模型、不編造資料。 |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** | Claude Code 風格的宣告式 allow/deny/ask 權限規則，帶稽核 |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** | 行政许可办理核对（按申请材料、法定时限与决定记录核对台账闭环，仅提示差异，不作出定性结论） |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** | 本地的非生成式決策層：phocinae_ask / phocinae_gate 兩個工具，外加一個失效即拒的審批閘門。 |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** | 工作階段的手機（微信橋）入站附件收件匣：列出本工作階段實際收到的附件，並按需採納到工作區。 |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** | 项目全流程文件链条核对（按环节先后与金额口径核对链条自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** | 起诉状要素齐备性核对（按诉请、事实、证据、法条四要素核对文书齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** | 政策专报要素核对（按观点、依据、出处与建议核对专报齐备，仅提示差异，不作出定性结论） |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** | 线损电量拆分与考核表核对（依据公开的线损计算口径，仅提示差异，不作出定性结论） |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** | 电力工作票要素齐备性与签发许可顺序核对（依据现行电力安全工作规程，仅提示差异，不作出定性结论） |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** | PPAP 提交要素齐备性核对（按公开的 PPAP 手册与提交等级核对要素齐备与版本填写，仅提示差异，不作出定性结论） |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** | 把 DSH 外掛開發指南做成可安裝技能：打包、契約、檢查，以及建置用的套件校驗器。 |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** | 质疑与投诉期限核对（按公开的政府采购质疑投诉规定核对期限与台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** | 铁路施工天窗台账核对（按时间窗、时长算术与命令号核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 多管道審批/提問橋：微信/Telegram/飛書，工作階段控制台 | 🧊 已凍結 — 見倉庫 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | 维修工单结算核对（按项目金额、配件工时合计与结算总额核对算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | 可驗證的研究報告引擎：內容尋址證據台帳與封存版本 |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | 审稿意见逐条回应覆盖核对（按意见与回应一一对应核对覆盖完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | 规则库文件自检核对（按条款引用纪律与效力上限核对规则库自身合规，仅提示差异，不作出定性结论） |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | 安全技术交底记录要素齐备性与签字闭环核对（依据公开的安全生产法规与检查标准，仅提示差异，不作出定性结论） |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** | PerryLink DSH 外掛共享零執行時相依工具包：可插拔 Provider 註冊表接縫、失效即拒的審批門與自適應工作階段事件門、機械校驗腳本、共享的去識別化/計價/裁決模組，以及新外掛骨架。 |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 面向 DeepSeek Harness 外掛的多維品質評分。 |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** | 安全技能包 provider：預置帶風險卡的安全評審技能，同時提供宿主側與用戶端側兩個面。 |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 在 Web 側欄釘選工作階段，並保持持久排序 | 🚫 已退役 — 見倉庫 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | 面向 DeepSeek Harness 的跨裝置工作階段同步——工作階段儲存的專用 git 鏡像。 |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | 监理日志跨日连续性与旁站覆盖提示（依据 GB/T 50319-2013 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | 三重一大决策台账核对（按前置研究、会议审议与决议记录核对程序留痕，仅提示差异，不作出定性结论） |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | 土壤与地下水监测台账核对（按点位、监测项目、限值与超标判定核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | 作业规程与 FMEA／控制计划一致性核对（按编号与版本核对三份文件是否同步，仅提示差异，不作出定性结论） |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | 控制图常数与过程能力指数核对（按 GB/T 4091 的常规控制图常数表核对控制限与 Cp/Cpk 的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | 面向 DeepSeek Harness 的語音優先工作階段迴圈：對它說話，聽它回答。 |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 跨工作階段團隊房間：共享訊息匯流排、任務板與時間線 | 🚫 已退役 — 見倉庫 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | 招标文件条款摘录核对（按出处与原文逐字核对摘录完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | 评标因素评分矩阵核对（按分值上限与合计核对矩阵自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | 面向 DeepSeek Harness 外掛的隔離安裝與冒煙試駕。 |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | 质保期与索赔金额核对（按质保期月数与里程、索赔金额算式核对自洽，仅提示差异，不作出定性结论） |  |

</details>



## 授權條款

MIT。見 [LICENSE](./LICENSE)。


## HCB 資料

[HCB](https://github.com/PerryLink/dsh-hcb) 0.12.0 —— **136 項已檢查 + 7 項已實測 / 3 條 FLOW `manual` / gate 2 受阻 · 31 條 review · 109 條 pilot · 1 條 `production-candidate`** —— 檢查器**在 `dsh-standards@1.7.0` 上 143/143 行通過** —— 是宣告式相容性 / 軌道 / 風險的權威來源。7 條已實測行是 `dsh-plugin-guide@0.5.9`（唯一的 production-candidate）加上 `dsh-budget@0.4.26`、`dsh-defend@0.3.28`、`dsh-mask@0.2.25`、`dsh-memento@0.5.31`、`dsh-observe@0.2.28`、`dsh-test-drive@0.3.26`；其餘 136 行未經實測，因此這並不使名冊達到生產就緒。註冊表可以連結 HCB 行；**認證 A–D 與 HCB gate 正交**。

## DSH 相容性

- 已適配 **DeepSeek Harness `0.4.0-rc.1`**（Cordis 4.x 生命週期與外掛契約，`engines.dsh`: `>=0.3.0-rc.4 <0.5.0-0`）。

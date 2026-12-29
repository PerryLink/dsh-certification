<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-hero-en-dark.webp">
  <img src="docs/assets/dsh-certification-hero-en-light.webp" width="100%" alt="dsh-certification：5 次元の認証レジストリ — data/attestations.json に 1 件の認証済みリポジトリ（PerryLink/dsh-auto-review、グレード A、スナップショット 2026-12-15）をマニフェスト・ビルド衛生・サプライチェーン（Scorecard 5.0）・リリース整合性・インストールスモークの各次元で記録し、check-freshness.mjs が鮮度・dsh-cert-mcp ミラーの sha256・両 README マーカーを検証">
</picture>

# dsh-certification

[English](README.md) · [简体中文](README-zh.md) · [繁體中文](README-zh-TW.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

</div>

> **`@perrylink/dsh-plugin-certification` から改名されました。** このリポジトリは現在 **`dsh-certification`** です。旧スコープ名は非推奨となり、npm には何も公開されません。
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-certification?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-certification?ref=badge)

DeepSeek Harness プラグイン向けのコミュニティ認証：公開仕様、機械検証可能なスコアリングモデル、バッジ付きの独立レジストリを提供します。エコシステムの公式一覧が「プラグイン品質の判定者ではない」「掲載はセキュリティ審査ではない」と明言しているため、一覧外の第三者が再現可能な形でチェックを実行し、一覧に対する権限を主張しない仕組みとして作られました。

**これはデータリポジトリであり、プラグインではありません。** Cordis プラグインは含まれておらず、インストール可能なものも npm 公開物もありません。`package.json` は `private` であり、エコシステムツールがメタデータ（`dsh.manifestVersion`、`engines.dsh` — `dsh-plugin-kit/data/peer-range.json` に正規値として記録されている 3 節レンジをそのまま引用）を読み取るためだけに存在します。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-certification-flow-v5-dark.svg">
  <img src="docs/assets/dsh-certification-flow-v5-light.svg" width="100%" alt="dsh-certification 構造図：5 次元 A–E（マニフェスト、ビルド衛生、サプライチェーン、リリース整合性、インストールスモーク）が data/attestations.json に入り、scripts/check-freshness.mjs が鮮度 30 日以内・dsh-cert-mcp ミラー sha256・README マーカーを検証、scripts/badge.mjs が badges/<owner>__<repo>.svg を生成し .github/workflows/registry.yml が毎日再生成">
</picture>

*構造：5 次元 → data/attestations.json → check-freshness ゲート → バッジ。図中のラベルは実際のスクリプト名・パス・ワークフロー名のため、1 枚の図で全言語に対応します。*

## 5 つの次元

![dsh-certification：node scripts/check-freshness.mjs の実端末実行結果 — freshness ok（最古の generatedAt 2026-12-15、0 日、上限 30）、mirror ok（sha256 d49531c5d06c3fc7… 一致）、roster-count 98 ok、attested-count 1 ok、baseline-batch 本文 98/87/8/3/1 ok、最後に check-freshness: ok](docs/assets/dsh-certification-demo.gif)

*アニメーション：2026-12-15 に `DSH_KIT_ROSTER` を `perrylink-dsh-kit` 名簿チェックアウトに向けて `node scripts/check-freshness.mjs` を再実行した実際の stdout（ネットワーク接続なし）。*

| 次元 | 証跡ソース | チェック内容 |
|---|---|---|
| A. マニフェスト適合 | 静的 | `dsh.bundle` マニフェスト、LICENSE（SPDX）、keywords/topics 整合、多言語 README、engines |
| B. ビルド衛生 | 静的 | `files` 許可リストの完全性、依存宣言（peer/optional）、悪意ある `postinstall` パターンなし、lint/typecheck ゲートの存在 |
| C. サプライチェーン | OpenSSF Scorecard | 公式 Scorecard API およびバッジによる上流 18 チェック |
| D. リリース整合性 | npm provenance | `npm audit signatures` で検証可能な SLSA アテステーション |
| E. インストールスモーク | dsh-test-drive 記録 | 隔離された使い捨てプロファイルでの実インストール／ロード／キーレス起動（4 状態：`ok` / `load-fail` / `install-fail` / `skip`） |

## グレード

- **A** — 5 次元すべて合格（E は `ok` 必須）、拒否条件なし
- **B** — E が合格し、A/B/C/D のうち 3 つ以上が合格
- **C** — E が合格、残りは不完全
- **D** — いずれかのハードゲートに失敗（`dsh.bundle` 欠落、ライセンスなし、悪意あるパターン検出）
- **セキュリティ拒否** — 難読化コード、認証情報の流出、インストール時の予期しない挙動は即座に D とし、理由を公開
- **環境ブロックによる E** — 無人環境の制約のみが原因で E が `install-fail` となった場合（例：サンドボックス内で pnpm の対話的 `approve-builds` を確認できない）、A–D が合格していればグレード **B** を維持し、再現コマンド付きで `environment-blocked` を記録します。環境制約が `D` になることはありません。

## 証跡の規律（中核原則）

すべてのスコアは、プローブ結果、Scorecard 実行、provenance 検証、または test-drive 記録といった実際かつ再現可能な実行から得られなければなりません。証跡がない場合は `no-evidence` とし、推測は一切行いません。各次元にはスナップショット日付付きの監査リンクを記録します。

## レジストリとバッジ

- `data/attestations.json` — レジストリ：認証済みリポジトリごとに 1 レコード（各次元の結果 + 証跡リンク + 仕様バージョン）。**CI は日次 cron（`.github/workflows/registry.yml`）でここからバッジを再生成します。レジストリのエントリ自体は人手によるキュレーションであり、CI 出力ではありません。**
- バッジ成果物は `badges/` 下にコミットされた SVG で、`scripts/badge.mjs` がレジストリから生成します（レジストリが唯一の真実源であり、スクリプトがグレードを捏造することはありません）。
- **有効なバッジ URL**（ファイル名には**二重アンダースコア** `<owner>__<repo>` を使用）：

  ```
  https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg
  ```

  貼り付け用：

  ```markdown
  [![dsh-attested](https://raw.githubusercontent.com/PerryLink/dsh-certification/main/badges/<owner>__<repo>.svg)](https://github.com/PerryLink/dsh-certification#registry-and-badges)
  ```

- ⚠️ `https://perrylink.github.io/dsh-certification/badge/<owner>/<repo>.svg` の形式は v0.2 以前で案内されていましたが **404 を返します**。このリポジトリには GitHub Pages のデプロイが存在しません（`registry.yml` は SVG の生成とコミットのみ）。実際に Pages デプロイを用意するまでこの URL は案内せず、上記の raw 形式を使うか、Pages を有効化して `badges/<owner>__<repo>.svg` を `badge/<owner>/<repo>.svg` に公開してください。
- グレード：A / B / C / D、およびレジストリ未登録向けのグレー `no-data`。
- 一覧やマーケットプレイスはバッジへリンクするのみで、「非推奨／非保証」の立場は変わりません。

## チェック

`node scripts/check-freshness.mjs` が本リポジトリのゲートです（`node:` 組み込みモジュールのみ、依存ゼロ）。すべての push、pull request、および毎週実行されます：

- **freshness** — レジストリの `generatedAt` と各エントリの `snapshot` は 30 日以内でなければなりません。古い認証証跡は、1 か月前の状態のプラグインを黙って表示する代わりにビルドを失敗させます。
- **mirror** — `dsh-cert-mcp` が配信する読み取り専用コピーは `data/attestations.json` と同一内容でなければならず、ライブ MCP URL が本リポジトリで無効になったグレードを配信することを防ぎます。別クローン間の `core.autocrlf` 差異による誤検知を避けるため LF 正規化テキストで比較します。隣接リポジトリが存在しない場合は `SKIP` を報告し、合格とはみなしません。
- **markers** — 上記のロードマップ件数 2 つを元データと突き合わせ、本文が名簿から乖離しないことを保証します。

`DSH_CERT_MIRROR` と `DSH_KIT_ROSTER` で隣接リポジトリのパスを上書きできます。`.github/workflows/checks.yml`（読み取り専用、`contents: read`）は `dsh-cert-mcp` と `dsh-plugin-kit` を `_siblings/` にチェックアウトしてこれら経由で渡すため、3 つのアサーションすべてが毎回の push・PR・週次で実行されます。ローカルでの期限切れ・ドリフト・不正 JSON・ソース欠落テストも同じ環境変数で行えます。定期実行の `registry.yml`（バッジのコミットに `contents: write` が必要）は他をチェックアウトしないため freshness のみ検証します。

## 既存ツールとの関係

- `dsh-test-drive` が次元 E の記録を提供（公開済み `test_drive` ドメイン）
- `dsh-score` が認証記録をインストール証跡として利用
- `dsh-skill-pack-security` が次元 B の悪意あるパターン検査を提供
- OpenSSF Scorecard が次元 C を丸ごと提供（本プロジェクトでは再実装しません）
- `dsh-plugin-scorecard` や `dsh-plugin-audit` などとの重複：[issue #1](../../issues/1) でガバナンス議論を公開中。21 個目のスコアラーを作ることではなく、1 つの合意標準を目指しています

## DSH レベルとの関係

DSH 採用レベルは本リポジトリ外のプライベートプロジェクト `dsh-standards` で定義されています（執筆時点でドラフト。アクセス権はメンテナーにお問い合わせください）。公開解説版は [dsh-plugin-guide/guide/standards.md](https://github.com/PerryLink/dsh-plugin-guide/blob/main/guide/standards.md) にあります：**DSH-ENTRY**（互換ベースライン）、**DSH-FLOW**（推奨採用）、**DSH-BOOST**（ガイド実践）。これらは本リポジトリのグレードではなく、本リポジトリはこれらを認証しません。

- **グレード vs レベル。** `A`/`B`/`C`/`D` は上記 5 チェックの品質・証跡グレードであり、`ENTRY`/`FLOW`/`BOOST` は採用深度です。両軸は直交しており、グレード `A` でも `FLOW = not-run` になり得ます。
- **ENTRY。** 次元 A（マニフェスト）と E（インストールスモーク）に加え、セキュリティ拒否なし（本リポジトリ独自の前提条件であり ENTRY 要件ではない）は ENTRY `runtime` の必要条件ですが**十分条件ではありません**。最終判定は標準の G0–G5 ゲートが行い、本レジストリはゲート結果を記録しません。
- **FLOW と BOOST。** 本リポジトリのどの次元も J1–J8 ジャーニーを実行せず、LEV-1..LEV-8 実践も計測しません。両者とも [`data/standards-crosswalk.json`](./data/standards-crosswalk.json) で `not-covered` として記録されています。

各次元が何を証明し、どのゲートに入力でき、本リポジトリが何を主張しないかの完全な対応表は [`STANDARDS.md`](./STANDARDS.md) にあります。

## ロードマップ

1. 仕様 v1 の公開（本ドキュメント）
2. レジストリ + バッジ CI
> **2026-12-29 更新：** 名簿は現在 `dsh-plugin-kit/data/repos.json`（kit の infra 行を含め全 99 件）から **98** 件の非 infra リポジトリ — **87 active / 8 frozen / 3 retired** — を導出しています。以下の数値はそのソースに合わせて更新済みです。

3. PerryLink プラグインファミリーを最初のベースラインバッチとして認証：ファミリー名簿に **98** 件のプラグインリポジトリ — **87** 件がアクティブ保守、**8** 件が凍結、**3** 件が退役（`role` が `infra` 以外の全エントリ）— 現時点で **1** 件認証済み。両カウントは手入力ではなく導出値であり、`scripts/check-freshness.mjs` がこれらおよびこの文中の太字の数値を `dsh-plugin-kit/data/repos.json` と本レジストリに対して検証します。 <!-- roster-count: 98 --><!-- attested-count: 1 -->
   - ⚠️ **この 98 の範囲（ファミリー総数と誤読しないために）** — 権威ある表は [`perrylink-dsh-kit` の README「Family counts — one definition per number」](https://github.com/PerryLink/dsh-kit#family-counts--one-definition-per-number) にあります。この数値は機械可読な名簿ファイル（99 件 = この 98 件 + `dsh-plugin-kit` の infra 行）に基づくものであり、45 行のファミリー表（退役行を保持）や install-spec 一覧（退役メンバーを除外）とは異なります。
4. 他の主要プラグイン作者とのパイロット
5. 公式一覧およびマーケットプレイスへのバッジ表示提案（リンクのみ、非保証）

**DSH ファミリーライン：** 本リポジトリは **PerryLink DeepSeek Harness プラグインファミリー**に属し、現在のラインは `dsh-v0.3.0-rc.1` です。

## PerryLink DSH プラグインファミリー

本プロジェクトは [PerryLink](https://github.com/PerryLink) が保守する **88 件のアクティブ保守** DeepSeek Harness エントリ（87 プラグイン + kit の infra 行）の 1 つです。ファミリー名簿は全 **99** 件（**8 件凍結**、**3 件退役**）で、各 README のファーストビューを簡潔に保つため以下に折りたたんでいます。展開すると全行と「ステータス」列の理由を確認できます。

<details>
<summary>全 99 プラグインを展開</summary>

| プラグイン | 一言概要 | ステータス |
|---|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | 水产养殖投入品记录核对（按投入品用量、休药期与起捕间隔核对记录自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | 档案归档完整性与保管期限核对（依据《档案法》及配套规定，仅提示差异，不作出定性结论） |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | Second-model auto-review on the approval chain, fail-closed by default |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | Automatic strong/cheap model-tier routing with deterministic risk guards and a `/tier` command | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | Durable background child agents with a Web UI sidebar, messaging and interrupt | 🚫 退役 — リポジトリ README を参照 |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | 投标文件符合性预检（按招标文件逐条核对响应情况，仅提示差异，不作出定性结论） |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | 投标人资格条件核对（按资格条件与证明材料核对逐条响应，仅提示差异，不作出定性结论） |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | Cost governance for DeepSeek Harness: budgets, carbon, and latency in one panel. | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | Read-only MCP server exposing the certification registry: grades, snapshots and five-dimension evidence | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** | 给合规/审计/质量：一条命令装齐 53 个 PerryLink 合规核查器（Check Pack），覆盖报关、招投标、EHS、医疗、法律、财务等场景。 One-command installer for the 53-checker PerryLink compliance suite. |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | Claude Code /rewind-equivalent: snapshots, session forks, one-shot restore |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | Migrate Claude Code sessions, memory, skills and CLAUDE.md into DSH | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | Cross-platform native desktop control for DeepSeek Harness — Windows first. |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** | Zero-dependency static + sandbox smoke detector for DeepSeek Harness plugins: package-structure gates (R), cordis contract scans (K), keyless-headless sandbox smoke (D), and ecosystem-listing checks (CC). |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** | Plugin-author upgrade skill for DeepSeek Harness, new-generation single package: one corridor index reads the caller peer band and routes it to the matching closed corridor card (dsh 0.1.3-alpha.1 -> 0.1.5-rc.1 and 0.1.5-rc.2 -> 0.1.6-alpha.2), with a zero-dependency seam scanner shipped as a bundle skill and an npx CLI. |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | In-app Community Bench tab for DeepSeek Harness: reads the public, task-conditioned registry and shows the same score everyone sees; no local scoring. | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | Terminal-style input history for the web composer: arrows, Ctrl+R search |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | 合同条款立场台账核对（按立场、风险等级与退让底线核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | 报关单证一致性核对（按公开的报关单填制规范核对单证间字段一致性，仅提示差异，不作出定性结论） |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | Dataset quality checks and citation cross-checks (the optional numeric bridge consumed here) |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | Prompt-injection, jailbreak, and secret-leak defense for DeepSeek Harness. | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | 滞箱费台账核对（按免箱期与费率核对超期天数与金额的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** | TickTick (Dida365) task bridge for DeepSeek Harness: a session-header task panel (list filter, quick add, complete, delete, due dates, drag reorder), eleven curated ticktick_* tools, and a plugin settings card over the official TickTick MCP endpoint. |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | Engineering-discipline guard: requirements grill, test gates, adversary review |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | Unified static-image generation routing for DeepSeek Harness. | 🧊 凍結 — リポジトリ README を参照 |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | Multi-channel approval/question bridge: WeChat/Telegram/Feishu, session console | 🧊 凍結 — リポジトリ README を参照 |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | 维修工单结算核对（按项目金额、配件工时合计与结算总额核对算术自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | Verifiable research-report engine: content-addressed evidence ledger and sealed versions |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | 审稿意见逐条回应覆盖核对（按意见与回应一一对应核对覆盖完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | 规则库文件自检核对（按条款引用纪律与效力上限核对规则库自身合规，仅提示差异，不作出定性结论） |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | 安全技术交底记录要素齐备性与签字闭环核对（依据公开的安全生产法规与检查标准，仅提示差异，不作出定性结论） |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** | Shared zero-runtime-dependency toolkit for PerryLink DSH plugins: a pluggable Provider registry seam, fail-closed approval and adaptive session-event gates, mechanical verify scripts, shared sanitize/pricing/judge modules, and a new-plugin skeleton. |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | Multi-dimensional quality scoring for DeepSeek Harness plugins. |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** | Security skill-pack provider: pre-packaged security review skills with a risk card; ships both host and client faces. |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | Pin sessions in the Web sidebar with durable ordering | 🚫 退役 — リポジトリ README を参照 |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | Cross-device session sync for DeepSeek Harness — a dedicated git mirror of your session store. |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | 监理日志跨日连续性与旁站覆盖提示（依据 GB/T 50319-2013 等公开文件，仅提示差异，不作出定性结论） |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | 三重一大决策台账核对（按前置研究、会议审议与决议记录核对程序留痕，仅提示差异，不作出定性结论） |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | 土壤与地下水监测台账核对（按点位、监测项目、限值与超标判定核对台账自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | 作业规程与 FMEA／控制计划一致性核对（按编号与版本核对三份文件是否同步，仅提示差异，不作出定性结论） |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | 控制图常数与过程能力指数核对（按 GB/T 4091 的常规控制图常数表核对控制限与 Cp/Cpk 的自洽性，仅提示差异，不作出定性结论） |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | Voice-first session loop for DeepSeek Harness: talk to it, hear it answer. |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | Cross-session team rooms: shared message bus, task board and timeline | 🚫 退役 — リポジトリ README を参照 |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | 招标文件条款摘录核对（按出处与原文逐字核对摘录完整性，仅提示差异，不作出定性结论） |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | 评标因素评分矩阵核对（按分值上限与合计核对矩阵自洽，仅提示差异，不作出定性结论） |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | Isolated install-and-smoke test drives for DeepSeek Harness plugins. |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | 质保期与索赔金额核对（按质保期月数与里程、索赔金额算式核对自洽，仅提示差异，不作出定性结论） |  |

</details>



## ライセンス

MIT。[LICENSE](./LICENSE) を参照してください。


## HCB データ

[HCB](https://github.com/PerryLink/dsh-hcb) 0.12.0 — **136 checked + 7 tested / 3 FLOW `manual` / gate 2 blocked · 31 review · 109 pilot · 1 `production-candidate`** — チェッカー **`dsh-standards@1.7.0` 上で 143/143 行** — は、宣言済み互換性・トラック・リスクの正規ソースです。テスト済みの 7 行は `dsh-plugin-guide@0.5.9`（唯一の production-candidate）と `dsh-budget@0.4.26`、`dsh-defend@0.3.28`、`dsh-mask@0.2.25`、`dsh-memento@0.5.31`、`dsh-observe@0.2.28`、`dsh-test-drive@0.3.26` です。残りの 136 行は未テストのため、これをもって名簿が本番対応となるわけではありません。レジストリは HCB 行にリンクできますが、**認証 A–D と HCB ゲートは直交しています**。

## DSH 互換性

- **DeepSeek Harness `0.4.0-rc.1`** に対応済み（Cordis 4.x ライフサイクルとプラグイン契約、`engines.dsh`: `>=0.3.0-rc.4 <0.5.0-0`）。

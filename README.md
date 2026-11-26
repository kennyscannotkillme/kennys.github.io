# HHH · A-share Research Workbench / A 股研究工作台

**Explore the evidence behind a strategy. / 看见策略背后的证据。**

An independent research project by **Haohan Wang**, bringing daily A-share screening, sector research and strategy evaluation into one browser-based workspace.

由 **王浩翰（Haohan Wang）** 独立推进的研究项目，将每日 A 股筛选、产业研究与策略评估放在同一个可交互的工作台中。

### [Open HHH / 打开在线演示](https://kennyscannotkillme.github.io/kennys.github.io/HHH/)

No account or installation required. Desktop and mobile supported. / 无需注册或安装，支持电脑与手机。

![HHH research dashboard / HHH 研究工作台](docs/images/hhh-preview.jpg)

*Actual dashboard capture, 20 October 2026. Historical simulated portfolio; dates and limitations are shown in the interface. / 2026 年 10 月 20 日实际页面截图；图中为历史模拟组合，页面明确显示数据日期与研究限制。*

## Start here: a 30-second tour / 30 秒开始体验

1. [Open the daily journal / 打开每日研究](https://kennyscannotkillme.github.io/kennys.github.io/HHH/#daily). Compare the T+1, T+3 and T+5 rankings, expand each to 20 stocks, and check the sources used to estimate missing adjustment factors. Earlier estimates are listed by creation time. Open the formal forecast archive for recorded outcomes. / 比较三个期限，展开各期前 20 名，并查看缺失复权因子的估算来源。过往研究估算可按生成时间回看，已核定的实际收益见正式预测档案。
2. Read the validation panel. It includes unsuccessful results and baselines, not just forecasts. / 查看验证面板，其中保留未成功的结果与基线对照。
3. Tell us what is unclear: [feedback / 提建议](https://github.com/kennyscannotkillme/kennys.github.io/issues/new?template=feedback.yml) · [report a problem / 报告问题](https://github.com/kennyscannotkillme/kennys.github.io/issues/new?template=bug_report.yml). If useful, **Star** the repository to bookmark it. / 如果有帮助，欢迎点 **Star** 收藏。

![Daily forecasts and validation / 每日预测与验证](docs/images/hhh-daily-preview.png)

*Actual interface, 20 October 2026. Research estimates; first-batch actual outcomes are pending. / 2026 年 10 月 20 日实拍；研究估计，首批实际结果尚待观察。*

## What you can explore / 可以探索什么

| Area / 模块 | What it shows / 主要内容 |
| --- | --- |
| Daily research / 每日研究 | Daily ranking across 5,382 eligible A-shares, with separate T+1, T+3 and T+5 return models, preserved forecasts and a 20-ETF journal. / 沪深北 5,382 只符合条件的 A 股，三个期限分别预测、排名并保留历史，另有 20 只 ETF 记录。 |
| Strategy comparison / 策略对比 | Simulated NAV, benchmark comparisons, drawdowns, costs and exposure, with dates and units visible. / 模拟净值、基准、回撤、成本与仓位，并显示对应日期与单位。 |
| Sector and company research / 产业与公司研究 | An interactive industry panorama and company research views. / 可交互的产业全景与公司研究视图。 |
| Quant research and evidence / 量化研究与证据 | Model and factor research, source-linked results and explicit validation limitations. / 模型与因子研究、可追溯结果及明确的验证限制。 |

## Why this project / 为什么做 HHH

Research is easier to judge when its assumptions, data dates and unsuccessful results remain visible. HHH turns a private research workflow into an inspectable public demonstration. AI tools assist development; data processing and numerical calculations are performed by code, and displayed values are checked against their source artifacts.

研究的假设、数据日期与未成功的结果都应该保留下来，方便判断。HHH 将个人研究流程整理成可以公开查看的演示。开发使用 AI 辅助工具；数据处理和数值计算由程序完成，页面展示值与源文件核对。

## Read the results correctly / 如何理解结果

- **Research snapshot, not a live trading service.** The daily journal in this release uses 20 October 2026 signals, with a scheduled 21 October entry reference. Historical strategy data ends on 10 September 2026; sector research has its own date. / **这是研究快照。** 本版每日记录使用 2026 年 10 月 20 日信号，计划入场参考日为 10 月 21 日；历史策略数据截至 9 月 10 日，产业研究另有日期。
- The three return models are **research estimates, not promised returns**. Initial validation underperformed both historical-mean and zero-return baselines, and the page shows these results. Original composite scores remain in a separate archive. / 三个期限模型提供**研究估计，不是收益承诺**；首轮验证未超过历史均值及零收益基线，页面公开显示这一结果。原综合评分保留在独立档案中。
- Forecasts are preserved before their outcomes. Actual results are appended only when observed; the first batch is still waiting for entry. / 预测先于结果保存；实际结果仅在可观察后追加，首批记录仍待入场。
- Charts show **historical simulated performance**, not personal brokerage holdings or live profit. Backtests do not establish future returns; this release does not claim a validated profitable strategy. / 图表展示**历史模拟表现**，不代表个人券商持仓或实盘盈利，也不宣称已验证的盈利策略。
- This public site contains sanitized research artifacts. Private accounts, credentials, databases and execution systems are excluded. / 公开站点仅包含整理后的研究文件，不包含私人账户、凭据、数据库或交易执行系统。

## Research status / 研究状态

The 20 October data refresh reuses the frozen V1 models. It updates observations without refitting models or rerunning prior validation. The bounded V5 feature and ranking study completed with no candidate passing its development screen. No research model has been promoted, and live ordering remains disabled.

10 月 20 日数据刷新复用冻结的 V1 模型，未重新拟合或重复旧验证。已完成的有界 V5 特征与排序研究没有候选通过开发期筛选。未晋升研究模型，自动下单仍禁用。


Completed V6: 42 new fits tested paper-informed peer/stock return features and concentration-based selection across all three horizons and both entry clocks. Both candidates passed 0/6 development groups; the public model remains unchanged. [Full results / 完整结果](docs/research/v6-20261020.md).

V6 已完成：论文特征拆分与集中度选股共42次新拟合，覆盖三个期限及两种入场时钟。两个候选均0/6组通过，线上模型与历史记录保留。

Completed V7 (21 October): 21 new fits tested eight turnover-based cost-state inputs and fixed sign-conflict selection. Both candidates passed 0/6 development groups. B2 reduced observed losses but had six dates below 20 names; full coverage/stress gates failed. Public V1 and daily forecasts remain unchanged. [Results and exact return definition / 结果与收益口径](docs/research/v7-20261021.md).

V7 已完成：成本状态特征与固定符号筛选均未通过六组验证；部分观察收益改善不构成稳定优势，线上模型与历史记录保留。

Completed V8 (21 October): 42 new fits tested phase dependence and continuous state interactions. Both candidates selected 20 names on every evaluation date, but each passed 0/6 development groups. July loss reduction did not establish stable predictive performance. Public V1 and forecasts remain unchanged. [Results / 完整结果](docs/research/v8-20261021.md).

V8 已完成：选满 20 只的覆盖缺口已解决，两个候选仍均未通过六组验证；单月改善不等于稳定盈利，线上 V1 保留。

## Repository guide / 仓库说明

```text
index.html          Existing personal homepage / 原个人主页
HHH/                HHH frontend source and published static site / 前端源码与静态站点
  components/       React interface / React 界面
  public/           Sanitized research snapshots / 公开研究快照
  github-pages/     Static entry point / 静态入口
  scripts/          Frontend build scripts / 前端构建脚本
  assets/           Published browser assets / 已发布网页资源
docs/images/        Actual interface preview / 实际界面预览
```

**Interface:** React, TypeScript, Tailwind CSS, Recharts and Vite. **Research pipeline:** Python, pandas, SQLite and Qlib; the private data and model-generation pipeline is not included in this repository.

**界面技术：** React、TypeScript、Tailwind CSS、Recharts 与 Vite。**研究流程：** Python、pandas、SQLite 与 Qlib；本仓库不包含私人数据及模型生成流程。

### Run the published snapshot / 本地查看已发布版本

```sh
git clone https://github.com/kennyscannotkillme/kennys.github.io.git
cd kennys.github.io
python -m http.server 8000
```

Open `http://localhost:8000/HHH/`. / 浏览器打开上述地址。

### Build the frontend / 构建前端

Use Node.js 22.13 or later and pnpm. / 使用 Node.js 22.13 或以上版本及 pnpm。

```sh
cd HHH
pnpm install --frozen-lockfile
node scripts/github-pages.mjs
node --test tests/github-pages.test.mjs tests/activity.test.mjs tests/research.test.mjs
```

The static export is written to `HHH/outputs/github-pages/HHH/`. Building the frontend uses the included snapshots and does not fetch fresh market data. / 静态输出位于上述目录；前端构建使用仓库快照，不会自动获取新行情。

## Feedback and support / 反馈与支持

[Ways to contribute / 参与方式](CONTRIBUTING.md) — feedback, accessibility and clearer explanations are welcome. / 欢迎反馈、可访问性改进与更清楚的解释。


Found an unclear chart, a data inconsistency or a mobile layout issue? [Open an issue](https://github.com/kennyscannotkillme/kennys.github.io/issues) with the page, displayed date and steps to reproduce. Please omit personal account details and credentials.

如果发现图表难理解、数据不一致或手机排版问题，欢迎 [提交 Issue](https://github.com/kennyscannotkillme/kennys.github.io/issues)，附上页面、显示日期和复现步骤，请勿包含私人账户信息或凭据。

**If HHH helps you think more clearly about research, a star is appreciated. / 如果 HHH 能帮助你更清楚地理解研究，欢迎点一颗 Star。**




Completed V9 (23 October): 21 native Ridge fits and 21 characteristic-cell table bundles tested historical size/BM and return salience across all three horizons and both entry clocks. D1 and D2 each passed 0/6 development groups. Full Top20 coverage was retained, but prediction and economic gates failed. Public V1 and historical forecasts remain unchanged. [Results / 完整结果](docs/research/v9-20261023.md).

V9 已完成：历史规模、估值、收益显著性及特征分组选股均已按三个期限、两种入场时钟验证。两个候选均 0/6 组通过，保留线上 V1 与全部历史记录。


### HHH research update — 8 November 2026

[V18: signed-volume response and Top20 selection](HHH/research/expected-return-v18-20261108.html) completed a fixed comparison across all eligible A-shares, T+1/T+3/T+5 and both entry delays. It was rejected for adoption: normal-entry T+1 mean cohort return after the fixed 31 bp cost was -0.2983%, versus -0.1166% for V1. The full comparisons with simple baselines and failed conditions are retained; these reused development results are not new out-of-sample evidence. Daily predictions remain V1, and historical predictions and outcomes are unchanged. Ten cached news excerpts were repaired into the offline classification flow; current company-notice acquisition remains unresolved. No profitability or model-promotion claim is made.


### HHH research update — 8 November 2026 (V19)

[V19: missingness diagnosis and winner retention](HHH/research/expected-return-v19-20261108.html) isolates the missing-response increment while keeping the saved V1 base unchanged. All eligible A-shares, T+1/T+3/T+5 and both entry delays were compared with V1 and simple baselines. Normal-entry T+1 mean cohort return after the fixed 31 bp cost was -0.2214%, versus -0.1166% for V1. V19 retained 1,052 of V1's 1,172 winning seats but still lost winner contribution; only the two T+5 groups improved versus V1. It was rejected for adoption. These 126 reused development dates are not new out-of-sample evidence. Historical forecasts and outcomes and the daily V1 model remain unchanged.

V19 已查明旧 V18 把不同来源的缺失混为一类的问题；隔离缺失加分后，T+1 仍未改善选股，完整失败结果和赢家保留比较继续公开。已取得并一次分类一份完整公告媒体转载，但这不等于取得交易所原件、修复供应商接口或完成全A覆盖；未作为预测特征。

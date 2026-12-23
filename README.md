# UI Design Skill

**从产品内容出发设计 App、工作台和看板，重点打磨构图、品牌辨识度与实际显示效果。**

A product UI design skill for Antigravity, Codex, Claude Code, Cursor, and compatible agents covering **mobile apps, mobile web, and PC SaaS/admin workbenches**: turn briefs, screenshots, and existing products into editable designs or working prototypes, with reference-aware decisions and actual-size checks.

适用于 **新 App / PC SaaS 后台设计 · 已有界面优化 · 桌面与移动报表适配 · 原型交接 · UI 评审**。

[快速开始](#快速开始) · [复制示例](examples/example-prompts.md) · [工作原理](#它改变什么) · [运行条件](#运行条件与边界)

## 快速开始

需要 Node.js 和 npm。使用 [Skills CLI](https://github.com/vercel-labs/skills) 安装，按提示选择 Agent 和安装范围：

```bash
npx skills add milesuxlab/ui-design-skill
```

也可直接克隆到对应 Agent 的全局 Skills 目录（支持 Antigravity、Codex、Claude Code 等）：

```bash
# Antigravity
git clone https://github.com/milesuxlab/ui-design-skill.git ~/.gemini/config/skills/ui-design-skill

# Codex
git clone https://github.com/milesuxlab/ui-design-skill.git ~/.codex/skills/ui-design-skill
```

安装整个目录，包括 `references/`；只复制 `SKILL.md` 会缺少按需加载的指南。已有同名目录时，请先检查原内容，避免重复安装。

然后发送一个具体任务：

```text
使用 $ui-design-skill，为一个旅行记账 App 设计首页和新增支出流程，
生成可独立打开的手机 HTML 原型，目标宽度 390px。
首页需要展示本次旅行预算、已花金额和最近支出；
新增支出后要更新首页，并支持取消返回。
沿用项目已有规范；缺失的设计选择根据用户任务补全。
完成后实际打开页面，检查布局和操作流程。
```

## 选稿和个人偏好

开放任务有关键取舍时，先用相同内容试排不同方向，实看争议区域后选稿。字体、色彩和材质细节见[视觉细节指南](references/visual-craft.md)。复刻和局部调整沿用已确定的方向。

可选的本地偏好文件位于 `~/.codex/design-preferences/ui-design-skill.md`，缺失时照常工作。按[个人偏好规则](references/case-learning.md#personal-preferences)区分长期偏好、单个项目约束和未确认的观察。个人记录随本机保存，不随此仓库分发。

## 如何判断视觉升级

先看整页能否形成明确印象，再看实际尺寸下的字体、图像、间距与细节。改版时把新旧稿放在相同内容和尺度下，逐项检查原稿哪些视觉优势被保留、哪里有可见改善、哪里可能退步。信息完整、操作可用和自动检查通过是交付基础，无法直接证明哪一稿更好看。

判断构图时，先找需要同时看到的内容，再看重复与停顿是否跟随任务变化。暂时弱化装饰，观察主体和分组能否成立，再回到完整画面检查品牌表达。从首屏读到正文，确认原先容易比较的内容没有被拆散。默认只交付选定稿。可以在[视觉选稿方法](references/design-decision.md)看具体判断，在[视觉验收](references/quality-gate.md#visual-improvement-evidence)看如何复核。

## 它改变什么

| 常见问题 | 本 Skill 的处理方法 |
|---|---|
| 所有产品都像同一套模板 | 先明确用户任务、品牌与内容关系，再选择布局和组件 |
| 有参考就照着复制 | 区分业务来源、复刻目标、局部借鉴和质量对照 |
| PC 页面变成无限卡片堆叠 | 先看要发现规律还是逐项核对，决定图形、明细与留白各自的空间 |
| 代码通过但手机上难读 | 在目标尺寸检查文字、触控、换行、滚动和实际画面 |
| 原型按钮没有真实行为 | 明确跨页状态、筛选、保存和恢复；区分模拟与真实集成 |
| 原型能展示却无法落地 | 对照目标技术栈与组件能力，说明依赖和未验证项 |

这些是工作流约束，不保证某种模型、环境或每次输出都会自动达到同一视觉水平。具体配色、字号、圆角和页面顺序属于当前项目，不是全局皮肤。

## 选择你的任务

### 从需求开始设计

```text
使用 $ui-design-skill，为预约理疗的用户设计预约首页、时段选择和预约结果。
交付可编辑设计稿。先确定主要任务和必要状态，再建立符合产品的视觉规范。
```

### 优化已有手机页面

```text
使用 $ui-design-skill，优化附件页面。保留现有品牌和业务内容，
重点解决信息层级、文字可读性与主要操作不清晰的问题。
直接修改现有项目，并验证受影响的页面和交互。
```

### 用截图重设计桌面看板

```text
使用 $ui-design-skill，按附件重设计区域经营看板，先交付静态单文件 HTML。
店长要判断哪家门店的销售缺口最大。保留门店、指标和统计范围，不加筛选或新页面。
主视口 1440×900，兼顾 1366×768。明细可向下滚动。读不清的数字请说明。
```

单页可滚动。若投屏必须一屏看完，请明确目标分辨率和必须同屏显示的内容。已有交互要求不会因为改用 HTML 而自动取消。

### 将 PC 报表适配手机

```text
使用 $ui-design-skill，将附件 PC 报表重构成 375px 手机 HTML。
保留指标含义、单位、同比口径和必要明细，按手机阅读任务重新组织。
说明目标交付平台的组件与交互限制，区分原生支持和替代方案。
无法确认的数据明确标注，不编造数值。
```

### 做独立方案，与参考比较

```text
使用 $ui-design-skill，根据业务原稿独立设计手机页面。
附件 A 是业务来源，附件 B 仅用于最终质量比较，不作为复刻目标。
根据当前产品形成布局和视觉规范，完成后说明设计依据与取舍。
```

更多示例见 [example-prompts.md](examples/example-prompts.md)。这些是调用示例，不是经过验证的成品案例。

## 输出与工作流程

支持可编辑设计稿、对话内交互预览、独立 HTML 和目标项目代码。交付遵循用户指定工具与已有工程；未指定工具的可编辑设计稿优先 Figma。原生实现沿用现有框架，浏览器预览不能代替原生运行验证。

1. 检查现有页面、内容和项目约定，确定核心任务及交付形式。
2. 为参考分配角色，仅研究尚未解决的设计问题。
3. 有实质取舍时，用相同内容和尺寸比较布局与品牌表达，默认交付一份选定稿。
4. 检验代表性页面，再扩展其余页面。
5. 对照数据和渲染效果修正问题。交互任务还要实际操作，说明验证范围。

组件、布局与交互可行性以当前项目指定的实现目标为准。

## 运行条件与边界

- 需要支持 Skills 的 Agent。文件生成需要写入权限，视觉检查需要浏览器或相应运行环境。
- Figma 编辑、原生构建、图片生成与对话内预览取决于环境提供的工具；安装 Skill 本身不会提供这些服务。
- 不强制付费参考库或图片生成。用户素材、项目资产与可用公开来源优先。
- 图标沿用项目资产或用户指定素材库；缺少匹配素材时选用同风格的成熟 SVG 图标库，并说明来源。
- 环境不足时明确未验证项，不将 HTML 的可实现性当作其他平台支持的证据。
- 普通营销海报、纯品牌官网落地页和纯后端任务不属于此 Skill 的主要范围。

## 检查 HTML 成品

以下命令在 Skill 目录内运行，输入也可以是页面 URL。使用 Node.js 和已有的 Playwright，浏览器可选配套 Chromium 或本机 Chrome。脚本先按 Node 标准路径（包括 `NODE_PATH`）查找依赖，再尝试 Codex Desktop 的本机运行时，不会自动安装。需要弹窗检测时请使用支持 `locator.filter({ visible: true })` 的版本。

### 桌面

```bash
node scripts/check-desktop.cjs /path/to/report.html --out /path/to/desktop-check --channel chrome
```

默认检查 1440×900、1366×768，输出各自的首屏 PNG 和 `report.json`。按需传入 `--viewports 1440x900,1366x768,1920x1080`。页面横向溢出会报错，正常纵向滚动允许。仅在明确要求一屏放下时追加 `--single-screen`。例如首屏应完整显示八条明细，可追加 `--rows 'tbody > tr' --expected-rows 8`。另行核对遮挡、名称和数值，行数相同不能排除重复或漏项。详见[桌面检查](references/quality-gate.md#desktop-html-checks)。

### 手机

```bash
node scripts/check-mobile.cjs /path/to/page.html --out /path/to/check-output
# 使用本机 Chrome：追加 --channel chrome
```

默认检查 320 / 375 / 390px，在最窄尺寸额外检查 130% 文字，输出顶部、整页、底部截图和 JSON。可用 `--height` 指定测试高度。

有底部导航或弹窗时，可显式指定结构。触发器须唯一，点击后应出现一个可见弹窗，允许按需挂载和隐藏模板。

```bash
node scripts/check-mobile.cjs /path/to/page.html --out /path/to/check-output \
  --bottom-nav '#bottom-nav' --last-content '#last-record' \
  --dialog-trigger '#open-details' --dialog '#details-dialog' --channel chrome
```

脚本会检查末项与底部导航（兼容 `position: fixed` 与贴底 `position: sticky`）的间距，以及弹窗边界、控件可到达性、Escape 关闭与焦点返回；`smallTargets` 会通过 `inlineLink` 区分正文行内链接与过小交互控件。未请求的检查标为 `not-requested`，不计作通过。发现溢出、运行错误或请求的检查失败时退出码为 1；执行失败为 2。缺少依赖时，可改用宿主浏览器或 DevTools 检查，并说明脚本未运行。小字、触控区域和截断候选仍需要结合上下文判断；脚本不验证审美、业务正确性或完整交互。详细参数见[手机 HTML 检查](references/mobile-html-layout.md#automated-checks)。

检查工具自身的回归测试：`node --test scripts/tests/check-mobile.test.cjs scripts/tests/check-desktop.test.cjs`，需要已有 Playwright 与 Chrome；它验证已知错误能否被发现，不是设计效果评估。

[可复现验证题](examples/evaluation-briefs.md)涵盖移动流程、桌面工作台、口径核对、静态看板和原稿信息完整性。按本次修改选择对应题目。

## 给出有效反馈

欢迎通过 [Issues](https://github.com/milesuxlab/ui-design-skill/issues) 提供问题或使用案例。请尽量包含：任务原文、Agent/模型、目标平台、输入截图、实际结果和你期望改善的位置。请先移除客户信息、凭据及不便公开的数据。

有价值的反馈不只是“好看/不好看”：例如“375px 下同比太小”“表格堆叠后无法跨行比较”“参考只用于对照却被复刻”，更容易转化为可复用改进。

## 文档导航

- [SKILL.md](SKILL.md)：入口、硬红线、任务路由与跨 Skill / 品牌资产包分工
- [视觉决策](references/visual-craft.md) · [参考研究](references/reference-research.md)
- [布局选择与动态内容](references/layout-decisions.md)：按阅读任务选结构，按需查询设计知识，检查长文字和数据变化
- [PC SaaS 与后台工作台规范](references/pc-saas-workbench.md) · [设计稿交付（Figma / Penpot）](references/design-editor-delivery.md) · [原生平台规范（iOS / Android）](references/native-platforms.md)
- [桌面看板](references/dashboard-design.md) · [桌面 HTML 检查](references/quality-gate.md#desktop-html-checks)
- [手机 HTML 检查](references/mobile-html-layout.md) · [移动报表](references/mobile-reports.md)
- [交互与状态](references/interaction-model.md) · [工程交接](references/implementation-handoff.md)
- [质量验收](references/quality-gate.md) · [案例学习边界](references/case-learning.md)

第三方参考来源仅用于研究，不打包分发第三方截图。本仓库与相关服务无官方隶属关系。工作流来源及取舍见 [implementation-handoff.md](references/implementation-handoff.md#reference-decisions-behind-this-skill)。

## License

[MIT](LICENSE)

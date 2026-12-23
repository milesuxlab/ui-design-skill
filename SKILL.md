---
name: ui-design-skill
description: 设计和优化手机 App、移动 Web、PC SaaS 后台与 Dashboard（iOS、Android、工作台、数据看板）。用于截图重设计、跨端报表适配、静态 HTML、交互原型、可编辑 Figma 稿及项目实现。按目标设备检查品牌表现、信息完整性和任务可用性。纯评审优先走评审流程，营销海报与纯指标文档另选。
---

# UI App & PC SaaS Design

Design from the decision or action the screen must support. Keep the brief, evidence, brand and output surface together. Read only guidance that affects the requested work.

## Hard Rules

1. **Deliver the requested medium**: never silently substitute a flat image for an editable/interactive page, or HTML for a native app or editable Figma file.
2. **Validate one representative screen first**: before expanding multi-screen work, render and verify the primary screen at its target viewport.
3. **Assign reference roles before borrowing**: distinguish business/content source, required reproduction, selective evidence, and quality benchmark; never copy a benchmark blindly.
4. **Preserve accepted scope and identity**: for local revisions, change only the affected region and shared dependencies; do not rebuild accepted screens or invent unrequested features.
5. **Keep project values out of global templates**: derive colors, type scales, layout order, and components from the current product and content relationships, not a default AI skin.
6. **Report honest evidence levels**: strictly separate exercised behavior, visual inspection, and unverified gaps; never claim a check passed without running it.

## Route the request and deliverable

Select the task and medium independently. A screenshot supplies evidence. It does not identify the write destination or imply an interactive prototype.

| Action | Working path |
|---|---|
| New app or substantial redesign | Core journey → resolve open design decisions → render and validate a representative screen in §4 → apply the validated system to the remaining screens |
| New or redesigned PC SaaS / admin workbench | Read [pc-saas-workbench.md](references/pc-saas-workbench.md) → inspect existing navigation IA (primary/secondary rails, topbar, role scope) and local tokens → resolve menu placement rationale, filter/table/KPI density, and action hierarchy → validate one representative desktop screen (e.g., 1440×900) in §4 before expanding |
| Desktop analytics, Dashboard or KPI report | Use [dashboard-design.md](references/dashboard-design.md) to reconcile scope and measures before layout, choose the decision metric, and verify the result. Include filters or drill-down only when in scope. |
| Local revision or polish | Find the affected element and shared dependencies → make the smallest coherent change in the existing artifact → compare the affected region at the same viewport and verify affected behavior. Preserve accepted content, visual identity, business relationships, and interactions outside the change. Start here even when design documentation is absent. |
| New mobile report or desktop-to-mobile report adaptation | Read [mobile-reports.md](references/mobile-reports.md) → identify visible metrics, calculation grain, and comparison relationships → choose the first-view decision and any drill-down → validate the representative screen in §4 and verify the displayed data independently |
| Screenshot / reference | For replication preserve specified geometry and content. For redesign inventory required content first, identify what can change and compare the result at matched scale. |
| Review only | Use review-ui-design if available for standalone reviews, respecting the requested depth. Otherwise use evidence → prioritized findings and corrections; do not implement a rebuild |
| Prototype-to-code handoff | Inspect prototype source and behavior → map to existing components/state/data → implement and verify the requested scope |
| Portfolio | Improve product logic and screen selection before presentation; do not invent research or outcomes |

| Requested output | Delivery route |
|---|---|
| Editable design document | Use the specified editor or existing document. Otherwise prefer available Figma tools, then another available editable editor |
| Static HTML / “看版式” / “不需要交互” | Deliver the requested view as directly openable HTML. Keep the agreed data and visible states. Do not invent controls, interactions, routes or extra screens. On an existing app preserve unrelated behavior. |
| Interactive preview in this conversation | Use the host’s inline preview and its sizing rules. |
| Standalone interactive prototype | Use the requested web stack or runnable HTML. Exercise the promised flows and their return paths. |
| Native or project implementation | Integrate with the existing framework and component system. A new runnable project is appropriate when requested |
| Exploration or review | Supply the requested directions, screen map, annotations, or findings; a full app is unnecessary |

“HTML 就行” chooses the medium. Preserve any agreed behavior. For a visual redesign with no interactive request, start with a static rendering. “单页” permits scrolling unless one viewport is explicitly required. A single-file brief should open without a development server or missing dependencies.

Use the user’s current destination or an existing artifact for this same product. Never reuse an unrelated design link from a prior task. For an unspecified redesign, infer an editable design or runnable preview from context. A raster mockup is appropriate for an image request or accepted exploration. If a required output is unavailable, make independent progress and explain the specific gap. Inspect uncertain writes before retrying.

Read the relevant delivery guide for [editable design](references/design-editor-delivery.md), [mobile HTML](references/mobile-html-layout.md), [native platforms](references/native-platforms.md), or [engineering handoff](references/implementation-handoff.md). For desktop HTML see the [browser checks](references/quality-gate.md#desktop-html-checks).

## Coordination with other skills and tools

- Use current project assets, components, `DESIGN.md`, tokens and accepted decisions for this product. Distinguish approved rules from experiments or examples.
- Consult [layout-decisions.md](references/layout-decisions.md) for specific layout, type or chart gaps. If still unresolved, query an installed `ui-ux-pro-max` from its actual directory for just that question. Check the result against the data relationship, brand and platform. Generate a whole system only for a new product without direction.
- Keep this workflow primary for app and SaaS screens. Use `interface-design` for outstanding desktop details or `web-design-guidelines` for a requested code audit. Optional references, asset tools and Eagle must not block delivery. Use the official Figma prerequisites appropriate to the operation before editor calls.

## 1. Model the core journey

For new functionality, fields or changed workflows, apply [product-requirements.md](references/product-requirements.md) before adding UI. Verify business need separately from data availability.

Identify the user, primary task, success moment, essential content, and platform. Map only the necessary screens, including entry, main action, result, and back/cancel behavior. Use realistic Chinese/mixed-language text and domain data. For image-led products, identify product positioning and what the imagery must communicate.

Resolve ordinary gaps with conservative, reversible defaults and record material assumptions with the artifact. Ask only when missing information would materially change the result and cannot be inferred; continue independent work. A design contract is a working decision record, not an approval gate.

Read [interaction-model.md](references/interaction-model.md) when screens share data, filters affect other views, forms save, or operations run asynchronously. Define state ownership and visible effects before implementing handlers. Include loading, empty, error, permission, offline, or destructive states only where relevant. Keep demo operations distinguishable from live integrations.

## Separate reusable method from project design

Keep brand values and layout decisions in the current project. When using references, distinguish business facts, required fidelity, selective borrowing and quality benchmarks. For independent work derive the composition from the brief. A benchmark already seen cannot support a blind comparison. Resolve ambiguity from context unless the outcome would materially change.

## 2. Inspect references that resolve the design decision

Start with the supplied screen and current product. If a decision remains open, follow [reference-research.md](references/reference-research.md). Match device, task, content density and state. Prefer a comparable workbench for desktop and a real phone flow for mobile. Inspect the relevant surface before citing it. Keep the specific lesson and its limits. No source quota, paid service or separate research document is required.

## Check implementation feasibility

Assess proposed components, layout, formatting, and interactions against the user's actual target platform. Prefer supported components where appropriate; distinguish native support, custom dependencies, workarounds, and uncertain capabilities. Verify version-sensitive claims in the platform's official documentation. Keep implementation mappings in project notes. Prototype rendering alone does not verify another platform's behavior, and a project-specific platform choice does not become a default for future tasks.

For a constrained editor or third-party BI reporting platform (e.g., PowerBI/Tableau), use [implementation-handoff.md § Platform capability contract](references/implementation-handoff.md#platform-capability-contract) before promising feasibility. Self-built PC SaaS dashboards and admin workbenches are handled directly by this skill using desktop viewport, navigation IA, and data-density principles.

## 3. Make concrete visual decisions

For new work or a substantial redesign, use [design-decision.md](references/design-decision.md) to select a composition, then apply [visual-craft.md](references/visual-craft.md). Use these prompts internally as relevant. Keep durable decisions in existing project notes or tokens. For small edits consider only what changes.

```text
Product / primary journey / platform / delivery format:
Reference roles / permitted structural borrowing:
First-view priority / distinctive product detail:
Semantic colors / text roles / spacing / component geometry:
Navigation / content structure / list-vs-card rationale:
Image and icon system / source / crop / display size:
Shared components and variants / relevant state ownership:
Applicable acceptance criteria / simulation and integration boundaries:
```

Before building, set the primary reading task, one product-specific detail, actual color roles and type sizes for labels, numbers and Chinese/Latin text. When there is a real tradeoff, compare plausible arrangements using the same content, brand constraints, viewport and implementation cost. Select the one that makes the task easiest without dropping information. Deliver one choice unless the user requests alternatives. Multiple renders or a style vote are unnecessary.

For redesigns use [the original as a baseline](references/visual-craft.md#use-the-original-as-a-visual-baseline) and [compare at the same size](references/quality-gate.md#visual-improvement-evidence). Check whether the graphic emphasis agrees with the decision. If the task is to recover revenue, ranking by shortfall and drawing bars by attainment can point to different stores.

Choose groupings from content relationships, then implement them with the project's components and tokens. Verify that each prominent treatment earns its weight. Keep project identity in typography, assets or meaningful structure. A visual resemblance does not prove use of a particular component library.

## Preserve decisions and learn from feedback

When feedback changes the composition, use [reference-research.md § Optimization decisions](references/reference-research.md#optimization-decisions) to turn it into a specific correction. Project facts and user choices outrank reference conventions. Use [visual-craft.md § Diagnose template bias and iterate](references/visual-craft.md#diagnose-template-bias-and-iterate) when the same problem persists.

When the user supplies examples, corrects a result, or asks to improve the skill, read [case-learning.md](references/case-learning.md). Accumulate evidence during real work rather than requiring a prepared case library. Distinguish accurate reconstruction, independent design judgment, and implementation quality when diagnosing failure.

## 4. Validate one screen before expanding

Name the question or action the first viewport must support. Render a representative screen with realistic content. Locate the evidence or action without relying on the design explanation. Check whether a long name, missing value or narrower container changes the reading order. If so, correct the grouping or emphasis and inspect again.

Before expanding, verify a structurally different screen when the first cannot exercise the shared system. Reuse validated components, tokens and shared state without forcing different tasks into one layout.

## 5. Produce the requested artifact

For a design or build, create and inspect the visible artifact. On a static view, keep all required content accessible without imaginary drill-down. For an interactive implementation, make enabled controls work through the real journey, including back and cancel. A state switcher or success message alone does not exercise the operation. For design documents, wire prototype connections only when requested.

- **Web:** use semantic controls, tokens, responsive layout, and reachable actions during scrolling and overlays. Apply the inline host contract or standalone HTML contract as appropriate. Avoid fake phone chrome unless requested.
- **Native:** use the project's components, navigation, assets, and supported APIs. Build in the actual runtime when available; browser rendering cannot verify native behavior. Do not deliver isolated snippets in place of requested integrated code.
- **Editable design:** use responsive layout, semantic styles/variables, reusable components and relevant variants. Keep text and controls editable. Export and inspect key frames at intended size. Absolute positioning is appropriate for deliberate artwork or overlays, not every structured row.

For campaign art, prominent merchandising images, or branded illustrations, read [raster-assets.md](references/raster-assets.md). Reuse suitable supplied/project assets first. When a prominent image needs a new medium decision, inspect relevant category examples where available. Decide subject, medium, crop, material, and detail from the product purpose; no universal illustration or photography default. Keep unavailable final assets explicitly provisional.

Choose icon use and placement from the project's design system, functional semantics, and hierarchy. Reuse suitable project assets or user-specified libraries, then a coherent established SVG library. Preserve accepted icons in existing projects. When heading icons are requested or established by the project, implement them in the delivered headings; a benchmark reference alone does not require copying that treatment. Keep sizes, spacing, weight and color consistent with the project's typography, and inspect alignment at actual display size. Preserve SVG vectors and report the actual asset source; do not substitute emoji for functional icons or claim assets were retrieved when they were not.

Keep utility icons familiar and coherent. Brand-bearing category or feature icons may use a coordinated generated raster set when that visual direction is needed; preserve established assets and system-dependent vector behavior. Define a shared visual grammar and verify the set at its actual size. Do not generate decorative assets solely to fill a standard list or settings screen. Follow the available image tool's instructions and report only verifiable tool/model claims.

## 6. Verify and deliver

Use [quality-gate.md](references/quality-gate.md) for the requested medium. Inspect the actual render and relevant [stress states](references/layout-decisions.md#动态内容与交付分层). Exercise only requested interactions. For standalone HTML use the applicable `scripts/check-desktop.cjs` or `scripts/check-mobile.cjs` with Node and Playwright. If unavailable, use the host browser and distinguish manual checks from script results. Check visible content against its source independently of layout tests.

Fix introduced major defects and repeat affected checks. If the same repair fails twice, revisit the layout or state model instead of accumulating overrides. Stop when the requested scope passes its applicable checks.

Deliver the artifact, concise verification and material gaps. Give references when they support a decision. Distinguish exercised behavior, visual inspection and unverified capabilities. When modifying this skill evaluate meaningful behavior with [evaluation-briefs.md](examples/evaluation-briefs.md). Ordinary delivery does not require that benchmark.

## Review findings

Use P0 for blocked task completion or serious misunderstanding, P1 for major usability/accessibility/platform issues, P2 for visible consistency or craft defects, and P3 for optional refinement. Each finding includes location, evidence, impact, and a concrete correction. Separate observed defects from hypotheses. Annotate when useful; do not assign unsupported numerical quality scores.

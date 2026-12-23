# PC SaaS & Admin Workbench Guide

Read this reference when designing, redesigning, or reviewing desktop PC SaaS admin panels, B2B distributor/merchant portals, operational consoles, or desktop analytics dashboards.

## 1. Navigation & Information Architecture (IA)

- **Preserve existing primary navigation first**: when extending an existing backend system, inspect its live screenshots or current menu before drawing. Keep the primary menu structure and item order consistent across sibling screens unless the brief explicitly asks for an IA overhaul.
- Group features by user task and role. A menu label from a different project is only an example. Reuse an existing page, tab or in-place state when it already serves the task. Check [requirements](product-requirements.md) before adding a new entry.
- In a dual-rail layout, align adjacent headers where they share a baseline. Follow existing navigation geometry, focus states and role visibility. A single rail or top navigation can already be sufficient.

## 2. Desktop layout and density

- Validate the primary screen at the product’s target size, or start with 1440×900 when unspecified. Check the actual content container after navigation, panels, padding, borders and scrollbars. Account for both expanded and collapsed navigation when supported.
- Choose the main region from the task. A queue needs visible status and row actions. A configuration form needs clear grouping, validation and save behavior. For analytics follow [dashboard-design.md](dashboard-design.md). Add a subtitle, filters or KPI strip only when each contributes distinct information.
- Compare usable width with column minimums, including selection and actions. Preserve identifiers, units and essential actions. For wide data, prefer deliberate table scrolling over page overflow. Pin columns only when they leave enough reading space. Test the last row and last column with long values and an open action menu.
- Keep values and units together where possible. If a value does not fit, adjust layout or use an approved compact notation with accessible exact values. Never silently clip precision.

## 3. High-Contrast Brand Color & Token Hygiene

- **Validate the actual foreground and background pair.** Compare brand accents on the intended surface in normal, selected and alert states. A bright fill with dark text may help a primary action, but repeated high-intensity fills can draw attention away from the data. Use a quieter treatment where appropriate and verify the result.
- **Semantic Chinese naming for team libraries**: when creating a new library for a Chinese team without an existing naming convention, group them by semantic Chinese paths (e.g., `品牌色/品牌主绿`, `中性色/主文字`, `状态色/警示橙底`, `标题/页面主标题`, `数据/KPI大数字`) while keeping the original English token name and hex in the `description` field for developer handoff.
- **Bind variables and styles, never raw duplicates**: set explicit variable `scopes` (`TEXT_FILL`, `FRAME_FILL`, `STROKE_COLOR`) so property pickers stay clean. Preserve existing names and bindings unless library changes are in scope.

## 4. Icons & Brand Assets

- **Official brand logo**: reuse the project's exact vector logo asset (cloned from the file or brand kit) rather than approximating it with plain text.
- **Local vector icon libraries first**: reuse the project icon family first. If missing and a local icon MCP such as **`shitu`（拾图）** is connected, pull a single consistent line-icon family (e.g., `Lucide` 16×16, `stroke-width="1.8"`) for all sidebar and utility icons. Preserve inherited colors in code. Bind editor fills to semantic variables where available.

## 5. Review-Ready Handoff Artifacts (B2B / Enterprise)

- **Keep production UI clean of spec clutter**: never place release-milestone pills (e.g., `2027.02 NI 上线范围`), parenthetical spec notes (e.g., `（平台端）`, `（二期新增）`, `（支持逐级展开）`), or long explanatory subtitles inside the actual UI frame. Move all requirement context, release timing, and business footnotes into the companion specification card so the UI frame looks like a real shipped product.
- **Side-by-side feature introduction cards**: for multi-screen B2B/SaaS requirement reviews in Figma, optionally pair each `1440×900` UI screen with a companion `420×900` specification card on its right covering:
  - Requirement IDs & module code
  - Target roles & release milestone
  - Data sources & upstream/downstream system integrations
  - Core interactions & business rules
  - Open questions / compliance or integration risks
- **Visual inspection gate**: capture and inspect rendered screenshots after composition and after any layout/navigation change—specifically checking for default opaque fills on helper auto-layout wrappers, Topbar full-width stretch, multi-line text height clipping, and rightmost table column overflow.

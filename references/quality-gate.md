# Observable Delivery Checks

Read before delivering new or changed screens. Select checks proportional to the requested artifact; do not build unrelated states merely to complete this table.

For design-only documents, inspect the specified journey, component states, and any requested prototype connections. Do not require executable saves or data processing unless an interactive implementation is in scope. Mark design inspection separately from exercised runtime behavior.

| Check | Evidence to collect |
|---|---|
| Reference evidence | Record inspected source links/paths and the decisions they support; search summaries do not qualify. When references are unavailable, record the first draft's assumptions and the specific evidence gap while continuing authorized work |
| Primary journey | Perform the sequence from entry to meaningful result; verify back/cancel destinations |
| Enabled controls | Search changes results, save updates state, selections persist for the intended journey; no empty handlers disguised as working controls |
| Relevant async states | Distinguish loading, empty, and failure; exercise one applicable failure and recovery, preserving input |
| Content and layout | Inspect initial viewport and all scrollable content; check narrow width, long Chinese/mixed text, missing images when relevant, and text growth |
| Input and overlays | Focus fields and open/dismiss relevant sheets; required controls remain reachable; native keyboard claims require native evidence |
| Consistency | Compare key screen captures and repeated components. Verify consistent action semantics and inspect actual token usage, including chart and decorative styles |
| Reference role and scope | Check structural borrowing against the assigned reference role. Project colors, type scales and page arrangements belong to project notes; a comparison benchmark does not silently become a reproduction target |
| Actual-size readability | Inspect body data, units, legends and comparisons at the target CSS width without zoom. A no-overflow measurement is separate evidence and cannot establish readable text |
| Mobile information hierarchy | Inspect the initial viewport at the target phone width: task, active scope and primary result/action are clear; required detail has a discoverable route; identity/filter chrome and density serve the task. Validate expansion/detail routes when interactive; inspect only when static |
| Visual-plan review | Compare the final screen with the recorded color/type/layout decisions and product-specific source of identity; identify generic drift and fix the affected choices rather than changing the entire style |
| Content-led composition | For substantial visual work, check that grouping and prominence follow the actual task; repeated layouts have a reason, reference lessons appear in the result, and decorative elements do not displace useful content. Preserve familiar patterns where they work |
| Visual finish | Inspect at actual size; for substantial visual work, use grayscale/blur when useful to diagnose hierarchy. Verify first-view focus, domain credibility, imagery, icon coherence, and product-specific identity |
| Composition before components | Verify functional and visual references cover their stated decisions, a clear first-view focus and primary action exist, and grouping follows content rather than a component catalog. For generic compositions use the [diagnostic examples](visual-craft.md#diagnose-template-bias-and-iterate) and record concrete differences separately from functional results |
| Editable document health | Verify responsive layout, semantic variables/styles, reusable components, variants, layer names, and final exported frames in the selected editor |
| Accessibility | Inspect names, focus order, touch regions, contrast, non-color status cues, and reduced motion where applicable |
| Runtime | Run existing relevant build/type checks for code changes; verify assets and primary screens load |
| Linked state and data | Confirm filters, selection, totals, and dependent views share the stated scope; editing an entity updates related screens without stale copies |
| Dynamic layout | Exercise the relevant long-text, zero/missing/large-value or filter states from layout-decisions.md; inspect whether changing content intrudes into another region |
| Developer handoff, when requested | Verify entry point, real component-library usage, fixture/API boundaries, assets, and remaining host dependencies; distinguish prototype from integrated code |

## Business and desktop checks

- Can the intended role locate the primary action or answer the first-view question? Identify the visible evidence. Remove unsupported actions, decorative metrics and redundant steps introduced by the change.
- For affected fields compare the requirement with the source, unit and permission scope. Distinguish demonstrated data from verified bindings. Put open business questions outside the shipped interface.
- For desktop workbenches inspect the narrowest supported container and a representative target. Check navigation, long labels, scroll reach, sticky intersections and action menus. For linked analytics use the [dashboard checks](dashboard-design.md).
- For local edits compare the same region before and after, including neighboring controls and shared behavior. Skip unrelated workflows. A static frame can show a planned state but cannot prove runtime behavior.

## Desktop HTML checks

Use the skill directory as the working directory or call the script by absolute path. It uses an existing Node and Playwright setup. With installed Chrome:

```bash
node scripts/check-desktop.cjs /path/to/report.html --channel chrome --out /path/to/evidence
```

- Defaults are 1440×900 and 1366×768. Match the actual brief with `--viewports 1440x900,1366x768,1920x1080`. Omit the channel for Playwright Chromium.
- Long pages may scroll. Add `--single-screen` only when the whole document must fit the viewport. Inspect internal scroll regions and sticky overlays separately.
- When a specific row count must fit in the first viewport, add e.g. `--rows 'tbody > tr' --expected-rows 8`. Select actual data rows. The report distinguishes matched nodes from fully visible boxes after clipping. It cannot detect every occlusion, duplicated value or missing identity. For long, paginated, canvas or virtualized tables, verify full coverage separately.
- Read `report.json` and inspect each target PNG. Check text clipping, chart labels, focus of attention, legend meanings and missing data against the source. A loading state is not a completed data view. For async pages wait for the actual result with the browser before judging. For unavailable runtimes use host browser checks and report unverified items.

## Layout and interaction evidence

For standalone mobile HTML, execute [mobile-html-layout.md](mobile-html-layout.md). For an inline prototype, use the host's embedding rules and measure within the rendered product surface; do not impose viewport-fixed navigation or full-page height on a content-sized conversation frame. Record relevant viewport/container dimensions, actual text scale, navigation position, end-of-scroll clearance, horizontal overflow, and project-specific limits. Inspect screenshots for clipping and overlap independently of DOM overflow measurements. Save final-state evidence after corrections.

Exercise relevant dialogs with close/Escape and focus return. Check buttons and form fields in enlarged text, not only page headings. Browser focus tests do not prove real mobile keyboard avoidance; report that separately if no device or suitable emulator was used.

Select behavior checks from the actual journey: for example, search changes results, saving updates the related list, and a selected filter affects its count. Check persistence across reload only when promised, and exercise relevant validation/recovery. Use [interaction-model.md](interaction-model.md) for linked state. Check console errors and unhandled exceptions; inspect network requests if the project promises no external assets. Do not add features solely to satisfy this checklist.

After a fix, repeat affected checks; broaden only when shared components or new failures justify it. Do not use a visually similar screenshot as proof that storage, download, or validation behavior works.

## Evidence levels

- **Exercised:** actually operated in the stated browser, simulator, or device; report the result.
- **Inspected:** reviewed through screenshots, code, or computed styles; do not imply interactive validation.
- **Unverified:** could not run or lacks an appropriate environment; state only material gaps and the precise reason.

For code findings include the affected file and line or component when it helps reproduce the issue. For screenshots point to a visible region and separate observed defects from behavior that needs verification. For a prototype, explicitly identify simulated external operations rather than calling them live integrations. Local state is sufficient when it demonstrates the intended task.

## Visual improvement evidence

For substantial visual work inspect the rendered result at different scales. A single capture can support multiple views. For a local correction use just the affected area and its context.

1. **Whole composition.** View the page small enough that text becomes shapes. Trace the focal point, secondary groups, negative space and rhythm across the full scroll. If borders or decoration dominate, or equal rectangles obscure the subject, adjust the large shapes before fine styling. When repeated structures support comparison, judge their alignment and rhythm instead of demanding variety.
2. **Actual viewing size.** Return to the intended viewport without zoom. Read the primary content and follow the proposed visual path. Check image crops, font rendering, Chinese/Latin baselines, optical alignment, line and icon weights, edge spacing and contrast. For prominent variable text, try a plausible long value as well as a short one. Look for stranded characters, broken phrases and the next important item being displaced even without overflow. Rebalance line breaks, available width, type scale or nearby space while preserving hierarchy. Do not hard-code breaks for one sample. Check a chart without relying on its data labels, and a form with its longest relevant state.
3. **Against the source.** For redesigns compare the same state, scale and content. Name what improved visually and what became weaker. Check the original's most valuable visual relationship still works. If a structure has lost its focal point, identity or visual evidence, restore that strength or recompose the affected section before calling it better. With no original, compare against the intended visual direction and the actual task.

Judge the same render from the relevant perspectives. Art direction tests whether the idea survives beyond the opening. Craft checks typography and finish. Brand checks recognizability and semantic consistency. UX and product check the task against real data. Resolve disagreements by inspecting the weakest visible relationship. Do not simulate a panel vote or require separate reports.

Use a targeted check when the visual judgment is uncertain.

- **Separate styling from structure.** Mentally mute ornamental art, branding and heavy surfaces while keeping their space. Can you still locate the subject and distinguish groups by size, edges and distance? If identity depends on the artwork, check what carries through below it. For content-led imagery such as products, maps or portfolios, keep the subject and test another plausible crop or item instead. Restore the intended styling for the final judgment.
- **Read through a transition.** Compare the opening viewport with the next meaningful boundary or a representative middle section. Notice any repeated restart, accidental gap, lost context or displaced comparison. For a fixed screen trace the shift between neighboring work areas. Preserve deliberate uniformity where it helps tracking.
- **Challenge the preferred version.** Point to a visible change, its effect on the viewing path, and the strongest advantage of the alternative. A new illustration, more dramatic contrast or extra page height can mask a weaker layout. If an essential relationship deteriorates, fix that region and recheck at the same scale. No additional variant is needed when the evidence is already clear.

If the only gain is more information above the fold, fewer pixels, passing tests or different colors, the visual claim remains unproven. When a real tradeoff remains, prefer the visually stronger viable version under the brief and identify any material loss. Do not score aesthetics mechanically or claim user approval. Keep this review internal unless a comparison is requested or the tradeoff affects the user.

## Finish criteria

Fix introduced task-blocking and major defects before delivery. For an existing review-only task, report findings without silently implementing a rebuild. For a local revision, verify the modified screen and directly affected shared components, not the entire app by default.

Deliver a usable artifact/preview, included screens, and a short evidence-based verification summary. Include key screen images when the environment permits. Keep detailed evidence with the artifact only when useful; no ceremonial report is required for a small edit. If rendering cannot run, state that visual verification remains incomplete rather than inventing success.

## Skill regression scenarios

When changing this skill's behavior, use representative requests from examples/example-prompts.md. Compare actual outputs, not whether the model repeats these instructions. Useful signals include completion of the core journey, observable layout defects, unnecessary scope expansion, and accurate validation claims. Do not interpret a format validator passing as proof of design quality.

## Evidence-backed validation record

Use a compact table or equivalent structured record for the applicable checks:

| Check | Configuration | Status | Evidence |
|---|---|---|---|
| [specific invariant or behavior] | [viewport, text scale, runtime, relevant state] | [Pass / Fail / Unverified / Not applicable] | [measurement, exercised result, screenshot path, or reason] |

- **Pass:** the check was performed and the evidence supports the result; state whether exercised or inspected when the distinction matters.
- **Fail:** observed behavior violates the requirement; repair within scope and update the record after retesting.
- **Unverified:** no sufficient evidence or no suitable runtime; state the exact missing verification.
- **Not applicable:** the feature or layout is outside this artifact's scope; explain briefly instead of implementing it just for the checklist.

Measure interactive element bounds to establish touch-target dimensions. Use screenshots for clipping, hierarchy, and visual overlap; a screenshot alone cannot prove an invisible hit region's size or successful persistence. A no-overflow measurement does not establish no-clipping. Identify the final screenshot and measured clearance for fixed navigation at scroll end.

For standalone mobile HTML, `check-mobile.cjs` can check named bottom-navigation and dialog structures using the selector options in [mobile-html-layout.md](mobile-html-layout.md#automated-checks). Unrequested checks are reported as `not-requested`, not passed. Candidate clipping and small-text findings require visual review; source code or script execution alone does not establish aesthetic quality.

Keep the record proportional to the work: a small edit can have a few inline entries, while a larger prototype may retain a verification file beside its artifact. Do not mark hypothetical examples or unexecuted checks as passed. Update stale evidence after changes that affect its conclusion.

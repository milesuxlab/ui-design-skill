# Visual Decisions for Mobile and Desktop

Read for new designs or substantial visual revisions. Preserve established brand rules; these are decision aids rather than a fixed aesthetic.

Use [composition and direction](design-decision.md) for layout. Work on a real fragment with its neighbors before propagating styles. Preserve approved brand assets and distinguish a supplied example from an official standard.

## Typography in context

- **Choose by shape.** Set the real heading, running text, a dense caption and a difficult value together. Choose display type for the character of the subject and reading type for the actual size. Check the loaded face and fallback, including CJK, Latin, punctuation, minus signs and currency. Compare visible ink, baseline and line spacing before equalizing nominal sizes.
- **Set the reading order.** Use scale for distance between roles, weight for emphasis within a line, space for grouping. Try a tighter measure or different break before adding another weight. Keep phrases together and check the longest realistic heading for stranded characters or a displaced next action. Never shrink the whole screen to rescue a title.
- **Set numbers as a system.** Align comparable values by decimal or end, use tabular digits when supported. Test negative, zero, missing, long and mixed-unit values. Subordinate units without concealing scale. Keep minus signs, currency and precision attached. Recheck actual fallbacks before compensating with tracking.

## Color and material

Assign roles on the actual surfaces. A large tinted panel can overpower a saturated small mark. Start with lightness separation, then tune temperature and chroma to the product. For ramps, OKLCH can help space perceived lightness, but inspect gamut, resolved contrast and neighboring colors on target displays. Respect the project's existing color model.

| Decision | Practical check |
|---|---|
| Brand, action and status | Put a warning beside a selection and a primary action. If they compete, reduce incidental colored area and add a meaningful non-color cue. Inspect neutral, negative and inactive states. |
| Charts | Use distinct hues for categories, ordered lightness for magnitude, two directions only around a meaningful midpoint. Preserve series identities across panels. Test overlapping, missing and near-equal values with labels and markers at final size. |
| Surfaces | Match edge contrast to grouping. For inset shapes compare the inner curve with the outer radius minus the inset. Keep light direction consistent across depth, highlights and texture. Temporarily remove an effect and retain it only for legible hierarchy or deliberate material character. |
| Images and marks | Compose crop, gaze, direction and copy together. Check narrow and wide crops for clipped subjects or tangencies. Compare visible stroke weight, padding and optical centers at actual size. |

### Check readability without flattening the brand

For web UI, use the [WCAG 2.2 text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) criteria as a practical baseline: ordinary informative text 4.5:1, qualifying large text 3:1, and required visual cues for controls/states and meaningful graphics 3:1 against adjacent colors, subject to the criteria's exceptions. Do not round an insufficient ratio up. Test actual enabled/selected/pressed states against their own surface; for gradients or transparent overlays consider the least contrasting area behind the label, not a sampled average. Do not infer compliance from these few checks.

When an accent-colored surface has insufficient label contrast, first try changing just the foreground role; compare the original and correction at target size. Preserve the principal brand color, illustration, spacing and geometry if the issue is only label readability. For example, white text on #F6A623 has about 2.02:1 contrast; dark #382813 on that same fill has about 7.02:1. These are diagnostic examples, not global tokens.

## Diagnose template bias and iterate

Mentally exchange the content for another product. If a generic masthead, uniform panels, badges or decorative captions dictate the page, find the grouping or emphasis that conflicts with the actual task. Check whether repeated titles, metadata or marks provide orientation where they appear. Remove a redundant layer or change the dominant span, then inspect whether boundaries and meaning survive. Reuse familiar structures where comparison, convention or an established system benefits. Do not impose a visual blacklist or add novelty to pass this check.

## Design mobile information, not a compressed report

Choose what the first viewport helps the user understand or do, then place lower-frequency detail behind a visible expansion or detail route when that improves the task. Preserve access to all required content. A dense report can remain a report when comparison across columns is the actual job; decide from the use case rather than treating tables as either forbidden or the default.

For mobile performance, finance, or operational screens:

- Group related measures around the user's question. Show the relevant baseline and its clearly named difference when supplied data supports it.
- Use rows with a primary label/value and secondary context for scanning. Use columns when users need repeated cross-row comparison and labels remain readable at phone width.
- Give long lists a meaningful initial summary and a visible route to the rest when suitable. Choose the initial count from content and available space; three is an example, not a rule.
- Keep the active person, date, and scope clear without letting identity or filter chrome consume the first viewport. Period changes must update the whole scope consistently.
- Choose navigation and controls from the real mobile journey. Status bars, phone frames, rounded corners, and extra tabs do not establish an App experience.
- Keep factual figures intact. Where scope, currency, goals, or trends are missing, record the gap rather than inventing reassuring progress or graphs.

Completion: the initial viewport has a clear task and priority; required detail is reachable; comparable values align; long labels and enlarged text remain readable. For screenshot-only work, inspect the visible structure and state the interaction limits.

## Use the original as a visual baseline

For example, an open feel may come from an image extending beyond the text measure or a continuous axis tying several panels together. Preserve the effect when rebuilding. See [visual review](quality-gate.md#visual-improvement-evidence).

## Turn direction into tokens

Record actual values for semantic colors, a compact text hierarchy, spacing steps, and component geometry in the deliverable. Adapt values to the selected platform and content; avoid universal font sizes or radii. Typography should distinguish content roles, not merely introduce variety. Use Chinese-capable font fallbacks and inspect mixed Chinese/Latin text, numerals, punctuation, and multiline labels.

Use product-specific content, photography, diagrams, or typography to create identity. Keep familiar interactions discoverable. Choose imagery by subject, crop, and aspect ratio; generic decoration must not displace useful information. Do not substitute emoji for production controls unless that is an explicit design choice.

Treat iconography as two related layers. Utility icons need fast recognition and should come from one coherent family with comparable weight, optical size, joins, and alignment. Brand-bearing category or feature icons may be more expressive, but the set still needs a repeatable grammar: shared silhouette construction, corner style, depth/material treatment, palette logic, and consistent subject scale. Give each icon one domain cue that survives at actual size. A generic outline glyph placed in the same rounded square does not become distinctive through color alone. Selected states should change more than the container fill when necessary—such as foreground contrast, depth, or a small motif—without changing the icon's meaning.

Before accepting a prominent new icon set, compare it at actual size and use grayscale or hidden labels when useful to diagnose recognition. Each icon should remain distinguishable from its peers, the set should read as one family, and utility symbols should be familiar. Preserve approved assets. When newly authored brand-bearing category or feature icons need an illustrative identity, prefer a coordinated ImageGen raster set if generation is available; do not infer that need for every feature list. Generate from one shared art direction, then check crop, edges, object scale, and consistency. Existing vector families, explicit vector deliverables, and dynamic recoloring/system-symbol needs remain valid reasons to use vectors.

## Mobile composition and interaction affordance

Top-level tabs represent stable destinations; segmented controls switch related views inside one task. A filter sheet is useful when choices need more space, while a short common choice may stay visible. Pick from task frequency, choice count, and available width rather than copying desktop controls into a phone frame.

Give dense content a scan path: align comparable values, establish grouping, and reveal secondary actions where they are needed. Keep key actions reachable by touch; do not expose required actions only on hover, hidden swipes, or tiny chart marks. If a gesture accelerates a task, supply a discoverable alternate action where appropriate.

Use surface depth to communicate hierarchy. Glass, blur, oversized typography, and expressive illustrations are optional treatments, not indicators of current platform compliance. Check readability over the actual content and respect existing branding. Platform version alone is not a reason to redesign the app.

Treat motion as interaction feedback: relate source and destination, show a state change, and handle interruption. Prefer the existing platform/component behavior to arbitrary per-control effects. Preserve reduced-motion behavior and avoid replaying screen entrances when only a filter or counter changes.

For iteration and delivery follow [screen validation](../SKILL.md#4-validate-one-screen-before-expanding).

## Color token discipline

Follow the project's theme conventions. Centralize recurring roles such as surfaces, text, accents and states where they help consistency. Allow custom illustration, data graphics and optical adjustments when the composition benefits. Check the resolved result in supported appearances. Keep local changes local.

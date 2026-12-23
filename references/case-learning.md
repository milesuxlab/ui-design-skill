# Learn from real design work

Use when the user provides a reference as a teaching example, corrects a result, or requests skill improvement. Ordinary design tasks do not require a separate training session, a curated library, or a lesson report.

## Capture only evidence that exists

During the task, keep accepted decisions and feedback with its existing project notes so later iterations use the current baseline. Preserve links to the original brief, inspected images, and relevant before/after artifacts. Avoid duplicating image binaries in the skill when a stable Eagle item or local reference already exists.

A useful record contains:

- **Task and constraints:** user, decision, content volume, platform, locked choices, allowed changes.
- **Artifacts:** original/user-designed screen, generated output, and revision when available; label each role.
- **Feedback:** the user's actual acceptance or rejection, distinguishing it from the agent's interpretation. A later message overrides an earlier choice only for the affected scope.
- **Diagnosis:** implementation fidelity, reference fit, composition/judgment, or verification failure; mark uncertain explanations as hypotheses.
- **Correction and status:** what changed, what comparison shows, and whether the user accepted it. A corrected output without user acceptance is still unconfirmed.
- **Transfer boundary:** when the lesson applies, and when it should not be reused.

Collection membership is not approval. An agent saying “this is better” is not user acceptance. Keep favorable and unfavorable examples together when they explain the same decision.

## Personal preferences

When a visual choice is open, prefer accepted rules in the current project or workspace asset library first, then read relevant entries in an optional user-local preference file (such as `~/.codex/design-preferences/ui-design-skill.md`) if accessible in the host environment. Skip silently if absent or restricted. Use only the relevant scope; keep cross-project personal taste separate from project or brand asset libraries. Current instructions and confirmed project requirements outweigh remembered taste.

- Keep the current task's choices with that project. A question, a collection item, silence or the agent's own judgment does not establish a preference. A rejected treatment on one screen does not ban it elsewhere.
- When asked to remember or maintain preferences, keep one concise entry per decision with scope, preference, evidence from the user, and exceptions. Separate approved and rejected examples, transferable lessons and benchmarks. Omit empty categories. Replace superseded entries in the affected scope. If evidence conflicts, leave the choice open.
- Keep personal records outside the distributed skill. Do not copy private references into shared repositories, alter an asset library or publish material as a side effect. Ordinary design requests use available context without rewriting the skill. Promote a method into shared guidance only on a maintenance task with evidence it transfers.

## Practice only when it answers a question

Select the smallest useful exercise; it is not a mandatory sequence for normal delivery.

| Question | Exercise | Evidence |
|---|---|---|
| Can the implementation reproduce a decided design? | Reconstruct a supplied final screen with real content | Same-size comparison of type, wrapping, spacing, density and controls |
| Can the agent choose an appropriate composition? | Work from a brief without the withheld final design | Compare afterward with a user-selected target; do not claim a blind test if the target was visible in context |
| Does a lesson transfer? | Apply it to a different task with changed content | Inspect the intended gain and preserved task/brand constraints, not resemblance to the training case |

Separate aesthetic judgment, task usability and business fidelity from runtime checks. Shorter pages, more above-fold items, extra graphs, or fewer cards are not automatic gains. Inspect the actual first viewport, important actions, legible content, and whole-page rhythm together.

If revision repeatedly misses the same issue, pause broad restyling and diagnose that issue against the original and last accepted baseline. Explain the tradeoff and make a focused correction; avoid presenting another unsupported “improved” version. Finish the authorized deliverable or state a concrete limitation instead of turning diagnosis into an approval gate.

## State what has been verified

A valid skill file verifies packaging. A plausible design explanation verifies neither aesthetic quality nor transfer. Describe a change as a hypothesis until actual outputs support it; user acceptance remains attributed to the user. Do not promise that storing cases trains model weights or guarantees a future aesthetic result.

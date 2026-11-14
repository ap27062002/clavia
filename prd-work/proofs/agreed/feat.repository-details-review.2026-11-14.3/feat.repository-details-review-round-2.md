---
id: proof-review.feat.repository-details.round-2
kind: proof-review
slice: feat.repository-details
reviewed_by: fresh-proof-reviewer-round2-divider
round: 2
status: done
---

# Proof review: feat.repository-details, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | (a) a build with Home, End, → and ← all dead (no key ever moves the pane) except the drag and double-click still work; (b) a build that persists the live split (e.g. to localStorage or the URL) on every change and restores it on load, instead of always opening at the default split; (c) a build whose double-click resets to a fixed middle value (e.g. 50%) instead of the page's real starting split; (d) a build where the default split itself happens to sit at the 25% or 75% cap | (a) the row now chains each key off a pane value that differs from the key's own target: End is pressed while the pane sits at 25% (set by the drag to 10% just before it) and is checked to land at 75%; Home is pressed while the pane sits at 75% (set by End) and is checked to land at 25%; the 50 presses of → start at 25% (set by Home) and are checked to reach 75%; the 50 presses of ← start at 75% (set by →) and are checked to reach 25%. Every key is checked from a starting value that is not its own target, so a dead key leaves the pane at the wrong value and fails its own check. (b) between the double-click (checked back at S0) and the reload, the row now inserts "she drags the divider to a width clearly different from S0" and checks that drag lands at that different width; only then does it reload and check the pane is back at S0 and fail if it shows "the dragged-to width". The live value right before the reload is now the dragged-to width, not S0, so a build that stores the split on every change (the drag included) would store and restore the dragged-to width, not S0, and fail the "fail if ... shows the dragged-to width" clause; a build that never stores anything opens at S0 regardless of the drag just before, and passes. (c) the double-click's expected is tied to S0, read dynamically at page-open time ("the same split the page showed when it first opened, not at 25%"), not to a fixed number, so a reset-to-50% build is only indistinguishable from a correct build in the one case S0 itself is 50% — the setup does not special-case 50%, but neither does it claim this row alone must catch every fixed-reset-value build; the fail-if already names 25% explicitly and "any width other than S0" covers every other fixed value, including 50%, so this build fails too. (d) the setup pins "S0 is strictly between 25% and 75% (the run stops if it is not)", so the double-click and reload checks can never collapse onto a cap value by coincidence | no. (a) each key now must genuinely move the pane away from a distinct starting value or its own check fails. (b) the dragged-to width sits between the double-click reset and the reload, so a build that stores the split restores that width on reload and trips the row's own fail-if; a build that only resets state in memory (never persists) shows S0 regardless, which is the behaviour the rule asks for. (c) and (d) are closed by the dynamic S0 reference and the strict-between-caps precondition | pass |

## 3. Findings
None. All three round-1 findings are closed and no new blocking or non-blocking finding was found in a fresh full pass.

- **pr1.01 (Home and → checked right after a different key/drag had already left the pane at the exact value being checked) — closed.** The writer reordered the sequence so every key press starts from a value set by the *previous* step, never from a value equal to its *own* target: drag-to-10% leaves the pane at 25%, then End is checked to move it to 75%; End leaves it at 75%, then Home is checked to move it to 25%; Home leaves it at 25%, then → ×50 is checked to move it to 75%; → leaves it at 75%, then ← ×50 is checked to move it to 25%. A build with any of the four keys dead now fails that key's own check, because the pane is never already sitting at the target value when that key's check runs.
- **pr1.02 (the "not stored" reload check ran right after the double-click, whose own expected is "back to S0") — closed.** The row no longer reloads straight after the double-click. It inserts a drag to a width "clearly different from S0" between the double-click and the reload, checks that drag actually lands at that different width, and only then reloads — with the expected explicitly saying the reload must show S0 and the fail-if explicitly naming "the dragged-to width" as a forbidden result. A build that persists the split on every change (the drag included) now stores and restores the dragged-to width, not S0, and is caught; only a build that truly does not persist shows S0 on reload, matching the rule ("Not stored: the split lives on the screen only").
- **pr1.03 (nothing pinned S0 strictly between the caps) — closed.** The setup now reads: "S0 is strictly between 25% and 75% (the run stops if it is not)." This rules out the case where the default split itself sits on a cap and would make the double-click/reload checks trivially equal to 25% or 75% for an unrelated reason.

No new finding. The reordered chain was walked end to end with the rule's own words (legal-repository-document.r.the-divider-keeps-25-to-75-percent: drag or ←/→, Home/End, keep the pane between 25% and 75%, reset the split on double-click, show no tooltip; the page's "Not stored" note: "the split lives on the screen only and is not kept between visits") and every clause of the rule now has a row check that cannot be satisfied by a build which gets that clause wrong:
- the hover/no-tooltip check is first in the sequence, before any drag has touched the pane, so a build that only suppresses the tooltip after a drag would still be caught here;
- both caps (75% from the 90%-drag and the → run, 25% from the 10%-drag and the ← run) are each reached from two different directions (a drag and a key run), so a cap bug that only shows up on one input method is still caught;
- the double-click and reload checks are tied to a dynamically-read S0 rather than any fixed number, so no particular default value makes them vacuous (reinforced by the new strict-between-caps precondition);
- the "not stored" fail-if now has a concrete non-S0 value (the post-drag width) to distinguish a persisting build from a non-persisting one.

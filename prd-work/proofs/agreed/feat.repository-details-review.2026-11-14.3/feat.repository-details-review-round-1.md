---
id: proof-review.feat.repository-details.round-1
kind: proof-review
slice: feat.repository-details
reviewed_by: fresh-proof-reviewer-round1-divider
round: 1
status: done
---

# Proof review: feat.repository-details, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 2 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | (a) a build where the Home key and the → key are never wired to anything (the other keys, the drag and the double-click all work correctly); (b) a build that stores the current split (e.g. in localStorage or the URL) and restores it on load, instead of always opening at the default split | (a) the action order is: drag to 90% (→75%), drag to 10% (→25%), press Home (checked against 25%), press End (checked against 75%), press → ×50 (checked against 75%), press ← ×50 (checked against 25%), double-click (checked against S0), reload (checked against S0). Home is checked for landing at 25% right after the drag to 10% already left the pane at 25%, so a Home that does nothing still reads 25%. → is checked for staying at 75% right after End already left the pane at 75%, so a → that does nothing still reads 75%. Neither key is ever pressed from a value other than its own target, so no setup state forces either key to actually move the pane. (b) the double-click immediately before the reload is itself checked against S0 ("puts the split back to where it started"), so the in-memory state right before the reload is already S0. A build that stores the split on every change (drag, key press, double-click included) will have just stored S0 too, and will legitimately restore S0 on reload — identical to what "not stored, opens at the default" would show. No setup state ever leaves the divider at a non-default width (e.g. 25% or 75%) immediately before the reload, so nothing forces a stored build to reveal itself | yes, both wrong builds pass every assertion in the row: a build with a dead Home key and a dead → key passes because the pane already sits at 25%/75% before each of those presses runs; a build that persists the split across reloads passes because the double-click right before the reload already reset the live value to S0, the same value a non-persisting build would show anyway | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | wrong-build-passes | Home is pressed only from a state (25%, set by the drag just before it) that already equals the value the row checks Home against, and → is pressed only from a state (75%, set by End just before it) that already equals the value the row checks → against. A build that never wires up Home or → at all — only the drag, End, ← and double-click work — passes this row, because neither key is ever required to move the pane away from a value it did not start at | before the Home check, land the pane somewhere other than 25% that Home still has to leave (e.g. press ← a few times first, or drop the earlier drag-to-10% so the pane is not already at the floor), then check Home lands it at 25%. Before the → check, land the pane somewhere other than 75% (e.g. press ← a few times, or start the → run right after the drag-to-10%/Home sequence while the pane is at 25%, not right after End), then check → moves it up towards 75% and caps there | yes |
| pr1.02 | proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | wrong-build-passes | the "not stored" fail-if is checked by reloading right after a double-click, but the double-click's own expected result is that the pane is back at S0 — the same value the reload is then checked against. A build that genuinely persists the split (writes it on every change, including the double-click's reset, and restores it on load) ends up storing S0 and then reading S0 back, so it is indistinguishable from a build that never stores anything and simply opens at the default split every time | between the double-click and the reload, add a step that leaves the pane at a value other than S0 (for example, press ← or → a few times, or drag to a specific width, right after the double-click) and reload from there; then the fail-if should say the reload must show S0 and must not show the width the pane was left at just before reloading | yes |
| pr1.03 | proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | weak-expected | S0 is read dynamically ("its own starting split"), which is good, but nothing in the setup pins down that S0 is strictly between 25% and 75%. If the app's default split ever opened exactly at 25% (or 75%), the double-click check and, after fixing pr1.02, the reload check would themselves become trivial in the same way Home/→ are trivial today — "lands back at S0" would equal a boundary value the pane could already be sitting at for an unrelated reason | add a line to the setup or expected noting S0 must be strictly between 25% and 75% (e.g. "fail if: S0 itself is 25% or 75%, which would make the reset checks meaningless"), or have the prover assert this once S0 is read, before relying on it as the double-click/reload target | no |

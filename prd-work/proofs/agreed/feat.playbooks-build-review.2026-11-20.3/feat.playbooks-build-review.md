---
id: proof-review.feat.playbooks-build.round-1
kind: proof-review
slice: feat.playbooks-build
reviewed_by: fresh-proof-reviewer-pb828-1
round: 1
status: done
---

# Proof review: feat.playbooks-build, round 1

Scoped to the rows of `prd-work/slices/slice.pb828-playbook-polish` (PR #828, the opening frame).
Two fresh review passes ran against these rows before this file was written: the first found that 100 ms
polling could alias past a sub-100 ms CSS opacity fade, and that the frame's shimmer motion was never
checked; both were fixed (a computed-style assertion with no transition/animation on opacity, plus a
shimmer-motion check). A second fresh pass then found the fix still only watched the `opacity` property,
so a filter/clip-path/mask/transform reveal would have passed unnoticed; the row was widened to watch all
of those properties for any change between readings. This file reports that final, already-revised text.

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
| proof.playbook-sheet-reads-with-the-opening-frame-and-no-fade-in | a build that keeps the bare "Opening the playbook…" line with no frame behind it, read fast enough that a loose poll misses it; a build that fades the frame or the drawn sheet in with a CSS opacity transition shorter than the poll interval; a build that reveals the sheet with a clip-path/mask/transform wipe instead of an opacity change, so an opacity-only check would miss it; a build that shows a static grey block with no shimmer motion | the setup holds the clause read for a full 2 s behind screen.playbook-artifact and polls every 100 ms through the hold, so a persistent bare-line build is caught by ~20 samples; the row also reads computed opacity and the transition/animation property (now widened past opacity alone to filter, clip-path, mask-image, transform, max-height and max-width) every 10 ms for 300 ms right after release, which a sub-100 ms or sub-10 ms reveal of any of those kinds cannot pass unnoticed, because the computed style is asserted directly rather than guessed from timing alone; the shimmer-motion check compares the first and last reading of the 2 s hold, which a static grey block fails | no: the bare-line build fails the grey-frame check every reading of the hold; a CSS-opacity, filter, clip-path, mask-image or transform reveal is caught by the computed-style assertion regardless of its duration relative to the poll interval; a static block fails the shimmer-motion check | pass |

## 3. Findings
None open. The two rounds above each found a real gap (sampling aliasing past a visual-only check on round 1; an opacity-only check missing other reveal mechanisms, and no shimmer-motion check, on round 2); both were fixed in the row text before this file was written, so no finding is carried forward as open.

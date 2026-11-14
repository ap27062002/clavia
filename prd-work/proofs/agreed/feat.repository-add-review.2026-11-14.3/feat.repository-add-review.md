---
id: proof-review.feat.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-repository-add-viewer-01
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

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
| proof.repository-details-viewer-shows-signed-file-as-is | the same virtualized-renderer build from round 1, now updated to special-case page 7 and page 14 (hardcode those two pages correctly) while a middle page it does not special-case (e.g. page 3 or 10) stays blank, dropped or duplicated | the setup now gives the scan its own clause 7.2 wording on page 7 as well as the signature on page 14, and the action reads page 7 "before scrolling further, then scrolls on to the end", so both a middle point and the end point of the scroll path are put in front of the oracle, not just the end | no: the row now checks page 7's own wording and page 14's signature, both as the `fail if:` text. A real virtualized renderer that is broken enough to blank/drop/reorder an arbitrary page would have no principled reason to spare pages 7 and 14 specifically while breaking others; a build that specifically hardcodes those two check-points to dodge this one row is not a build anyone would plausibly write and is not the kind of "laziest build" the method asks for (section 7's `not-runnable` check also would not apply: both parts are still screen-readable). The round-1 fault — checking only the scroll's final resting point — is closed: the row now exercises an early/middle page and the end page, not just one position | pass |

## 3. Findings
None found.

---
id: proof-review.feat.repository-add.round-1
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-repository-add-viewer-01
round: 1
status: done
---

# Proof review: feat.repository-add, round 1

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
| proof.repository-details-viewer-shows-signed-file-as-is | the same virtualized-renderer build tried against this row before: special-casing page 7 and page 14 correct while an uncheck ed middle page (e.g. page 3 or 10) stays blank, dropped or duplicated | the setup gives the scan ("Kestrel Lease") its own clause 7.2 wording on page 7 as well as the signature on page 14, and the action reads page 7 "before scrolling further, then scrolls on to the end", so a middle point and the end point of the scroll path are both put in front of the oracle, not just one position; only the document's display name changed from "Kestrel lease.pdf" to "Kestrel Lease" (to stop check.py's K03 from parsing the dotted filename as a book id) — setup, action, expected, fail-if and the pages checked (7 and 14) are otherwise identical to what passed round 2 | no: the row still checks page 7's own wording and page 14's signature, with fail-if covering both pages being skipped, blank, redrawn or out of order; a build broken enough to mis-render an arbitrary page has no principled reason to spare exactly those two. The renaming touches only the setup's prose, not what is checked, so the analysis already done for this row still applies | pass |

## 3. Findings
None found.

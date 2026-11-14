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
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-viewer-shows-signed-file-as-is | a viewer that virtualizes rendering and only ever actually paints the page the scroll position lands on, silently leaving earlier pages blank, cut, or wrongly ordered (e.g. a page-count bug drops or duplicates a middle page of the 14-page scan); the action scrolls straight to the end, so the test never looks at any page but 14 | the setup gives a 14-page scan with the signature on page 14 and the row's one action is "scrolls to the end"; nothing in setup or action ever puts a middle page (1 through 13) in front of the oracle, so a build that renders pages 1-13 wrong (blank, reordered, or dropped) is never exercised, only whichever page the viewer resolves as "page 14" after the scroll | yes: the expected only reads page 14's state ("page 14 shows the scanned signature as the image it is") and the "nothing can be typed into" check; it never reads any earlier page, so a build with broken pages 1-13 (fully consistent with "page 14 is fine") passes every part of expected | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-details-viewer-shows-signed-file-as-is | weak-expected | the rule requires every page of the file to show exactly as it is ("every page, font, size, alignment, signature and stamp") and the row's own `fail if:` names "a page is skipped or redrawn", but the row's action only scrolls to the end and its expected only looks at page 14; a build that mis-renders an earlier page (blank, dropped, duplicated, reordered) while page 14 happens to render correctly still passes, because nothing in the row ever puts an earlier page in front of the oracle | add a `screen:` part that checks a page other than the last one too (e.g. "page 1 shows ... as the stored first page" or "page 7 is reached intact while scrolling down, before page 14"), so the "every page" and "a page is skipped or redrawn" claims are actually exercised, not just asserted in `fail if:` | yes |

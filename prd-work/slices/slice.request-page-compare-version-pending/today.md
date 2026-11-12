---
slice: slice.request-page-compare-version-pending
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-compare-version-pending
made_at: 2026-11-11T16:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a comparison kept as the next version shows a new-document row while it is made

Read on origin/main (90bb4f0b) before this PR. While `Legal Document | Compare` ran, the request page
drew one greyed pending row first in the document lists for every compare. Kept as the next version
of a document, that row looked like a new document being made. The book row described the same one
row for both ways, as the prototype draws it. The row is changed in this PR and the quotes below are
on the PR branch, where the code follows it.

## 1. The ask
> On creating a new version using compare, while the creation is in progress a preview appears in the documents list showing it as a new document rather than an upload, which is incorrect. (this preview should only appear when new document created using compare)

(prd-work/pm/request-2026-11-11-compare-version-pending-row.md, Vinay Khatri.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.compare-pending.version-adds-no-row | rule-differs | screen.request-page.compare-pending | the pending row was drawn first in the lists for every compare, so a comparison kept as the next version looked like a new document being made |

Seeds given to find_touched.py: screen.request-page.compare-pending.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.compare-pending | screens/part-4-requests.md | changes | seed and gap row; changed by this PR's book change, the code follows it | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/compareRun.ts | n/a | n/a | yes | what the page shows while a compare runs: the row's name, the card's words, and now which way it is kept |
| fe:clavia/intake/CompareWork.tsx | n/a | n/a | yes | the pending row and the pane's working card |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | runs the compare, draws the lists (Documents and Overview's Recent Documents) and each document's row |
| fe:clavia/intake/CompareDialog.tsx | n/a | n/a | yes | offers New version only within one document that is not locked or open in Word |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The pending row is drawn only for a comparison kept as a new document. | screen.request-page.compare-pending | fe:clavia/intake/compareRun.ts "export const showsPendingRow = (w: CompareWork) => !w.asVersion" | yes |
| t.02 | A comparison kept as the next version shows on its document's row: Making v<n> · redline of v<a> and v<b>, with the ring, until Compare answers or fails. | screen.request-page.compare-pending | fe:clavia/intake/compareRun.ts "`Making v${w.nextV} · redline of v${w.pair[0]} and v${w.pair[1]}`" | yes |
| t.03 | On the Overview tab that document takes the last place in Recent Documents while it runs when it is not among the three newest; rows already shown keep their place. | screen.request-page.compare-pending | fe:clavia/intake/RequestPage.tsx "const recentDocs = busyDoc && !top.includes(busyDoc) ? [...top.slice(0, 2), busyDoc] : top" | yes |
| t.04 | The pane's working card, the toast, the failure card and Try again are unchanged. | screen.request-page.compare-pending | fe:clavia/intake/RequestPage.tsx "<CompareWorkCard work={workHere.work} run={workHere.run} onRetry={workHere.retry} onClose={() => setComparing(null)} />" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored: the row is page state only | 0 |
| used-by | grep for ComparePendingRow, compareWork and docList in app/src: RequestPage.tsx only | 1 |
| history | the change writes no history row and calls no new automation | 0 |
| timer | FINISH_HOLD_MS keeps only the pane card after the answer, as before | 0 |
| shared-code | docList draws both the Documents tab and Overview's Recent Documents | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the Overview tab | docList | RequestPage.tsx | Recent Documents shows three documents, so a busy one outside them showed nowhere; fixed by t.03 | screen.request-page.compare-pending | fe:clavia/intake/RequestPage.tsx "{docList(recentDocs)}" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main every compare drew the new-document row. That is the gap row. The PR branch follows the changed row (t.01 to t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.

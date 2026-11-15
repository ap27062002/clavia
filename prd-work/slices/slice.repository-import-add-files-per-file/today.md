---
slice: slice.repository-import-add-files-per-file
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-811-audit
made_at: 2026-11-15T05:30:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: one add-files call per file (Atlas LB-811)

Read on branch fix/lb-811-repository-calls, off main (commit 24d64c47). Atlas LB-811 lists 8 UI
asks to match backend fixes that went live on QA on 14 Nov (List v12, Get v10, Update v11,
Delete v10, Download v9, Import v12; backend PR unify-apps/uacode#61393). An earlier audit of
all 8 found 7 already done, not buildable yet, or in another open PR; this slice is the one
remaining code change: ask 2, how many `add-files` calls one upload makes.

## 1. The ask
> Gap row of this slice (confirmed by hand from the Atlas ticket, not scan-gaps: LB-811 is a
> backend-contract change, not a book rule difference; the book's own rule on leaving mid-upload
> names no group size, so there is nothing for scan-gaps to find against it).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-import.add-from-device.r.leaving-while-files-are-sent | rule-differs | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | on main, files are grouped into parts of `SEND_PART` (3) before each `add-files` call; the backend now wants one `add-files` call per file, made as each file finishes uploading |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-import.add-from-device.r.leaving-while-files-are-sent | part-6-vault/legal-repository-import/add-from-device.md | reads | the rule the gap row names; it says a part is imported as soon as it is sent, but fixes no group size, so a group of 1 (one file per `add-files` call) still meets it | t.01, t.02 |

No book row is added, changed or removed by this slice (`chg.md` is empty): the rule already
allows any group size, including 1, so the fix is a code-only change to meet the backend's
contract (LB-811), not a change to what Legal Brain does on screen. The card, the batch, the
messages and the six steps are unchanged.

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repositoryImport.ts | this PR | this PR | yes | `SEND_PART`, `partsOf`, `addFilesParams`, `sendInParts`: how many files one choice's `add-files` call carries, and how later calls join the first one's batch |
| fe:clavia/repository/RepositoryUploads.tsx | this PR | this PR | yes | `choose`: splits a choice into parts with `partsOf(take)`, then calls `sendInParts` with `send` (the uploader) and `addFiles` (`calls.addFiles`) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On main, `SEND_PART` is 3: a choice of 10 files makes 4 `add-files` calls (3, 3, 3, 1 files), the first call starting the batch and the rest joining it with `batch`. | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | fe:data/repositoryImport.ts "export const SEND_PART = 3" | yes (the rule fixes no size; this is simply what the code does today) |
| t.02 | On this branch, `SEND_PART` is 1: a choice of N files makes N `add-files` calls, one per file, the first starting the batch and the rest joining it, each as soon as its own file is sent. | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | fe:data/repositoryImport.ts "export const SEND_PART = 1" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `SEND_PART` and `partsOf` touch no stored field, only the shape of the `add-files` call | 0 |
| used-by | grep in app/src for `SEND_PART`, `partsOf`, `sendInParts`, `addFilesParams`: `data/repositoryImport.ts`, its test, and `clavia/repository/RepositoryUploads.tsx` only | 0 |
| history | neither writes a history row | 0 |
| timer | unrelated to `STATUS_POLL_MS`; no new timer | 0 |
| shared-code | `partsOf` and `sendInParts` are generic (parameterised by size); no other caller passes a size, so only this one caller's group size changes | 0 |
| copy | n/a: `SEND_PART` is not in the prototype, which has no real backend | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
None. The rule names no group size, so a group of 1 is not a disagreement with the book; it is a
narrower choice within what the rule already allows.

## 7. Already true?
Answer: no, for the one thing this slice changes (how many `add-files` calls one choice makes);
yes for everything else the rule says (one batch per choice, the first call answers it, later
calls join it, files already sent go on when the person leaves mid-upload). This is a backend
contract fix (Atlas LB-811), not a feature or a rule the book had wrong.

## 8. Open points for decide-cases
None: 1 to 3 confirmed gap rows, normal severity, no open PM question, the change note (empty)
hits no door word, the change note names no field or thing, and the one automation touched
(`legal-repository-import | Import`, `add-files` op) has one caller in the inventory
(`RepositoryUploads.tsx`). size_slice.py's rules 1-7 are all met: short path.

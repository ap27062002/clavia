---
slice: slice.legal-repository-document-set-end-date
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-750
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: Legal users can change or clear a Repository document's end date

**Full line** (`size_slice.py`: 4 confirmed gap rows, over the short-path max of 3 — rule 1 of "short vs. full"). S1 only is run here (this file); S2-S5 (cases.md, hard-parts.md, decisions-review.md, tasks.md) have not run and need a person only if a one-way door turns up in them, which §8 does not expect (the one hard part, the retention-clock rework, is already `decided`).

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-document.set-end-date | missing-action | legal-repository-document.set-end-date |
| missing-screen-control:screen.repository-details.end-date | missing-screen-control | screen.repository-details.end-date |
| missing-screen-control:screen.repository-details.end-date-next-month | missing-screen-control | screen.repository-details.end-date-next-month |
| missing-screen-control:screen.repository-details.end-date-prev-month | missing-screen-control | screen.repository-details.end-date-prev-month |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-end-date | part-6-vault/legal-repository-document/set-end-date.md | changes | the gap row's action | t.01, t.02, t.03 |
| legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | part-6-vault/legal-repository-document/set-end-date.md | changes | decided via dec.2026-11-13.an-end-date-change-reworks-the-clock | t.02 |
| screen.repository-details.end-date / -next-month / -prev-month | screens/part-6-vault.md | changes | the End date control + its calendar nav | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'endDate'` |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | `useDatePicker` (line 552) wraps `DatePicker.tsx`, including its Today link; this is "Intake's own date picker" the book cites |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no End date row yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Picking a day sets `endDate` to that day; picking the same day already stored no-ops. | legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | be:...6af6f0d8f3a78544d06d12fe_8.json "if (e != null) set('endDate', e.toString())" · "if ((e == null ? '' : e.toString()) == str(d.endDate)) return out(ok: true, ...)" | yes |
| t.02 | Changing or clearing the End date always clears `autoRenewalEndedOn` when it was set — re-basing the retention clock from the new expiry rather than the old one. | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | be:...6af6f0d8f3a78544d06d12fe_8.json "// the day Renewal left Auto counted only against the old End date" · "if (day(d.autoRenewalEndedOn) != null) unset('autoRenewalEndedOn')" | yes |
| t.03 | An empty/cleared pick unsets `endDate` entirely, rather than storing a blank string. | legal-repository-document.set-end-date.r.clear-empties-the-end-date | be:...6af6f0d8f3a78544d06d12fe_8.json "if (val && e == null) return out(error: ...)" · "else unset('endDate')" | yes |
| t.04 | No UI exists: `RepositoryDocumentPage.tsx` has no End date row, and `repository.ts` has no Update hook to call `op: 'endDate'`. | screen.repository-details.end-date | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -rn "autoRenewalEndedOn" app/src backend/entities | only in this automation's own groovy (`n_plan`, both `'endDate'` and `'renewal'` cases) and the Get answer's `document` shape |
| shared-code | grep -n "useDatePicker" app/src/clavia | `intake/common.tsx:552`, used by Intake's Due date; same component is to be reused here (book: "matches Intake, in look and keys") |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| f.01 | shared-field | `legal-repository-document.set-end-date` (`endDate`) | `legal-repository-document.set-renewal` (`autoRenewalEndedOn`) | one document row | a UI that writes End date without reusing the Update automation's single call would skip the clock rework in t.02 | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | be:...6af6f0d8f3a78544d06d12fe_8.json |

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01-t.03): yes. UI (t.04): no — build the End date row with `useDatePicker`/`DatePicker.tsx` (its own Today link, per the book) and wire the Update hook.

## 8. Open points for decide-cases
(none open; the one hard part — the clock rework — is already `decided` via dec.2026-11-13.an-end-date-change-reworks-the-clock, and t.02 shows the code already matches it)

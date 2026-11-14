---
slice: slice.legal-repository-document-set-terminated
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-756
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-document-set-terminated
---

# Today: Legal users can mark a Repository document terminated, or undo it

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-document.set-terminated | missing-action | legal-repository-document.set-terminated |
| missing-screen-control:screen.repository-details.status | missing-screen-control | screen.repository-details.status |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-terminated | part-6-vault/legal-repository-document/set-terminated.md | changes | the gap row's action | t.01, t.02, t.03 |
| legal-repository-document.set-terminated.r.terminated-ends-it-that-day | part-6-vault/legal-repository-document/set-terminated.md | changes | decided | t.01 |
| legal-repository-document.set-terminated.r.undo-clears-the-date | part-6-vault/legal-repository-document/set-terminated.md | changes | decided via dec.2026-11-12.terminated-can-be-undone; status re-derives | t.02 |
| screen.repository-details.status | screens/part-6-vault.md | changes | the Status dropdown, with the retention-erase confirm when applicable | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'terminated'`; `statusOf`/`isExpired` closures |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | `StatusButton` (line 614) — "dropdown-driven status with special-case rendering", the component this row should adapt |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Marking terminated sets `terminatedOn` to today and `terminatedWhileInForce` to whether it was still in force (not already expired) at that moment — status becomes "terminated" that same day, not retroactively. | legal-repository-document.set-terminated.r.terminated-ends-it-that-day | be:...6af6f0d8f3a78544d06d12fe_8.json "if (on) { set('terminatedOn', today.toString()); set('terminatedWhileInForce', !isExpired(d, today)) }" | yes |
| t.02 | Undo (picking off "Terminated") unsets both `terminatedOn` and `terminatedWhileInForce`; `statusOf` then re-derives Active or Expired purely from `endDate`/`renewal`, with no separate "was terminated" flag left behind. | legal-repository-document.set-terminated.r.undo-clears-the-date | be:...6af6f0d8f3a78544d06d12fe_8.json "else { unset('terminatedOn'); unset('terminatedWhileInForce') }" · "def statusOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }" | yes |
| t.03 | No UI exists: no Status dropdown, no retention-erase confirm dialog wired to the `needsConfirm`/`warning` fields the Update automation already returns. | screen.repository-details.status | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "terminatedOn\|terminatedWhileInForce" /tmp/n_plan.groovy | read by `isExpired`, `statusOf`, `endDayOf` (retention clock) and `lastRenewalOn` — a Status change can move the retention clock (`endDayOf`), which is exactly why `n_plan`'s end-of-run retention-erase guard (`willBeDue`/`wasDue`) runs after every op, including `'terminated'` |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| f.01 | shared-guard | legal-repository-document.set-terminated (`terminatedOn`) | the retention-erase confirm (`needsConfirm`/`warning`) | one document row | a UI that calls a bespoke "terminate" endpoint instead of the shared Update automation would skip the erase-due confirm | legal-repository-document.set-terminated | be:...6af6f0d8f3a78544d06d12fe_8.json |

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01-t.02): yes, including the retention-erase confirm flow it shares with every other op. UI (t.03): no — adapt `StatusButton` from `intake/common.tsx`.

## 8. Open points for decide-cases
(none; q.legal-repository-document-terminated-can-be-undone is already answered)

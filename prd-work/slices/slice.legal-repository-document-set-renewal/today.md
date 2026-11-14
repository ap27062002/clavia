---
slice: slice.legal-repository-document-set-renewal
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-752
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-document-set-renewal
---

# Today: Legal users can set a Repository document's renewal to Auto or Manual

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-document.set-renewal | missing-action | legal-repository-document.set-renewal |
| missing-screen-control:screen.repository-details.renewal | missing-screen-control | screen.repository-details.renewal |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-renewal | part-6-vault/legal-repository-document/set-renewal.md | changes | the gap row's action | t.01, t.02, t.03 |
| legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | part-6-vault/legal-repository-document/set-renewal.md | changes | decided; "the status follows it" | t.02 |
| screen.repository-details.renewal | screens/part-6-vault.md | changes | the Renewal value + chevron, dropdown Auto/Manual/None | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'renewal'` |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no Renewal row yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only Auto, Manual or None are accepted; anything else is refused with "Pick Auto, Manual or None."; picking the already-stored value no-ops. | legal-repository-document.set-renewal | be:...6af6f0d8f3a78544d06d12fe_8.json "if (!RENEWAL.containsKey(val)) return out(error: 'Pick Auto, Manual or None.')" · "if (val == str(d.renewal)) return out(ok: true, ...)" | yes |
| t.02 | Switching off Auto after the End date has already passed sets `autoRenewalEndedOn` to today, which is what the document's worked-out Status (via `statusOf`) and the retention clock (via `endDayOf`) both read — "the status follows it". Switching back to Auto clears that marker. | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | be:...6af6f0d8f3a78544d06d12fe_8.json "if (str(d.renewal) == 'auto' && e != null && e.isBefore(today) && day(d.terminatedOn) == null) set('autoRenewalEndedOn', today.toString())" · "if (val == 'auto' && day(d.autoRenewalEndedOn) != null) unset('autoRenewalEndedOn')" | yes |
| t.03 | No UI exists: no Renewal row, no dropdown, no Update hook wired. | screen.repository-details.renewal | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "autoRenewalEndedOn\|renewal" /tmp/n_plan.groovy (cached read of n_plan) | shared with `'endDate'` case (LB-750/751): both cases can set or clear `autoRenewalEndedOn` |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| f.01 | shared-field | legal-repository-document.set-renewal (`renewal`, `autoRenewalEndedOn`) | legal-repository-document.set-end-date (`autoRenewalEndedOn`) | one document row | both ops read/write the same field; a UI change must not special-case one op's write of it without the other | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | be:...6af6f0d8f3a78544d06d12fe_8.json |

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01-t.02): yes. UI (t.03): no — the ticket's build.

## 8. Open points for decide-cases
(none open for this slice; LB-785 "Is every auto renewal 12 months long?" is a separate, still-open PM question on a different rule of this action, not one of this slice's held gap rows)

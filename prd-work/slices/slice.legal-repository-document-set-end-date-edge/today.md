---
slice: slice.legal-repository-document-set-end-date-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-751
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-document-set-end-date-edge
---

# Today: A changed end date counts the 7 years of keeping from the new date

Edge rules of `legal-repository-document.set-end-date`, held by this slice via `levels.slice_rows` (same automation/code read as LB-750).

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | missing-action | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock |
| missing-action:legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | missing-action | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | part-6-vault/legal-repository-document/set-end-date.md | changes | same rule as LB-750's t.02; this ticket's slice is where its own proof row lives | t.01 |
| legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | part-6-vault/legal-repository-document/set-end-date.md | changes | the Today link picks+saves today in one step, matching Intake's own DatePicker | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'endDate'`, same as LB-750 |
| fe:clavia/shared/DatePicker.tsx | n/a | n/a | yes | the shared calendar with its own Today link, used by Intake via `common.tsx`'s `useDatePicker` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | (same evidence as LB-750 t.02) Every End date change clears `autoRenewalEndedOn`, re-basing the clock from the new date. | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | be:...6af6f0d8f3a78544d06d12fe_8.json "if (day(d.autoRenewalEndedOn) != null) unset('autoRenewalEndedOn')" | yes |
| t.02 | The backend takes any ISO day string as `val` for `op: 'endDate'` and treats it the same whether it came from a picked day or a Today click; the Today-link behaviour itself is `DatePicker.tsx`'s, already built and already used by Intake via `useDatePicker` — no backend change needed, and the frontend only needs to call the same hook, not build a new one. | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | fe:clavia/shared/DatePicker.tsx · fe:clavia/intake/common.tsx:552 "export function useDatePicker(value: number \| undefined, onPick: (ms: number) => void)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| shared-code | grep -n "useDatePicker" app/src/clavia/repository | 0 — not yet wired into the Repository details page |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: yes
- Both rules are already satisfied by the existing backend logic and the existing shared `DatePicker.tsx`/`useDatePicker`; nothing here needs new backend work. Wiring `useDatePicker` into the End date row is LB-750's build, not a separate change for this edge ticket.

## 8. Open points for decide-cases
(none)

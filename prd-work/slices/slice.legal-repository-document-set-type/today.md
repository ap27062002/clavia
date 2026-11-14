---
slice: slice.legal-repository-document-set-type
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-753
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-document-set-type
---

# Today: Legal users can change a Repository document's type

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-document.set-type | missing-action | legal-repository-document.set-type |
| missing-screen-control:screen.repository-details.type | missing-screen-control | screen.repository-details.type |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-type | part-6-vault/legal-repository-document/set-type.md | changes | the gap row's action | t.01, t.02 |
| legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | part-6-vault/legal-repository-document/set-type.md | changes | closed set from kinds-legal-repository-type.md | t.01 |
| screen.repository-details.type | screens/part-6-vault.md | changes | the Type value + chevron | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'type'`; `TYPES` map |
| fe:data/repository.ts | n/a | n/a | yes | `REPOSITORY_TYPES`/`TYPE_LABEL` (8 types) already defined for the list's filters |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no Type row yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The server's closed set is exactly 8 keys (`mutual_nda`, `one_way_nda`, `msa`, `dpa`, `sow`, `order_form`, `notice_of_non_renewal`, `other`); a value outside this set is refused with "Pick one of the eight types."; picking the current value no-ops. | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | be:...6af6f0d8f3a78544d06d12fe_8.json "def TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form', notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']" · "if (!TYPES.containsKey(val)) return out(error: 'Pick one of the eight types.')" | yes |
| t.02 | No UI exists: no Type row, no dropdown, no Update hook wired; `REPOSITORY_TYPES` in `repository.ts` is the same 8-value set already used by the list's filter, so the UI side is relabelling/reusing, not inventing a new set. | screen.repository-details.type | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) · fe:data/repository.ts "REPOSITORY_TYPES" | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "REPOSITORY_TYPES\|TYPE_LABEL" app/src/data/repository.ts | the list's filter row and `RepositoryDocument.typeLabel`; both must stay the same 8 keys the backend's `TYPES` map uses |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| f.01 | shared-set | legal-repository-document.set-type (`TYPES`, backend) | feat.repository-list's type filter (`REPOSITORY_TYPES`, frontend) | the `documentType` field | a type added on one side only would desync the filter from what can be saved | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | fe:data/repository.ts · be:...6af6f0d8f3a78544d06d12fe_8.json |

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01): yes. UI (t.02): no — the ticket's build; reuse `REPOSITORY_TYPES`/`TYPE_LABEL`, don't redefine the set.

## 8. Open points for decide-cases
(none)

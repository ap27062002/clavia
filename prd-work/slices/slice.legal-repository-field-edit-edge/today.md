---
slice: slice.legal-repository-field-edit-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-746
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: A custom field save on a deleted document is refused (and the other edge rules of field edit)

**Full line** (`size_slice.py`: 4 held rows, over the short-path max of 3). Edge rules of `legal-repository-field.edit`, held by this slice via `levels.slice_rows`; same automation/code read as LB-745.

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | missing-action | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone |
| missing-action:legal-repository-field.edit.r.picking-the-same-day | missing-action | legal-repository-field.edit.r.picking-the-same-day |
| missing-action:legal-repository-field.edit.r.spaces-around-a-value | missing-action | legal-repository-field.edit.r.spaces-around-a-value |
| missing-action:legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | missing-action | legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | part-6-vault/legal-repository-field/edit.md | changes | refuse, show deleted | t.01 |
| legal-repository-field.edit.r.picking-the-same-day | part-6-vault/legal-repository-field/edit.md | changes | no-op | t.02 |
| legal-repository-field.edit.r.spaces-around-a-value | part-6-vault/legal-repository-field/edit.md | changes | trim both ends; only-spaces = empty | t.03 |
| legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | part-6-vault/legal-repository-field/edit.md | changes | Today picks+saves today, matches Intake | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan`, top-of-function guards and `case 'field':`, same code already read for LB-745 |
| fe:clavia/shared/DatePicker.tsx | n/a | n/a | yes | the shared Today-link calendar |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | (Same evidence as LB-745 t.02.) A deleted document refuses any field save before the switch is reached. | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | be:...6af6f0d8f3a78544d06d12fe_8.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return out(deleted: true, ...)" | yes |
| t.02 | Picking a date field's already-stored day no-ops: `nv` is set to the parsed day's string, then compared to `str(fl.value)` before any write. | legal-repository-field.edit.r.picking-the-same-day | be:...6af6f0d8f3a78544d06d12fe_8.json "if (str(fl.kind) == 'date') { ...; nv = x.toString() }" then "if (nv == str(fl.value)) return out(ok: true, ...)" | yes |
| t.03 | `str()` trims both ends of every incoming value before use, including `p.value`; an only-spaces input trims to `''`, which the blank check then refuses ("A value cannot be blank."). | legal-repository-field.edit.r.spaces-around-a-value | be:...6af6f0d8f3a78544d06d12fe_8.json "def str = { Object v -> v == null ? '' : v.toString().trim() }" · "if (!nv) return out(error: 'A value cannot be blank.')" | yes |
| t.04 | (Same evidence pattern as LB-751 t.02.) The backend takes any ISO day string for `op: 'field'` the same way whether it came from a picked day or a Today click; the Today-link behaviour is `DatePicker.tsx`'s own, already shared with Intake. | legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | fe:clavia/shared/DatePicker.tsx | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "customFields" app/src/clavia | 0 — not yet wired into the Repository details page |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: yes
- All four edge rules are already satisfied by the existing Update automation and the existing shared `DatePicker.tsx`. Nothing here needs new backend work; the field-edit UI (LB-745's build) must simply reuse the shared date picker rather than build a bespoke one.

## 8. Open points for decide-cases
(none)

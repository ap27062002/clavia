---
slice: slice.legal-repository-field-edit
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-745
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: Legal users can correct a document's custom field values

**Full line** (`size_slice.py`: 6 confirmed gap rows, over the short-path max of 3). S1 only. No one-way door expected: the one still-open question (§8) is a two-way door with a recommended default the code already matches.

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-action:legal-repository-field.edit | missing-action | legal-repository-field.edit |
| missing-screen-control:screen.repository-details.custom-text | missing-screen-control | screen.repository-details.custom-text |
| missing-screen-control:screen.repository-details.custom-text-cancel | missing-screen-control | screen.repository-details.custom-text-cancel |
| missing-screen-control:screen.repository-details.custom-date | missing-screen-control | screen.repository-details.custom-date |
| missing-screen-control:screen.repository-details.custom-date-next-month | missing-screen-control | screen.repository-details.custom-date-next-month |
| missing-screen-control:screen.repository-details.custom-date-prev-month | missing-screen-control | screen.repository-details.custom-date-prev-month |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-field.edit | part-6-vault/legal-repository-field/edit.md | changes | the gap row's action | t.01-t.04 |
| legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save | part-6-vault/legal-repository-field/edit.md | changes | Enter/Save saves, closes box, moves Last updated | t.03 |
| legal-repository-field.edit.r.save-is-off-until-the-text-changes | part-6-vault/legal-repository-field/edit.md | changes | Save off until changed & non-empty | t.05 |
| legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked | part-6-vault/legal-repository-field/edit.md | changes | calendar opens on current month, pick saves at once | t.04 |
| legal-repository-field.edit.r.the-value-and-last-updated-save-together | part-6-vault/legal-repository-field/edit.md | changes | **status: unknown** (q.legal-repository-field-edit-half-saved, LB-694, open) — one write vs. two steps | t.01 |
| legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | part-6-vault/legal-repository-field/edit.md | changes | refuse, show deleted | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (Update) | v8 | v8 | yes | `n_plan` case `'field'`; the top-of-function deleted/stale guards |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | `FieldText` (line 341, inline text-edit with Save/Cancel) and `useDatePicker` (line 552) — the components this action should adapt |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no custom fields section at all |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The custom field's new value and `lastUpdated` are written in the SAME `storage_by_unifyapps_update_records` call (`n_docW`) as every other op — not two separate writes. | legal-repository-field.edit.r.the-value-and-last-updated-save-together | be:...6af6f0d8f3a78544d06d12fe_8.json "set('customFields', cfs)" (inside `case 'field':`) then, after the switch, unconditionally "set('lastUpdated', now)", both queued into the one `ups` list `n_docW` applies | yes (closes the open question's recommended default — "the backend automation already does it as one `update_records` call" per the research brief) |
| t.02 | A save on a deleted document is refused before any field logic runs, with the message "This document was deleted." | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | be:...6af6f0d8f3a78544d06d12fe_8.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return out(deleted: true, error: 'This document was deleted.')" | yes |
| t.03 | For a text field, the trimmed value, if non-empty and changed, becomes the saved value; an unparseable/blank value is refused before anything is written. | legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save | be:...6af6f0d8f3a78544d06d12fe_8.json "String nv = val" · "if (!nv) return out(error: 'A value cannot be blank.')" | yes |
| t.04 | For a date field, the value must parse as a day (`day(nv)`); an unparseable value is refused with "Pick a day on the calendar."; a parsed day replaces the stored ISO string. | legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked | be:...6af6f0d8f3a78544d06d12fe_8.json "if (str(fl.kind) == 'date') { LocalDate x = day(nv); if (x == null) return out(error: 'Pick a day on the calendar.'); nv = x.toString() }" | yes |
| t.05 | Picking/typing the already-stored value (after trim) no-ops: no write happens. | legal-repository-field.edit.r.save-is-off-until-the-text-changes | be:...6af6f0d8f3a78544d06d12fe_8.json "if (nv == str(fl.value)) return out(ok: true, document: view(d, today))" | yes |
| t.06 | No UI exists: no custom fields section, no text editor, no date popover, so none of the above can be exercised from the screen yet. | screen.repository-details.custom-text | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "customFields" app/src/data/repository.ts | typed on `RepositoryField`/`RepositoryGetAnswer.fields[]`; no write hook yet |
| shared-code | grep -n "FieldText\|useDatePicker" app/src/clavia/intake/common.tsx | both exist and are reused by Intake's own request fields; this is the pattern to adapt, not reinvent |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| f.01 | shared-list | `customFields` (array on the document) | `legal-repository-field.r.an-edited-value-highlights-only-while-close` (LB-754) | one document row | editing a field's value through any path other than this Update automation would leave the Get automation's `closeTo`/`highlight` comparison reading a stale `read` value | legal-repository-field.edit | be:...6af6f0d8f3a78544d06d12fe_8.json |

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01-t.05): yes, already true and deployed, including the open question's recommended default. UI (t.06): no — the ticket's build; adapt `FieldText`/`useDatePicker` from `intake/common.tsx` rather than writing new popovers.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | q.legal-repository-field-edit-half-saved (LB-694, open): whether the one-write-of-the-row behaviour is the intended contract — the code already matches the recommended default (t.01), so confirming this with the PM should be a quick close, not a redesign | no | t.01 |

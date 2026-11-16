---
slice: slice.lb-872-clear-custom-date
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb872
made_at: 2026-11-16T17:00:00Z
status: draft
slice_kind: bug
---

# Today: a custom date field on a Repository document has no Clear, so it can never be emptied

The code was read on branch fix/lb-872-clear-custom-date, merge base origin/main (HEAD 5941d906:
"LB-884: the switcher's search finds documents by counterparty and type, like the main search (#699)").

## 1. The ask
> Atlas LB-872 (Hitansh Chandra), filed 15 Nov 2026: "Save stays disabled once the box is empty, so
> a wrong value can only be replaced, never removed." "Expected: saving an empty box clears the
> field. The row then shows the same empty placeholder as other empty fields."
> PR #688 made a custom TEXT value clearable. Hitansh sent the ticket back on 16 Nov 2026: "Custom
> date fields still don't have any clear option."

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:legal-repository-field.edit.r.a-date-clears-like-end-date.no-clear-on-a-custom-date | missing-screen-control | legal-repository-field.edit.r.a-date-clears-like-end-date | `CustomDateField` renders `DateField` with no `onClear`, so the shared calendar shows Today only; End date passes `onClear` and shows Clear |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-field.edit.r.a-date-clears-like-end-date | part-6-vault/legal-repository-field/edit.md | changes | seed; new rule from pm:answers.md | t.01, t.02 |
| legal-repository-field.edit.r.save-is-off-only-when-unchanged | part-6-vault/legal-repository-field/edit.md | changes | brother: the book still said an empty box keeps Save off, though #688 shipped text clearing | t.03 |
| legal-repository-field.r.a-cleared-pair-still-shows | part-6-vault/legal-repository-field/00-about.md | changes | brother: the book said a custom field is never blank; Get v17 keeps a cleared one with `cleared: true` | t.03 |
| legal-repository-document.set-end-date | part-6-vault/legal-repository-document/set-end-date.md | reads | End date's Clear is the model this copies | t.01 |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | yes | `CustomDateField` -> `DateField` without `onClear`; End date's `DateField` passes `onClear={() => void run({ op: 'endDate', value: '' })}`; `fieldUpdateMessage` already answers "<Field> cleared." for op `field` with an empty value |
| fe:clavia/shared/DatePicker.tsx | yes | shows Clear only `{onClear && value && (`, so it is hidden while the value is blank, and closes the calendar on Clear |
| fe:clavia/shared/Menus.tsx | yes | `FieldText` with `allowEmpty` (from #688) turns Save on for an emptied box, the text half |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix, a custom date's calendar showed Today only: `CustomDateField` passed no `onClear`. | legal-repository-field.edit.r.a-date-clears-like-end-date | fe:clavia/repository/RepositoryDocumentPage.tsx "<DateField value={f.value} busy={busy} placeholder={BLANK} onPick={onSave} />" (pre-fix) | no |
| t.02 | Now `CustomDateField` passes `onClear={() => onSave('')}`, which runs the same `{ op: 'field', key, value: '' }` a cleared text value sends; the page shows "<Field> cleared." and the row "—" after Get answers `value: ""`, `cleared: true`. | legal-repository-field.edit.r.a-date-clears-like-end-date | fe:clavia/repository/RepositoryDocumentPage.tsx "onClear={() => onSave('')}" | yes |
| t.03 | The text half (#688) and the "—" row were in the code but not in the book on main. | legal-repository-field.edit.r.save-is-off-only-when-unchanged; legal-repository-field.r.a-cleared-pair-still-shows | fe:clavia/repository/RepositoryDocumentPage.tsx "allowEmpty onSave={onSave}" | no (book fixed in this slice) |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for `CustomDateField` and `DateField` callers | 2 (End date, custom date) |
| history | grep for an Activity line a field save writes | 0 |

### Found
None: the change only passes a callback to the shared calendar; the Update call is the one #688 uses.

## 6. Book and code disagree
Book error. The book gave only End date a Clear (screen.repository-details.end-date-clear) and said
a custom field never holds a blank value, so when LB-872 asked for clearing, the first fix touched
only the text box the ticket's steps named. The rule is now written from Hitansh's words.

## 7. Already true?
Answer: no. t.01 shows the gap; t.02 closes it, proven by
`RepositoryDocumentPage.clearDate.dom.test.ts`.

## 8. Open points for decide-cases
None: no stored shape changes (Get v17 / Update v18 already clear a date on QA), no ripple, no
part-way case. Short path.

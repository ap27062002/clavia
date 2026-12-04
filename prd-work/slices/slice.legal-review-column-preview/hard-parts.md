---
id: hard-parts.legal-review-column-preview
kind: hard-parts
slice: slice.legal-review-column-preview
change: chg.2026-12-04.legal-review-column-preview
status: done
---

# Hard parts: slice.legal-review-column-preview

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the pages of the preview action, the column's fields and states, the table's 5-document rule | finders/book.md | 4 |
| code | `app/src/data/reviewTables.ts`, `app/src/data/reviewTablesSample.ts`, `app/src/clavia/reviewTables/ReviewTableScreen.tsx` | finders/code.md | 5 |
| reference | none (the PM team is the reference; the prototype is a design) | finders/reference.md | 0 |
| findings | `prd-work/findings/part-10-review-tables.md` | finders/findings.md | 0 |
| scale | the 100-column cap and the 5-document preview size (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-write-for-every-add | `addColumn` is the one write the column card, the Add columns dialog, Create New Review Table, the chat's `applyChatChange` and `answerChatCard` all go through | a preview flag that defaults on, or one the store decides itself, previews a column the book says is read on every document at once | code.1 | fe:data/reviewTables.ts "tableId, name, question, type" | proof: a column added from the chat, a suggestion or the first request is never tagged Preview (task.6) | kept |
| hp.small-table-is-whole | a table of 5 rows or fewer is read whole and Run only takes the tag off | a build that writes "5 cells" as a fixed count leaves a 3-row table with unread cells, and Run then finds nothing left to read but still must clear the tag | book.1 | legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole | proof: a table of 3 rows is previewed on all 3 and Run clears the tag (task.6) | kept |
| hp.only-two-ways-preview | the chat, a clicked suggestion and the first request read every document and never preview | the flag must come from the caller, not from the store, and the store must not infer it from anything about the column | book.2 | legal-review-column.preview.r.preview-only-from-add-column-and-add-columns | proof: the chat card, a clicked suggestion and the first request read every document (task.6) | kept |
| hp.box-counts-the-table | the toolbar box counts every preview column of the table and its Discard is off while the 5 are read | counting the columns this click added, or leaving Discard enabled during the read, shows a wrong number and lets a person discard mid-read | book.3 | legal-review-column.preview.r.while-in-preview | proof: the toolbar reads "Previewing N columns…" with Discard off, then "N columns in preview · Discard · Run all" (task.6) | kept |
| hp.checks-before-preview | the card's Add checks hold for Preview unchanged: prompt required, name already in the table refused, 100 columns refused | a second path that adds the column directly would let a preview through where Add refuses | book.4, scale.1 | legal-review-column.add.r.at-100-columns-it-is-refused | proof: Preview refuses a blank prompt, a taken name and a 101st column as Add does (task.6) | kept |
| hp.cells-outside-the-five | `CellBody` knows only `status`, `generating` and the answer, and nothing reads the column's preview tag | the "···" cell depends on the column's tag plus the row's place in the order as drawn, so it must be passed in, and the tag's existing field must be read rather than a second one added | code.2, code.4 | fe:clavia/reviewTables/ReviewTableScreen.tsx "status === 'not-run' ?" | proof: cells outside the first 5 rows read "···" with the hover "Not run yet" (task.6) | kept |
| hp.order-decides-the-five | the first 5 are the table's rows in the order the person sees, which the sample store does not keep | reading the store's array order instead of the drawn order reads 5 wrong rows for a sorted or filtered table | code.5 | fe:clavia/reviewTables/ReviewTableScreen.tsx "const MAX_DOCUMENTS = 10_000" | proof: a table sorted by Document name reads its first 5 rows in that order (task.6) | kept |
| hp.dialog-adds-then-reads | the dialog's Preview on 5 must add the same checked drafts its Add adds, with the dialog's own checks first, then close and read the same 5 | a second add path in the dialog would skip the name check the dialog already applies to its list | code.3 | fe:clavia/reviewTables/ReviewTableScreen.tsx "const [preview, setPreview] = useState(false)" | proof: Preview on 5 adds every checked draft as a preview column, closes the dialog and reads the same 5 (task.6) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field, object or automation changes; the column shape's `preview` field already exists and the sample store stands in for the backend |
| Scale and read limits | hp.small-table-is-whole, hp.checks-before-preview |
| Abuse | does not apply: the card's Add checks are reused unchanged and who may do it is unchanged |
| Who may do it | does not apply: legal-review-column.preview.k.who-may points at Add's own rule, which this slice does not change |
| How it reaches people | does not apply: a preview saves inside the app and sends nothing to anyone (legal-review-column.preview.k.outside) |
| Links to other things | hp.box-counts-the-table, hp.cells-outside-the-five (the sort and the filters decide which 5 rows are read) |
| History that must survive a delete | does not apply: the action writes no history row |
| People part way through | does not apply: a column holds nobody part way through anything |
| Different behaviour per kind | hp.only-two-ways-preview |
| Two things at the same time | hp.one-write-for-every-add (several callers reach one write) |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data moves; preview columns do not exist yet, so nothing old reads one |
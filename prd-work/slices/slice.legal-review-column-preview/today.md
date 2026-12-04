---
slice: slice.legal-review-column-preview
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-1884
made_at: 2026-12-04T00:00:00Z
status: draft
slice_kind: bug
---

# Today: a column cannot be previewed on the first 5 documents

Read on branch agent/loop-lrf2d027a7f6cc3b7ed3f76700, off origin/main (217936b40).

## 1. The ask
> Review table columns | Preview | Column card: Add column › Preview | A new column can be tried on the
> first 5 documents before the rest

(Atlas LB-1884, status Dev Todo.) The book decides the whole of it
(`legal-review-column.preview`, every rule `status: decided`, decision dec.2026-10-27.pm-is-the-reference,
sources `pm:request-2026-11-30-review-tables.md`), and the ticket says nothing of it is built
(`ours: no-code-yet`). The code is wrong and the book is right, so this is a bug slice.

The book's asks, one line each (decide's `asks`, FACTS):
> Preview in the column card adds the column tagged Preview and moves the table to it
> a preview reads only the first 5 rows of the table in its current order, and every row when the table has 5 or fewer
> rows outside the first 5 show "···" with the hover "Not run yet"
> Preview on 5 in the Add columns dialog adds every checked column as a preview column, closes the dialog and reads each on the same 5
> the toolbar shows one box "N columns in preview · Discard · Run all", reading "Previewing N columns…" while the 5 are read, Discard off until they are
> preview is offered only in + Add column and Add columns; a column from the chat, a suggestion or the first request is read on every document
> the card's Add checks hold for Preview (prompt required, name already in the table refused, 100 columns refused)

The feature this ticket touches promises 100 columns per table and 5 documents per preview
(feat.review-table-columns, feat.review-table-chat-changes, feat.review-table-reading); neither number is
made worse here.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | every rule of the page rests on it | n/a: a decision, nothing to build from it |
| legal-review-column | part-10-review-tables/legal-review-column/00-about.md | reads | the column the preview tag is put on | n/a: the thing's own fields are unchanged |
| legal-review-column.add-first-columns-from-the-card | part-10-review-tables/legal-review-column/add-first-columns-from-the-card.md | reads | the card's Add, whose checks Preview reuses | n/a: read for its checks, not changed |
| legal-review-column.add-first-columns-from-the-request | part-10-review-tables/legal-review-column/add-first-columns-from-the-request.md | reads | the first request is read on every document, never previewed | t.06 |
| legal-review-column.add-from-chat | part-10-review-tables/legal-review-column/add-from-chat.md | reads | a chat column is read on every document, never previewed | t.06 |
| legal-review-column.discard-preview | part-10-review-tables/legal-review-column/discard-preview.md | reads | the toolbar box's Discard | n/a: another action of the same page, unchanged |
| legal-review-column.f.position | part-10-review-tables/legal-review-column/00-about.md | reads | the preview column goes at the end | n/a: the field is unchanged |
| legal-review-column.f.preview | part-10-review-tables/legal-review-column/00-about.md | reads | the tag preview rests on; the shape already carries it | t.01 |
| legal-review-column.offer-from-a-question | part-10-review-tables/legal-review-column/offer-from-a-question.md | reads | a clicked suggestion is read on every document, never previewed | t.06 |
| legal-review-column.preview | part-10-review-tables/legal-review-column/preview.md | changes | the action this ticket builds; the code must follow it (target text kept) | t.01, t.03 |
| legal-review-column.preview.k.fewer-than-5-rows | part-10-review-tables/legal-review-column/preview.md | reads | a table of 5 rows or fewer is read whole | t.01 |
| legal-review-column.preview.k.lands-where | part-10-review-tables/legal-review-column/preview.md | reads | where a preview lands | t.01 |
| legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole | part-10-review-tables/legal-review-column/preview.md | reads | the small-table case the build must keep | t.01 |
| legal-review-column.preview.r.other-rows-show-not-run-yet | part-10-review-tables/legal-review-column/preview.md | changes | the "···" cells are not drawn; the code must follow it (target text kept) | t.04 |
| legal-review-column.preview.r.preview-on-5-from-the-dialog | part-10-review-tables/legal-review-column/preview.md | changes | the dialog's Preview on 5 adds nothing; the code must follow it (target text kept) | t.02 |
| legal-review-column.preview.r.preview-only-from-add-column-and-add-columns | part-10-review-tables/legal-review-column/preview.md | reads | the chat, a suggestion and the first request never preview | t.06 |
| legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | part-10-review-tables/legal-review-column/preview.md | reads | the first 5 in the table's order are read; nothing is read at all today | t.01, t.03 |
| legal-review-column.preview.r.while-in-preview | part-10-review-tables/legal-review-column/preview.md | changes | the toolbar's preview box does not exist; the code must follow it (target text kept) | t.05 |
| legal-review-column.preview.t.in-preview-box | part-10-review-tables/legal-review-column/preview.md | reads | the box's words | t.05 |
| legal-review-column.preview.t.n-columns-previewed | part-10-review-tables/legal-review-column/preview.md | reads | the dialog's words after Preview on 5 | t.02 |
| legal-review-column.preview.t.not-run-yet | part-10-review-tables/legal-review-column/preview.md | reads | the "···" hover's words | t.04 |
| legal-review-column.preview.t.previewed | part-10-review-tables/legal-review-column/preview.md | reads | the card's words after the 5 are read | t.03 |
| legal-review-column.preview.t.reading-the-first-5 | part-10-review-tables/legal-review-column/preview.md | reads | the card's words while the 5 are read | t.03 |
| legal-review-column.preview.x.a-table-of-3 | part-10-review-tables/legal-review-column/preview.md | reads | the worked example of a table of 3 | t.01 |
| legal-review-column.preview.x.grace-previews-cap-amount | part-10-review-tables/legal-review-column/preview.md | reads | the worked example of 5 rows read and 49 waiting | t.01, t.04 |
| legal-review-column.preview.x.the-chat-never-previews | part-10-review-tables/legal-review-column/preview.md | reads | the worked example of a chat column on every document | t.06 |
| legal-review-column.preview.x.three-columns-on-5 | part-10-review-tables/legal-review-column/preview.md | reads | the worked example of 3 columns previewed together | t.02, t.05 |
| legal-review-column.run-preview | part-10-review-tables/legal-review-column/run-preview.md | reads | Run under the column and Run all in the box | n/a: another action of the same page, unchanged |
| legal-review-column.s.preview | part-10-review-tables/legal-review-column/00-about.md | reads | the state a previewed column is in | t.01 |
| legal-review-reading.s.running | part-10-review-tables/legal-review-reading/00-about.md | reads | the reading the box reads while it runs | t.05 |
| legal-review-reading.start | part-10-review-tables/legal-review-reading/start.md | reads | the reading a preview starts for its 5 rows | n/a: the reading a preview starts is unchanged by this slice |
| legal-review-table.r.preview-reads-the-first-5-in-the-current-order | part-10-review-tables/legal-review-table/00-about.md | reads | the 5-document cap the table holds the preview to | t.01 |
| legal-review-view.f.sort | part-10-review-tables/legal-review-view/00-about.md | reads | the person's sort decides which 5 rows are read | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store, whose `addColumn` every add goes through and which carries no preview read |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the table screen, its column card, its Add columns dialog and its toolbar |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: `ReviewTableColumn.preview`, the tag nothing sets or reads |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `addColumn` builds a column of id, table, name, question and answer type only: no preview tag is set and no read of the first 5 rows happens. | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | fe:data/reviewTables.ts "const column: ReviewTableColumn = { id: nextId('col'), tableId, name, question, type }" | no |
| t.02 | The Add columns dialog's Preview on 5 only flips a label state: it adds no column, closes nothing and reads nothing. | legal-review-column.preview.r.preview-on-5-from-the-dialog | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => setPreview((p) => !p)}" | no |
| t.03 | The column card's foot offers Cancel and Add/Save only: there is no Preview, no "Reading the first 5 documents…" and no "previewed on 5 documents" line. | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | fe:clavia/reviewTables/ReviewTableScreen.tsx "{column ? 'Save' : 'Add'}" | no |
| t.04 | A cell whose column is in preview is drawn like any cell: nothing draws "···" with the hover "Not run yet" outside the first 5 rows. | legal-review-column.preview.r.other-rows-show-not-run-yet | fe:clavia/reviewTables/ReviewTableScreen.tsx "status === 'not-run' ?" | no |
| t.05 | The toolbar holds the status view, Owner, Add filter, Add columns and search; there is no box reading "N columns in preview · Discard · Run all". | legal-review-column.preview.r.while-in-preview | fe:clavia/reviewTables/ReviewTableScreen.tsx "aria-haspopup=\"menu\" title=\"Add columns\"" | no |
| t.06 | A column added from the chat's card is created through the same `addColumn` with no preview tag, so it is never a preview column. | legal-review-column.preview.r.preview-only-from-add-column-and-add-columns | fe:data/reviewTables.ts "const column = await addColumn(tableId, name, card.prompt ?? '', 'text')" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `grep -n "preview" prd-work/inventory.json app/src/data/reviewTablesSample.ts`: the store is a TypeScript module; no JSON field or filter holds a preview tag, and the inventory names no json path for it | 0 |
| used-by | `grep -rn "preview" app/src --include=*.ts --include=*.tsx`: only the type's own comment (`reviewTablesSample.ts:57-58`) and the dialog's local label state (`ReviewTableScreen.tsx:1296, 1378`) | 0 |
| history | `grep -n "history" app/src/data/reviewTables.ts`: `touch()` writes a history row per write; a preview writes no history line of its own (the page's `writes_history: []`) | 0 |
| timer | `grep -rn "setTimeout" app/src/data/reviewTables.ts app/src/clavia/reviewTables`: the store's own latency and the Undo's 10 seconds; no timer waits on a preview | 0 |
| shared-code | `grep -rn "addColumn(" app/src`: one write serves the card, the dialog, Create New Review Table, the chat's `applyChatChange` and `answerChatCard`, so a preview flag added there must default to off for all the others | 0 |
| copy | `grep -rn "duplicateReviewTable" app/src/data/reviewTables.ts`: a duplicated table copies the table record only, so a preview tag is not carried by a duplicate | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | Preview adds the column tagged Preview, moves the table to it and reads the first 5 rows in the table's current order | a column is added plain: no tag, no read, no move | wrong-fact |
| d.02 | t.02 | legal-review-column.preview.r.preview-on-5-from-the-dialog | Preview on 5 adds every column of the list as a preview column, moves the table to them, closes the dialog and reads each on the same 5 | the button flips its own label and nothing else | wrong-fact |
| d.03 | t.03 | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | the card says "Reading the first 5 documents…", then "Answers are in the first 5 rows. Run it on the rest when you are happy." | the card's foot is Cancel and Add/Save only | wrong-fact |
| d.04 | t.04 | legal-review-column.preview.r.other-rows-show-not-run-yet | while a column is in preview its cells outside the first 5 rows show "···" with the hover "Not run yet" | every cell is drawn in its ordinary state | wrong-fact |
| d.05 | t.05 | legal-review-column.preview.r.while-in-preview | one toolbar box reads "N columns in preview · Discard · Run all", "Previewing N columns…" while the 5 are read, Discard off then | there is no such box | wrong-fact |

## 7. Already true?
Answer: no
- t.06 alone is already true: a column added from the chat's card, a suggestion or the first request is created
  with no preview tag, which is what the book asks for, and the build must keep it so.
- t.01 to t.05: the book decides the whole of the preview — the tag, the 5-row read, the "···" cells, the
  dialog's Preview on 5 and the toolbar box — and the code has none of it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store in `app/src/data/reviewTables.ts` stands in for the backend, as the earlier review-table tickets decided (q.legal-review-table-store is answered by that decision): no object, automation or agent is built or changed here. | no | t.01, t.06 |
| o.02 | The table's current order is the person's own sort, so the same 5 rows are read for every column previewed together; the sample store keeps no per-person sort, so the screen passes it in. | no | t.01 |
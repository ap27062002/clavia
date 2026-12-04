---
slice: slice.legal-review-column-discard-preview
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-1883
made_at: 2026-12-04T06:52:00Z
status: draft
slice_kind: bug
---

# Today: one preview column cannot be thrown away from its card or its menu

Read on branch agent/loop-lre21bcffd9118aaf6864f3eea, off origin/main (d220ec6dd4).

## 1. The ask
> Review table columns | Preview | The review table › Discard | A column tried on 5 documents can be thrown
> away, one or all at once

(Atlas LB-1883, status Dev Todo.) The book decides the whole of it (`legal-review-column.discard-preview`,
both rules `status: decided`, decision dec.2026-10-27.pm-is-the-reference, sources
`pm:request-2026-11-30-review-tables.md`), and the ticket says nothing of it is built (`ours: no-code-yet`).
The code is wrong and the book is right, so this is a bug slice.

The ticket's worked examples are already on the page (`legal-review-column.discard-preview.x.matt-discards-three`,
`…x.lena-cannot-discard`, `…x.grace-removes-one-preview`), so no worked example is written here.

One of the three ways is already built and merged: **Discard** in the toolbar's preview box
(LB-1884, PR #1314, e42df350c) takes every preview column and its answers out with no Undo. What is missing is
the other two ways the book names and the busy state:
- **×** on the column card after a preview takes that one preview column and its answers out;
- **Delete column** on a preview column's menu takes that one preview column and its answers out, leaving every
  other preview column as it is;
- both read "Removed the preview of <name>", and both are off while that column's 5 rows are still being read,
  as the toolbar's Discard is.

The feature this ticket touches promises 100 columns per table and 5 documents per preview
(feat.review-table-columns, feat.review-table-chat-changes, feat.review-table-reading); neither number is
made worse here.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | both rules of the page rest on it | n/a: a decision, nothing to build from it |
| legal-review-column | part-10-review-tables/legal-review-column/00-about.md | reads | the column a preview is discarded from | n/a: the thing's own fields are unchanged |
| legal-review-column.discard-preview | part-10-review-tables/legal-review-column/discard-preview.md | changes | the action this ticket builds; the code must follow it (target text kept) | t.01, t.02 |
| legal-review-column.discard-preview.k.confirm-first | part-10-review-tables/legal-review-column/discard-preview.md | reads | no discard asks first and none offers Undo | t.03 |
| legal-review-column.discard-preview.k.input-while-busy | part-10-review-tables/legal-review-column/discard-preview.md | reads | every way to discard is off while the 5 rows are read | t.05 |
| legal-review-column.discard-preview.k.who-may | part-10-review-tables/legal-review-column/discard-preview.md | reads | who may discard; unchanged by this slice | n/a: who_may is Add's own rule, not touched |
| legal-review-column.discard-preview.r.discard-removes-every-preview-column | part-10-review-tables/legal-review-column/discard-preview.md | changes | the toolbar Discard is built; its "Discard is off then" is the busy state this slice extends | t.04, t.05 |
| legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | part-10-review-tables/legal-review-column/discard-preview.md | changes | × on the card and Delete column on the menu do neither today; the code must follow it (target text kept) | t.01, t.02, t.05 |
| legal-review-column.discard-preview.t.discarded | part-10-review-tables/legal-review-column/discard-preview.md | reads | the toolbar Discard's words, already built | n/a: already said by the code |
| legal-review-column.discard-preview.t.removed-the-preview | part-10-review-tables/legal-review-column/discard-preview.md | reads | the words × and Delete column must say | t.03 |
| legal-review-column.discard-preview.x.grace-removes-one-preview | part-10-review-tables/legal-review-column/discard-preview.md | reads | the worked example of one preview column going | t.01, t.03 |
| legal-review-column.discard-preview.x.lena-cannot-discard | part-10-review-tables/legal-review-column/discard-preview.md | reads | the worked example of who may not discard | n/a: who_may is unchanged |
| legal-review-column.discard-preview.x.matt-discards-three | part-10-review-tables/legal-review-column/discard-preview.md | reads | the worked example of the toolbar Discard | t.04 |
| legal-review-column.discard-preview~legal-review-answer.l.column | part-10-review-tables/legal-review-column/discard-preview.md | reads | the 5 answers of a discarded column go with it | t.04 |
| legal-review-column.f.preview | part-10-review-tables/legal-review-column/00-about.md | reads | the tag that marks a column a preview | t.01 |
| legal-review-column.preview.r.while-in-preview | part-10-review-tables/legal-review-column/preview.md | reads | the toolbar box whose Discard is off while the 5 are read | t.05 |
| legal-review-column.s.preview | part-10-review-tables/legal-review-column/00-about.md | reads | the state a preview column is in; it leaves by this action | t.01 |
| legal-review-reading.s.running | part-10-review-tables/legal-review-reading/00-about.md | reads | the reading the busy state follows | t.05 |
| legal-review-table.c.may-change-columns | part-10-review-tables/legal-review-table/00-about.md | reads | who may discard; unchanged by this slice | n/a: who_may is unchanged |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `discardPreviewColumns` takes every preview column, `removeColumn` is the no-longer-a-preview path |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the table screen, its toolbar preview box, its column card and its column menu |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: `ReviewTableColumn.preview`, the tag the discard rests on |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The column card's × is a plain close: on a preview column it takes nothing out, so × and Cancel do the same thing. | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClose={() => setColumnCard(null)}" | no |
| t.02 | The column menu always pushes "Delete column" and always calls `doRemoveColumn`, whether or not the column is a preview. | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | fe:clavia/reviewTables/ReviewTableScreen.tsx "label: 'Delete column', icon: 'trash', danger: true, run: () => void doRemoveColumn(columnId)" | no |
| t.03 | A Delete column goes through `removeColumn` and says "<name> removed." with a 10-second Undo, so a preview column is removed the no-longer-a-preview way, not discarded. | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | fe:data/reviewTables.ts "export async function removeColumn(tableId: string, columnId: string): Promise<RemovedColumn \| null>" | no |
| t.04 | The store already has one discard that takes every preview column of the table with its answers and comments and writes no Undo; the toolbar's Discard calls it. | legal-review-column.discard-preview.r.discard-removes-every-preview-column | fe:data/reviewTables.ts "const gone = store.columns.filter((c) => c.tableId === tableId && c.preview).map((c) => c.id)" | yes |
| t.05 | Only the toolbar's Discard is off while the 5 rows are read (`previewReading`); × on the card and Delete column on the menu are always on. | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | fe:clavia/reviewTables/ReviewTableScreen.tsx "disabled={previewReading} onClick={() => void doDiscardPreview()}" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `grep -c "preview" prd-work/inventory.json` (15 hits, none an id kept in a JSON field) and `grep -n "preview" app/src/data/reviewTablesSample.ts`: the tag is a TypeScript boolean on the column shape, stored nothing | 0 |
| used-by | `grep -rn "discardPreviewColumns\|removeColumn" app/src`: `discardPreviewColumns` is called only by the toolbar's Discard (ReviewTableScreen.tsx:485), `removeColumn` by the undo path (reviewTables.ts:1709) and by doRemoveColumn (ReviewTableScreen.tsx:641) | 0 |
| history | `grep -n "discarded a preview\|removed a column" app/src/data/reviewTables.ts`: each write touches the table's history line; the action declares `writes_history: []`, so no history row of its own | 0 |
| timer | `grep -n "undoTimer\|previewTimer" app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the Undo's 10 seconds and the preview-reading timer; no timer waits on a discard | 0 |
| shared-code | `grep -rn "removeColumn" app/src/data/reviewTables.ts`: `undoChatChange` also calls it, so a discard added beside it must not change the chat's own remove | 0 |
| copy | `grep -n "duplicateReviewTable" app/src/data/reviewTables.ts`: a duplicate copies the table record only; a preview tag is not carried by a duplicate | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | × on the column card after a preview takes that one preview column and its answers out and says "Removed the preview of <name>" | × only closes the card | wrong-fact |
| d.02 | t.02 | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | Delete column on a preview column's menu discards that one preview column, leaving the others | Delete column always removes the column with a 10-second Undo | wrong-fact |
| d.03 | t.03 | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | a discard from × or Delete column is gone at once with no ask and no Undo | the path says "<name> removed." and offers a 10-second Undo | wrong-fact |
| d.04 | t.05 | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | while that column's 5 rows are still being read, × and Delete column are off, as Discard is | both are always on | wrong-fact |

## 7. Already true?
Answer: part
- t.04 alone is already true: the store's `discardPreviewColumns` takes every preview column of the table with
  its answers and comments and writes no Undo, and the toolbar's Discard (LB-1884, e42df350c) calls it. The
  build reuses it rather than writing a second discard.
- t.01, t.02, t.03 and t.05: the book decides × on the card, Delete column on the menu, the words
  "Removed the preview of <name>" and the busy state, and the code has none of it — × closes the card, Delete
  column takes the no-longer-a-preview path with an Undo, and neither is off while the 5 rows are read.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store in `app/src/data/reviewTables.ts` stands in for the backend, as the earlier review-table tickets decided: no object, automation or agent is built or changed. | no | t.04 |
| o.02 | One discard writes the table's history line and no history row of its own (`writes_history: []`), so nothing about the column's answers is kept once it is gone. | no | t.03, t.04 |

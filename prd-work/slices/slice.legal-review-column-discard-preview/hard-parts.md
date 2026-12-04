---
id: hard-parts.legal-review-column-discard-preview
kind: hard-parts
slice: slice.legal-review-column-discard-preview
change: chg.2026-12-04.legal-review-column-discard-preview
status: draft
---

# Hard parts: slice.legal-review-column-discard-preview

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the pages of the discard action, the column's field and state, the table's may-change-columns condition | finders/book.md | 4 |
| code | `app/src/data/reviewTables.ts`, `app/src/data/reviewTablesSample.ts`, `app/src/clavia/reviewTables/ReviewTableScreen.tsx` | finders/code.md | 5 |
| reference | none (the PM team is the reference; the prototype is a design) | finders/reference.md | 0 |
| findings | `prd-work/findings/part-10-review-tables.md` | finders/findings.md | 0 |
| scale | the 100-column cap (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-message-two-controls | The one-preview-column discard comes from × on the card and Delete column on the menu, but is one rule with one message | a build that gives each control its own words drifts: the rule names one screen text, "Removed the preview of <name>", for both | book.1 | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | proof: × and Delete column each say "Removed the preview of <name>" (task.3) | kept |
| hp.no-undo-for-a-discard | A discard is gone at once with no ask and no Undo, while the code's other column delete offers a 10-second Undo | copying `removeColumn`'s Undo here would add a step the book forbids, and one only 5 answers were lost for | book.2, code.3 | fe:data/reviewTables.ts "export async function removeColumn(tableId: string, columnId: string): Promise<RemovedColumn \| null>" | proof: a discarded preview column and its 5 answers are gone with no Undo (task.1, task.3) | kept |
| hp.preview-every-other-column-stays | A discard takes only the column it was pressed for, leaving every other preview column as it is | reusing the every-preview discard's list would take them all, and the toolbar box would read the wrong number | code.4, scale.1 | fe:data/reviewTables.ts "const gone = store.columns.filter((c) => c.tableId === tableId && c.preview).map((c) => c.id)" | proof: with two preview columns, deleting one leaves the other a preview and the box reads "1 columns in preview" (task.1, task.3) | kept |
| hp.off-while-the-five-are-read | × on the card and Delete column on the menu are off while that column's 5 rows are still being read, as Discard is | the busy state today is one screen-level boolean for every preview, so the build must know which column is still reading | book.3, code.5 | fe:clavia/reviewTables/ReviewTableScreen.tsx "const [previewReading, setPreviewReading] = useState(false)" | proof: × and Delete column are off while the column's 5 rows are read, and on after (task.3) | kept |
| hp.x-does-not-take-an-ordinary-column | × on the card is a plain close, and the card is used for a new column and for an edit of any column, preview or not | making × discard without checking `column.preview` would take an ordinary column out of the table on a close | code.1 | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClose={() => setColumnCard(null)}" | proof: × on a column that is not a preview still only closes the card (task.3) | kept |
| hp.menu-branches-on-preview | The column menu always pushes "Delete column" and always calls `doRemoveColumn`, whatever the column is; a column that is no longer a preview is removed with legal-review-column.remove instead | the menu must branch on `column.preview`: a preview column discards, any other column keeps the 10-second-Undo remove | book.4, code.2 | fe:clavia/reviewTables/ReviewTableScreen.tsx "label: 'Delete column', icon: 'trash', danger: true" | proof: Delete column on a preview column discards it, and on an ordinary column still removes it with Undo (task.3) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field, object or automation changes; the column shape's `preview` field already exists and the sample store stands in for the backend |
| Scale and read limits | hp.preview-every-other-column-stays |
| Abuse | does not apply: who may discard is unchanged (legal-review-column.discard-preview.k.who-may points at Add's own rule) |
| Who may do it | does not apply: the card's ×, the menu's Delete column and the toolbar's Discard are all already shown only to the people who may change columns |
| How it reaches people | does not apply: a discard saves inside the app and sends nothing to anyone |
| Links to other things | hp.preview-every-other-column-stays, hp.one-message-two-controls |
| History that must survive a delete | does not apply: the action writes no history row (`writes_history: []`) |
| People part way through | does not apply: a column holds nobody part way through anything |
| Different behaviour per kind | hp.x-does-not-take-an-ordinary-column, hp.menu-branches-on-preview (a preview column and any other column take different paths from the same control) |
| Two things at the same time | does not apply: two people changing columns at once is legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins, a rule this slice does not touch |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data moves; a preview column already carries the tag |

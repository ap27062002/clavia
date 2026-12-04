---
slice: slice.legal-review-column-rename-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1845
made_at: 2026-12-03T23:00:00Z
status: draft
slice_kind: bug
---

# Today: A rename to a name the table has, or to nothing, keeps the old name

The code was read on branch agent/loop-lrd7c5fbedd344d27f6884ada2, off origin/main e8ee598983c1, at the
highest saved version of every file below.

## 1. The ask

> Review table columns | Edit column | Column card: Add column › Column name | A rename to a name the table has, or to nothing, keeps the old name (Atlas LB-1845).

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-review-column.rename.r.a-taken-or-empty-name,
legal-review-column.rename.r.renaming-renames-the-mention.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision both erring rules are decided by | n/a: the decision is read, not changed |
| legal-review-column | part-10-review-tables/legal-review-column/00-about.md | reads | the thing both rules are on | n/a: only the home of the rules |
| legal-review-column.add.r.a-name-already-in-the-table-is-refused | part-10-review-tables/legal-review-column/add.md | reads | the add rule the rename rule names for the taken-name comparison | n/a: the add rule is read, not changed |
| legal-review-column.add.t.name-taken | part-10-review-tables/legal-review-column/add.md | reads | the words a refused rename shows | n/a: the screen-text row is read, not changed |
| legal-review-column.f.mentions | part-10-review-tables/legal-review-column/00-about.md | reads | the mentions a rename keeps on the same column | n/a: the field is read, not changed |
| legal-review-column.f.name | part-10-review-tables/legal-review-column/00-about.md | reads | the name field a rename writes | n/a: the field is read, not changed |
| legal-review-column.l.mentions | part-10-review-tables/legal-review-column/00-about.md | reads | the link a rename keeps | n/a: the link is read, not changed |
| legal-review-column.rename | part-10-review-tables/legal-review-column/rename.md | reads | the action both rules belong to | n/a: only the home of the rules |
| legal-review-column.rename.k.bad-input | part-10-review-tables/legal-review-column/rename.md | reads | the bad-input case the taken-name rule answers | n/a: the case row is read, not changed |
| legal-review-column.rename.k.empty-input | part-10-review-tables/legal-review-column/rename.md | reads | the empty-input case the rule answers | n/a: the case row is read, not changed |
| legal-review-column.rename.k.who-may | part-10-review-tables/legal-review-column/rename.md | reads | the who-may case the rename rule names | n/a: the case row is read, not changed |
| legal-review-column.rename.r.a-taken-or-empty-name | part-10-review-tables/legal-review-column/rename.md | changes | seed; target text kept, the code must follow it: save no rename, keep the old name and show the name-taken words for a name the table has or no name | t.01, t.02, t.03, t.04 |
| legal-review-column.rename.r.renaming-renames-the-mention | part-10-review-tables/legal-review-column/rename.md | changes | seed; target text kept, the code must follow it: the new name shows in the header and in every prompt that mentions the column, at once | t.05, t.06, t.08 |
| legal-review-column.rename.x.nina-cannot-rename | part-10-review-tables/legal-review-column/rename.md | reads | named by the rename rule: its who-may example | n/a: the example is read, not changed |
| legal-review-column.rename.x.renewal-date-becomes-end-date | part-10-review-tables/legal-review-column/rename.md | reads | the happy-path example both rules carry | n/a: the example is read, not changed |
| legal-review-column.rename.x.two-governing-laws | part-10-review-tables/legal-review-column/rename.md | reads | the bad-input example the taken-name rule carries | n/a: the example is read, not changed |
| legal-review-column.rename~legal-review-column.l.mentions | part-10-review-tables/legal-review-column/rename.md | reads | the ripple row the rename rule carries | n/a: the ripple row is read, not changed |
| legal-review-table.c.may-change-columns | part-10-review-tables/legal-review-table/00-about.md | reads | named by the rename rule: who may rename a column | n/a: the condition is read, not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the rename rules quote; it is a source line of the book, not code |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store — `editColumn` assigns the patch straight onto the column with no taken-name or empty-name check, and a mention is stored as `@<columnId>` |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data every Review Tables read answers from, marked sample |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the column card — its save replaces an empty name with one made from the prompt and always says "Column saved", and the grid draws the header name and the prompt |
| fe:data/reviewTables.test.ts | n/a | n/a | yes | added by reader: the store's own tests beside the sample; the change's store tests land here |
| fe:clavia/reviewTables/ReviewTableScreen.dom.test.ts | n/a | n/a | yes | added by reader: the screen's DOM tests beside the column card |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `editColumn` writes the patch straight onto the column, so a name another column of the table has, or a name left empty, is saved with no check. | legal-review-column.rename.r.a-taken-or-empty-name | fe:data/reviewTables.ts "Object.assign(c, patch)" | no |
| t.02 | `editColumn` looks only for the column being renamed; it never looks at the table's other columns, so no name is compared. | legal-review-column.rename.r.a-taken-or-empty-name | fe:data/reviewTables.ts "const c = store.columns.find((x) => x.tableId === tableId && x.id === columnId)" | no |
| t.03 | The column card replaces a cleared name with a name made from the prompt, so a rename to nothing saves a new name instead of keeping the old one. | legal-review-column.rename.r.a-taken-or-empty-name | fe:clavia/reviewTables/ReviewTableScreen.tsx "name.trim() \|\| question.trim().slice(0, 40)" | no |
| t.04 | The card closes after every save and says "Column saved", so a taken or cleared name is saved silently and the name-taken words never show. | legal-review-column.rename.r.a-taken-or-empty-name | fe:clavia/reviewTables/ReviewTableScreen.tsx "onSaved('Column saved. Clavia is reading it again.')" | no |
| t.05 | A mention is stored as `@<columnId>` and nothing renders a mention by its column's name, so a renamed column's prompt would read its id, not the new name. | legal-review-column.rename.r.renaming-renames-the-mention | fe:data/reviewTables.ts "c.question.replace(new RegExp" | no |
| t.06 | Every Review Tables screen reads the one sample store, which is module state, so a rename reaches the header and every prompt at once in the same session. | legal-review-column.rename.r.renaming-renames-the-mention | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | yes |
| t.07 | Every read and write answers from sample data held in memory and marked sample; there is no backend. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |
| t.08 | The grid draws a column's name in its header and keeps its prompt as the column's question, so a renamed column's name reaches the header from the column itself. | legal-review-column.rename.r.renaming-renames-the-mention | fe:clavia/reviewTables/ReviewTableScreen.tsx "<span className=\"ln\">{c.name}</span>" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds a review table | 0 |
| used-by | grep -rn "reviewTables\|ReviewTableScreen\|editColumn" app/src: App.tsx, railNav.ts, the screens, the data module and the tests | 0 |
| history | grep -n "store.history.push" app/src/data/reviewTables.ts: `touch` writes one history row on every write, and nothing outside the table reads it back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency only; a rename is not timed | 0 |
| shared-code | grep -n "from '@/data/reviewTables'\|reviewTables.css" app/src: every Review Tables screen reads the one data module | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; a copy carries the columns, so a renamed column goes with them | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second store, or a screen keeping its own column name, would make the header and the prompts disagree about the name one person just changed | legal-review-column.rename.r.renaming-renames-the-mention | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-review-column.rename.r.a-taken-or-empty-name | a name the table has is refused: save no rename, keep the old name and show the name-taken words | `editColumn` assigns the patch and never compares names, so the taken name is saved | wrong-fact |
| d.02 | t.03, t.04 | legal-review-column.rename.r.a-taken-or-empty-name | a name left empty keeps the old one, and a refused rename stays on the card with the words shown | the card replaces an empty name with one made from the prompt, saves it and says "Column saved" | wrong-fact |
| d.03 | t.05 | legal-review-column.rename.r.renaming-renames-the-mention | the new name shows in the header and in every prompt that mentions the column, at once | a mention is stored as `@<columnId>` and nothing renders it by its column's name | wrong-fact |
| d.04 | t.07 | none | no book row names the sample store | every read and write answers from sample data held in memory, marked sample | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02, t.03, t.04 and t.05 are not built: no taken-name check, no empty-name guard and no renderer that shows a mention by its column's name.
- t.06, t.07 are read-only facts of the build (the one sample store, marked sample).
- t.08 is already true and is only read: the grid draws a column's name in its header from the column itself.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the rename's reads and writes answer from app/src/data/reviewTables.ts, which keeps them in memory for the session and marks them sample data (the ticket's decision), so no stored shape changes. | no | t.01, t.07 |
| o.02 | Where the name comparison lives: the store's `editColumn` refuses the taken or empty name, and the card shows the refusal and stays open, so both the card and the chat reach the same rule. | no | t.02, t.04 |

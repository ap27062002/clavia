---
id: hard-parts.slice.legal-review-row-upload-a-better-copy
kind: hard-parts
slice: slice.legal-review-row-upload-a-better-copy
change: chg.2026-12-04.legal-review-row-upload-a-better-copy
status: done
---

# Hard parts: slice.legal-review-row-upload-a-better-copy

The change builds Upload a better copy on the merged LB-1988 table screen: the Unreadable row's line and its
link, the dialog and its two controls, the file replacement and its refusal, the row's new reading and the two
sentences, and the who-may gate on the link and on the store's own refusal. Everything reads and writes the one
sample store; the chat's own sentence that points at this control is LB-1851's ticket. The finders found five
code hard parts, four book hard parts and one scale hard part; the real ones are the store's missing
replace-the-file write and the link's one who-may condition.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 4 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | none: the product book is the reference | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.replace-write | The store has no write that replaces a row's file; `addRow` appends a row and a document and `addRowsFromRepository` appends many | a dialog that made its own row would add a row instead of replacing one, and the row would lose its name, place and assignee | code.2 | fe:data/reviewTables.ts "export async function addRow(" | proof: after a better copy is chosen the table has the same row count and the row keeps its name and assignee | kept |
| hp.one-who-may | The screen reads `mayChange` once from `mayChangeDocuments`, and the link and the store's own refusal must both use that one condition | a second who-may reading would show the link to someone the store would refuse, or refuse someone the link was shown to | code.3 | fe:clavia/reviewTables/ReviewTableScreen.tsx "const mayChange = mayChangeDocuments(table.id, me.id)" | proof: Nina (Review) sees no link and the store refuses a call made in her name | kept |
| hp.row-reading | No call starts a reading of one row: `startChatReading` reads a whole table and `rerunAnswer` pushes a done reading of one answer | the row's reading has nowhere to come from unless the store gains a per-row write, and a screen that faked one would disagree with the store the table reads | code.4 | fe:data/reviewTables.ts "export async function startChatReading(tableId: string)" | proof: the two sentences show and the row's cells read again before the mark clears | kept |
| hp.unreadable-mark | A row's unreadable mark is stored on the row, and `cellStatus` makes every cell of it read Unreadable whatever the answers say | clearing the mark and writing the row's new answers must go through the store; a dialog that cleared its own copy would leave the row Unreadable on the table | code.5 | fe:clavia/reviewTables/reviewTable.ts "if (unreadable) return 'unreadable'" | proof: a copy that reads clears the mark and the row's answers read Not yet verified, and a copy with no text keeps the mark | kept |
| hp.dialog-in-the-escape-chain | The dialog is a second floating thing, and the screen's one Escape reader hands Escape to the nearest thing open | a dialog bound to Escape on its own would close the wrong thing first, against legal-review-table.r.escape-closes-the-topmost-first | code.1 | fe:clavia/reviewTables/ReviewTableScreen.tsx "Upload a better copy</button>" | proof: Escape closes the dialog and leaves the table as it was | kept |
| hp.archived-shows-none | An archived table is still drawn for its owner and Legal Admins, and the rule says an archived table shows no link | a link that only checked the role would show on a table the rule says shows none | book.1 | legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads | proof: an archived table shows no Upload a better copy to its owner | kept |
| hp.exact-dialog-words | The dialog's sentence is the book's own text with the row's file name, and its controls are Choose a file (PDF, DOC, DOCX) and Cancel | a paraphrase or a missing Cancel leaves the screen text legal-review-row.upload-a-better-copy.t.dialog unmet | book.2 | legal-review-row.upload-a-better-copy.t.dialog | proof: the dialog shows the book's sentence with the row's file name, and Cancel closes it changing nothing | kept |
| hp.two-copies-stays-open | The page's `r.two-copies-at-once` is `status: unknown` with a two-way question for engineering | a build that picked "the later copy wins" would settle a two-way door the book still holds open | book.3 | legal-review-row.upload-a-better-copy.r.two-copies-at-once | out of slice: slice.legal-review-row-two-better-copies | kept |
| hp.table-only-copy | A better copy of a Repository or watched-folder row stays in the table only, and the Repository document or the folder's file is not changed | a dialog that wrote back to the source would change a document the rule says is left alone | book.4 | legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document | proof: a Repository row's better copy leaves the Repository's own document as it was | kept |
| hp.limit-not-passed | The table's own document cap is 10,000, read in the screen as `MAX_DOCUMENTS` | a better copy replaces a row's file and adds no row, so it cannot pass the cap; a dialog that appended a row instead would | scale.1 | fe:clavia/reviewTables/ReviewTableScreen.tsx "const MAX_DOCUMENTS = 10_000" | proof: a better copy on a 10,000-document table adds no document and is not refused | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.replace-write and hp.unreadable-mark: the row's file, its kind and its unreadable mark are store state on the row, and the sample store is the whole shape this change writes |
| Scale and read limits | hp.limit-not-passed: the 10,000-document cap is the one number near this change, and a replacement adds no row |
| Abuse | does not apply: the store's refusal is a screen-side check the ticket's sample backend stands in for, and no outside caller is reachable |
| Who may do it | hp.one-who-may and hp.archived-shows-none: the who-may conditions are the one place a wrong reading shows a control the person may not use |
| How it reaches people | does not apply: nothing is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.table-only-copy: the row's link to its Repository document or watched folder is the one link that can break |
| History that must survive a delete | does not apply: the page's `writes_history` is empty, so a better copy writes no history line |
| People part way through | does not apply: the row's assignee keeps the row, and the reading already running goes on (legal-review-row.upload-a-better-copy~legal-review-reading.l.rows) |
| Different behaviour per kind | does not apply: one kind of thing is written here, a row's file, and the file's kind only decides whether it is refused |
| Two things at the same time | hp.two-copies-stays-open: the book holds that case open for engineering, and this slice does not settle it |
| A trigger or timer that runs twice | does not apply: nothing here is triggered or timed; the reading is started once by the press |
| Old data and the move to the new rule | does not apply: the store is in memory and is re-made from the sample on every load, so no stored row has to be moved |

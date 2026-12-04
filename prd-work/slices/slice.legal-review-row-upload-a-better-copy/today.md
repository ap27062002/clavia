---
slice: slice.legal-review-row-upload-a-better-copy
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-LB-1874
made_at: 2026-12-04T02:30:00Z
status: draft
slice_kind: bug
---

# Today: an Unreadable row has no Upload a better copy, and nothing replaces its file

The table screen is on main (LB-1988, `app/src/clavia/reviewTables/ReviewTableScreen.tsx`) over the sample
store (`app/src/data/reviewTables.ts`, `app/src/data/reviewTablesSample.ts`). An Unreadable row is seeded and
drawn as one hatched lane, and the lane already draws an "Upload a better copy" button — with no click
handler and with no dialog behind it. The store has no function that replaces a row's file.

## 1. The ask
> Review table documents | Unreadable | Upload a better copy dialog › Choose a file | A row whose file gives no text offers Upload a better copy. Upload a better copy of a review table document Clavia could not read. A row whose file gave no text, even with text recognition, reads Unreadable in every cell. Those who may add documents get a line under its name with an Upload a better copy link (legal-review-row.r.an-unreadable-row-says-so-under-its-name). Upload a better copy opens a dialog; on a chosen PDF, DOC or DOCX file the row's file is replaced and Clavia reads every column for that row again. Nothing of it is built (`ours: no-code-yet`). Started from: screen.review-better-copy-dialog.choose-file. (Atlas LB-1874.)

Its rules are all decided by a person (dec.2026-10-27.pm-is-the-reference, dec.2026-11-30.review-table-roles,
dec.2026-11-30.only-pdf-doc-and-docx-become-rows, dec.2026-11-30.a-better-copy-stays-in-the-table), so no
one-way door is left open here. The one rule of the page that is still unknown
(legal-review-row.upload-a-better-copy.r.two-copies-at-once, question q.legal-review-row-two-better-copies) is
a two-way door with engineering and is not this slice's to decide.

| gap id | kind | book id | code does |
|---|---|---|---|
| n/a: no gap row | n/a | n/a | the slice is made from the ticket's own book rows; read the claims below (t.01, t.03, t.05, t.09) |

Seeds given to find_touched.py: the five decided rules of legal-review-row.upload-a-better-copy, the target
target.review-table-documents-limit, and legal-review-row.r.an-unreadable-row-says-so-under-its-name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the page's own rules are decided by | n/a: the decision is read, not changed |
| dec.2026-11-30.a-better-copy-stays-in-the-table | decisions/dec.2026-11-30.a-better-copy-stays-in-the-table.md | reads | the decision the Repository-or-folder rule is decided by | n/a: the decision is read, not changed |
| dec.2026-11-30.only-pdf-doc-and-docx-become-rows | decisions/dec.2026-11-30.only-pdf-doc-and-docx-become-rows.md | reads | the decision that only PDF, DOC and DOCX become rows | n/a: the decision is read, not changed |
| dec.2026-11-30.review-table-roles | decisions/dec.2026-11-30.review-table-roles.md | reads | the decision behind who may add documents | n/a: the decision is read, not changed |
| legal-review-reading.s.running | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the file-replaced rule: the reading state | t.09 |
| legal-review-reading.s.waiting | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the file-replaced rule: the waiting state | t.09 |
| legal-review-reading.start | part-10-review-tables/legal-review-reading/start.md | reads | named by the file-replaced rule: the reading the row starts | t.09 |
| legal-review-row | part-10-review-tables/legal-review-row/00-about.md | reads | thing of every rule on this page | n/a: the thing is read, not changed |
| legal-review-row.f.assignee | part-10-review-tables/legal-review-row/00-about.md | reads | named by the file-replaced rule: the assignee a new file keeps | n/a: the field is read, not changed |
| legal-review-row.f.file | part-10-review-tables/legal-review-row/00-about.md | reads | named by the file-replaced rule: the file a better copy replaces | t.03 |
| legal-review-row.f.file-kind | part-10-review-tables/legal-review-row/00-about.md | reads | named by the refusal rule: the kind of the chosen file | t.04 |
| legal-review-row.f.name | part-10-review-tables/legal-review-row/00-about.md | reads | named by the file-replaced rule: the name the row keeps | n/a: the field is read, not changed |
| legal-review-row.f.repository-document | part-10-review-tables/legal-review-row/00-about.md | reads | named by the Repository-or-folder rule | n/a: the field is read, not changed |
| legal-review-row.f.source | part-10-review-tables/legal-review-row/00-about.md | reads | named by the Repository-or-folder rule | n/a: the field is read, not changed |
| legal-review-row.f.unreadable | part-10-review-tables/legal-review-row/00-about.md | reads | added by reader: the mark the link shows for and the new reading clears | t.07, t.08 |
| legal-review-row.f.watched-folder | part-10-review-tables/legal-review-row/00-about.md | reads | named by the Repository-or-folder rule | n/a: the field is read, not changed |
| legal-review-row.upload-a-better-copy | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the action this slice builds | t.01, t.02 |
| legal-review-row.upload-a-better-copy.k.bad-input | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | names the refusal rule | n/a: the case row is read, not changed |
| legal-review-row.upload-a-better-copy.k.server-check | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | names the who-may rule | n/a: the case row is read, not changed |
| legal-review-row.upload-a-better-copy.k.who-may | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | names the who-may rule | n/a: the case row is read, not changed |
| legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the rule the store's table-only write must follow | t.06 |
| legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the rule the row's mark must follow | t.07 |
| legal-review-row.upload-a-better-copy.r.another-type-is-refused | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the rule the choice must follow | t.04 |
| legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the rule the link and the server check must follow | t.05, t.10 |
| legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | part-10-review-tables/legal-review-row/upload-a-better-copy.md | changes | the rule the whole change follows | t.01, t.03, t.09 |
| legal-review-row.upload-a-better-copy.t.dialog | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the dialog words the screen must match | t.02 |
| legal-review-row.upload-a-better-copy.t.read | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the words said once the row is read | t.02 |
| legal-review-row.upload-a-better-copy.t.reading | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the words said while the row is read | t.02 |
| legal-review-row.upload-a-better-copy.x.a-photo-is-refused | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the refusal rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy.x.a-repository-scan | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the Repository-or-folder rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the page's main rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy.x.nina-sees-no-link | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the who-may rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy.x.still-blank | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the still-no-text rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy.x.while-a-rerun-reads | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | named by the page's main rule | n/a: the example is read, not changed |
| legal-review-row.upload-a-better-copy~legal-review-reading.l.rows | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the ripple row the main rule carries | n/a: the ripple row is read, not changed |
| legal-review-row.upload-a-better-copy~legal-review-row.l.table | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the ripple row the main rule carries | n/a: the ripple row is read, not changed |
| legal-review-row.upload-a-better-copy~legal-review-row.s.assigned | part-10-review-tables/legal-review-row/upload-a-better-copy.md | reads | the part-way row the main rule carries | n/a: the part-way row is read, not changed |
| legal-review-table.c.is-read-only | part-10-review-tables/legal-review-table/00-about.md | reads | named by the who-may rule: an archived table shows no link | t.10 |
| legal-review-table.c.may-change-documents | part-10-review-tables/legal-review-table/00-about.md | reads | the condition the link and the server check hang off | t.05, t.10 |
| legal-review-table.f.owner | part-10-review-tables/legal-review-table/00-about.md | reads | named by the who-may rule | n/a: the field is read, not changed |
| legal-review-table.f.people | part-10-review-tables/legal-review-table/00-about.md | reads | named by the who-may rule | n/a: the field is read, not changed |
| screen.review-better-copy-dialog.k.dialogs | screens/part-10-review-tables.md | reads | the dialog case that sends to the refusal rule | t.02 |
| target.review-table-documents-limit | part-0-front/goals-duties-cost.md | reads | the target this change must not make worse | t.11 |
| screen.review-better-copy-dialog | screens/part-10-review-tables.md | reads | added by reader: the dialog the link opens | t.02 |
| screen.review-table.better-copy-link | screens/part-10-review-tables.md | reads | added by reader: the link under an Unreadable row's name | t.01 |
| legal-review-table.r.escape-closes-the-topmost-first | part-10-review-tables/legal-review-table/00-about.md | reads | added by reader: Escape closes the dialog first | t.12 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the page's rules quote; a source line of the book, not code |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the table screen; the Unreadable lane and its Upload a better copy button, the add menus, mayChange, the readings it draws |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; addRow, listRows, mayChangeDocuments, startChatReading, rerunAnswer and the row writes |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data; UNREADABLE_SEED marks one document unreadable and the row is seeded with unreadable: true |
| fe:clavia/reviewTables/reviewTable.ts | n/a | n/a | yes | added by reader: cellStatus makes every cell of an unreadable row unreadable |
| fe:clavia/reviewTables/createPageModel.ts | n/a | n/a | yes | added by reader: the refusal's words, REFUSED_FILE_WORDS, which this dialog reuses |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | An Unreadable row is drawn as one hatched lane saying "Scanned copy, so Clavia could not read the text." with an "Upload a better copy" button that has no click handler, and the book's line is "No text could be read from this file." under the name with the link. | legal-review-row.r.an-unreadable-row-says-so-under-its-name | fe:clavia/reviewTables/ReviewTableScreen.tsx "Scanned copy, so Clavia could not read the text." | no |
| t.02 | No dialog exists for the better copy: nothing in the app draws the sentence, Choose a file or Cancel, and the button opens nothing. | legal-review-row.upload-a-better-copy.t.dialog | fe:clavia/reviewTables/ReviewTableScreen.tsx "Upload a better copy</button>" | no |
| t.03 | A row is made only by `addRow`, from a document name and a way in, and by `addRowsFromRepository`; no function replaces an existing row's file or its kind. | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | fe:data/reviewTables.ts "export async function addRow(" | no |
| t.04 | Nothing refuses a file by its kind for a row: the store's `addRow` takes a document name as it is, so a file that is not PDF, DOC or DOCX is refused nowhere before upload. | legal-review-row.upload-a-better-copy.r.another-type-is-refused | fe:data/reviewTables.ts "documentName: string," | no |
| t.05 | Who may add or remove documents and re-run a row is the owner, Edit or a Legal Admin, never Review or View. | legal-review-table.c.may-change-documents | fe:data/reviewTables.ts "return role === 'owner' \|\| role === 'edit' \|\| role === 'legal-admin'" | yes |
| t.06 | Every document write stays inside the store's own table lists: `removeRow` drops the row's document from the table's sample list and nothing writes a Repository record or a watched folder's file. | legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document | fe:data/reviewTables.ts "store.documents = store.documents.filter(" | yes |
| t.07 | A row's unreadable mark is stored on the row and every cell of it reads Unreadable, whatever the cell's answer. | legal-review-row.f.unreadable | fe:clavia/reviewTables/reviewTable.ts "if (unreadable) return 'unreadable'" | yes |
| t.08 | The sample marks one document unreadable ("Orbis — Services agreement.pdf") and its row is seeded with unreadable: true. | legal-review-row.f.unreadable | fe:data/reviewTablesSample.ts "const UNREADABLE_SEED = new Set(" | yes |
| t.09 | The store starts a reading of a whole table (`startChatReading`) and `rerunAnswer` pushes a done reading of one answer, so no call starts a reading of one row's new file. | legal-review-reading.start | fe:data/reviewTables.ts "export async function startChatReading(tableId: string)" | no |
| t.10 | The screen reads `mayChange` once from `mayChangeDocuments` and gates its add menu, its file input and its row menu on it; an archived table is drawn for its owner and Legal Admins only. | legal-review-table.c.is-read-only | fe:clavia/reviewTables/ReviewTableScreen.tsx "const mayChange = mayChangeDocuments(table.id, me.id)" | yes |
| t.11 | The table's own add filter caps its documents at 10,000 in the screen, and nothing else enforces the limit. | target.review-table-documents-limit | fe:clavia/reviewTables/ReviewTableScreen.tsx "const MAX_DOCUMENTS = 10_000" | yes |
| t.12 | Escape closes the topmost floating thing first: the screen's one reader watches the document's bubble phase and hands Escape to the nearest thing open. | legal-review-table.r.escape-closes-the-topmost-first | fe:clavia/reviewTables/ReviewTableScreen.tsx "function useCloseOnEscapeOrOutside(" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds a review table or its rows | 0 |
| used-by | grep -rn "reviewTables\|ReviewTableScreen\|reviewTables.css" app/src: App.tsx, railNav.ts, the screens, the data module and the tests | 0 |
| history | the store writes a history row on every write (`touch`); nothing outside the table reads one back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts and ReviewTableScreen.tsx: the store's own sample latency and the Undo and run timers only | 0 |
| shared-code | grep -n "from '@/data/reviewTables'\|reviewTables.css" app/src: the list, the Create page, the table page, the chat and the tests all read the one module | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; a copy carries rows but no file | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second store, or the dialog replacing a file in its own copy, would make the row the table draws disagree with the row the dialog changed | legal-review-row.upload-a-better-copy | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-row.r.an-unreadable-row-says-so-under-its-name | an Unreadable row shows "No text could be read from this file." under the name with Upload a better copy, for those who may add documents | the lane says "Scanned copy, so Clavia could not read the text." and its Upload a better copy button opens nothing | wrong-fact |
| d.02 | t.02 | legal-review-row.upload-a-better-copy.t.dialog | the dialog says "<file> has no text Clavia could read. Upload a PDF or Word copy and Clavia reads it again." with Choose a file (PDF, DOC, DOCX) and Cancel | no dialog, sentence, control or Cancel exists | wrong-fact |
| d.03 | t.03 | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | a chosen PDF, DOC or DOCX replaces the row's file, keeps its name, place and assignee, and every column is read again | no write replaces a row's file or its kind | wrong-fact |
| d.04 | t.04 | legal-review-row.upload-a-better-copy.r.another-type-is-refused | a file that is not PDF, DOC or DOCX is refused before upload, and the row is left as it was | the store takes any document name and refuses nothing | wrong-fact |
| d.05 | t.09 | legal-review-reading.start | the row's reading starts on the better copy, waiting behind a reading already running | the store starts a reading of a whole table or one answer; nothing reads one row's new file | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02, t.03, t.04 and t.09: the lane, its words, the dialog, the file write, the refusal and the row's reading do not exist, so the code must follow the book.
- t.05, t.06, t.07, t.08, t.10, t.11 and t.12 are already true and are only read: the who-may condition, the table-only document writes, the unreadable cell status, the seeded unreadable row, the screen's one mayChange read, the 10,000-document cap, and Escape closing the topmost thing first.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the dialog's reads and writes answer from `app/src/data/reviewTables.ts`, which keeps them in memory for the session and marks them sample data (the ticket's decision, and the store question does not fire). | no | t.03, t.09 |
| o.02 | The reading the row starts is drawn the way the table screen already draws a running reading (its own `running` column state and the chat's reading row); this slice starts the row's reading and says the two sentences, and the reading row's own shape stays LB-1989's. | no | t.09 |

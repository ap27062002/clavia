---
slice: slice.lb-1987-create-new-review-table-page
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1987
made_at: 2026-12-02T17:48:00Z
status: draft
slice_kind: bug
---

# Today: nothing of the Create New Review Table page exists in the app

The code was read on branch agent/loop-lreca6db242fc8d5307b0d6081, off origin/main (74843a2a3).

## 1. The ask
> Review Tables 2: the Create New Review Table page

(Atlas LB-1987, parent LB-1985.) Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six
tickets under LB-1985, matching the prototype completely, with the backend hard coded in the app; where the book says
nothing about, or differs from, a control the prototype shows, the book changes to fit the prototype (decided_by
Harshal Kotti). This ticket builds the Create page on the merged LB-1986 foundation
(`app/src/data/reviewTables.ts` + `reviewTablesSample.ts`, the list and its rail item, PR #1217).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.review-create-page.lb-1987 | rule-differs | screen.review-create-page | the page and its ten controls do not exist; the list toasts that the Create page comes with LB-1987 |
| rule-differs:feat.review-table-start.scope.create-page.lb-1987 | rule-differs | feat.review-table-start.scope.create-page | the Create page's scope row names the back link, quill, heading, ask box, + menu and Send, and none is built |
| rule-differs:legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types.lb-1987 | rule-differs | legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | nothing refuses a file that is not PDF, DOC or DOCX before upload |

Seeds given to find_touched.py: screen.review-create-page, its ten controls, and
legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else, feat.review-table-start.scope.create-page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.review-create-page | screens/part-10-review-tables.md | changes | seed: the page itself is built here | t.01, t.02 |
| screen.review-create-page.back | screens/part-10-review-tables.md | reads | seed: the back link to the list | n/a: no code of its own; it is drawn with the page |
| screen.review-create-page.ask-box | screens/part-10-review-tables.md | reads | seed: the ask box's words and drop target | n/a: no code of its own; it is drawn with the page |
| screen.review-create-page.chip-remove | screens/part-10-review-tables.md | reads | seed: a chip's × takes the chip off | n/a: no code of its own; it is drawn with the page |
| screen.review-create-page.plus-menu | screens/part-10-review-tables.md | changes | seed: the + menu holds two items after dec.2026-12-03.the-create-pages-plus-menu-has-two-items | t.08 |
| screen.review-create-page.upload-files | screens/part-10-review-tables.md | reads | seed: Upload files opens the computer's chooser | n/a: no code of its own; it is drawn with the page |
| screen.review-create-page.repository | screens/part-10-review-tables.md | changes | seed: the item reads Add from Repository after dec.2026-12-03.the-create-pages-plus-menu-has-two-items | t.10 |
| screen.review-create-page.sharepoint | screens/part-10-review-tables.md | changes | seed: the item leaves this menu (dec.2026-12-03.the-create-pages-plus-menu-has-two-items) | t.09 |
| screen.review-create-page.google-drive | screens/part-10-review-tables.md | changes | seed: the item leaves this menu (dec.2026-12-03.the-create-pages-plus-menu-has-two-items) | t.09 |
| screen.review-create-page.drop-files | screens/part-10-review-tables.md | reads | seed: files dragged onto the box show as chips | n/a: no code of its own; it is drawn with the page |
| screen.review-create-page.send | screens/part-10-review-tables.md | reads | seed: Send is on once there is text or a chip | t.03 |
| feat.review-table-start.scope.create-page | part-10-review-tables/feature-review-table-start.md | changes | seed: the Create page's scope row: its back link, quill, heading, ask box with chips, + menu of four ways, drag and Send | t.01, t.02 |
| legal-review-row | part-10-review-tables/legal-review-row/00-about.md | reads | thing of the seeded rule below | n/a: the thing is read, not changed |
| legal-review-row.f.file-kind | part-10-review-tables/legal-review-row/00-about.md | reads | named by the seeded rule: the kind a refused file has no row of | t.04 |
| legal-review-row.add-from-the-computer | part-10-review-tables/legal-review-row/add-from-the-computer.md | reads | the action page the seeded rule belongs to | n/a: the action is read, not changed |
| legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else | part-10-review-tables/legal-review-row/add-from-the-computer.md | reads | seed: another type is refused before upload | t.04 |
| legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx | part-10-review-tables/legal-review-row/add-from-the-computer.md | reads | the words a refused file is answered with | t.04 |
| legal-review-row.add-from-the-computer.k.bad-input | part-10-review-tables/legal-review-row/add-from-the-computer.md | reads | named by the seeded rule: the bad-input case | n/a: the case row is read, not changed |
| legal-review-row.add-from-the-computer.x.a-txt-is-refused | part-10-review-tables/legal-review-row/add-from-the-computer.md | reads | named by the seeded rule: its example | n/a: the example is read, not changed |
| legal-review-row.add-from-the-repository.k.bad-input | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | names the seeded rule: the Repository picker's bad-input case | n/a: the case row is read, not changed |
| legal-review-row.add-as-rows.k.bad-input | part-10-review-tables/legal-review-row/add-as-rows.md | reads | names the seeded rule: the add's bad-input case | n/a: the case row is read, not changed |
| legal-review-row.add-as-rows.x.grace-uploads-three | part-10-review-tables/legal-review-row/add-as-rows.md | reads | named by the seeded rule: its example | n/a: the example is read, not changed |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision behind the Create page's chips, Send and draft rows | n/a: the decision is read, not changed |
| legal-review-chat.send-from-the-create-page | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | changes | added by reader: the action Send starts, whose page the seeded rule and the send rules live on | t.03, t.05 |
| legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: chips above the text show what was chosen | n/a: no code of its own; it is drawn with the page |
| legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: Send is off with no text and no chip | t.03 |
| legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | changes | added by reader: the Create page refuses a file that is not PDF, DOC or DOCX before upload | t.04 |
| legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: Send opens a new chat with the person's words | n/a: this ticket opens no chat; the table screen is LB-1988's |
| legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: which table start the send begins | n/a: the table screen is LB-1988's |
| legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: what was typed is kept as a draft | n/a: the draft is kept when the page is built; LB-1988 completes it |
| legal-review-chat.send-from-the-create-page.k.empty-input | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | reads | added by reader: the empty-input case Send is off for | t.03 |
| screen.review-add-files-menu | screens/part-10-review-tables.md | changes | added by reader: its `where` cell named the Create page's four sources, which dec.2026-12-03.the-create-pages-plus-menu-has-two-items changes | t.11 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | n/a | n/a | yes | the list and its New review table menu: the two items toast that the Create page comes with LB-1987 |
| fe:clavia/reviewTables/reviewTables.css | n/a | n/a | yes | the list's styles: `.rt-list`, the header, the menus; the Create page's styles are added here |
| fe:App.tsx | n/a | n/a | yes | the Shell's routes: `/review-tables` behind `LegalOnly`; no Create-page route |
| fe:clavia/railNav.ts | n/a | n/a | yes | the Review Tables rail item, after the Repository, for the Legal side only |
| fe:data/reviewTables.ts | n/a | n/a | yes | the sample store: `createReviewTable` makes a table and writes its history row; `addRow` takes a document name and no kind |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | the sample data the store answers from; every answer is sample data |
| fe:clavia/shared/EmptyState.tsx | n/a | n/a | yes | the app's one empty state, which the page's states are drawn with |
| fe:clavia/reviewTables/CreateReviewTablePage.tsx | n/a | n/a | yes | added by reader: the Create page built by #1244, whose + menu draws the four rows this slice changes |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Create page is nowhere: the list's New review table menu answers its Start from a template item with a toast that the page comes with LB-1987, and nothing draws a back link, a heading, an ask box, chips or a + menu. | screen.review-create-page | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "if (n.key === 'tpl') navigate('/review-tables/new')" | no |
| t.02 | No route reaches a Create page: the Shell registers the Review Tables list and no page under it. | screen.review-create-page | fe:App.tsx "import ReviewTablesListScreen from '@/clavia/reviewTables/ReviewTablesListScreen'" | no |
| t.03 | The sample store can already make a table and write its history row, so the page's Send has a store call to make; nothing calls it yet. | legal-review-chat.send-from-the-create-page | fe:data/reviewTables.ts "store.history.push({ id: nextId('his'), tableId: t.id" | no |
| t.04 | Nothing in the app refuses a file by its kind: the store's `addRow` takes a document name and adds it, so a file that is not PDF, DOC or DOCX is refused nowhere before upload. | legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | fe:data/reviewTables.ts "documentName: string," | no |
| t.05 | The store answers from sample data with no backend behind it, and keeps every change in memory for the session. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |
| t.06 | The app's own empty state is what a Review Tables page's states are drawn with, as the list draws its own. | screen.review-create-page | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "title=\"The review tables could not be read\"" | yes |
| t.07 | The Review Tables rail item and its page are for the Legal side only, and the Create page's route keeps that. | legal-review-table.r.for-the-legal-team-only | fe:clavia/railNav.ts "{ to: '/review-tables', label: 'Review Tables', icon: 'review-tables', legalOnly: true }," | yes |
| t.08 | The Create page's + menu draws four rows, Upload files, Repository, SharePoint and Google Drive, where the prototype draws two: Upload files and Add from Repository. | screen.review-create-page.plus-menu | fe:clavia/reviewTables/CreateReviewTablePage.tsx "menuRow('upload', 'Upload files', UPLOAD)" | no |
| t.09 | The SharePoint and Google Drive items are drawn in the Create page's + menu, off, reading the Connect-in-Settings words, where the book now keeps them only under Add files. | screen.review-create-page.sharepoint | fe:clavia/reviewTables/CreateReviewTablePage.tsx "menuRow('sharepoint', 'SharePoint'" | no |
| t.10 | The + menu's second item reads Repository, where the prototype's own second item and the book's Add files row read Add from Repository. | screen.review-create-page.repository | fe:clavia/reviewTables/CreateReviewTablePage.tsx "menuRow('repository', 'Repository', REPOSITORY)" | no |
| t.11 | The Add files menu row's `where` cell named the Create page's four sources as the menu it keeps; the Create page now holds two. | screen.review-add-files-menu | fe:clavia/reviewTables/CreateReviewTablePage.tsx "className=\"rt-cr-menu\" role=\"menu\"" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds one | 0 |
| used-by | grep -rn "reviewTables\|ReviewTablesListScreen" app/src: App.tsx, railNav.ts, the list screen, its test, the data module and its test | 0 |
| history | the store writes a history row when a table is made; nothing outside the table reads one back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency only, nothing timed | 0 |
| shared-code | grep -n "from '@/data/reviewTables'\|reviewTables.css" app/src: the list screen and its test; every later Review Tables screen joins them | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; no copy carries a new screen | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second store, or a screen holding its own files, would make the Create page and the list disagree about the tables one person just made | legal-review-chat.send-from-the-create-page | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.review-create-page | the page exists, in the list's place, and its ten controls are the book's | no page or control of it exists | wrong-fact |
| d.02 | t.02 | screen.review-create-page | the page is reached from the list and is its own page | no route reaches it | wrong-fact |
| d.03 | t.03 | legal-review-chat.send-from-the-create-page | Send starts the table start that fits what was sent | the store can make a table but no screen calls it | missing-in-book |
| d.04 | t.04 | legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | a file that is not PDF, DOC or DOCX is refused before it is uploaded | the store takes any document name and refuses nothing | wrong-fact |
| d.05 | t.05 | none | no book row names the sample store | every read and write answers from sample data held in memory | missing-in-book |
| d.06 | t.08 | screen.review-create-page.plus-menu | after dec.2026-12-03.the-create-pages-plus-menu-has-two-items the + menu holds Upload files and Add from Repository | the menu draws four rows | wrong-fact |
| d.07 | t.09 | screen.review-create-page.sharepoint | after dec.2026-12-03.the-create-pages-plus-menu-has-two-items the folder items are only under Add files | both folder items are drawn on the Create page, off | wrong-fact |
| d.08 | t.10 | screen.review-create-page.repository | after dec.2026-12-03.the-create-pages-plus-menu-has-two-items the item reads Add from Repository | it reads Repository | wrong-fact |
| d.09 | t.11 | screen.review-add-files-menu | after dec.2026-12-03.the-create-pages-plus-menu-has-two-items the Create page's + menu holds two sources | the code draws the Create page's own menu | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.04: nothing of the Create page, its route, its Send or its file refusal exists, so the code must follow the book and the prototype.
- t.05, t.06 and t.07 are already true and are only read: the sample store is in place, the app's empty state is reusable, and the rail item and its page are for the Legal side only.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the Create page's Send writes a table into `app/src/data/reviewTables.ts`, which keeps it in memory for the session and marks it sample data (the ticket's decision, and `q.legal-review-table-store` does not fire). | no | t.03, t.05 |
| o.02 | The table screen is LB-1988, which is not on main: on Send the page routes to a plain placeholder that says the table screen comes with LB-1988, as the list's row Open does. | no | t.03 |
| o.03 | The folder ways (SharePoint, Google Drive) show their own pickers in LB-1988: here the items exist in the + menu with the book's words, and what they open is that ticket's. | no | t.01 |

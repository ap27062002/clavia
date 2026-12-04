---
id: hard-parts.slice.lb-1987-create-new-review-table-page
kind: hard-parts
slice: slice.lb-1987-create-new-review-table-page
change: chg.2026-12-02.lb-1987-create-review-page
status: done
---

# Hard parts: slice.lb-1987-create-new-review-table-page

The change builds the Create page and moves one look-only control: the + menu's two items. It touches no
action page of its own beyond `legal-review-chat.send-from-the-create-page`, whose reads and writes answer
from the sample store in the app. The five finders read the book, the code, the reference docs (none), the
findings file (none) and the code's own read limits (none), and the judge kept four hard parts.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-store-for-the-new-page | The Create page must write its table through the one sample store, and a second store or a screen holding its own files would make the list and the page disagree | the store is module state in memory, so a screen that keeps its own array makes a table the person just made invisible on the list | code.1 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: a table made on the Create page shows on the Review Tables list at once | kept |
| hp.refusal-sits-in-front-of-the-store | The store's `addRow` takes a document name and no kind, so the refusal must sit in front of the store call | the book refuses another type before upload and names the words, and the store's own shape offers no kind to check | code.2 | fe:data/reviewTables.ts "documentName: string," | proof: a .txt dropped on the Create page gets no chip and the box says Only PDF, DOC and DOCX files can be added. | kept |
| hp.send-makes-one-table | `createReviewTable` already writes the table and its history row, so Send must not make a second one | a page that makes the table itself and then calls the store would leave two rows on the list for one Send | code.3 | fe:data/reviewTables.ts "store.tables.unshift(t)" | proof: one Send leaves exactly one new row on the list | kept |
| hp.two-menus-write-one-sentence | The Add files menu's row named the Create page's + menu as the menu that keeps its four sources, so the two menus sit in one sentence | the row says "the Create page's + menu keeps its four sources"; a later change to Add files may put the four back on the Create page, and the book would say both | book.1 | screen.review-add-files-menu | out of slice: slice.lb-1988-review-table-documents | kept |
| hp.the-refusal-names-the-smaller-menu | The refusal rule lists the places a file comes from, so a change to the + menu moves the rule's own sentence with it | the rule names "Upload files, SharePoint or Google Drive"; left as it is it would name two items the menu no longer holds, and the sentence is the one the box's refusal stands on | book.2 | legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | proof: the box says Only PDF, DOC and DOCX files can be added. for a refused file, and the rule names the + menu's Upload files and a drop | kept |
| hp.folder-rows-take-their-words-with-them | The Create page's folder-source rows are on the page and in the Add files menu at once, so removing them from one place must not change what the other shows | both rows read the same rule, and their Connect-in-Settings words and off state must stay exactly as they are under Add files | book.3 | legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off | proof: under Add files, SharePoint and Google Drive still show off, reading Connect SharePoint in Settings, with the platform-team hover | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.one-store-for-the-new-page, hp.refusal-sits-in-front-of-the-store: the store is module state in memory, and this change adds no field to it |
| Scale and read limits | does not apply: the page reads one template list and the chips on it, with no paging and no read limit |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and a file that is not taken is refused before anything is stored |
| Who may do it | does not apply: the page and its route keep the book's own Legal-only condition, and this change moves no item that a role check depends on |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.folder-rows-take-their-words-with-them, hp.the-refusal-names-the-smaller-menu: the folder items are named by the page's rows and the Add files menu's rows and by one rule, so taking them off the page must leave the other place whole |
| History that must survive a delete | does not apply: the sample's history rows are written by `createReviewTable` and nothing outside the table keeps an id of it |
| People part way through | does not apply: a person is on a page, not inside a run, a queue or a wait, so nobody is part way through anything |
| Different behaviour per kind | does not apply: the page's chips are one kind of thing, a document, and the one template chip names the table |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed |
| Old data and the move to the new rule | hp.send-makes-one-table: the store may already hold a table from the same store's earlier use, so Send must make its table once, through the store's own create |

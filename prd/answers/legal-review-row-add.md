---
id: book.answer-legal-review-row-add
kind: generated
title: What happens when someone does this: Add documents to a review table from the computer or the Repository
status: generated
---

# What happens when: Add documents to a review table from the computer or the Repository

Action `legal-review-row.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add.md](../part-10-review-tables/legal-review-row/add.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Make a review table from documents sent in the chat; the action Search the Repository and put what is found in a review table; the action Duplicate a review table; the action Add documents to a review table by asking Clavia in its chat.
- **Where the code starts it:** `screen.review-add-files-menu.upload-files`, `screen.review-table.drop-files`, `screen.review-repository-picker.add`, `screen.review-create-page.send`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-30 (chg.2026-11-30.split-row-add). It held 13 main rules, and one ticket may reach at most 10
(check R39). It is split along its triggers, grouped by where the documents come from (kind.legal-review-source): the
triggers that bring files from the computer, the triggers that bring Repository documents, and the rules every
add shares, with the duplicate and the Create page's Send. Every
rule, example, case row, ripple row, part-way row, screen text row and question moved to one of these, under the
new action's id:

- legal-review-row.add-from-the-computer: files from the computer: Upload files, files dropped on the table (screen.review-add-files-menu.upload-files, screen.review-table.drop-files), and files sent in the chat (legal-review-table.start-from-sent-documents); kind.legal-review-source.upload.
- legal-review-row.add-from-the-repository: documents from the Repository: Add N rows in Add from Repository (screen.review-repository-picker.add), a search start (legal-review-table.start-from-a-search) and a chat add (legal-review-row.add-from-chat); kind.legal-review-source.repository.
- legal-review-row.add-as-rows: what every add does once the documents are picked (feat.review-table-documents.scope.after-picking); a duplicate (legal-review-table.duplicate) and the Create page's Send (screen.review-create-page.send) start it.

What the page said before it was split:

The owner, an Edit person or a Legal Admin adds documents to a review table: files from the
computer (Upload files, or dragged onto the table) or signed documents from the Repository picker
("Add from Repository"). Each document becomes one row at the end of the table, and every column the
table already has is read for the new rows only (legal-review-reading.start). The table's starts and a
duplicate add their rows through this action too, and so does a confirmed chat add
(legal-review-row.add-from-chat). SharePoint and Google Drive picks are
legal-review-row.add-from-a-folder-service. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/add.md](../part-10-review-tables/legal-review-row/add.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

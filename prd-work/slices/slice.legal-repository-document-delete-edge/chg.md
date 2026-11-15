---
id: chg.2026-11-14.repository-delete-edge-cases
kind: change
title: Delete's edge cases follow the book, end to end
slice: slice.legal-repository-document-delete-edge
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# Delete's edge cases follow the book, end to end

## 1. Why
LB-740 and the gap scan confirm three edge rules of Delete with no code following them yet: a row
still In process cannot be deleted, a gone document refuses what an open page sends, and leaving
the page or closing the browser while the message shows deletes the document for good. The delete
automation's plan step already answers the first two; none of the three can be reached without the
Repository's own Delete controls, which this slice must still wire.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, t.01 |
| legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, t.02 |
| legal-repository-document.delete.r.leaving-the-page-sends-it | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.delete.r.leaving-the-page-sends-it, t.03, d.01 |
| legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | changed | part-6-vault/legal-repository-document/delete.md | decided: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it |
| legal-repository-document.delete.r.when-the-delete-is-made | changed | part-6-vault/legal-repository-document/delete.md | decided: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-delete-edge-cases
why: LB-740; the gap scan's three confirmed rows for this slice
decisions: [dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer]
added: []
changed: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, legal-repository-document.delete.r.leaving-the-page-sends-it, legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.when-the-delete-is-made]
removed: []
```

### part-6-vault/legal-repository-document/delete.md, 2. Rules

#### legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends · A gone document refuses what a page still showing it sends
**If** a save, a download or a second delete arrives for a document that is already gone (deleted for good or erased), **then the system shall** refuse it with "This document was deleted.", change nothing, and the page that sent it shall show the document as deleted, with the way back to the list.

#### legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted · A row still In process cannot be deleted
**If** a Legal user picks Delete on a row still In process, **then the system shall** refuse with "<name> is still being imported." and open no dialog.

#### legal-repository-document.delete.r.leaving-the-page-sends-it · Leaving the page or closing the browser while the message shows deletes the document
**When** a Legal user leaves the Repository, opens a document, or closes the browser while the "<name> deleted." message still shows, **the system shall** delete the document for good then, as if the message had gone, and the message shall go with it, so Undo is no longer offered.

#### legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows · A browser cut off while the message shows
**If** the browser crashes, or loses its connection, while the "<name> deleted." message still shows, **then the system shall** still delete the document for good once the message's time is up, since no Undo can arrive.

#### legal-repository-document.delete.r.when-the-delete-is-made · The delete is made on the server, held from the press until the message goes
**The system shall** hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first, or at once when the person leaves the Repository, opens a document or closes the browser, and until then keep the document stored and shown to other Legal users.

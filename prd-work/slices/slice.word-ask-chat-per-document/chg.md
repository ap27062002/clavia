---
id: chg.2026-11-13.word-ask-chat-per-document
kind: change
title: Ask Clavia in Word keeps a chat only while you work in its document
slice: slice.word-ask-chat-per-document
status: open
---

# Ask Clavia in Word keeps a chat only while you work in its document

## 1. Why
LB-759: in Word on the web, opening a second document in the same browser tab reopened the first
document's Ask Clavia chat, and Clavia answered about the wrong contract. The fix touches app/src only:
`fe:ask/savedChat.ts` keeps the Word tab's one chat with the url of the document it was had in, and
`fe:ask/AskScreen.tsx` reads that url once Office is ready and drops a chat kept for any other document, so a
reload keeps the chat and another document starts a new one (Apoorva Ankit on the ticket: "session means
until the user is working in that document, a reload should not kill the session"); a document with no url
keeps its chat in memory only, and the old shared key is cleared. The request side pane is unchanged. No backend change, and no book row changes
here; the Word add-in's pages, with two PM questions, are owed as book work
(f.2026-11-13-word-ask-tab-has-no-book-page).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.where-the-chat-is-kept | n/a | part-4-requests/legal-document/ask-in-pane.md | kept as written; the Word tab now follows it too; why: sibling-differs:legal-document.ask-in-pane.r.where-the-chat-is-kept.word-one-chat-per-tab, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.word-ask-chat-per-document
why: the Word Ask tab kept one chat per browser tab; the code keeps it only for the document it was had in, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

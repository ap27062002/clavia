---
id: dec.2026-12-02.start-in-chat-is-question-first
kind: decision
title: Start in chat opens a question-first page; Clavia searches, lists what it found ticked, and proposes columns
status: agreed
---

# Start in chat opens a question-first page; Clavia searches, lists what it found ticked, and proposes columns

## 1. Question
Start in chat opened the Create page, where the person adds documents and says what they need. The new design starts from a question. Which?

## 2. Choice

```decision
id: dec.2026-12-02.start-in-chat-is-question-first
question: Start in chat opened the Create page, where the person adds documents and says what they need. The new design starts from a question. Which?
options: [the question-first page: What do you want to find out?, one ask box, All sources, example questions; Clavia searches, lists the documents ticked, proposes columns as cards with ×, then makes the table; Start from a template keeps the Create page | keep the Create page for Start in chat]
chosen: the question-first page: What do you want to find out?, one ask box, All sources, example questions; Clavia searches, lists the documents ticked, proposes columns as cards with ×, then makes the table; Start from a template keeps the Create page
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "**Start in chat is question-first.**" and pm:request-2026-12-02-review-tables-new-design.md "It has one ask box. Under it is the scope, which reads **All sources**, and a few example questions to start from." and pm:request-2026-12-02-review-tables-new-design.md "It lists the documents with every one ticked, and the person can untick any of them." and pm:request-2026-12-02-review-tables-new-design.md "with one card per column (name and question), each with a × to remove it. Then it makes the table." and pm:request-2026-12-02-review-tables-new-design.md "Start from a template keeps the Create page".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-start.scope.question-first, legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked, legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards, legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents, legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out, legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question, screen.review-create-page, screen.review-question-page, screen.review-tables-list.new-start-in-chat, screen.review-question-page.k.where-items-show, screen.review-found-documents.k.figures, screen.review-found-documents.k.where-items-show, screen.review-proposed-columns.k.where-items-show, legal-review-chat.send-from-the-question-page.t.all-sources, legal-review-chat.send-from-the-question-page.t.ask-a-question, legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out, legal-review-table.start-from-a-question.t.found-n-documents, legal-review-table.start-from-a-question.t.ill-add-these-columns]
may_change_if: people need to pick documents by hand before asking
```

## 3. Why
The PM's second round of answers settled the scope (dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named), the press of Build table and answer (q.legal-review-table-question-how-the-table-is-made) and the new chat Send opens (q.legal-review-chat-question-page-opens-a-chat). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).

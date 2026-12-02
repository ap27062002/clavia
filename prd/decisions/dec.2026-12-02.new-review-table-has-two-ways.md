---
id: dec.2026-12-02.new-review-table-has-two-ways
kind: decision
title: New review table has two ways: Start in chat and Start from a template
status: agreed
---

# New review table has two ways: Start in chat and Start from a template

## 1. Question
New review table offered three ways (Start in chat, Start from a template, Start from the Repository); the new design offers Start in chat, Start from a template and Review a Vault. Which ways stay?

## 2. Choice

```decision
id: dec.2026-12-02.new-review-table-has-two-ways
question: New review table offered three ways (Start in chat, Start from a template, Start from the Repository); the new design offers Start in chat, Start from a template and Review a Vault. Which ways stay?
options: [Start in chat and Start from a template; Start from the Repository goes, as Start in chat searches every source | keep all three ways]
chosen: Start in chat and Start from a template; Start from the Repository goes, as Start in chat searches every source
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "The New review table menu has two choices: Start in chat, and Start from a template." and pm:request-2026-12-02-review-tables-new-design.md "Start from the Repository goes too, because Start in chat already searches every source.".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-tables-list.scope.new-review-table-menu, feat.review-table-start.scope.create-page, feat.review-table-start.scope.from-the-repository-way, feat.review-table-start.scope.from-the-create-page, legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows, legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat, screen.review-repository-picker, screen.review-tables-list.new-start-from-the-repository]
may_change_if: people miss picking Repository documents by hand to start a table
```

## 3. Why
The Repository stays a source in Add files and in Start in chat's search. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).

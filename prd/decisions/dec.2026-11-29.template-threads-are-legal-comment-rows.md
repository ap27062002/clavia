---
id: dec.2026-11-29.template-threads-are-legal-comment-rows
kind: decision
title: A template's comment threads are legal_comment rows with a template id
status: agreed
---

# A template's comment threads are legal_comment rows with a template id

## 1. Question
How are a template's comment threads stored: as part-4's `legal_comment` rows with a template id, or as a table of their own?

## 2. Choice

```decision
id: dec.2026-11-29.template-threads-are-legal-comment-rows
question: How are a template's comment threads stored: as part-4's `legal_comment` rows with a template id, or as a table of their own?
options: [`legal_comment` rows with a template id, as playbook comments are; one row is one thread, with its replies inside | a table of their own, one row per thread, with the same shape]
chosen: `legal_comment` rows with a template id, as playbook comments are; one row is one thread, with its replies inside
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "rows with a template id, as playbook comments are; one row is one thread, with its replies inside"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-comment-store]
changes: [legal-template-comment.f.template, legal-template-comment.f.anchor, legal-template-comment.f.words, legal-template-comment.f.author, legal-template-comment.f.replies, legal-template-comment.f.made-on, legal-template-comment.f.state, legal-template-comment.l.template, legal-template-comment.l.author, legal-template-comment.l.reply-author, legal-template-comment.conflict.two-homes-for-comments]
may_change_if: template threads need something a legal_comment row cannot hold
```

## 3. Why
Vinay Khatri answered q.legal-template-comment-store on a card on 2026-11-29, taking the recommended option. It is one-way: it sets the stored shape. A template thread is one `legal_comment` row with a template id, its replies inside it, as a playbook thread is one with a playbook id (dec.2026-11-02.playbook-comments-are-legal-comments); its request and document ids stay empty, so no request read lists it. The thing's page and its actions stay in part-3 (dec.2026-11-26.template-comments-live-in-part-3).

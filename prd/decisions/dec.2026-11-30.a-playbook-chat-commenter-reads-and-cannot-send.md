---
id: dec.2026-11-30.a-playbook-chat-commenter-reads-and-cannot-send
kind: decision
title: A Commenter on a playbook's chat reads it and is told in the box's place that they cannot change it
status: agreed
---

# A Commenter on a playbook's chat reads it and is told in the box's place that they cannot change it

## 1. Question
A playbook's chat can be shared as Admin, Contributor or Commenter. A Commenter may read the chat
and the playbook and comment, and may not send (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only).
What does the chat show them where the composer would be? Today nothing at all: the box is hidden.

## 2. Choice

```decision
id: dec.2026-11-30.a-playbook-chat-commenter-reads-and-cannot-send
question: What does a playbook's chat show a Commenter where the composer would be?
options: [the templates' box's words, "You can comment on this playbook but not change it."; nothing, as today]
chosen: the templates' box's words, "You can comment on this playbook but not change it."
reason: engineering, 2026-11-30, on Atlas LB-1359 (Harshal Kotti's decision, option A): the same reader in a templates chat is told why its box is shut (legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send, legal-template.start-editing-with-chat.t.commenter-box "You can comment on this template but not change it."), and a playbook's chat that silently draws no box reads as a broken screen. The words are screen text in one chat, so it is two-way.
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send, chat-thread.playbook-thread.t.commenter-chat-box, chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send]
may_change_if: the PM wants other words, or wants the comment control itself drawn in that box
```

## 3. Why
LB-1359 (automated QA, 2026-11-28): in a playbook's chat the box's place was empty for a person the
chat lets read but not write. The reader is right (a Commenter works on the playbook from the
comments beside it, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers); what is missing is
the word that says why the box is not there. The templates' chat already carries the same sentence
for the same reader, so the playbook copies its shape rather than inventing words.

It is two-way: screen text in one chat. Nothing new is stored, no permission changes, and a
Commenter's rights are exactly as dec.2026-11-13.a-chat-commenter-reads-the-playbook-only left them.

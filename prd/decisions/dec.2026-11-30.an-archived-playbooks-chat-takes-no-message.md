---
id: dec.2026-11-30.an-archived-playbooks-chat-takes-no-message
kind: decision
title: An archived playbook's chat shuts its box and says to restore it to a draft first
status: agreed
---

# An archived playbook's chat shuts its box and says to restore it to a draft first

## 1. Question
While a playbook is archived, what does its chat do? Today the box stays open, a message can be
sent, and Clavia replies that it changed the playbook, while the import refuses the change.

## 2. Choice

```decision
id: dec.2026-11-30.an-archived-playbooks-chat-takes-no-message
question: While a playbook is archived, what does its chat do?
options: [the chat's box is shut, with no send, and says to restore it to a draft first; the box stays open and a refusal is shown only after the agent replies]
chosen: the chat's box is shut, with no send, and says to restore it to a draft first
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1359: option A. An archived playbook takes no change (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only, dec.2026-11-02.playbook-delete-and-archive), so a box that takes a message and a reply that claims a change are both wrong; the templates' chat already shuts its box the same way (legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change), and the import keeps showing its own refusal reason (obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import).
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message, chat-thread.playbook-thread.t.archived-chat-box, chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message]
may_change_if: the PM wants the box to stay open and the refusal to arrive after a reply, or wants different words on it
```

## 3. Why
LB-1359 (automated QA, 2026-11-28): in an archived playbook's chat the box stayed open, so a
message went out and Clavia's reply claimed a change it could not make; the import then refused it
with its own reason ("…is archived, so this import was not applied. Restore it to a draft first.",
`be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json`). The refusal is right and is
kept; what is wrong is the box that offers the message at all.

It is two-way: shutting the box is screen layout in one chat, nothing new is stored, no permission
changes and nothing is sent to anyone. Engineering decided it on 2026-11-30, so no PM answer is
needed. The words on the box are the same sentence the templates' chat already carries
(`fe:clavia/templates/chat/TemplateChatThread.tsx` "This template is archived. Restore it to a draft
to change it."), and the chat stays readable: only the box goes.

---
id: chg.2026-12-02.lb-1994-edit-with-chat-opens-the-pressed-template
kind: change
title: Edit with Chat keeps the pressed template beside the chat
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
status: open
skill_version: git:082da3a2b files:d57ff6c2
---

# Edit with Chat keeps the pressed template beside the chat

## 1. Why
Atlas LB-1994: a chat that built two templates is kept by both. Edit with Chat on the first opens its route, but the
panel shows the other one: the template cards read back from the chat's history open the newest one beside it. The
rule chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside is decided and kept word for word;
the code follows it. In a chat opened by Edit with Chat, the history's cards never switch the panel; only a template
a reply of this visit makes opens beside it (the first of a reply's templates, conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside),
and every other is a click away on its card (slice.lb-2019-template-card-in-the-reply). No stored field changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | changed | part-1-chat/chat-thread/template-thread.md | target text kept; the code must follow it: the pressed template stays beside the chat while its history is read back; why: d.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1994-edit-with-chat-opens-the-pressed-template
why: the cards read back from a shared chat's history swapped the pressed template for the last one the chat built; the decided rule is kept and the code follows it
decisions: []
added: []
changed: [chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside]
removed: []
```

### part-1-chat/chat-thread/template-thread.md, 2. Rules

#### chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside · Edit with Chat opens the chat the template keeps, with that template beside it
**When** somebody presses Edit with Chat on a template, **the system shall** open the chat whose id the template keeps as its conversation, the same chat for every person and every device, and put that template beside it in the canvas (canvas.open-template); when the chat is the conversation of several templates, it is this one that opens beside it and that the chat's changes go to.

```rule
id: chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside
ears: event
uses: [legal-template.f.conversation, legal-template.l.conversation, chat-thread.f.id, canvas.open-template, legal-template.r.list-share-and-chat-share-are-one-list]
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too, chat-thread.template-thread.x.one-chat-three-templates, chat-thread.template-thread.x.a-reply-still-running-goes-on]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "on the template page opens the template's conversation with the template beside it (the Playbook way). Shared with the template's chat-share people (§B1.1)."
  - pm:request-2026-11-26-templates.md "When that chat made several templates, it opens with this template beside it, and changes go to it."
  - pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it. Same as Playbook."
```

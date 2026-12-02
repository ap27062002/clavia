---
id: chg.2026-11-30.lb-1359-an-archived-playbooks-chat-takes-no-message
kind: change
title: An archived playbook's chat shuts its box
slice: slice.lb-1359-archived-playbook-chat-takes-no-message
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# An archived playbook's chat shuts its box

## 1. Why
LB-1359 (automated QA run, 2026-11-28, case qa.flow.playbooks-build.archived-import-skipped): in an
archived playbook's chat the box took a message, Clavia's reply claimed a change, and the import then
wrote nothing and refused. Engineering decided the shape on 2026-11-30 (Harshal Kotti, no PM
question): the box is shut with the book's words, and the import keeps showing its own refusal
reason. This is a code error — the book says an archived playbook takes no change, and the code
offered the way to ask for one (t.01, d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code follows it, so an archived playbook's chat draws no box that takes a message; why: rule-differs:obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only.lb-1359, t.01, d.01 |
| chat-thread.playbook-thread.t.archived-chat-box | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code draws these words in the box's place; why: t.02, d.01 |
| chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code follows it, with the import still skipped and its own reason shown; why: t.04, d.01 |
| chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code follows it, so a Commenter's box's place says the templates sibling's words; the code showed nothing there; why: t.07, d.02 |
| chat-thread.playbook-thread.t.commenter-chat-box | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code draws these words in the box's place for a Commenter, on screen.playbook-chat.composer; why: t.07, d.02 |
| chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send | changed | part-1-chat/chat-thread/playbook-thread.md | the book text is kept; the code follows it, with a Commenter still unable to send; why: t.07, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1359-an-archived-playbooks-chat-takes-no-message
why: LB-1359; the box in an archived playbook's chat took a message and Clavia claimed a change the import then refused. The box is shut with the book's words, and the import keeps its own refusal
decisions: [dec.2026-11-30.an-archived-playbooks-chat-takes-no-message, dec.2026-11-30.a-playbook-chat-commenter-reads-and-cannot-send]
added: []
changed: [chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message, chat-thread.playbook-thread.t.archived-chat-box, chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message, chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send, chat-thread.playbook-thread.t.commenter-chat-box, chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send]
removed: []
```

### part-1-chat/chat-thread/playbook-thread.md, 2. Rules

#### chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message · An archived playbook's chat shuts its box
**While** a playbook is archived, **the system shall** draw its conversation read only, with no box that takes a message and nothing to send, and **shall** say in the box's place "This playbook is archived. Restore it to a draft to change it."; the conversation is still read, and a reply still running is untouched.

#### chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the playbook's chat as Commenter (and the playbook is not archived), **the system shall** show them the conversation to read and **shall** say in the box's place "You can comment on this playbook but not change it." (chat-thread.playbook-thread.t.commenter-chat-box); comments are made on the playbook beside the chat.

### part-1-chat/chat-thread/playbook-thread.md, 3. Examples

```example
id: chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message
rules: [chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana owns the DPA playbook, whose chat she has worked in, and a Legal Admin has archived it
when: Ana opens the DPA playbook's chat, and the agent's reply in it starts obj-lb-playbook.lb-playbook-import-from-eb
then:
  - the conversation is read, with no box that takes a message and nothing to send
  - the box's place says This playbook is archived. Restore it to a draft to change it.
  - the import is skipped with the reason that it must be restored to a draft first
  - read back: the playbook's clauses, read again, are unchanged
proof: none
```

```example
id: chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send
rules: [chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send]
case: who-may
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft]
given:
  - Ana owns the draft DPA playbook and shares the chat kept on it with Ben as a Commenter
when: Ben opens the DPA playbook's chat, and his browser sends a message to it by hand
then:
  - the conversation is read, with no box that takes a message and nothing to send
  - the box's place says You can comment on this playbook but not change it.
  - the hand-sent message is refused
  - read back: the playbook's clauses, read again, are unchanged
proof: none
```

### part-1-chat/chat-thread/playbook-thread.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.playbook-thread.t.archived-chat-box | screen.playbook-chat.composer | This playbook is archived. Restore it to a draft to change it. | drawn in the composer's place on an archived playbook's chat, which takes no message; the conversation above it is still read | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | n/a: no code yet |
| chat-thread.playbook-thread.t.commenter-chat-box | screen.playbook-chat.composer | You can comment on this playbook but not change it. | drawn in the composer's place for a Commenter on a playbook that is not archived; comments are made on the playbook beside the chat | chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send | n/a: no code yet |

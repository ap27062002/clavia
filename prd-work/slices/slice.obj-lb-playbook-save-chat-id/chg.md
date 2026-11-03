---
id: chg.2026-11-03.obj-lb-playbook-save-chat-id
kind: change
title: Every editor opens the same playbook chat, on any device
slice: slice.obj-lb-playbook-save-chat-id
status: open
skill_version: git:none files:e3b0c442
---

# Every editor opens the same playbook chat, on any device

## 1. Why
Gap missing-action:obj-lb-playbook.save-chat-id (ticket LB-311). The PM decided the playbook keeps its
chat's id (dec.2026-11-02.playbook-stored-shape, decided_by: Saumya Pandey). Today the id lives only in
one browser's local storage. The target text is kept; the code must follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.save-chat-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | target text kept; the code must follow it: the field chat_id and an automation that stores it; why: missing-action:obj-lb-playbook.save-chat-id, t.01, t.04 |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | target text kept; the code must follow it: a new chat_id field and a save_chat_id automation; Edit with chat reads the row first; why: missing-action:obj-lb-playbook.save-chat-id, t.01, t.02, t.03, t.04 |
| obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | target text kept; the code must follow it: Build with AI stores the chat id on the playbook it makes; why: missing-action:obj-lb-playbook.save-chat-id, t.05 |
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | target text kept; the code must follow it: how the browser clears it is decided in decide-cases (o.01); why: missing-action:obj-lb-playbook.save-chat-id, t.06, h.02 |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | target text kept; the code must follow it: the automation keeps the first stored id; why: missing-action:obj-lb-playbook.save-chat-id, t.08 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.obj-lb-playbook-save-chat-id
why: the playbook must keep its chat id so every editor on any device opens the same chat
decisions: []
added: []
changed: [obj-lb-playbook.save-chat-id, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat, obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id, obj-lb-playbook.save-chat-id.r.two-first-chats-at-once]
removed: []
```

### part-2-playbooks/obj-lb-playbook/save-chat-id.md, 2. Rules

#### obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id · The first message of a playbook's chat stores the chat's id on the playbook
**When** the first message in a playbook's chat makes the chat, **the system shall** store the chat's id on the playbook, and Edit with chat shall open that chat for any editor on any device.

#### obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat · A playbook made by Build with AI keeps the chat that made it
**When** the import makes a new playbook from a Build with AI chat, **the system shall** store that chat's id on the new playbook.

#### obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id · When the chat is deleted, the id is cleared
**When** the chat whose id a playbook keeps is deleted, **the system shall** clear the id on the playbook, so the next Edit with chat starts a new chat.

#### obj-lb-playbook.save-chat-id.r.two-first-chats-at-once · When two editors start a chat at once, the first one stored stays
**If** two editors each start a chat on a playbook that keeps no chat id yet, at the same time, **then the system shall** keep the chat whose id was stored first; the other device moves onto it on its next open, and its own chat stays in its history.

The action page keeps its text. When the field is built, obj-lb-playbook.f.chat-id loses "not stored yet"
in write-back (S9).

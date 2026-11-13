---
id: chg.2026-11-13.lb-633-request-chats-playbook-import
kind: change
title: In a chat about a request, the agent's playbook is brought in too
slice: slice.lb-633-request-chats-playbook-import
status: open
skill_version: git:0454eecc files:53bcda81
---

# In a chat about a request, the agent's playbook is brought in too

## 1. Why
The same miss as LB-633. The rule is in the book (chg.2026-11-13.request-chats-playbook-import); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | target text kept; the code must follow it; why: rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.left-in-the-copilot-canvas, t.01, t.02, t.03 |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | target text kept; the code must follow it; why: t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-633-request-chats-playbook-import
why: the chats about a request follow obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays, obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays · In a chat about a request, the agent's playbook is brought in and the chat stays beside its request
**When** a reply in Submit with AI or in a request's Ask Clavia chat ends with a playbook the agent built, **the system shall** bring it into ours (a first import makes a new draft; a later change of the agent's, asked for in this chat and newer than our last save, updates the same playbook), close the copilot's own canvas on the agent's copy, keep the conversation where it is beside its request, and say in a toast that the playbook is saved in Playbooks, with Open; **when** a person clicks that reply's playbook card, **the system shall** move the conversation onto that playbook's chat, with the playbook beside it and its Publish.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and docks beside the chat
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, and a later change of the agent's asked for here, newer than our last save, updates it) and dock that playbook beside the same conversation, with its Publish, while the chat stays where it is; from the moment the copilot would open its own canvas on the agent's copy, that canvas is closed and our playbook's frame stands in its place until the import lands; while the playbook is docked, each message sends the agent the playbook as it reads now; it **shall not** leave the playbook in the copilot's own canvas, where it is not in Playbooks and cannot be published.

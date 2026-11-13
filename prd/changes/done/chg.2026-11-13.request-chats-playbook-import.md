---
id: chg.2026-11-13.request-chats-playbook-import
kind: change
title: In a chat about a request, the agent's playbook is brought in too (after LB-633)
status: done
---

# In a chat about a request, the agent's playbook is brought in too (after LB-633)

## 1. Why
LB-633 fixed New Chat: a playbook the agent built there stayed its own copy (e-playbook) in the copilot's own canvas, not in Playbooks and with no Publish. Submit with AI and a request's Ask Clavia chat run the same agent and had the same miss. Sujal Aggarwal asked on 2026-11-13 to fix them too. These chats sit beside a request, so they bring the playbook in and stay, rather than moving onto the playbook's chat. The build is slice.lb-633-request-chats-playbook-import. No backend change; the copilot's own canvas is closed through a patched SDK action. The same day, New Chat's move onto the playbook's chat remounted the conversation and flickered, so New Chat now docks the playbook beside the chat instead ("the main flicker is when the url changes").

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | a request chat brings the agent's playbook in, closes the copilot's canvas, and stays; why: request |
| obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | the rule's example; why: request |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | New Chat docks the playbook beside the chat instead of moving onto the playbook's chat, and closes the copilot's canvas as it opens with our frame in its place; why: request |
| obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | the example follows the dock; why: request |
| q.obj-lb-playbook-import-from-new-chat | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | answered again: dock, not move; why: request |
| q.obj-lb-playbook-import-from-request-chats | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | the question, answered in chat; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.request-chats-playbook-import
why: the same miss as LB-633 in the chats about a request
decisions: []
added: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays, obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook, q.obj-lb-playbook-import-from-request-chats]
changed: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in, obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook, q.obj-lb-playbook-import-from-new-chat]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays · In a chat about a request, the agent's playbook is brought in and the chat stays beside its request
**When** a reply in Submit with AI or in a request's Ask Clavia chat ends with a playbook the agent built, **the system shall** bring it into ours (a first import makes a new draft; a later change of the agent's, asked for in this chat and newer than our last save, updates the same playbook), close the copilot's own canvas on the agent's copy, keep the conversation where it is beside its request, and say in a toast that the playbook is saved in Playbooks, with Open; **when** a person clicks that reply's playbook card, **the system shall** move the conversation onto that playbook's chat, with the playbook beside it and its Publish.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and docks beside the chat
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, and a later change of the agent's asked for here, newer than our last save, updates it) and dock that playbook beside the same conversation, with its Publish, while the chat stays where it is; from the moment the copilot would open its own canvas on the agent's copy, that canvas is closed and our playbook's frame stands in its place until the import lands; while the playbook is docked, each message sends the agent the playbook as it reads now; it **shall not** leave the playbook in the copilot's own canvas, where it is not in Playbooks and cannot be published.

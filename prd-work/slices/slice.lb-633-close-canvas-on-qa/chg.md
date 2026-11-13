---
id: chg.2026-11-13.lb-633-close-canvas-on-qa
kind: change
title: New Chat docks the playbook where the SDK patch is not applied too
slice: slice.lb-633-close-canvas-on-qa
status: open
skill_version: git:5dc6b3f5 files:aab010e1
---

# New Chat docks the playbook where the SDK patch is not applied too

## 1. Why
QA showed the copilot's canvas and then moved and reloaded the chat. The book is right; the code closed the canvas only through the SDK patch. No book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | target text kept; the code must follow it; why: rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in.moves-on-qa, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-633-close-canvas-on-qa
why: the code follows obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in where the SDK patch is not applied too
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and docks beside the chat
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, and a later change of the agent's asked for here, newer than our last save, updates it) and dock that playbook beside the same conversation, with its Publish, while the chat stays where it is; from the moment the copilot would open its own canvas on the agent's copy, that canvas is closed and our playbook's frame stands in its place until the import lands; while the playbook is docked, each message sends the agent the playbook as it reads now; it **shall not** leave the playbook in the copilot's own canvas, where it is not in Playbooks and cannot be published.

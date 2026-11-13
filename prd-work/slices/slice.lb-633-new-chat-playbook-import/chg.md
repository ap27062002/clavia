---
id: chg.2026-11-13.lb-633-new-chat-playbook-import
kind: change
title: A playbook the agent builds in New Chat is brought in too
slice: slice.lb-633-new-chat-playbook-import
status: open
skill_version: git:0454eecc files:53bcda81
---

# A playbook the agent builds in New Chat is brought in too

## 1. Why
LB-633. The rule is in the book (chg.2026-11-13.new-chat-playbook-import); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | target text kept; the code must follow it; why: rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in.left-in-the-copilot-canvas, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-633-new-chat-playbook-import
why: New Chat follows obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and the chat moves onto it
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, never imported again) and move the same conversation onto that playbook's chat, with the playbook beside it and its Publish; it **shall not** leave the playbook in the copilot's own canvas only, where it is not in Playbooks and cannot be published.

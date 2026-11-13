---
id: chg.2026-11-13.new-chat-playbook-import
kind: change
title: A playbook the agent builds in New Chat is brought in too (LB-633)
status: done
---

# A playbook the agent builds in New Chat is brought in too (LB-633)

## 1. Why
LB-633 "Publish Playbook Button Not visible", filed by Aashima Chopra on Cority UAT. A playbook asked for in New Chat stayed the agent's own copy (e-playbook), drawn in the copilot's own canvas: not in Playbooks, and with no Publish. Only the playbook chat ran obj-lb-playbook.lb-playbook-import-from-eb. The book had no rule for a playbook built in New Chat, so it is added, with an example and its question. Sujal Aggarwal decided it on 2026-11-13, keeping the agent's copy for now. The build is slice.lb-633-new-chat-playbook-import. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | a playbook built in New Chat is brought in and the chat moves onto its playbook chat; why: request |
| obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | the rule's example; why: request |
| q.obj-lb-playbook-import-from-new-chat | added | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | the question, answered in chat; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.new-chat-playbook-import
why: LB-633, a playbook the agent builds in New Chat is brought into ours
decisions: []
added: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in, obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook, q.obj-lb-playbook-import-from-new-chat]
changed: []
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and the chat moves onto it
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, never imported again) and move the same conversation onto that playbook's chat, with the playbook beside it and its Publish; it **shall not** leave the playbook in the copilot's own canvas only, where it is not in Playbooks and cannot be published.

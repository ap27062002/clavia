---
id: chg.2026-11-11.playbook-chat-composer-placeholder
kind: change
title: A playbook's chat box says Write a message…
slice: slice.playbook-chat-composer-placeholder
status: open
---

# A playbook's chat box says Write a message…

## 1. Why
LB-563 (Nishtha Sharma): the box should say Write a message… instead of Ask Clavia to change this playbook…
(t.01). The fix touches app/src only: `fe:clavia/playbooks/PlaybookAgentThread.tsx` uses the shared
`CONVERSATION_PLACEHOLDER` (t.02). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-chat.composer | changed | screens/part-2-playbooks.md | Write a message… in an existing playbook's chat; why: rule-differs:screen.playbook-chat.composer.write-a-message, t.01 |
| screen.playbook-chat | changed | screens/part-2-playbooks.md | its code quote names CONVERSATION_PLACEHOLDER; t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.playbook-chat-composer-placeholder
why: Edit with chat's box asked Ask Clavia to change this playbook… instead of Write a message…
decisions: []
added: []
changed: [screen.playbook-chat.composer, screen.playbook-chat]
removed: []
```

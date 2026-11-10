---
id: chg.2026-11-11.lb-576-edit-with-chat-opening
kind: change
title: A playbook's new chat greets, and the rail folds while the playbook is docked
slice: slice.chat-thread-edit-with-chat-opening
status: open
---

# A playbook's new chat greets, and the rail folds while the playbook is docked

## 1. Why
LB-576 (`prd-work/pm/request-2026-11-11-lb-576-edit-with-chat-opening.md`): on opening Edit with chat the quill's
animation did not appear, the side nav bar was open, and the ratio between the agent and the playbook is called
not correct. The fix touches app/src only. The ratio is left out: Apoorva Ankit set it on LB-525, for this same
screen, and LB-576 does not say which side is wrong, so q.canvas-playbook-beside-its-chat-width asks.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.playbook-thread.r.a-new-chat-greets | added | part-1-chat/chat-thread/playbook-thread.md | a new chat opens on the quill and Ask Clavia; why: rule-differs:chat-thread.playbook-thread.r.a-new-chat-greets, t.01 |
| chat-thread.playbook-thread.x.a-new-chat-greets | added | part-1-chat/chat-thread/playbook-thread.md | the example of a new chat; why: t.01 |
| chat-thread.playbook-thread.x.an-earlier-chat-does-not-greet | added | part-1-chat/chat-thread/playbook-thread.md | the example of an earlier chat; why: t.02 |
| screen.rail.collapse | changed | screens/part-1-chat.md | the rail folds while a playbook is docked beside its chat; why: rule-differs:screen.rail.collapse.folds-beside-a-playbook, t.03 |
| screen.playbook-chat | changed | screens/part-2-playbooks.md | names the greeting; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-576-edit-with-chat-opening
why: Edit with chat opened with no quill and with the rail open
decisions: []
added: [chat-thread.playbook-thread.r.a-new-chat-greets, chat-thread.playbook-thread.x.a-new-chat-greets, chat-thread.playbook-thread.x.an-earlier-chat-does-not-greet]
changed: [screen.rail.collapse, screen.playbook-chat]
removed: []
```

### part-1-chat/chat-thread/playbook-thread.md, Rules

chat-thread.playbook-thread.r.a-new-chat-greets: as written on the page.

### screens/part-1-chat.md, Controls

screen.rail.collapse: a playbook's chat folds the rail while the playbook is docked beside it. The rest of the row is kept.

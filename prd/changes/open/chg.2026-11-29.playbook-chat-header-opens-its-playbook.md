---
id: chg.2026-11-29.playbook-chat-header-opens-its-playbook
kind: change
title: A playbook chat's header carries an Open shortcut to its playbook
status: open
---

# A playbook chat's header carries an Open shortcut to its playbook

## 1. Why
Engineering decided it on 2026-11-29 (Harshal Kotti) for Atlas LB-1152, filed from the automated QA
run of 2026-11-28 (case `qa.flow.chat-canvas.reopen-from-the-header-shortcut`): a playbook's chat had
no way back to its playbook once the canvas was closed, because the reply's card is drawn only on a
turn that carried one. The chat's header now draws `Open <the playbook's name>`, the same control and
words the main conversation's header draws (screen.thread-screen.artifact-shortcut), starting
`canvas.open-playbook` — beside the conversation, at the playbook's latest version, which that action
already says. Nothing else changes: no stored data, no history row, no message, no permission.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-chat.open-playbook | added | screens/part-2-playbooks.md | the playbook chat's header shortcut, `Open <the playbook's name>`, opening the playbook beside the chat |
| canvas.open-playbook.t.playbook-chat-shortcut | added | part-1-chat/canvas/open-playbook.md | the same control's text, read on the playbook chat's header |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.playbook-chat-header-opens-its-playbook
why: engineering decided it on 2026-11-29 for Atlas LB-1152; a playbook's chat had no way back to its playbook once the canvas was closed
decisions: [dec.2026-11-29.the-playbook-chats-header-opens-its-playbook]
added: [screen.playbook-chat.open-playbook, canvas.open-playbook.t.playbook-chat-shortcut]
changed: []
removed: []
```

### screens/part-2-playbooks.md, Controls

Under `### Playbook chat`, one more row than the table has today:

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-chat.open-playbook | Open \<the playbook's name\> (the aria-label) | the chat's header, beside the title and its controls, while the chat has a playbook (Build with AI's chat says Clavia's playbook) | canvas.open-playbook | actor.lawyer, actor.legal-admin, as the chat's own sharing already lets them read it | fe:clavia/playbooks/PlaybookAgentThread.tsx "quickLink={{" |

### part-1-chat/canvas/open-playbook.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-playbook.t.playbook-chat-shortcut | screen.playbook-chat.open-playbook | Open \<the playbook's name\> | true, and it is the same control and words the conversation's own header draws (canvas.open-playbook.t.shortcut): the playbook comes back beside this chat at its latest version, and the address does not change. It needs no card to have arrived, because this chat is about one playbook | canvas.open-playbook.r.always-starts-at-the-latest-version | yes |

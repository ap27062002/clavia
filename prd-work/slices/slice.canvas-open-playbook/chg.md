---
id: chg.2026-11-29.playbook-chat-header-opens-its-playbook
kind: change
title: A playbook chat's header carries an Open shortcut to its playbook
slice: slice.canvas-open-playbook
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A playbook chat's header carries an Open shortcut to its playbook

## 1. Why
LB-1152 (automated QA run 2026-11-28, case qa.flow.chat-canvas.reopen-from-the-header-shortcut): a
playbook's chat had no way back to its playbook once the canvas was closed, because the reply's card
is drawn only on a turn that carried one. Engineering decided it on 2026-11-29 (Harshal Kotti):
the chat's header draws `Open <the playbook's name>`, the control and words the main conversation's
header draws (screen.thread-screen.artifact-shortcut), starting `canvas.open-playbook` — beside the
conversation, at the playbook's latest version. The rows are already on their pages, put there by
chg.2026-11-29.playbook-chat-header-opens-its-playbook; the code now follows them, and the change
touches app/src only: `fe:clavia/chat/CaseChatHeader.tsx` and
`fe:clavia/playbooks/PlaybookAgentThread.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-chat.open-playbook | changed | screens/part-2-playbooks.md | target text kept; the code must follow it: the chat's header draws Open <the playbook's name>, starting canvas.open-playbook; why: t.02, t.04 |
| canvas.open-playbook.t.playbook-chat-shortcut | changed | part-1-chat/canvas/open-playbook.md | target text kept; the code must follow it: the control is the main header's own, with the same words, on the playbook chat's header; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.playbook-chat-header-opens-its-playbook
why: LB-1152 — a playbook's chat had no way back to its playbook once the canvas was closed
decisions: [dec.2026-11-29.the-playbook-chats-header-opens-its-playbook]
added: []
changed: [screen.playbook-chat.open-playbook, canvas.open-playbook.t.playbook-chat-shortcut]
removed: []
```

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-chat.open-playbook | Open \<the playbook's name\> (the aria-label) | the chat's header, beside the title and its other controls, while the chat has a playbook of ours (Build with AI's chat reads Clavia's playbook) | canvas.open-playbook | actor.lawyer, actor.legal-admin, as the chat's own sharing already lets them read it | fe:clavia/playbooks/PlaybookAgentThread.tsx "quickLink={{" |

### part-1-chat/canvas/open-playbook.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-playbook.t.playbook-chat-shortcut | screen.playbook-chat.open-playbook | Open \<the playbook's name\> | true, and it is the same control and the same words the conversation's own header draws (canvas.open-playbook.t.shortcut): the playbook comes back beside that chat at its latest version, and the address does not change. It needs no card to have arrived, because this chat is about one playbook | canvas.open-playbook.r.always-starts-at-the-latest-version | yes |

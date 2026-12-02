---
id: dec.2026-11-29.the-playbook-chats-header-opens-its-playbook
kind: decision
title: A playbook chat's header carries an Open shortcut to the playbook beside it
status: agreed
---

# A playbook chat's header carries an Open shortcut to the playbook beside it

## 1. Question
A playbook's chat has no way back to its playbook once the canvas is closed: the reply's card is
drawn only on a turn that carried one, so a person who closed the panel to read the conversation
has to leave the chat and come back. Does a playbook's chat get the shortcut the main
conversation's header draws, `Open <the thing's name>` (screen.thread-screen.artifact-shortcut)?

## 2. Choice

```decision
id: dec.2026-11-29.the-playbook-chats-header-opens-its-playbook
question: Does a playbook's chat get a header shortcut to its playbook, as the main conversation's header has one?
options: [yes: the header draws Open <the playbook's name>, the same control and words the main conversation's header draws, bringing the playbook back beside the chat at its latest version | no: the reply's card alone brings the playbook back]
chosen: yes: the header draws Open <the playbook's name>, the same control and words the main conversation's header draws, bringing the playbook back beside the chat at its latest version
reason: engineering decided it on 2026-11-29 (Harshal Kotti) for Atlas LB-1152, filed from the automated QA run of 2026-11-28 (case qa.flow.chat-canvas.reopen-from-the-header-shortcut), whose third step presses "the header control whose aria-label is 'Open <the playbook's name>'" and found no such control; the panel's own way back is canvas.open-playbook, which already opens beside the conversation at the latest version
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-29, for Atlas LB-1152
date: 2026-11-29
answers: []
changes: [screen.playbook-chat.open-playbook, canvas.open-playbook.t.playbook-chat-shortcut]
may_change_if: the PM wants no shortcut on a playbook's chat, so the reply's card alone brings the playbook back
```

## 3. Why

Engineering decided this on 2026-11-29 for LB-1152, filed by the automated QA run of 2026-11-28.
The QA case's own steps are the case: close the canvas, then "press the header control whose
aria-label is 'Open <the playbook's name>'" — and there was nothing to press, so the lawyer had to
leave the conversation and come back through the playbook's own page.

**It adds no behaviour of its own.** The shortcut starts `canvas.open-playbook`, which already says
what such an open does: it belongs to the page it was opened on, so it opens beside that
conversation rather than full screen and never on another page
(canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on), and it always starts at the
latest version (canvas.open-playbook.r.always-starts-at-the-latest-version). Its words are the same
words the main conversation's header uses: `Open <the playbook's name>`, which is
canvas.open-playbook.t.shortcut's own text read on a second header.

**Two-way.** It stores nothing, writes no history row, sends nothing, deletes nothing and reaches
no person's permission: the control shows only inside a chat the person may already read, exactly
as that chat's other header controls do. Going back is a code change with nothing lost.

**Its brothers are not changed.** The main conversation's header shortcut
(screen.thread-screen.artifact-shortcut) keeps the shape it has, including that it asks for the
last thing the conversation carded; the playbook's chat is about one playbook, so its shortcut is
named for that playbook and needs no card to have arrived.

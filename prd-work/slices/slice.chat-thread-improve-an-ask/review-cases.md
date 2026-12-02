---
slice: slice.chat-thread-improve-an-ask
round: 1
status: done
checked: [chat-thread.improve-an-ask.k.who-may-the-bar, chat-thread.improve-an-ask.k.shortcut-keys]
skill_version: git:37cdd11a5 files:882d9a07
---

# Case review: slice.chat-thread-improve-an-ask, round 1

Counts: 2 rows checked (1 one-way, 1 sample: number 5 of the 7 other rows, chat-thread.improve-an-ask.k.shortcut-keys); 0 blocking findings, 1 non-blocking.

Notes on the rows that hold: the one-way row is right, the action page's who_may names only actor.lawyer and actor.legal-admin while its case row says anybody who may write in the box, and the Improve Prompt button has no role gate in the shared Composer. The sample row holds: the Cmd+J handler is on the textarea's onKeyDown only and calls preventDefault there, so the browser keeps the key outside the box; Cmd+J under dictation reaches improve(), which returns silently, a case the while-the-box-is-busy row already asks about.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.improve-an-ask.k.shortcut-keys | unclear | fe:clavia/chat/Composer.tsx "(e.key === 'j'" with no shiftKey check, so Cmd+Shift+J and Ctrl+Shift+J also run Improve Prompt and lose the browser's own action inside the box; the row names only Cmd+J and Ctrl+J. A proof should say whether the Shift form counts | no | open |

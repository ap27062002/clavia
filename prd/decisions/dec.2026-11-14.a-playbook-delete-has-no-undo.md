---
id: dec.2026-11-14.a-playbook-delete-has-no-undo
kind: decision
title: A confirmed playbook delete goes out at once, with no Undo
status: agreed
---

# A confirmed playbook delete goes out at once, with no Undo

## 1. Question
The delete dialog already asks before a playbook is deleted. Keep the 6-second Undo after it
(q.obj-lb-playbook-delete-undo-window, 2026-11-02), or send the delete at once? Atlas LB-599 asked again.

## 2. Choice

```decision
id: dec.2026-11-14.a-playbook-delete-has-no-undo
question: Keep the 6-second Undo after a confirmed playbook delete, or send the delete at once?
options: [no Undo: a confirmed delete goes out at once | keep the 6-second Undo]
chosen: no Undo: a confirmed delete goes out at once
reason: pm:answers.md "no Undo: a confirmed delete goes out at once, with no snack bar to take it back; the delete dialog is the one check"
door: one-way
decided_by: Harshal Kotti (in chat, 2026-11-14; for Atlas LB-599)
date: 2026-11-14
answers: [q.obj-lb-playbook-delete-has-no-undo]
changes: [obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once, obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo, obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late, obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast, feat.playbooks-archive-and-delete.scope.undo]
may_change_if: people delete playbooks by mistake often enough that a bin or an Undo is asked for
```

## 3. Why
Harshal Kotti answered in chat on 2026-11-14, for Atlas LB-599. It replaces the 2026-11-02 answer
(q.obj-lb-playbook-delete-undo-window, Saumya Pandey). The dialog says the delete is permanent, so
a second chance after it is not wanted. The standing authority for answers of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

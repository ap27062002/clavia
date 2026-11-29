---
id: dec.2026-11-30.playbook-history-rows-live-in-their-own-object
kind: decision
title: Playbook history rows are kept in their own object, OBJ_lb_playbook_history, with ids only
status: agreed
---

# Playbook history rows are kept in their own object, OBJ_lb_playbook_history, with ids only

## 1. Question
The PM decided that a publish, a real delete, a restore and a change of owner each write one playbook
history row with ids only, kept for ever, and left where the rows are stored to the developers
(kind.playbook-history; finding f.playbook-history-has-no-store). No object held them, so none was
written (Atlas LB-1358, LB-1361, LB-1362).

## 2. Choice

```decision
id: dec.2026-11-30.playbook-history-rows-live-in-their-own-object
question: Where are playbook history rows stored, and what does each hold?
options: [one new object OBJ_lb_playbook_history with kind (published, deleted, restored, owner-changed), user_id, playbook_key as plain text, version and time, ids only, written by the publish, the real delete and the restore automations after their own writes, and a failed history write does not fail the action (recommended); a column of events on the playbook row itself, which a real delete would erase]
chosen: one new object OBJ_lb_playbook_history with kind (published, deleted, restored, owner-changed), user_id, playbook_key as plain text, version and time, ids only, written by the publish, the real delete and the restore automations after their own writes, and a failed history write does not fail the action
reason: Harshal Kotti decided this for engineering on 2026-11-28 on Atlas LB-1358 ("add one history object holding kind, user id, Playbook key, version number and time, with no name or email"), and it was built and deployed on QA on 2026-11-30 with LB-1361 and LB-1362. It is the developers' call the PM left open, pm:answers.md "which store carries that is the data layer's part to play"; the ids-only content is the PM's own, pm:answers.md "each publish writes one history row with the person's id, the version and the time, and copies no names or emails"
door: one-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row, obj-lb-playbook.history.playbook-events, obj-lb-playbook-version.history.published]
may_change_if: a screen must read the history, or a change of owner is built and needs more than ids
```

## 3. Why
A new store is a stored data shape, so a person decides it. The playbook key is plain text, not a
link, so a row outlives the playbook a real delete takes. The history write runs after the action's
own writes with "continue on error": the version, the delete or the restore has already landed, and a
lost history row is better than a half-undone action. A change of owner is not built, so no
owner-changed row is written yet. Nothing reads the rows yet.

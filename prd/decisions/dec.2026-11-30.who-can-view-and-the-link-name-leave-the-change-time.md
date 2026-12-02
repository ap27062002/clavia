---
id: dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time
kind: decision
title: Setting who can view a playbook or its link name leaves the playbook's last changed time alone
status: agreed
---

# Setting who can view a playbook or its link name leaves the playbook's last changed time alone

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1360 and LB-1376. After a first publish, the
Publish dialog writes who can view the playbook. That write stamped the playbook's last changed time
later than its newest version, so the app read the playbook as changed: Publish Changes could be
pressed with nothing new, and each press wrote an empty new version. The book already said a change
of who can view alone makes no new version, and that a playbook is changed when its last changed time
is after its newest version's; it did not say which writes move that time.

## 2. Choice

```decision
id: dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time
question: Which writes on a playbook move its last changed time, the time the app compares with its newest version to decide whether Publish Changes has anything to publish?
options: [every write except who can view and the link name, so those two never make the playbook read as changed (recommended); every write, and the app works out by itself which changes count]
chosen: every write except who can view and the link name, so those two never make the playbook read as changed
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1360 and LB-1376 ("the who-can-view step does not set the last changed time. The link name step does not set it either."). It is the server half of obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version, which is already decided; the app's own check stays as it is. Built and deployed on QA the same day in the playbook edit automation
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version]
may_change_if: a later write of who can view or the link name must show on the Playbooks list's last changed column
```

## 3. Why
Nothing stored changes shape, nothing is sent to anybody, and the old stamping can come back by a
change to one automation, so this is a two-way door. Who can view and the link name are not part of
a version (a version holds the clauses), so stamping the time for them only ever made an empty
version possible. Rename, the description, the clauses and the source EB id still stamp it
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "A real change of the source EB id stamps updated_at; who can view and the link name never do").

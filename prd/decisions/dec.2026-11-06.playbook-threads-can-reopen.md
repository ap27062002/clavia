---
id: dec.2026-11-06.playbook-threads-can-reopen
kind: decision
title: A resolved thread on a playbook can be opened again, by anyone who can comment
status: agreed
---

# A resolved thread on a playbook can be opened again, by anyone who can comment

## 1. Question
dec.2026-11-02.playbook-comments-follow-chargepoint copied ChargePoint UAT, whose screens have no reopen, so a resolved playbook thread stayed resolved. LB-498 asks for the Reopen that a request's threads have. Should a resolved thread on a playbook open again, and who may do it?

## 2. Choice

```decision
id: dec.2026-11-06.playbook-threads-can-reopen
question: Can a resolved thread on a playbook be opened again, and by whom?
options: [yes, by anyone who can comment on the playbook; yes, only by the thread's author and the playbook owner; no, as ChargePoint UAT]
chosen: yes, by anyone who can comment on the playbook
reason: pm:request-2026-11-06-lb-498-reopen-playbook-thread.md "anyone who can comment on the Playbook"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-05
answers: []
changes: []
may_change_if: the firm wants reopening limited to the thread's author or the playbook owner
```

## 3. Why
Resolve is already open to anyone who can comment on the playbook, so Reopen follows the same people. This replaces only the "no reopen" half of the resolve row in dec.2026-11-02.playbook-comments-follow-chargepoint; everything else there stands.

**Enforced by the server.** "Legal Playbook | Comments" v3 adds the op `reopen`: the same gate as every op, the comment must be on this playbook and not removed ("This comment was not found."), and it sets the thread's status back to open, the value a new thread gets. Reopening an open thread leaves it open.

`changes` and `answers` are empty for the same reason as the earlier decision: part-2-playbooks has no comment rows yet.

---
id: dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs
kind: decision
title: A job whose input is gone says which one and runs nothing until another is picked
status: agreed
---

# A job whose input is gone says which one and runs nothing until another is picked

## 1. Question
A chip in the composer names something a chat job will read — a playbook, a Repository contract, a
message in another system. Between the chip being added and Send being pressed that thing is deleted,
or the person may no longer open it. What does the job do? Atlas LB-1187 filed the same case for the
Redline, where the playbook a redline names has been put away before Send.

## 2. Choice

```decision
id: dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs
question: A chip names something a job will read and that thing is deleted, or is not the person's to open, before Send. What does the job do?
options: [the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another (recommended); the job runs on the inputs that are left, and the reply says which one it left out]
chosen: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1187. The reply names the chip that is gone, or that the person may not open, and the job starts nothing until another input is picked; a job that ran on what was left would review a contract against no playbook and say so only afterwards. It moves no stored data, deletes nothing, sends nothing out and changes nobody's permissions
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: [q.chat-thread-a-job-input-is-gone]
changes: [q.chat-thread-a-job-input-is-gone, chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs, chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send, chat-thread.redline-against-a-playbook.k.deleted-link, chat-thread.summarise-a-contract.k.deleted-link, chat-thread.compare-two-versions.k.deleted-link, chat-thread.build-a-renewal-calendar.k.deleted-link, chat-thread.build-a-deal-review-pack.k.deleted-link, chat-thread.edit-a-document.k.deleted-link, chat-thread.write-a-memo-on-a-document.k.deleted-link, chat-thread.pull-an-issues-list.k.deleted-link, chat-turn.write-a-document.k.deleted-link]
may_change_if: the legal team wants a job to run on what is left and say what it dropped, so nobody re-sends the whole ask for one gone chip
```

## 3. Why
The person chose every input before pressing Send, so a press that silently drops one does work
against a question the person did not ask. Naming the chip that is gone and running nothing costs one
press — pick another — and it is undone by a code change with no loss, so it is two-way and
engineering's to decide.

The Redline is the job LB-1187 named, so its own rule carries the answer for the case
(chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs) with a proof row.
The other chat jobs' deleted-link rows name this decision and the same words, so one answer serves
them all.
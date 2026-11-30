---
id: chg.2026-11-30.lb-1187-a-gone-job-input-is-named
kind: change
title: A job whose input is gone says which one and runs nothing until another is picked (LB-1187)
slice: slice.lb-1187-a-gone-job-input-is-named
status: open
---

# A job whose input is gone says which one and runs nothing until another is picked (LB-1187)

## 1. Why
Atlas LB-1187 filed that a Redline against a playbook that was put away before Send did not say the
playbook was gone. The book asked the same case of every chat job
(q.chat-thread-a-job-input-is-gone) and never answered it. Engineering decided it on 2026-11-30
(Harshal Kotti, pm:engineering-2026-11-30-lb-1187.md "the reply says which input is gone or is not
theirs to open, and runs nothing until the person picks another"), carried by
dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs. The Redline job is
`ours: no-code-yet`, so this holds the book fix alone: no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.chat-thread-a-job-input-is-gone | changed | part-1-chat/chat-thread/00-about.md | the shared question is answered: engineering's words, who and when; why: rule-differs:chat-thread.redline-against-a-playbook.k.deleted-link.lb-1187 |
| chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs | added | part-1-chat/chat-thread/redline-against-a-playbook.md | the new rule: a redline whose playbook is gone says so and runs nothing until another is picked; why: rule-differs:chat-thread.redline-against-a-playbook.k.deleted-link.lb-1187 |
| chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send | added | part-1-chat/chat-thread/redline-against-a-playbook.md | the new example for that rule; why: rule-differs:chat-thread.redline-against-a-playbook.k.deleted-link.lb-1187 |
| chat-thread.redline-against-a-playbook.k.deleted-link | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | the case row now names the new rule instead of the open question; why: rule-differs:chat-thread.redline-against-a-playbook.k.deleted-link.lb-1187 |
| chat-thread.summarise-a-contract.k.deleted-link | changed | part-1-chat/chat-thread/summarise-a-contract.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.compare-two-versions.k.deleted-link | changed | part-1-chat/chat-thread/compare-two-versions.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.build-a-renewal-calendar.k.deleted-link | changed | part-1-chat/chat-thread/build-a-renewal-calendar.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.build-a-deal-review-pack.k.deleted-link | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.edit-a-document.k.deleted-link | changed | part-1-chat/chat-thread/edit-a-document.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.write-a-memo-on-a-document.k.deleted-link | changed | part-1-chat/chat-thread/write-a-memo-on-a-document.md | the case row now carries the answer and names the decision; why: the answered question it named |
| chat-thread.pull-an-issues-list.k.deleted-link | changed | part-1-chat/chat-thread/pull-an-issues-list.md | the case row now carries the answer and names the decision; why: the answered question it named |
| proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing | added | proofs.md | the proof row the decision asks for; why: rule-differs:chat-thread.redline-against-a-playbook.k.deleted-link.lb-1187 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1187-a-gone-job-input-is-named
why: a redline whose playbook was put away before Send did not say it was gone; engineering decided on LB-1187 that a job whose input is gone or is not theirs to open says which one and runs nothing until another is picked
bug: bug.a-job-input-gone-was-never-answered
decisions: [dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs]
added: [chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs, chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send, proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing]
changed: [q.chat-thread-a-job-input-is-gone, chat-thread.redline-against-a-playbook.k.deleted-link, chat-thread.summarise-a-contract.k.deleted-link, chat-thread.compare-two-versions.k.deleted-link, chat-thread.build-a-renewal-calendar.k.deleted-link, chat-thread.build-a-deal-review-pack.k.deleted-link, chat-thread.edit-a-document.k.deleted-link, chat-thread.write-a-memo-on-a-document.k.deleted-link, chat-thread.pull-an-issues-list.k.deleted-link]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 14. Open questions

#### q.chat-thread-a-job-input-is-gone · answered
A chip in the composer names something the job will read — a playbook, a Repository contract, a
message in another system — and that thing is deleted, or the person may no longer open it, between
the chip being added and Send being pressed. The reply says which input is gone or is not theirs to
open, and runs nothing until the person picks another — decided by engineering (Harshal Kotti) on
2026-11-30, Atlas LB-1187.

### part-1-chat/chat-thread/redline-against-a-playbook.md, 2. Rules

#### chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs · A redline whose playbook is gone says so and runs nothing until another is picked
**If** the playbook named for a redline is deleted, or is not the person's to open, before Send, **then the system shall** say in the reply which input is gone or is not theirs to open, and **shall** run nothing until the person picks another playbook.

### part-1-chat/chat-thread/redline-against-a-playbook.md, 3. Examples

#### chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send
A lawyer adds the NDA playbook as a chip in the composer and drags a contract in beside it; before
she presses Send the playbook is put away. The reply says the playbook the chip names is gone, or is
not hers to open, and names it; nothing is reviewed and no editor opens; once she picks another
playbook and presses Send once more, the review runs against that one.

### proofs.md

#### proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing
A lawyer adds a playbook chip and a contract to the composer, the playbook is put away before Send,
and she presses Send: the reply names the playbook that is gone, no redline is drafted and no editor
opens; after she picks another playbook and presses Send once more, the redline runs against that one.

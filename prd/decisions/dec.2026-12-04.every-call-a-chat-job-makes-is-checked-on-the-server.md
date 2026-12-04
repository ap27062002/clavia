---
id: dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server
kind: decision
title: Every call a chat job makes is checked on the server, as the signed-in person
status: agreed
---

# Every call a chat job makes is checked on the server, as the signed-in person

## 1. Question
A chat job runs under whoever pressed Send and makes many calls while it runs. Where is it decided that this person may make each of them, and what happens to a call that comes in around the screen?

## 2. Choice

```decision
id: dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server
question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use the signed-in person's own permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
options: [yes: every call a job makes is checked on the server, as the signed-in person, and a call they may not make is refused with a reason | the screen's own checks are enough]
chosen: yes: every call a job makes is checked on the server, as the signed-in person, and a call they may not make is refused with a reason
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "every call a job makes is checked on the server, as the signed-in person, and a call they may not make is refused with a reason" (answering q.chat-thread-a-job-checks-who-may-on-the-server).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-thread-a-job-checks-who-may-on-the-server]
changes: [chat-thread.redline-against-a-playbook.k.server-check, chat-thread.build-a-deal-review-pack.k.server-check, chat-thread.edit-a-document.k.server-check, chat-thread.summarise-a-contract.k.server-check, chat-thread.write-a-memo-on-a-document.k.server-check, chat-thread.pull-an-issues-list.k.server-check, chat-thread.compare-two-versions.k.server-check, chat-thread.build-a-renewal-calendar.k.server-check, chat-thread.gather-my-actionables.k.server-check, chat-turn.write-a-document.k.server-check, chat-turn.build-a-deck.k.server-check, chat-turn.draft-an-email.k.server-check, chat-turn.build-a-table.k.server-check, chat-turn.build-a-calendar.k.server-check, chat-turn.build-an-actionables-inbox.k.server-check, canvas.copy-or-show-a-clean-copy.k.server-check, canvas.export-a-document.k.server-check, canvas.lay-out-the-chat-and-the-panel.k.server-check, canvas.open-an-output-from-its-card.k.server-check, canvas.open-the-clause-a-chip-cites.k.server-check, canvas.settle-a-change.k.server-check, canvas.settle-every-change.k.server-check, canvas.switch-show-or-track-changes.k.server-check, canvas.tag-a-document-to-a-request.k.server-check, chat-thread.draft-from-a-file-of-values.k.server-check, chat-thread.draft-from-a-template.k.server-check, chat-thread.make-a-template.k.server-check, chat-thread.make-something-else-from-this.k.server-check, chat-thread.read-how-they-negotiate.k.server-check, chat-thread.read-my-habits.k.server-check, chat-thread.redline-a-batch.k.server-check, chat-thread.redline-against-a-signed-agreement.k.server-check, chat-thread.redline-against-several-playbooks.k.server-check, chat-thread.run-another-playbook-pass.k.server-check, chat-thread.settle-a-clause-reading.k.server-check, chat-thread.settle-a-ripple.k.server-check, chat-thread.take-a-correction.k.server-check, chat-thread.translate-a-template.k.server-check, chat-thread.write-a-note.k.server-check, chat-turn.ask-a-list.k.server-check, chat-turn.ask-one-question.k.server-check, chat-turn.build-a-negotiation-map.k.server-check, chat-turn.cite-a-source.k.server-check, chat-turn.draw-a-reply.k.server-check, chat-turn.export-the-memo.k.server-check, chat-turn.gate-a-source.k.server-check, chat-turn.hand-the-playbook-to-the-agent.k.server-check, chat-turn.hand-the-review-state-to-the-agent.k.server-check, chat-turn.leave-a-receipt.k.server-check, chat-turn.offer-follow-on-actions.k.server-check, chat-turn.press-a-suggestion.k.server-check, chat-turn.say-what-it-cannot-do.k.server-check, chat-turn.say-what-it-read-and-assumed.k.server-check, chat-turn.show-a-draft-and-its-fields.k.server-check, chat-turn.show-proposals-on-a-document.k.server-check, chat-turn.show-the-work-log.k.server-check, chat-turn.show-tracked-changes-on-a-document.k.server-check, chat-turn.write-findings-as-json.k.server-check]
may_change_if: the platform gives chat jobs a way to run every call under the signed-in person's own rights, so the check is the platform's rather than this app's
```

## 3. Why
**This is the half of her 2026-11-18 ruling that was never settled.** That answer said chat reads use the
signed-in person's own permissions. It named the gate and said nothing about who enforces it, and the
book has carried that gap on fifteen case rows ever since, one per job. Her answer of 2026-12-04 closes
it on all fifteen at once.

**A permission checked only in the browser is this repo's most repeated bug.** It was recorded as the open
half of the who-may question on 2026-12-02, and it is the reason this was asked rather than defaulted.
Under the other reading the gate exists in the screen alone: anyone who can reach the API runs a job
against a contract they were never allowed to open, and her 18 November ruling becomes decoration. On a
product whose read is a client's contract, that is not a tolerable shape.

**What it costs the devs, plainly.** Every call a job makes carries a check, not one check at the start of
the job: a job opens the contract, reads the playbook, reads the review state and writes to the
conversation, and each of those is a separate call that can be refused. So each of the fifteen jobs owes
a refusal path, and a refusal has to read sensibly in the middle of a job rather than as a crash — the
reply has to say which input was refused and why, and the job has to stop cleanly. That is the same shape
dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs already gives for an input that is gone, so the
two should share one path rather than grow two.

**What it does not settle.** Who may start a job at all is q.chat-thread-who-may-run-a-job, still open, and
that question is about the bound rather than the enforcer. This decision says every call is checked; it
does not say what the answer to each check is.

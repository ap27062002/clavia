---
id: dec.2026-12-02.any-signed-in-person-may-run-a-chat-job
kind: decision
title: Anyone who can open what a chat job needs may run it, and no job has a gate of its own
status: agreed
---

# Anyone who can open what a chat job needs may run it, and no job has a gate of its own

## 1. Question
The PRD's user is an in-house lawyer or a legal ops lead, and the composer that starts every job is
open to a requester as well as a lawyer. Who may run the chat jobs — the redline, the deal review
pack, an edit, a summary, a memo, an issues list, a comparison and the outputs built from them?

## 2. Choice

```decision
id: dec.2026-12-02.any-signed-in-person-may-run-a-chat-job
question: Who may run the chat jobs: anybody who may send in the conversation, the legal team only, or anyone who can open what the job needs?
options: [anybody who may send in the conversation, a requester included, each job reading only what that person may already open (recommended) | the Legal team only, and a requester who asks is told the job is for legal | anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating]
chosen: anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating
reason: Apoorva Ankit answered on 2026-12-02: pm:answers.md "anyone who can open what it needs: what they get is bounded by what they could already open, so the document and playbook permissions do the gating". It is the recommended option with her own gate in place of the book's: the recommendation gated on being able to send in the conversation, and she gated on being able to open what the job needs, so her wording was added to the options and is what chosen copies.
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: [q.chat-thread-who-may-run-a-job]
changes: [chat-thread.r.who-may-run-a-job, canvas.copy-or-show-a-clean-copy.k.who-may, canvas.export-a-document.k.who-may, canvas.lay-out-the-chat-and-the-panel.k.who-may, canvas.open-an-output-from-its-card.k.who-may, canvas.settle-a-change.k.who-may, canvas.settle-every-change.k.who-may, canvas.switch-show-or-track-changes.k.who-may, canvas.tag-a-document-to-a-request.k.who-may, chat-thread.build-a-deal-review-pack.k.who-may, chat-thread.compare-two-versions.k.who-may, chat-thread.draft-from-a-file-of-values.k.who-may, chat-thread.draft-from-a-template.k.who-may, chat-thread.edit-a-document.k.who-may, chat-thread.make-something-else-from-this.k.who-may, chat-thread.pull-an-issues-list.k.who-may, chat-thread.read-how-they-negotiate.k.who-may, chat-thread.read-my-habits.k.who-may, chat-thread.summarise-a-contract.k.who-may, chat-thread.take-a-correction.k.who-may, chat-thread.write-a-memo-on-a-document.k.who-may, chat-thread.write-a-note.k.who-may, chat-turn.build-a-deck.k.who-may, chat-turn.build-a-negotiation-map.k.who-may, chat-turn.build-a-table.k.who-may, chat-turn.draft-an-email.k.who-may, chat-turn.draw-a-reply.k.who-may, chat-turn.export-the-memo.k.who-may, chat-turn.hand-the-review-state-to-the-agent.k.who-may, chat-turn.press-a-suggestion.k.who-may, chat-turn.show-proposals-on-a-document.k.who-may, chat-turn.show-tracked-changes-on-a-document.k.who-may, chat-turn.write-a-document.k.who-may, chat-turn.write-findings-as-json.k.who-may, canvas.copy-or-show-a-clean-copy.k.same-time, canvas.export-a-document.k.same-time, canvas.lay-out-the-chat-and-the-panel.k.same-time, canvas.open-an-output-from-its-card.k.same-time, canvas.open-the-clause-a-chip-cites.k.same-time, canvas.settle-a-change.k.same-time, canvas.settle-every-change.k.same-time, canvas.switch-show-or-track-changes.k.same-time, canvas.tag-a-document-to-a-request.k.same-time]
may_change_if: a requester is found to have read something out of a job that their own access did not reach
```

## 3. Why

**No job carries a gate of its own, and that is the whole of what she settled.** There is no list of
roles on a job page, and none is to be written: a requester who can open a document may ask for a
summary of it, and a lawyer who cannot open it gets nothing from it. The permissions already on the
document and on the playbook are the gate, and they bound both what the job reads and what it hands
back.

**It is the recommended option with her own gate.** The book recommended gating on being able to
send in the conversation. She gated on being able to open what the job needs, which is a different
test: a person may be able to send in a conversation and still be able to open none of what a job
would read, and the result for them is an empty job rather than a refusal. So her wording was added
to the options and is what `chosen` copies.

**What it does not touch.** Who may read a conversation at all is
chat-thread.r.only-the-starter-may-read-it; what the screens draw for a person is
chat-thread.r.the-screens-follow-the-persons-own-access; and who may redline which document is her
own decision 6, q.chat-thread-redline-who-may-redline-what, which is still unanswered and asks a
narrower thing about one job. Nothing here answers that, and no other row of chat-thread's page was
changed to carry this answer.

**Enforcement is the one thing left deliberately unanswered.** She named the gate and not the place
it runs. Browser-only permission checks are the fault this repository has shipped more often than any
other, which is why a second door was written and stays shut:
q.chat-thread-a-job-checks-who-may-on-the-server. It asks whether a refusal comes back from the
server on each call, so that a caller going round the screen is stopped too. Edge level, one-way, its
default is to wait, and only she can close it. chat-thread.r.who-may-run-a-job is phrased to keep off
that ground: it fixes the bound and never the enforcer, and its prose says as much.

**One-way, because a job that has run has already handed somebody words.** Narrowing afterwards does
not take back a summary a requester has read. So it is hers and not an agent's.

**Why nine same-time rows are in `changes`, and what this decision does not say about them.** Nine
rows named this question in their `same-time` cell, on the canvas pages and nowhere else:
canvas.copy-or-show-a-clean-copy.k.same-time, canvas.export-a-document.k.same-time, canvas.lay-out-the-chat-and-the-panel.k.same-time, canvas.open-an-output-from-its-card.k.same-time, canvas.open-the-clause-a-chip-cites.k.same-time, canvas.settle-a-change.k.same-time, canvas.settle-every-change.k.same-time, canvas.switch-show-or-track-changes.k.same-time, canvas.tag-a-document-to-a-request.k.same-time. A `same-time` cell asks what happens when two
calls run at once, and the question these cells named asks who may run a job, so the cells named the
wrong question before this answer existed. This decision answers nothing about two calls at once. The
rows are listed in `changes` because this answer is what forces each of those cells to be rewritten:
they now point at a question that is answered and at an answer that does not fit them, so each has to
be repointed to the rule, example or reason that really settles two calls at once on its page. Until
somebody does that, those nine cells say nothing true, and no reader should take this page as having
settled them.

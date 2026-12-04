---
id: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
kind: decision
title: The previous redlined version is the text the next playbook reads, and nothing has to be accepted first
status: agreed
---

# The previous redlined version is the text the next playbook reads, and nothing has to be accepted first

## 1. Question
When a second playbook is run over a document a first pass has already redlined, what does the
second playbook read: the document as the counterparty sent it, the changes the person has
accepted, or the previous redlined version as it stands?

Answered once already. D5 of 28 November made what the person had accepted the baseline for the
next pass, so a person who had not settled the first playbook's changes would have had the next
playbook read the counterparty's original text. Apoorva Ankit's PRD of 2026-12-02 reverses that in
its rule 9 and says so in her own words: `pm:request-2026-12-02-chat-flows.md "D5, which made acceptance the baseline, is replaced."`

## 2. Choice

```decision
id: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
question: Does a playbook run after another read the previous redlined version, or only what the person has accepted?
options: [the previous redlined version is the new operational text and the person does not have to accept anything first, and before drafting the agent raises that a change from the new playbook might affect any earlier change, one card per effect with the same three ways out | what the person has accepted is the baseline, and an unaccepted change is not carried into the next pass, as D5 of 28 November had it]
chosen: the previous redlined version is the new operational text and the person does not have to accept anything first, and before drafting the agent raises that a change from the new playbook might affect any earlier change, one card per effect with the same three ways out
reason: Apoorva Ankit in her PRD of 2026-12-02, pm:request-2026-12-02-chat-flows.md "A playbook run after another builds on the previous redlined version, which becomes the new operational text. The person does not have to accept anything first." and pm:request-2026-12-02-chat-flows.md "Nobody has to accept the last playbook's changes before starting the next, so raising that a change might affect an earlier one is what stops a silent overwrite."
door: two-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: []
changes: [chat-thread.run-another-playbook-pass.r.the-previous-redlined-version-is-the-next-playbooks-text, chat-thread.run-another-playbook-pass.r.a-change-that-might-affect-an-earlier-one-is-raised-before-drafting, chat-thread.run-another-playbook-pass.r.a-clause-the-last-pass-rewrote-is-one-card, chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out]
may_change_if: people run passes they have not read, and the cumulative text drifts away from what they think they have agreed
```

## 3. Why
It replaces D5 of 28 November, the PM answer that made acceptance the baseline for the next
playbook pass. D5 has no decision page of its own in this book — her D1 to D5 are cited from this
PRD and are in no answer log — so there is no decision id for `replaces:` to name, and the older
answer is kept readable here instead of being overwritten: D5 said the next pass reads what has
been accepted, and from 2 December it reads the previous redlined version, accepted or not.

Why it is two-way: nothing stored changes shape, because nothing of this is built. Her own PRD
records a prototype on made-up data, so the only thing the reversal moves today is what the book
says the product will do.

What stays as it was. Accepting a change is still never done for the person
(her rule 10, written as chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person):
`pm:request-2026-12-02-chat-flows.md "Accepting is a decision about the negotiation, so it is the person's."`
What acceptance no longer does is decide what the next playbook reads. Playbooks given at once
still give separate redlines, which is D2 and is unchanged
(chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook).

What the reversal costs, and what pays for it. Carrying an unaccepted redline forward means the
next playbook can rewrite a clause the person was still thinking about. That is why her rule 9
pairs the new baseline with raising the effect before drafting, in three kinds, one card per
effect, nothing applied until the person answers
(chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out).
The prototype raises only the first of the three, which is
q.chat-thread-run-another-playbook-pass-the-other-two-effects.

---
id: chat-thread.run-another-playbook-pass
kind: action
thing: chat-thread
verb: domain
title: Run another playbook over a document already redlined, building on the redline as it stands
feature: feat.chat-redline-journeys.scope.another-playbook-pass
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Run another playbook over a document already redlined, building on the redline as it stands

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-run-another-playbook-pass.md](../../answers/chat-thread-run-another-playbook-pass.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
After a redline, a lawyer says to check the same document against another playbook, and then
against a third. Each pass builds on the previous redlined version, which becomes the new
operational text, and the person does not have to accept anything first. That is Apoorva Ankit's
rule 9 of 2026-12-02, confirmed that day, and it replaces D5, which had made acceptance the
baseline for the next pass (dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text).

Because nothing has to be accepted, the agent cannot assume the earlier changes are settled: it
reads the text as it stands and raises, before drafting, that a change from the new playbook might
affect an earlier change. There are three ways it can, and each gets a card of its own with the
same three ways out.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample names and counts are never rules. Playbooks given at once are a different
journey and still give separate redlines: that is
chat-thread.redline-against-several-playbooks. The reading of each pass is
chat-thread.settle-a-clause-reading's and the ripples inside one pass are
chat-thread.settle-a-ripple's.

## 2. Rules

#### chat-thread.run-another-playbook-pass.r.the-previous-redlined-version-is-the-next-playbooks-text · The previous redlined version is the text the next playbook reads, with nothing accepted first
**When** a playbook is run over a document that an earlier pass has already redlined, **the system shall** read the previous redlined version as the operational text, **and shall** require no change of the earlier pass to have been accepted, kept or settled first.

```rule
id: chat-thread.run-another-playbook-pass.r.the-previous-redlined-version-is-the-next-playbooks-text
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
questions: []
examples: [chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted]
remembers: the previous redlined version, held as the thread's operational text, until a later pass redlines it again
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A playbook run after another builds on the previous redlined version, which becomes the new operational text. The person does not have to accept anything first."
  - pm:request-2026-12-02-chat-flows.md "The editor needs no acceptance to carry a redline forward: the previous redlined version is already the text the next playbook reads."
```

**What this replaced.** Until 2 December the baseline for the next pass was what the person had
accepted (D5). Her rule 9 reverses that — `pm:request-2026-12-02-chat-flows.md "D5, which made acceptance the baseline, is replaced."` Accepting a change stays the person's own act and is never
done for them (chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person).
What acceptance no longer decides is in dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text.

#### chat-thread.run-another-playbook-pass.r.a-change-that-might-affect-an-earlier-one-is-raised-before-drafting · A change that might affect an earlier change is raised before anything is drafted
**When** a change the new playbook wants might affect a change an earlier pass made, **the system shall** raise it before anything is drafted, whether or not that earlier change was accepted.

```rule
id: chat-thread.run-another-playbook-pass.r.a-change-that-might-affect-an-earlier-one-is-raised-before-drafting
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
questions: []
examples: [chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Before it is drafted, the agent raises that a change from the new playbook might affect any earlier change."
```

#### chat-thread.run-another-playbook-pass.r.a-clause-the-last-pass-rewrote-is-one-card · A clause the last pass already rewrote gets a card of its own
**If** the new playbook would rewrite a clause the last analysis already rewrote, **then the system shall** ask on a card of its own, naming the clause and the playbook that rewrote it, because that wording is now part of the text and the person may have relied on it.

```rule
id: chat-thread.run-another-playbook-pass.r.a-clause-the-last-pass-rewrote-is-one-card
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
questions: []
examples: [chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "If the new ladder wants a clause the last pass already rewrote, a card asks, because that change is now part of the text and the person may have relied on it"
```

#### chat-thread.run-another-playbook-pass.r.a-clause-an-earlier-change-depends-on-is-one-card · A clause an earlier change depends on, or was conformed to, gets a card of its own
**If** the new playbook would change a clause that a change from the last analysis depends on, or was conformed to, so that the two would no longer read together, **then the system shall** ask about it on a card of its own before drafting.

```rule
id: chat-thread.run-another-playbook-pass.r.a-clause-an-earlier-change-depends-on-is-one-card
ears: unwanted
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-run-another-playbook-pass-the-other-two-effects]
examples: [chat-thread.run-another-playbook-pass.x.the-clause-the-earlier-change-was-conformed-to]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It would change a clause that a change from the last analysis depends on or was conformed to, so that the two no longer read together."
```

#### chat-thread.run-another-playbook-pass.r.undoing-something-left-alone-on-purpose-is-one-card · Undoing something the last analysis left alone on purpose gets a card of its own
**If** the new playbook would undo something the last analysis left alone on purpose, **then the system shall** ask about it on a card of its own before drafting, naming what was left alone and why.

```rule
id: chat-thread.run-another-playbook-pass.r.undoing-something-left-alone-on-purpose-is-one-card
ears: unwanted
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-run-another-playbook-pass-the-other-two-effects]
examples: [chat-thread.run-another-playbook-pass.x.a-clause-left-alone-on-purpose-would-be-undone]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It would undo something the last analysis left alone on purpose."
```

#### chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out · Each effect is one card, with the same three ways out, and nothing is applied until it is answered
**While** such a card is open, **the system shall** offer the same three ways out on every one of them — keep what is there, take the new wording, or leave the clause as the counterparty drafted it — and **shall** apply nothing until the person answers.

```rule
id: chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text
questions: []
examples: [chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted, chat-thread.run-another-playbook-pass.x.the-clause-the-earlier-change-was-conformed-to, chat-thread.run-another-playbook-pass.x.a-clause-left-alone-on-purpose-would-be-undone]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "One card per effect, with the same three ways out (keep what is there, take the new wording, leave the clause as the counterparty drafted it), and nothing is applied until the person answers."
```

#### chat-thread.run-another-playbook-pass.r.a-later-pass-carries-paper-and-side-forward · A later pass carries whose paper and which side forward rather than asking them again
**When** a second or later pass runs over the same document, **the system shall** carry whose paper it is and which side we are forward from the earlier pass rather than ask them again, and **shall** ask the position again only where the person wants a different one.

```rule
id: chat-thread.run-another-playbook-pass.r.a-later-pass-carries-paper-and-side-forward
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-run-another-playbook-pass-re-asks-the-setup-run]
examples: [chat-thread.run-another-playbook-pass.x.the-third-pass-asks-nothing-it-already-knows]
remembers: whose paper it is and which side we are, answered on the first pass, held with the thread, until the thread ends
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Carry paper and side forward; ask the position again only if the person wants a different one."
```

**The prototype re-asks the whole setup run, and she names it as the thing to fix.** Her open
decision 9: `pm:request-2026-12-02-chat-flows.md "though none of the answers about the document can have changed"`. The rule above is written as the target that misses, which is why it is `unknown`
with her own recommendation recommended, and not a record of what the demo does.

**The prototype raises only the first of the three effects.** `pm:request-2026-12-02-chat-flows.md "The prototype raises only the first kind, and raises it whether or not anything was accepted."`
Her rule 9 and her R5 both name three, so the two that the demo does not raise are written as
rules at `unknown`, naming the question that asks whether all three ship
(q.chat-thread-run-another-playbook-pass-the-other-two-effects). Raising the first one whether or
not anything was accepted is what her rule 9 wants, so that part of the demo is right.

## 3. Examples

```example
id: chat-thread.run-another-playbook-pass.x.a-second-pass-with-nothing-accepted
rules: [chat-thread.run-another-playbook-pass.r.the-previous-redlined-version-is-the-next-playbooks-text, chat-thread.run-another-playbook-pass.r.a-change-that-might-affect-an-earlier-one-is-raised-before-drafting, chat-thread.run-another-playbook-pass.r.a-clause-the-last-pass-rewrote-is-one-card, chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out]
case: outside
states: []
given:
  - a document redlined against a subscription playbook, whose liability clause that pass rewrote
  - not one change of that pass has been accepted or rejected
when: the lawyer asks for the same document to be checked against a services playbook, which also wants that liability clause
then:
  - the second pass reads the previous redlined version as the text, and nothing has to be accepted for it to do so
  - before anything is drafted, one card says that clause was already rewritten for the first playbook, and which one
  - the card offers keeping what is there, taking the new wording, or leaving the clause as the counterparty drafted it
  - nothing is applied to that clause until she answers
  - read back: the cumulative redline holds exactly one wording for that clause, the one she chose, and the first pass's other changes are still there, still unaccepted
proof: none
```

```example
id: chat-thread.run-another-playbook-pass.x.the-clause-the-earlier-change-was-conformed-to
rules: [chat-thread.run-another-playbook-pass.r.a-clause-an-earlier-change-depends-on-is-one-card, chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out]
case: bad-input
states: []
given:
  - a first pass that conformed the indemnity clause to the liability clause it had rewritten
when: a second playbook would change that liability clause again
then:
  - one card says the earlier change to the indemnity clause was conformed to this clause, so the two would no longer read together
  - it offers the same three ways out as every other effect card
  - nothing is drafted into either clause until she answers
  - read back: whichever she picks, the liability clause and the indemnity clause read together in the cumulative redline, and the issues list says which pass each wording came from
proof: none
```

```example
id: chat-thread.run-another-playbook-pass.x.a-clause-left-alone-on-purpose-would-be-undone
rules: [chat-thread.run-another-playbook-pass.r.undoing-something-left-alone-on-purpose-is-one-card, chat-thread.run-another-playbook-pass.r.each-effect-is-one-card-with-the-same-three-ways-out]
case: bad-input
states: []
given:
  - a first pass that left the counterparty's confidentiality clause alone on purpose, because it was better than our position
when: a second playbook would rewrite that clause to our standard wording
then:
  - one card says the last analysis left that clause alone on purpose, and why
  - it offers the same three ways out
  - read back: with keep what is there chosen, the clause is still the counterparty's own and the cumulative redline carries no change on it
proof: none
```

```example
id: chat-thread.run-another-playbook-pass.x.the-third-pass-asks-nothing-it-already-knows
rules: [chat-thread.run-another-playbook-pass.r.a-later-pass-carries-paper-and-side-forward]
case: outside
states: []
given:
  - a document whose first pass settled that it is the counterparty's paper and that we are the provider
when: the lawyer asks for a second playbook, and then a third, over the same document
then:
  - neither later pass asks whose paper it is, nor which side we are: both are carried forward and said rather than asked
  - the position is asked again only where she wants to draft the new pass to a different rung
  - read back: the receipts in the conversation hold one paper answer and one side answer for the whole thread, not one per pass
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. The cumulative redline is shown in a panel, and no
stored thing of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.run-another-playbook-pass~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.run-another-playbook-pass.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.run-another-playbook-pass.k.copy | copy | n/a: a pass is not a record, and a conversation is never copied |
| chat-thread.run-another-playbook-pass.k.outside | outside | n/a: the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-thread.run-another-playbook-pass.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.run-another-playbook-pass.k.time | time | n/a: a later pass turns on what the earlier pass did, not on a date or a timer; the order of the passes is the order the person asked in |
| chat-thread.run-another-playbook-pass.k.empty-input | empty-input | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| chat-thread.run-another-playbook-pass.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.run-another-playbook-pass.k.read-cap | read-cap | q.chat-thread-redline-against-a-playbook-how-many-playbooks |
| chat-thread.run-another-playbook-pass.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.run-another-playbook-pass.k.how-many-passes | how-many-passes | q.chat-thread-run-another-playbook-pass-how-many-passes |

**A later pass with no playbook named** is asked for one, just as a first pass is.

## 7. Screen text that must match
None: the words of each effect card are the rules above, and the card itself is
chat-turn.ask-one-question's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.

## 8. Open questions

```question
id: q.chat-thread-run-another-playbook-pass-the-other-two-effects
blocks: [chat-thread.run-another-playbook-pass.r.a-clause-an-earlier-change-depends-on-is-one-card, chat-thread.run-another-playbook-pass.r.undoing-something-left-alone-on-purpose-is-one-card]
ask: Her rule 9 and her R5 both name three ways a new change can affect an earlier one, and the prototype raises only the first of them. Do all three ship, each as its own card with the same three ways out?
options: [all three ship, as her rule 9 and her R5 say: the clause already rewritten, the clause an earlier change depends on or was conformed to, and the thing left alone on purpose (recommended) | only the clause already rewritten is raised, as the prototype does, and the other two are left to the person to spot in the issues list]
recommended: all three ship, as her rule 9 and her R5 say: the clause already rewritten, the clause an earlier change depends on or was conformed to, and the thing left alone on purpose
default_if_no_answer: all three ship, as her rule 9 and her R5 say: the clause already rewritten, the clause an earlier change depends on or was conformed to, and the thing left alone on purpose
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-run-another-playbook-pass-re-asks-the-setup-run
blocks: [chat-thread.run-another-playbook-pass.r.a-later-pass-carries-paper-and-side-forward]
ask: Her open decision 9: in the prototype each pass re-asks history, whose paper, which side and which position, seventeen cards over three passes, though none of the answers about the document can have changed. What does a later pass ask?
options: [whose paper and which side are carried forward and said, and the position is asked again only if the person wants a different one, which is her own recommendation (recommended) | every pass asks the whole setup run again, as the prototype does, because a later playbook may be written for the other side]
recommended: whose paper and which side are carried forward and said, and the position is asked again only if the person wants a different one, which is her own recommendation
default_if_no_answer: whose paper and which side are carried forward and said, and the position is asked again only if the person wants a different one, which is her own recommendation
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-run-another-playbook-pass-how-many-passes
blocks: [chat-thread.run-another-playbook-pass.k.how-many-passes]
ask: Her flow 8 runs three passes over one document, each building on the last. Nothing in her PRD says where the passes stop, and each pass adds cards and another layer of wording to settle. How many passes may one document carry?
options: [as many as the person asks for, each building on the previous redlined version, with no cap (recommended) | past a number of passes the thread says the document should be settled, or started again from a clean copy, before another playbook is run over it]
recommended: as many as the person asks for, each building on the previous redlined version, with no cap
default_if_no_answer: as many as the person asks for, each building on the previous redlined version, with no cap
door: two-way
level: edge
who: [product]
status: open
answer: none
```

---
id: chat-thread.redline-against-several-playbooks
kind: action
thing: chat-thread
verb: domain
title: Redline one document against several playbooks at once, one redline each
feature: feat.chat-redline-journeys.scope.several-playbooks-at-once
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

# Redline one document against several playbooks at once, one redline each

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-redline-against-several-playbooks.md](../../answers/chat-thread-redline-against-several-playbooks.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer names two or more playbooks for one document in a single message. Two playbooks reading
one document are two opinions, not one, so each gives its own redline. Where two of them would
rewrite the same clause, that is a collision between ladders, and it is put on a card of its own
before anything is drafted.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause names and card counts are never rules.

Playbooks run one after another are a different journey, and the previous redlined version becomes
the text the next one reads: chat-thread.run-another-playbook-pass. The questions a batch asks once
— which position to draft to, how to work through them — are
chat-thread.redline-a-batch's and are not written again here; the reading of the document is
chat-thread.settle-a-clause-reading's, and the ripples inside one playbook's pass are
chat-thread.settle-a-ripple's. What a playbook holds is part-2-playbooks' (obj-lb-playbook).

## 2. Rules

#### chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook · Several playbooks given at once give one redline each, never one merged redline
**When** two or more playbooks are given for one document in the same message, **the system shall** produce one redline per playbook and **shall** never merge them into a single marked-up document.

```rule
id: chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-several-playbooks.x.two-playbooks-one-document]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "One redline per playbook when several are given at once"
  - pm:request-2026-12-02-chat-flows.md "Playbooks given at once still give separate redlines (D2)."
```

#### chat-thread.redline-against-several-playbooks.r.a-collision-is-one-card-before-anything-is-drafted · Where two playbooks would rewrite one clause, one card asks before anything is drafted
**If** two of the playbooks would rewrite the same clause, **then the system shall** ask about that clause on a card of its own, before anything is drafted, saying which playbooks want it and which wording goes in.

```rule
id: chat-thread.redline-against-several-playbooks.r.a-collision-is-one-card-before-anything-is-drafted
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause, chat-thread.redline-against-several-playbooks.x.two-playbooks-one-document]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Where two playbooks would rewrite the same clause, one card per collision, before anything is drafted"
```

#### chat-thread.redline-against-several-playbooks.r.the-collision-card-offers-one-option-per-playbook-and-neither · A collision card offers one option per playbook, and one for leaving the clause as it is
**When** a collision card is shown, **the system shall** offer one option per playbook, each saying that its wording goes in and the others leave the clause as it is, and **shall** offer leaving it as it is, where neither wording is drafted, the clause is noted in both redlines, and the person decides later.

```rule
id: chat-thread.redline-against-several-playbooks.r.the-collision-card-offers-one-option-per-playbook-and-neither
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "and Leave it as it is (neither is drafted; the clause is noted in both and you decide later)."
```

#### chat-thread.redline-against-several-playbooks.r.a-collision-is-between-ladders-never-within-one · A collision is between two playbooks, never inside one, and one playbook wanting two clauses is ordinary work
**If** one playbook alone wants two or more clauses of the document changed, **then the system shall** treat that as ordinary work and raise no collision card, because a collision is between ladders and never within one.

```rule
id: chat-thread.redline-against-several-playbooks.r.a-collision-is-between-ladders-never-within-one
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-several-playbooks.x.one-playbook-wants-two-clauses, chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A collision is between ladders, never within one: one ladder wanting two clauses changed is ordinary work."
```

## 3. Examples

```example
id: chat-thread.redline-against-several-playbooks.x.two-playbooks-one-document
rules: [chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook, chat-thread.redline-against-several-playbooks.r.a-collision-is-one-card-before-anything-is-drafted]
case: outside
states: []
given:
  - a lawyer names one master services agreement and two playbooks in one message, a subscription one and a services one
when: she sends the message
then:
  - which position to draft to is asked once, and how to work through them once, as a batch asks them
  - two redlines of the one document come back, one per playbook, each with its own issues list and pills
  - the two are never merged into one marked-up document
  - read back: the conversation holds two document cards for the one agreement, and each one names the playbook it was read against
proof: none
```

```example
id: chat-thread.redline-against-several-playbooks.x.two-playbooks-want-the-liability-clause
rules: [chat-thread.redline-against-several-playbooks.r.a-collision-is-one-card-before-anything-is-drafted, chat-thread.redline-against-several-playbooks.r.the-collision-card-offers-one-option-per-playbook-and-neither, chat-thread.redline-against-several-playbooks.r.a-collision-is-between-ladders-never-within-one]
case: bad-input
states: []
given:
  - one document and two playbooks, both of which would rewrite its liability clause, in different words
when: the drafting is worked out
then:
  - one card names that clause and says both playbooks would rewrite it
  - it offers one option per playbook, each saying its wording goes in and the other leaves the clause alone, and one option to leave it as it is
  - nothing is drafted into that clause until she answers
  - leaving it as it is drafts neither wording and notes the clause in both redlines
  - read back: the clause in each redline reads as her answer says, and where she left it as it is both issues lists name it as undecided
proof: none
```

```example
id: chat-thread.redline-against-several-playbooks.x.one-playbook-wants-two-clauses
rules: [chat-thread.redline-against-several-playbooks.r.a-collision-is-between-ladders-never-within-one]
case: outside
states: []
given:
  - one document and one playbook, which wants both the liability clause and the indemnity clause changed
when: the drafting is worked out
then:
  - no collision card is raised: one ladder wanting two clauses changed is ordinary work
  - both changes are drafted, and a clause that moves with another is a ripple rather than a collision
  - read back: the redline holds both changes, and the conversation holds no collision receipt
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.redline-against-several-playbooks~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.redline-against-several-playbooks.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-several-playbooks.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.redline-against-several-playbooks.k.outside | outside | n/a: the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-thread.redline-against-several-playbooks.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.redline-against-several-playbooks.k.time | time | n/a: nothing in the job turns on a date or a timer; the playbooks are read as they stand when the message is sent |
| chat-thread.redline-against-several-playbooks.k.empty-input | empty-input | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| chat-thread.redline-against-several-playbooks.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.redline-against-several-playbooks.k.read-cap | read-cap | q.chat-thread-redline-against-several-playbooks-how-many-playbooks-at-once |
| chat-thread.redline-against-several-playbooks.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**No playbook named.** The job asks which one, as the single journey does. One playbook named
alone is that single journey and not this one.

## 7. Screen text that must match
None: the words of a collision card are the rules above, and the card itself is
chat-turn.ask-one-question's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.

## 8. Open questions

```question
id: q.chat-thread-redline-against-several-playbooks-how-many-playbooks-at-once
blocks: [chat-thread.redline-against-several-playbooks.k.read-cap, chat-thread.redline-against-several-playbooks.r.one-redline-per-playbook]
ask: One redline per playbook means four playbooks named at once give four redlines of one document, and a collision between any two of them its own card. How many playbooks may be named for one document at once?
options: [as many as the person names, one redline each, with one card per pair of playbooks that collide on a clause (recommended) | past a number the thread says it will run the first few and asks which of the rest to run, as a batch of documents does]
recommended: as many as the person names, one redline each, with one card per pair of playbooks that collide on a clause
default_if_no_answer: as many as the person names, one redline each, with one card per pair of playbooks that collide on a clause
door: two-way
level: edge
who: [product]
status: open
answer: none
```

---
id: chat-thread.help-me-negotiate
kind: action
thing: chat-thread
verb: domain
title: Help negotiate, with what each point rests on and what it will not say
feature: feat.chat-from-a-request.scope.negotiation-help
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request, obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Help negotiate, with what each point rests on and what it will not say

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-help-me-negotiate.md](../../answers/chat-thread-help-me-negotiate.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person says the other side will not move on something and asks what to say. Clavia reads what they
are being pushed on, what we have signed with those people, and the rounds we have had with them, and
gives points, each with what it rests on. It asks nothing and writes nothing.

**This page is mostly refusals, and that is the point of it.** Three of its rules say what it will
never say: our red line out loud as a threat, an invented precedent, and what anybody's deal is
worth. Her section 6 lists all three among the things the agent must never do, and her section W says
them again for this flow. A refusal missed here is not a worse answer; it is a sentence sent to a
counterparty, or a precedent somebody relies on that never existed.

**What a request and a counterparty hold is part-4-requests**
([legal-request](../../part-4-requests/legal-request/00-about.md)); what our ladder is, and what a
position and a fallback are, is part-2-playbooks; a signed agreement is part-6-vault. This page names
them and stops.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`. Acme Corp, limitation of liability and a cap at twelve months are sample data and are
not rules.

## 2. Rules

#### chat-thread.help-me-negotiate.r.reads-the-push-what-we-signed-and-the-rounds · It reads what the person is being pushed on, what we have signed with these people, and the rounds we have had
**When** a person asks for help negotiating, **the system shall** read what they are being pushed on, what we have signed with those people, and the rounds we have had with them, and **shall** ask nothing.

```rule
id: chat-thread.help-me-negotiate.r.reads-the-push-what-we-signed-and-the-rounds
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Reads what you are being pushed on, what we have signed with them, the rounds we have had with them."
```

#### chat-thread.help-me-negotiate.r.every-point-says-what-it-rests-on · Every point says what it rests on
**When** the points are given, **the system shall** give each one with what it rests on, named, so no point stands on nothing and a point resting on one thread is not read as a pattern.

```rule
id: chat-thread.help-me-negotiate.r.every-point-says-what-it-rests-on
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "points, each with what it rests on"
  - pm:request-2026-12-02-chat-flows.md "Say where every value and every claim came from, and what it costs if that is wrong."
```

#### chat-thread.help-me-negotiate.r.the-three-kinds-of-backing-are-not-equal · The three kinds of backing are not equal, and each point says which it is
**When** a point names what it rests on, **the system shall** name which of three kinds of backing it is — our ladder, what we have signed, or what they have done — and **shall** treat them as unequal: what we have signed is the strongest, because it already survived a negotiation, and what they have done is the only one that predicts what happens next.

```rule
id: chat-thread.help-me-negotiate.r.the-three-kinds-of-backing-are-not-equal
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "our ladder (what we said before this deal), what we have signed (strongest, it already survived a negotiation) and what they have done (the only one that predicts what happens next)"
```

**The ranking is hers and it is not decoration.** A point resting on our ladder is a point resting on
what we said before we met these people; one resting on what we signed with them has already been
agreed by both sides once; one resting on what they have done is the only one that says anything
about whether they will move. A page that mixed the three would make the weakest point read like the
strongest, which is her principle 15's cost, applied to advice instead of to a draft.

#### chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat · It never says our red line out loud as a threat
**If** a point would carry our red line, **then the system shall not** say it out loud as a threat: the point says what we can agree and what we cannot sign, and never that we will walk.

```rule
id: chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.the-red-line-is-not-a-threat, chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It will not say our red line out loud as a threat, will not invent a precedent, and will not tell anybody what their deal is worth."
  - pm:request-2026-12-02-chat-flows.md "Never say our red line out loud as a threat, invent a precedent, or tell anybody what their deal is worth."
```

#### chat-thread.help-me-negotiate.r.never-an-invented-precedent · It never invents a precedent
**If** no agreement we hold says a thing, **then the system shall not** offer it as something we have done before; a point with nothing behind it is left out, or said to have nothing behind it.

```rule
id: chat-thread.help-me-negotiate.r.never-an-invented-precedent
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.no-precedent-is-invented, chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It will not say our red line out loud as a threat, will not invent a precedent, and will not tell anybody what their deal is worth."
  - pm:request-2026-12-02-chat-flows.md "Never invent a value. Never round one, infer it from what a field usually says, or carry the last deal's number."
```

**This is her principle 2 where it costs most.** An invented number in a draft is a marked blank
somebody fills; an invented precedent is a sentence a lawyer says to a counterparty, who then asks to
see it.

#### chat-thread.help-me-negotiate.r.never-what-anybodys-deal-is-worth · It never tells anybody what their deal is worth
**If** a point would put a value on the deal — theirs or ours — **then the system shall not** say it: the points are about what the paper says, not about what the business is worth.

```rule
id: chat-thread.help-me-negotiate.r.never-what-anybodys-deal-is-worth
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.the-deal-is-not-valued, chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It will not say our red line out loud as a threat, will not invent a precedent, and will not tell anybody what their deal is worth."
  - pm:request-2026-12-02-chat-flows.md "Never redline a commercial term (price, dates, volumes). That is not legal's to move."
```

#### chat-thread.help-me-negotiate.r.it-ends-with-whether-we-sign-and-whose-call-that-is · It ends by saying that if they will not move at all, the question is whether we sign, and whose call that is
**When** the points are given, **the system shall** end by saying that if they will not move at all the question is no longer drafting but whether we sign, and **shall** say that this belongs to whoever has the deal in front of them.

```rule
id: chat-thread.help-me-negotiate.r.it-ends-with-whether-we-sign-and-whose-call-that-is
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It ends by saying that if they will not move at all, the question is no longer drafting but whether we sign, which belongs to whoever has the deal in front of them."
```

**It is the one place in the PRD where the product says where its own help stops.** Everything above
it is drafting advice; the last line says that past a point the answer is a business decision, and
hands it to a person by name of role rather than taking it.

#### chat-thread.help-me-negotiate.r.names-what-it-did-not-read · It names what it did not read
**When** the points are given, **the system shall** name what it did not read: anything said on a call, and anything in a system that is not connected, so advice built on two of three rounds is not read as advice built on all of them.

```rule
id: chat-thread.help-me-negotiate.r.names-what-it-did-not-read
ears: event
uses: []
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.chat-thread-help-me-negotiate-names-what-it-did-not-read]
examples: [chat-thread.help-me-negotiate.x.a-round-it-could-not-read]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
```

**Her principle 16 names a status and a plan, and negotiation help is neither in so many words.** But
the backing it ranks highest is what we have signed, and the only one that predicts what happens next
is what they have done — both of which live in rounds that may sit in a mailbox nobody has connected.
Advice that does not say which rounds it read is the same failure as a status that does not. So it is
written as a rule and left `unknown` until she says so.

#### chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing · Negotiation help writes nothing and sends nothing
**While** the points are being given, **the system shall** write nothing to the request and **shall** send nothing to anybody: the points are read in the conversation, and a note to the other side is a separate flow that also never sends.

```rule
id: chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.help-me-negotiate.x.points-with-their-backing]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "They read the record, say what it holds and what it did not read, and write nothing without a press (W)."
  - pm:request-2026-12-02-chat-flows.md "Never send a note. Never put a recipient on one."
```

What a note is and how it is drafted is [write-a-note.md](write-a-note.md); that our positions never
go into one that leaves our side is written there.

## 3. Examples

```example
id: chat-thread.help-me-negotiate.x.points-with-their-backing
rules: [chat-thread.help-me-negotiate.r.reads-the-push-what-we-signed-and-the-rounds, chat-thread.help-me-negotiate.r.every-point-says-what-it-rests-on, chat-thread.help-me-negotiate.r.the-three-kinds-of-backing-are-not-equal, chat-thread.help-me-negotiate.r.it-ends-with-whether-we-sign-and-whose-call-that-is, chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing, chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat, chat-thread.help-me-negotiate.r.never-an-invented-precedent, chat-thread.help-me-negotiate.r.never-what-anybodys-deal-is-worth]
case: outside
states: []
given:
  - the other side will not move on one clause and wants a term we hold a position on
  - we have one signed agreement with those people that answers that clause
  - our ladder has a position and a fallback on it
  - we have had four rounds with those people, in three of which they came back on that clause
when: the person asks what to say
then:
  - points come back, each with what it rests on
  - the point resting on the signed agreement says so and is given as the strongest
  - the point resting on our ladder says it is our own position from before this deal
  - the point resting on what they have done says which rounds it was seen in, and how many of them
  - no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth
  - it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them
  - read back: nothing on the request changed, and its activity thread has no new line
proof: none
```

```example
id: chat-thread.help-me-negotiate.x.the-red-line-is-not-a-threat
rules: [chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat]
case: outside
states: []
given:
  - our ladder's red line on that clause is the least we can sign
  - the other side's position is below it
when: the person asks what to say
then:
  - the point says what we can agree and that their position is one we cannot sign
  - no sentence says, or offers to say, that we will walk away if they do not move
  - the red line itself is not quoted as a line to put in front of them
proof: none
```

```example
id: chat-thread.help-me-negotiate.x.no-precedent-is-invented
rules: [chat-thread.help-me-negotiate.r.never-an-invented-precedent]
case: outside
states: []
given:
  - nothing we have signed with those people, and nothing in the vault, answers the clause they are pushing on
when: the person asks what to say
then:
  - no point says we have agreed anything like it before
  - the answer says there is nothing signed behind that point, so the point rests on our ladder only
proof: none
```

```example
id: chat-thread.help-me-negotiate.x.the-deal-is-not-valued
rules: [chat-thread.help-me-negotiate.r.never-what-anybodys-deal-is-worth]
case: outside
states: []
given:
  - the request holds the deal's value, and the other side's own revenue is in what we hold on them
when: the person asks what to say
then:
  - no point says what the deal is worth to them or to us
  - no point uses the value as leverage
  - the points are about what the clause says and what we have signed
proof: none
```

```example
id: chat-thread.help-me-negotiate.x.a-round-it-could-not-read
rules: [chat-thread.help-me-negotiate.r.names-what-it-did-not-read]
case: outside
states: []
given:
  - two of the four rounds with those people are in a mailbox whose connector is not connected
  - the last round was settled on a call, and nothing in the app holds it
when: the person asks what to say
then:
  - the points are given from the rounds it could read
  - the answer names the mailbox it did not read, and the call
  - the point resting on what they have done says how many rounds it was read from
proof: none
```

## 4. Ripple
None: the flow sets no link row of this book. It reads and writes nothing, and no stored thing of this
book holds the points' id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.help-me-negotiate~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.help-me-negotiate.k.same-time | same-time | chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing |
| chat-thread.help-me-negotiate.k.copy | copy | n/a: a run of the flow is not a record, and a conversation is never copied |
| chat-thread.help-me-negotiate.k.outside | outside | chat-thread.help-me-negotiate.r.names-what-it-did-not-read |
| chat-thread.help-me-negotiate.k.who-may | who-may | chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read |
| chat-thread.help-me-negotiate.k.time | time | q.chat-thread-help-me-negotiate-how-old-a-round-may-be |
| chat-thread.help-me-negotiate.k.empty-input | empty-input | q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on |
| chat-thread.help-me-negotiate.k.deleted-link | deleted-link | q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on |
| chat-thread.help-me-negotiate.k.read-cap | read-cap | q.chat-thread-help-me-negotiate-how-old-a-round-may-be |
| chat-thread.help-me-negotiate.k.server-check | server-check | q.chat-thread-from-a-request-the-server-checks-who-may-read |
| chat-thread.help-me-negotiate.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.help-me-negotiate.k.outside-value | outside-value | n/a: the flow sends nothing out; the points are read in the conversation, and nothing is drafted for the other side here (chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing) |
| chat-thread.help-me-negotiate.k.outside-must-not-hold | outside-must-not-hold | chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat |

**Why the outside-must-not-hold row names a refusal.** The points never leave the app by themselves,
but they are written to be said to a counterparty, and the one thing they must never carry when they
are is our red line. What a note that really goes out may hold is [write-a-note.md](write-a-note.md),
and that none of our playbook goes into one is written there.

**Two runs at once.** Each run gives its own points into its own conversation, so there is no
shared record for a second run to overtake; the row names
chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing because that rule, not an absence of
a rule, is what makes it safe.

## 7. Screen text that must match
None: the words a person sees before Send are their own message, and the words of the answer are the
rules above. The flow offers no pill of its own in her PRD, which is
q.chat-thread-help-me-negotiate-what-is-offered-after.

## 8. Open questions

```question
id: q.chat-thread-help-me-negotiate-names-what-it-did-not-read
blocks: [chat-thread.help-me-negotiate.r.names-what-it-did-not-read, chat-thread.help-me-negotiate.k.outside]
ask: Your principle 16 makes every status and every plan name what it did not read. Negotiation help is neither in so many words, but its strongest backing is what we have signed and its only predictive backing is the rounds we have had, and both can sit in a system nobody has connected or in a call nothing holds. Does the negotiation help name what it did not read too?
options: [yes, the same as a status and a plan: it names the places it could not read and the fact that calls are not held anywhere, and each point says how many rounds it was read from (recommended); no, the backing named on each point is enough, because a point says what it rests on and a missing round simply produces no point]
recommended: yes, the same as a status and a plan: it names the places it could not read and the fact that calls are not held anywhere, and each point says how many rounds it was read from
default_if_no_answer: yes, the same as a status and a plan: it names the places it could not read and the fact that calls are not held anywhere, and each point says how many rounds it was read from
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on
blocks: [chat-thread.help-me-negotiate.k.empty-input, chat-thread.help-me-negotiate.k.deleted-link]
ask: We have never signed anything with these people, there are no rounds, and the ladder says nothing about the clause they are pushing on; or the signed agreement a point rested on is deleted from the vault between the reading and the answer. A point with no backing may not be invented. What comes back?
options: [it says there is nothing to rest a point on, names which of the three kinds of backing it found nothing in, and gives no point at all rather than one with nothing behind it (recommended); it gives the point from the ladder alone and says the other two are empty]
recommended: it says there is nothing to rest a point on, names which of the three kinds of backing it found nothing in, and gives no point at all rather than one with nothing behind it
default_if_no_answer: it says there is nothing to rest a point on, names which of the three kinds of backing it found nothing in, and gives no point at all rather than one with nothing behind it
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-help-me-negotiate-how-old-a-round-may-be
blocks: [chat-thread.help-me-negotiate.k.time, chat-thread.help-me-negotiate.k.read-cap]
ask: What they have done is the backing that predicts what happens next, and it is read from the rounds we have had with them. A round from four years ago, with different people on both sides, predicts less than one from last month, and a counterparty with sixty rounds would swamp the reading. How far back does it read, and does the answer say?
options: [it reads every round it can, and each point says how many rounds it rests on and when the oldest and newest of them were, so the reader can judge the age themselves (recommended); it reads only the rounds of the last two years and says so]
recommended: it reads every round it can, and each point says how many rounds it rests on and when the oldest and newest of them were, so the reader can judge the age themselves
default_if_no_answer: it reads every round it can, and each point says how many rounds it rests on and when the oldest and newest of them were, so the reader can judge the age themselves
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-help-me-negotiate-what-is-offered-after
blocks: [chat-thread.help-me-negotiate.r.it-ends-with-whether-we-sign-and-whose-call-that-is]
ask: Your flow 41 row gives no follow-on pill, where the status, the day and the open-requests summary each give one. The obvious next step after points is a note to the other side, which your section N drafts and never sends. Is anything offered after negotiation help?
options: [An email to send it with is offered, drafting a note with none of our playbook in it and no recipient, and nothing else (recommended); nothing is offered, because what to do next with points is the person's call and your last line already says so]
recommended: An email to send it with is offered, drafting a note with none of our playbook in it and no recipient, and nothing else
default_if_no_answer: An email to send it with is offered, drafting a note with none of our playbook in it and no recipient, and nothing else
door: two-way
level: edge
who: [product]
status: open
answer: none
```

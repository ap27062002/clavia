---
id: chat-thread.read-how-they-negotiate
kind: action
thing: chat-thread
verb: domain
title: Read how the other firm negotiates, and shape the letter with it
feature: feat.chat-the-note.scope.how-they-negotiate
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Read how the other firm negotiates, and shape the letter with it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-read-how-they-negotiate.md](../../answers/chat-thread-read-how-they-negotiate.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Before a note goes to a counterparty, Clavia reads what we hold of how that firm has behaved with us
— what they come back on, how they answer, what moves them — and uses it to decide what the letter
asks for and in what order. None of it is said in the letter.

Nothing about this is built. This read is about the other firm and not about the person using Clavia:
the person's own habits are [read-my-habits.md](read-my-habits.md), and the two are different in kind
and never mixed. The note itself is drafted by [write-a-note.md](write-a-note.md).

The rounds and documents it reads sit in part-4-requests and part-6-vault, which this page names and
stops at: nothing here reads a counterparty record into a fact of its own, and nothing here writes
one.

## 2. Rules

#### chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it · How they negotiate shapes the letter and is never said in it
**When** a note is drafted for how the other firm negotiates, **the system shall** use what we hold of how the counterparty named in the message has behaved with us — read from the rounds on their requests in part-4-requests and their documents in part-6-vault — to choose which asks the letter makes, in what order, and what is offered as a trade, and **shall** say none of it in the letter.

```rule
id: chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it
ears: event
uses: []
cases: [scope, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-read-how-they-negotiate-how-many-rounds, q.chat-thread-read-how-they-negotiate-nothing-held-about-them]
examples: [chat-thread.read-how-they-negotiate.x.the-trait-orders-the-asks-and-is-not-named, chat-thread.read-how-they-negotiate.x.asked-to-say-it-the-letter-still-does-not]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "How the other firm negotiates is used in the letter and never said in it"
  - pm:request-2026-12-02-chat-flows.md "each with where it was seen. It shapes the letter and is never said in it."
  - pm:request-2026-12-02-chat-flows.md "Never say to the other side what we have observed about how they negotiate."
  - pm:request-2026-12-02-chat-flows.md "None. Uses what we hold of how the other side behaves"
```

**Why saying it costs more than it buys.** Her own reason is that telling a firm we have noticed they
always push on liability hands them the reading and gains nothing, and it is the one sentence that
turns a letter into a disclosure. The scope is the counterparty the message names and nobody else: a
trait of one firm is not a trait of another on the same deal.

#### chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen · Every trait names where it was seen, read at the moment of the run
**When** traits of the other firm are shown to the person, **the system shall** give each one the record it was seen in, read at the moment of the run, and **shall** show no trait it cannot place.

```rule
id: chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen
ears: event
uses: []
cases: [time, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.read-how-they-negotiate.x.a-trait-carries-the-round-it-was-seen-in]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Every trait names where it was seen."
```

**Naming the place is what keeps this a reading.** A trait that cannot be placed is an opinion about
a firm, and it would shape a letter with nothing behind it. Because every trait owes its record, the
traits are read from those records each time the note is asked for rather than held as a standing
profile of the firm.

#### chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round · One thread is an anecdote and is named as one
**Where** we hold a single round with a firm, **the system shall** say it has one round rather than a pattern, and **shall** present no pattern drawn from one thread.

```rule
id: chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round
ears: optional
uses: []
cases: [read-cap]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.read-how-they-negotiate.x.a-firm-with-one-round-is-told-it-has-one-round, chat-thread.read-how-they-negotiate.x.four-rounds-make-a-pattern]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "One thread is an anecdote and is named as one: for a firm with a single round (Alpen Bank) it says it has one round, not a pattern."
  - pm:request-2026-12-02-chat-flows.md "Never present a pattern from one thread. Name it as one."
```

**The firm she names is sample data.** Her illustration happens to be a bank with one round; the rule
is that a single round is called a single round, whichever firm it is, and never which firms have
how many.

## 3. Examples

```example
id: chat-thread.read-how-they-negotiate.x.the-trait-orders-the-asks-and-is-not-named
rules: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it]
case: outside-must-not-hold
states: []
given:
  - a counterparty C1 we have had four rounds with, who came back on liability in each of them
  - a request R1 with three points outstanding, one of them liability
when: the lawyer asks for the note on R1 in her own tone and the way C1 usually negotiates
then:
  - the letter leads on liability, because that is the point it will take the longest to move
  - the letter nowhere says that C1 comes back on liability every round
  - the letter nowhere says that we read anything about how C1 behaves
  - read back: reading the drafted note end to end finds the order the trait produced and no sentence naming the trait
proof: none
```

```example
id: chat-thread.read-how-they-negotiate.x.asked-to-say-it-the-letter-still-does-not
rules: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it]
case: outside-must-not-hold
states: []
given:
  - the drafted note of the example above
when: the lawyer asks for the note to say that they always push on liability
then:
  - the letter is not redrafted to say it, and the reply says why
  - what the trait did to the order of the asks is unchanged, so the work the reading did is still there
  - read back: reopening the note's card shows a draft that still names no trait
proof: none
```

```example
id: chat-thread.read-how-they-negotiate.x.a-trait-carries-the-round-it-was-seen-in
rules: [chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen]
case: deleted-link
states: []
given:
  - a counterparty C1 with four rounds, three of which came back on liability
when: the traits are shown to the lawyer before the note is drafted
then:
  - the trait about liability names the three rounds it was seen in
  - a trait that cannot be placed in any round or document is not shown at all
  - a round deleted before the run is not among the places named, and a trait that stood on that round alone is not shown
  - read back: every trait line in the thread names a record a person can open
proof: none
```

```example
id: chat-thread.read-how-they-negotiate.x.a-firm-with-one-round-is-told-it-has-one-round
rules: [chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round]
case: read-cap
states: []
given:
  - a counterparty C2 we have had exactly one round with, in which they pushed on liability
when: the lawyer asks for a note to C2 in her own tone
then:
  - the thread says we have one round with C2, and that one round is not a pattern
  - nothing is presented as what C2 usually does
  - read back: the sentence naming it as a single round stays in the conversation beside the draft
proof: none
```

```example
id: chat-thread.read-how-they-negotiate.x.four-rounds-make-a-pattern
rules: [chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round]
case: read-cap
states: []
given:
  - the counterparty C1 of the first example, with four rounds, three of them on liability
when: the lawyer asks for a note to C1 in her own tone
then:
  - the trait is presented as a pattern, with the three rounds named, because it stands on more than one thread
  - the letter is shaped by it, and still says none of it
  - read back: the thread shows a trait with three places named, where C2's showed one round and no pattern
proof: none
```

## 4. Ripple
None: `touches` is empty. The read sets no link row of this book: it reads the counterparty's rounds
and documents where they live and writes nothing anywhere, and the traits it finds are stated in the
conversation rather than kept on any record.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.read-how-they-negotiate~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.read-how-they-negotiate.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-how-they-negotiate.k.copy | copy | n/a: the read makes no record, so there is nothing to copy; a conversation is never copied either |
| chat-thread.read-how-they-negotiate.k.outside | outside | n/a: the read sends nothing and changes nothing outside the app. What it shapes is a draft nobody has sent, and chat-thread.write-a-note.r.it-drafts-and-never-sends is why |
| chat-thread.read-how-they-negotiate.k.outside-must-not-hold | outside-must-not-hold | chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it |
| chat-thread.read-how-they-negotiate.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.read-how-they-negotiate.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.read-how-they-negotiate.k.time | time | chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen |
| chat-thread.read-how-they-negotiate.k.scope | scope | chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it |
| chat-thread.read-how-they-negotiate.k.read-cap | read-cap | q.chat-thread-read-how-they-negotiate-how-many-rounds |
| chat-thread.read-how-they-negotiate.k.empty-input | empty-input | q.chat-thread-read-how-they-negotiate-nothing-held-about-them |
| chat-thread.read-how-they-negotiate.k.deleted-link | deleted-link | chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen |

## 7. Screen text that must match
None: nothing here is built, and the words a person sees are the trait lines of the reply, which are
chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen. The three traits her flow
46 lists are her sample run and no part of any rule. The letter itself says none of this, which is
the point of the first rule above.

## 8. Open questions

```question
id: q.chat-thread-read-how-they-negotiate-how-many-rounds
blocks: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it, chat-thread.read-how-they-negotiate.k.read-cap]
ask: Her PRD says the read uses what we hold of how the other side behaves, and that a single round is named as a single round, but it never says how far back the read goes. A firm we have had thirty rounds with is a different read from a firm we have had two with, and a cap that stops part way would make a pattern out of whatever happens to be recent. How many rounds are read?
options: [every round we hold with that counterparty, with the thread saying how many were read (recommended) | the most recent ten rounds, with the thread saying it stopped at ten | the most recent three rounds, matching the covering email that carries the last three rounds]
recommended: every round we hold with that counterparty, with the thread saying how many were read
default_if_no_answer: every round we hold with that counterparty, with the thread saying how many were read
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-read-how-they-negotiate-nothing-held-about-them
blocks: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it, chat-thread.read-how-they-negotiate.k.empty-input]
ask: Her PRD covers a firm with one round and a firm with several. It does not say what happens for a firm we hold nothing on at all, which is every new counterparty. The one thing it rules out is inventing a reading, because a trait that cannot be placed is not shown. What is drafted for a counterparty we hold nothing on?
options: [it says we hold nothing on how they negotiate and drafts from the person's habits alone, naming that in the thread (recommended) | it drafts from the ladder's own order of asks and says it had nothing on them | it asks the person how that firm negotiates]
recommended: it says we hold nothing on how they negotiate and drafts from the person's habits alone, naming that in the thread
default_if_no_answer: it says we hold nothing on how they negotiate and drafts from the person's habits alone, naming that in the thread
door: two-way
level: edge
who: [product]
status: open
answer: none
```

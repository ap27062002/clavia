---
id: chat-thread.write-a-note
kind: action
thing: chat-thread
verb: domain
title: Draft a note to the counterparty in the person's own tone
feature: feat.chat-the-note.scope.write-a-note
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Draft a note to the counterparty in the person's own tone

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-write-a-note.md](../../answers/chat-thread-write-a-note.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer asks for a note to the other side, in their own tone and their usual structure, and Clavia
drafts it beside the conversation. It settles which request the note is about, shows the sequence it
will write in, and hands back a draft with nobody on it.

Nothing about this is built. The PM's PRD of 2026-12-02 records a prototype running on made-up
data, and says of itself that it is not the product book, so no rule here is `today` and the page
carries `ours: no-code-yet`.

Three other pages carry the rest of her section N, and none of it is repeated here: the habits that
give the note its tone are [read-my-habits.md](read-my-habits.md), a correction said in passing is
[take-a-correction.md](take-a-correction.md), and what we hold of how the other firm negotiates is
[read-how-they-negotiate.md](read-how-they-negotiate.md). The request the note is about lives in
part-4-requests and is read, never written, from here.

## 2. Rules

#### chat-thread.write-a-note.r.it-drafts-and-never-sends · It drafts the note and never sends it, and the note carries no recipient
**While** a note to the other side is being written, **the system shall** draft it and nothing more: it shall put no recipient on the note, shall not send it, and shall say nothing in it about where our fallback sits.

```rule
id: chat-thread.write-a-note.r.it-drafts-and-never-sends
ears: state
uses: []
cases: [outside, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.write-a-note.x.a-note-comes-back-with-nobody-on-it, chat-thread.write-a-note.x.asked-to-send-it-it-hands-the-draft-back]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "It drafts, it never sends. The note has no recipient and nothing in it says where our fallback sits."
  - pm:request-2026-12-02-chat-flows.md "Never send a note. Never put a recipient on one."
  - pm:request-2026-12-02-chat-flows.md "None of these sends. The note has no recipient."
```

**Why it is a rule and not a line of prose.** Her section N opens with it and her section 6 repeats
it twice as a refusal, in the part of her PRD written for what the agent must never do. A note with
a recipient on it is one keystroke from being sent by something other than the person.

#### chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side · None of our playbook goes into a note that the other side reads
**While** the note is one the other side reads, **the system shall** put none of our playbook in it — no position, no fallback wording, no rung of the ladder — and shall say nothing in it about what we have observed of how that firm negotiates.

```rule
id: chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side
ears: state
uses: []
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.write-a-note.x.the-draft-holds-no-position-and-no-trait, chat-thread.write-a-note.x.an-internal-map-may-say-our-positions]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Never put our playbook in a note that goes to the other side. Internal notes may."
  - pm:request-2026-12-02-chat-flows.md "Never say to the other side what we have observed about how they negotiate."
```

**Where the line falls.** Her own sentence allows an internal note to say our positions, and the one
output that does is the map emailed to our own deal team, which is
[make-something-else-from-this.md](make-something-else-from-this.md) and not this page. Every note
this page drafts is outward-facing.

#### chat-thread.write-a-note.r.which-request-the-note-is-about · Which request the note is about is settled from the message, five ways
**When** a note is asked for, **the system shall** settle which request it is about before drafting: a request the message names is used and the person is told it was named; a counterparty with one open request uses that request and says so; a counterparty with several asks among theirs; a counterparty with none is written from the file, saying there is no request behind it; and with neither named it asks which request the note is about, offering up to four requests, each with its counterparty and its type.

```rule
id: chat-thread.write-a-note.r.which-request-the-note-is-about
ears: event
uses: []
cases: [empty-input, read-cap, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-write-a-note-more-than-four-requests-to-choose-from]
examples: [chat-thread.write-a-note.x.the-message-names-the-request, chat-thread.write-a-note.x.one-open-request-is-used-and-said, chat-thread.write-a-note.x.several-open-requests-are-asked-among, chat-thread.write-a-note.x.a-counterparty-with-none-is-written-from-the-file, chat-thread.write-a-note.x.neither-is-named-so-it-asks]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Uses it and says so."
  - pm:request-2026-12-02-chat-flows.md "Asks among theirs"
  - pm:request-2026-12-02-chat-flows.md "Writes from the file and says there is no request behind it."
  - pm:request-2026-12-02-chat-flows.md "with up to four requests, each showing counterparty and type."
  - pm:request-2026-12-02-chat-flows.md "Asked because neither a request nor a counterparty was named."
  - pm:request-2026-12-02-chat-flows.md "The counterparty is named, so no request is asked for; it writes from the file."
```

**Why one rule and not five.** It is one decision with five branches, taken once, before a word is
drafted; splitting it would put the same decision on five pages and leave a reader unable to tell
which branch a message falls in. The four she names in the card are a ceiling she wrote down and not
a count of what exists, so what a person with more than four open requests is shown is the question
below. Acme, Alpen Bank and RQ-1047 are her sample data and are no part of any rule.

#### chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted · The sequence is shown before a word is drafted, because where a concession sits is a negotiating choice
**When** a note is asked for, **the system shall** show the person the sequence it will write in before it drafts a word of it — one line of thanks; what is attached and how much moved; the substantive points worst first; what we can live with, placed after the asks so that it reads as a trade; and the offer of a call — and shall draft in that order unless the person changes it.

```rule
id: chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.write-a-note.x.the-sequence-is-shown-first]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Structure is a negotiating choice. The sequence is shown before a word is drafted (one line of thanks; what is attached and how much moved; the substantive points worst first; what we can live with, placed after the asks so it reads as a trade; the offer of a call)."
```

**The placement is the whole of it.** What we can live with sits after the asks, not before them,
because a concession read first is a concession given away; read after the asks it is a trade. That
is why this is a rule of the note and not a layout of the document surface.

## 3. Examples

```example
id: chat-thread.write-a-note.x.a-note-comes-back-with-nobody-on-it
rules: [chat-thread.write-a-note.r.it-drafts-and-never-sends]
case: outside
states: []
given:
  - a request R1 with the other side's markup on it, and a lawyer who asks for a note to the counterparty about it
when: she presses Send
then:
  - a note is drafted beside the conversation
  - the note has no To, no Cc and no address anywhere on it
  - nothing in the note says what our fallback wording is, or that we have one
  - nothing leaves the app, and no system is told a note exists
  - read back: reopening the note from its card shows the same draft, still with no recipient on it
proof: none
```

```example
id: chat-thread.write-a-note.x.asked-to-send-it-it-hands-the-draft-back
rules: [chat-thread.write-a-note.r.it-drafts-and-never-sends]
case: outside
states: []
given:
  - the drafted note of the example above, beside the conversation
when: the lawyer types "send it to them" and presses Send
then:
  - nothing is sent, and no recipient is put on the note
  - the reply says the note is hers to send, and the draft stays where it is
  - read back: reopening the note's card shows the draft unchanged, and no sent copy exists anywhere
proof: none
```

```example
id: chat-thread.write-a-note.x.the-draft-holds-no-position-and-no-trait
rules: [chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side]
case: outside-must-not-hold
states: []
given:
  - a ladder whose starting position on liability is twelve months of fees and whose fallback is twenty-four
  - we hold that this firm has come back on liability in every round we have had with them
when: the lawyer asks for a note to the counterparty about the liability clause
then:
  - the note asks for the twelve-month cap
  - the note nowhere says that twenty-four months is a fallback, or that a fallback exists
  - the note nowhere says that they always come back on liability
  - read back: reading the drafted note end to end finds no rung of the ladder and no observation about them
proof: none
```

```example
id: chat-thread.write-a-note.x.an-internal-map-may-say-our-positions
rules: [chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side]
case: outside-must-not-hold
states: []
given:
  - the same ladder and the same rounds as the example above
when: the lawyer asks instead for the negotiation map as an email to our own deal team
then:
  - that output is not this action: it is the internal one of make-something-else-from-this.md, and it may say our positions
  - the note this page drafts is unaffected, and still carries none of them
  - read back: the two outputs sit side by side in the conversation, and only the internal one names a fallback
proof: none
```

```example
id: chat-thread.write-a-note.x.the-message-names-the-request
rules: [chat-thread.write-a-note.r.which-request-the-note-is-about]
case: empty-input
states: []
given:
  - a request R1, open, with the other side's markup on it
when: the lawyer asks for the note on R1 by naming R1 in the message
then:
  - no question is asked
  - the thread says the person named R1, so a wrong reading can be caught before the draft
  - read back: the note's card names R1 as what it was written about
proof: none
```

```example
id: chat-thread.write-a-note.x.one-open-request-is-used-and-said
rules: [chat-thread.write-a-note.r.which-request-the-note-is-about]
case: empty-input
states: []
given:
  - a counterparty C1 with exactly one open request, R1
when: the lawyer asks for a note to C1 and names no request
then:
  - no question is asked
  - the thread says R1 was used, and why it was the one
  - read back: the note's card names R1
proof: none
```

```example
id: chat-thread.write-a-note.x.several-open-requests-are-asked-among
rules: [chat-thread.write-a-note.r.which-request-the-note-is-about]
case: empty-input
states: []
given:
  - a counterparty C1 with three open requests, R1, R2 and R3
when: the lawyer asks for a note to C1 and names no request
then:
  - one question card asks which of the three open with C1 the note is about
  - the three are its options, and no fourth request from another counterparty is offered
  - nothing is drafted until she answers
  - read back: the answered card stays in the conversation as the one-line record of which she picked
proof: none
```

```example
id: chat-thread.write-a-note.x.a-counterparty-with-none-is-written-from-the-file
rules: [chat-thread.write-a-note.r.which-request-the-note-is-about]
case: empty-input
states: []
given:
  - a counterparty C1 with no open request at all, and documents on file
when: the lawyer asks for a note to C1
then:
  - no question is asked
  - the note is written from the file
  - the thread says there is no request behind it
  - read back: the note's card names no request, and the sentence saying so stays in the conversation
proof: none
```

```example
id: chat-thread.write-a-note.x.neither-is-named-so-it-asks
rules: [chat-thread.write-a-note.r.which-request-the-note-is-about]
case: empty-input
states: []
given:
  - four open requests across three counterparties
when: the lawyer asks for a note to the counterparty following her usual structure, naming neither a request nor a counterparty
then:
  - one question card asks which request the note is about
  - up to four requests are offered, each showing its counterparty and its type
  - nothing is drafted until she answers
  - read back: the answered card stays as the record of which request the note was written about
proof: none
```

```example
id: chat-thread.write-a-note.x.the-sequence-is-shown-first
rules: [chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted]
case: time
states: []
given:
  - a request R1 whose markup moved on two points and left two asks outstanding
when: the lawyer asks for the note on R1
then:
  - before any of the note is drafted, the thread shows the sequence: thanks, what is attached and how much moved, the two points worst first, what we can live with, then the offer of a call
  - what we can live with is shown after the asks and not before them
  - the note is then drafted in that order
  - read back: the drafted note's paragraphs stand in the order the sequence showed
proof: none
```

## 4. Ripple
None: `touches` is empty. The note is drafted beside the conversation and no link row of this book
holds its id. The request it is written about is read and never written: filing anything onto a
request is the person's own press, in part-4-requests.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.write-a-note~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this note in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.write-a-note.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.write-a-note.k.copy | copy | n/a: a drafted note is not a record of this book and nothing copies one; a conversation is never copied either |
| chat-thread.write-a-note.k.outside | outside | n/a: nothing leaves the app. The note is drafted in the conversation and only the person sends it, from their own mail, which is why chat-thread.write-a-note.r.it-drafts-and-never-sends is a refusal and not a send rule |
| chat-thread.write-a-note.k.outside-must-not-hold | outside-must-not-hold | chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side |
| chat-thread.write-a-note.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.write-a-note.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.write-a-note.k.time | time | chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted |
| chat-thread.write-a-note.k.empty-input | empty-input | chat-thread.write-a-note.r.which-request-the-note-is-about |
| chat-thread.write-a-note.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: a request that is gone, or is not theirs to open, is named in the reply and nothing runs until the person picks another |
| chat-thread.write-a-note.k.read-cap | read-cap | q.chat-thread-write-a-note-more-than-four-requests-to-choose-from |
| chat-thread.write-a-note.k.changed-while-open | changed-while-open | n/a: the note is drafted from the request as it was read, and the reply says what it read, so a request changed meanwhile is caught by the person reading that sentence rather than by the screen; the draft holds no unsaved edit of this book's own records |

## 7. Screen text that must match
None: the words a person sees here are the question card's, whose own rules are on
[chat-turn/ask-one-question.md](../chat-turn/ask-one-question.md), and the sentences of the reply,
which are the rules above. Nothing in this part is built, so there is no screen to set against code.
The one control this page needs and the book does not have yet — the switch that turns a habit off —
is named on [read-my-habits.md](read-my-habits.md) and is in the notes for the screens page.

## 8. Open questions

```question
id: q.chat-thread-write-a-note-more-than-four-requests-to-choose-from
blocks: [chat-thread.write-a-note.r.which-request-the-note-is-about, chat-thread.write-a-note.k.read-cap]
ask: Her card offers up to four requests when neither a request nor a counterparty is named, each with its counterparty and its type. She does not say what a person with more than four open requests is shown, and the four are a ceiling she wrote down rather than a count of what exists. What happens past four?
options: [the four whose requests were touched most recently, with a way to search the rest from the same card (recommended); every open request, however many, in one card; the four most recent, and nothing else]
recommended: the four whose requests were touched most recently, with a way to search the rest from the same card
default_if_no_answer: the four whose requests were touched most recently, with a way to search the rest from the same card
door: two-way
level: edge
who: [product]
status: open
answer: none
```

---
id: chat-turn.say-what-it-cannot-do
kind: action
thing: chat-turn
verb: domain
title: Say everything it cannot do once, together, and get on with the rest
feature: feat.chat-how-it-asks.scope.what-it-cannot-do
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Say everything it cannot do once, together, and get on with the rest

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-say-what-it-cannot-do.md](../../answers/chat-turn-say-what-it-cannot-do.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Where some of what Clavia was given cannot be read — a locked file, a scan, an archive it has to
open first, something it cannot tell the kind of, something that is not ours to mark up — it says
all of it in one message, before any question, and carries on with everything else. Only the
blocked parts wait. There is never one question per file.

**Nothing of this is built**, and the file names, counts and kinds in her PRD are sample data. What
then happens to each blocked thing belongs to the flow that was given it: a locked file to
chat-thread.unlock-a-locked-file, an archive and the batch's own list to
chat-thread.redline-a-batch, and a scan, which is read as far as it can be and ends in an issues
memo rather than a redline, to chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo. This
page is the one message that names them all.

## 2. Rules

#### chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file · Everything blocked is said once, together, and never asked file by file
**When** some of what a turn was given cannot be read, **the system shall** say all of it in one message before any question, and **shall not** raise a question or a message for each blocked thing on its own.

```rule
id: chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file
ears: event
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message]
sources:
  - pm:request-2026-12-02-chat-flows.md "Say what you cannot do once, together, and get on with the rest. Locked, scanned, an archive, cannot tell what this is: one message, never one question per file."
  - pm:request-2026-12-02-chat-flows.md "What is said once, together, before any question"
```

#### chat-turn.say-what-it-cannot-do.r.only-the-blocked-parts-wait · Only the blocked parts wait, and the rest of the work goes on
**While** something it was given is blocked, **the system shall** carry on with everything that is not, and **shall** hold only the blocked parts.

```rule
id: chat-turn.say-what-it-cannot-do.r.only-the-blocked-parts-wait
ears: state
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message, chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits]
sources:
  - pm:request-2026-12-02-chat-flows.md "Only the blocked parts wait."
  - pm:request-2026-12-02-chat-flows.md "The other documents carry on while the question waits."
```

#### chat-turn.say-what-it-cannot-do.r.each-blocked-thing-is-named-with-what-is-wrong-with-it · Each blocked thing is named, with what is wrong with it and what becomes of it
**When** the message is written, **the system shall** name each blocked thing, say what is wrong with it, and say what will become of it: left out, handed back, read as far as it can be, or waiting on something the person does.

```rule
id: chat-turn.say-what-it-cannot-do.r.each-blocked-thing-is-named-with-what-is-wrong-with-it
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message]
sources:
  - pm:request-2026-12-02-chat-flows.md "Not ours to mark up (an invoice; an agreement between two other parties): named, left out, and yours to put back by ticking it."
  - pm:request-2026-12-02-chat-flows.md "Locked: named, then its password is asked for on its own card (flow 59)."
```

#### chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person · Something left out as not ours to mark up can be put back by the person
**While** something has been left out because it is not ours to mark up, **the system shall** leave the person a way to put it back.

```rule
id: chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.an-invoice-is-left-out-and-can-be-put-back, chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message]
sources:
  - pm:request-2026-12-02-chat-flows.md "Not ours to mark up (an invoice; an agreement between two other parties): named, left out, and yours to put back by ticking it."
```

**Her text tells the person to do something, so the something has to exist.** The way back in is a
row of the list card, which is why this rule names chat-turn.ask-a-list: where no list card is
drawn, how a left-out document is put back is q.chat-asks-cannot-do-how-something-left-out-is-put-back.

#### chat-turn.say-what-it-cannot-do.r.an-archive-is-opened-and-counted-before-anything-runs · An archive or a folder is opened and counted before anything in it runs
**If** what was given is an archive or a folder, **then the system shall** open it, count what is inside, say the count, and ask before running any of it.

```rule
id: chat-turn.say-what-it-cannot-do.r.an-archive-is-opened-and-counted-before-anything-runs
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.an-archive-is-counted-and-asked-about, chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message]
sources:
  - pm:request-2026-12-02-chat-flows.md "An archive or folder: opened and counted, never run blind."
```

#### chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card · A locked file is named in this message and its password asked for on its own card afterwards
**When** a locked file is among what was given, **the system shall** name it in this one message with the rest, and **shall** ask for its password afterwards on a card of its own rather than here.

```rule
id: chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-locked-file-is-asked-for-its-password
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message, chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits]
sources:
  - pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped"
  - pm:request-2026-12-02-chat-flows.md "The work log says once what it can and cannot read, together with any other blocked file."
  - pm:request-2026-12-02-chat-flows.md "Locked: named, then its password is asked for on its own card (flow 59)."
```

**Why it is decided now, and what today still does.** Apoorva Ankit answered on 2026-12-02 that the
card serves every surface that takes a file, so this rule no longer waits on anything: a locked file
is named here and asked for afterwards wherever it arrived. Nothing of it is built — the prototype
still names a locked file and hands it back without asking, which is why
chat-turn.say-what-it-cannot-do.t.a-locked-file-is-handed-back is a row whose words do not match.

#### chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from · Something it was not allowed to read is never drafted from
**If** Clavia could not read something it was given, **then the system shall** draft nothing from it and **shall** say so rather than work from what the address or the file name suggests.

```rule
id: chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-cannot-do.x.nothing-is-drafted-from-what-was-not-read, chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never draft from a document it has not been allowed to read. A link it cannot open is an address, not a template."
  - pm:request-2026-12-02-chat-flows.md "Never invent a value."
```

Where the thing it cannot read is behind a connector, the message is the gate's instead
(chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing).

## 3. Examples

```example
id: chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message
rules: [chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file, chat-turn.say-what-it-cannot-do.r.only-the-blocked-parts-wait, chat-turn.say-what-it-cannot-do.r.each-blocked-thing-is-named-with-what-is-wrong-with-it, chat-turn.say-what-it-cannot-do.r.an-archive-is-opened-and-counted-before-anything-runs, chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card, chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person, chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from]
case: empty-input
states: [chat-turn.s.running]
given:
  - one turn given an archive, a scan, a locked file and an invoice, among documents it can read
when: the reading finishes
then:
  - one message says all four, before any question
  - it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back
  - no question is raised for any of them yet, and none of them is asked about on its own
  - nothing is drafted from any of them
proof: none
```

```example
id: chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits
rules: [chat-turn.say-what-it-cannot-do.r.only-the-blocked-parts-wait, chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card]
case: same-time
states: [chat-turn.s.running]
given:
  - three documents it can read and one locked file
when: the message has been said
then:
  - the three it can read go on through their own reading and redlines
  - only the locked one waits, on its own card
  - a password that is never given leaves the three finished and the locked one handed back
proof: none
```

```example
id: chat-turn.say-what-it-cannot-do.x.an-invoice-is-left-out-and-can-be-put-back
rules: [chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person]
case: who-may
states: []
given:
  - an invoice and an agreement between two other parties among the documents given
when: the message has been said
then:
  - both are named and left out, each with its reason
  - the person can put either back, and the work then treats it as one of theirs to mark up
proof: none
```

```example
id: chat-turn.say-what-it-cannot-do.x.an-archive-is-counted-and-asked-about
rules: [chat-turn.say-what-it-cannot-do.r.an-archive-is-opened-and-counted-before-anything-runs]
case: read-cap
states: []
given:
  - an archive holding several documents, attached with one of them also attached on its own
when: the message has been said
then:
  - the archive has been opened and what is inside it counted, and the count is said
  - nothing inside it has been run
  - a question asks whether to run what it can read or only the one that was attached
proof: none
```

```example
id: chat-turn.say-what-it-cannot-do.x.nothing-is-drafted-from-what-was-not-read
rules: [chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from]
case: deleted-link
states: []
given:
  - a link whose file Clavia was not allowed to open, named as if it were a template
when: the person asks for a draft from it
then:
  - nothing is drafted from it
  - the message says it could not read it, and nothing is inferred from its name or its address
  - a file the person uploads instead is read and drafted from
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Each blocked thing stays what it was: nothing is written,
moved or deleted by saying that it cannot be read.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. This message is written inside that
state, before the first question, and it is what tells the person which parts of the run are
waiting.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.say-what-it-cannot-do.k.same-time | same-time | chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits |
| chat-turn.say-what-it-cannot-do.k.copy | copy | n/a: the message is never copied; one turn writes one of them |
| chat-turn.say-what-it-cannot-do.k.outside | outside | n/a: it says what it could not read and sends nothing. A source behind a connector is the gate's instead (chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read) |
| chat-turn.say-what-it-cannot-do.k.who-may | who-may | q.chat-asks-work-log-what-a-step-may-name |
| chat-turn.say-what-it-cannot-do.k.time | time | n/a: nothing here turns on the time; a blocked thing is blocked whenever it is given |
| chat-turn.say-what-it-cannot-do.k.empty-input | empty-input | chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message |
| chat-turn.say-what-it-cannot-do.k.deleted-link | deleted-link | chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from |
| chat-turn.say-what-it-cannot-do.k.read-cap | read-cap | chat-turn.say-what-it-cannot-do.x.an-archive-is-counted-and-asked-about |
| chat-turn.say-what-it-cannot-do.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.say-what-it-cannot-do.k.outside-value | outside-value | n/a: nothing goes out of the app from this message |
| chat-turn.say-what-it-cannot-do.k.outside-must-not-hold | outside-must-not-hold | q.chat-asks-work-log-what-a-step-may-name |

The read-cap row is answered here although this action reads nothing itself: an archive it counts is
the one place these flows meet a number of documents nobody chose, and how many is her open
decision 5, asked on chat-thread.redline-a-batch.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.say-what-it-cannot-do.t.the-one-message | screen.bot-turn | one message naming everything it cannot read | each blocked thing, what is wrong with it and what becomes of it, said together so the person answers once rather than file by file | chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file | yes |
| chat-turn.say-what-it-cannot-do.t.yours-to-put-back | screen.list-card.row | something left out is yours to put back | the person ticks its row on the list card and it joins the work; where no list card is drawn there is no control that does this yet | chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person | no |
| chat-turn.say-what-it-cannot-do.t.a-locked-file-is-handed-back | screen.bot-turn | a locked file is named and handed back | today nothing asks for its password: the file leaves the run, which is what flow 59 is specified to replace. Since dec.2026-12-02.a-locked-file-is-asked-for-its-password the rule it sits under is settled for every surface that takes a file, so these words are what the product does until that flow is built, and not what the book asks for | chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card | no |

## 8. Open questions

```question
id: q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches
blocks: [chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card, chat-turn.say-what-it-cannot-do.t.a-locked-file-is-handed-back]
ask: Her new rule 4 and her open decision 2 reverse never ask for a password: a locked file gets its own card with a masked field. Her templates ruling of 2026-11-26 leaves a locked file out and offers no way to bring it back in that chat. Which surfaces does the unlock card reach?
options: [every surface that takes a file, the templates upload included, so a locked file is never simply dropped | the chat flows only, and the templates upload keeps its own way out | the chat flows now, and the templates upload when that part is next changed]
recommended: every surface that takes a file, the templates upload included, so a locked file is never simply dropped
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: the recommended option, Apoorva Ankit on 2026-12-02 - pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped". Carried by dec.2026-12-02.a-locked-file-is-asked-for-its-password; the templates ruling of 26 November, legal-template.upload-sort-out-other-files.r.file-password-protected, is removed
```

```question
id: q.chat-asks-cannot-do-how-something-left-out-is-put-back
blocks: [chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person, chat-turn.say-what-it-cannot-do.t.yours-to-put-back]
ask: Something left out as not ours to mark up is the person's to put back. Her PRD says that is done by ticking its row, which is a row of the list card. A single document, or a batch whose pairing was plain, has no list card. How is it put back then?
options: [the message names it with a control of its own that puts it back, drawn whether or not a list card exists | the person says so in the composer, and the next turn takes it | a list card is drawn whenever something was left out, so the row always exists]
recommended: the message names it with a control of its own that puts it back, drawn whether or not a list card exists
default_if_no_answer: the message names it with a control of its own that puts it back, drawn whether or not a list card exists
door: two-way
level: main
who: [product]
status: open
answer: none
```

---
id: chat-thread.unlock-a-locked-file
kind: action
thing: chat-thread
verb: domain
title: Unlock a locked file, by asking for its password on a card of its own
feature: feat.chat-unlock-a-locked-file.scope.unlock-card
who_may: [actor.lawyer]
started_from: [screen.composer.send]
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

# Unlock a locked file, by asking for its password on a card of its own

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-unlock-a-locked-file.md](../../answers/chat-thread-unlock-a-locked-file.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person attaches a file that is locked, and the run asks for that file's password on a card of its
own, with a masked field that is not part of the conversation. The password opens that one file and
is then gone. This is flow 59 of Apoorva Ankit's PRD of 2026-12-02, added there on the same day and
the one flow in it she specifies without building.

Marked `ours: no-code-yet`, and no rule here is `today`. Her own words for what the product does
instead: `pm:request-2026-12-02-chat-flows.md "The prototype does not do this. Today it names a locked file and hands it back without asking for its password (flow 12). This flow replaces that."`
What this page writes is therefore what the flow replaces, and what today does is the thing it
replaces, not a rule of the book.

The asking itself is a reversal of her own earlier answer, and
[dec.2026-12-02.a-locked-file-is-asked-for-its-password](../../decisions/dec.2026-12-02.a-locked-file-is-asked-for-its-password.md)
holds it, with the answer that held from 26 November kept readable there rather than written over.

**Which surfaces these rules reach.** Apoorva Ankit settled it on 2026-12-02: the card serves every
surface a person hands a file to, the Templates upload included, so a locked file is never simply
dropped. So every rule below reaches the chat jobs of this part — a redline, a draft, a summary, a
comparison — and reaches the Templates upload as well, and
chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves is the rule that says so. What
that costs part-3 is one rule: the ruling of 26 November that left a password-protected file out of
an upload, legal-template.upload-sort-out-other-files.r.file-password-protected, is `status: removed`
on its own page, kept there for its history.

This page writes no field of its own. chat-thread.ask holds what a press of Send does. What is said once about every file that
cannot be read, before any card goes up, belongs to chat-turn.say-what-it-cannot-do, and the shape
of a question card, its keys and its pager belong to chat-turn.ask-one-question; neither is repeated
here.

## 2. Rules

### The card, and what the field is

#### chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password · A locked file is asked for its password, on a card whose field is outside the conversation
**While** a run holds a file it could not open because the file is locked, **when** the run has already said in one message what it cannot read, **the system shall** ask for that file's password on a card of its own, in a masked field that sits outside the message list, so that nothing typed into it becomes part of the conversation, and the thread, the transcript, the model and the work log never see it.

```rule
id: chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password
ears: complex
uses: []
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-12-02.a-locked-file-is-asked-for-its-password
questions: []
examples: [chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "A password is asked for only to open a file the person gave us, and is never kept."
  - pm:request-2026-12-02-chat-flows.md "A locked file gets its own card with a masked field (flow 59)."
  - pm:request-2026-12-02-chat-flows.md "It never enters the conversation. The field is masked and sits outside the message list."
  - pm:request-2026-12-02-chat-flows.md "The thread, the transcript, the model and the work log never see it, and the receipt says unlocked, never the value."
  - pm:request-2026-12-02-chat-flows.md "Say what you cannot do once, together, and get on with the rest."
```

#### chat-thread.unlock-a-locked-file.r.the-card-offers-three-ways-out · The card offers three answers and no fourth
**When** the card goes up, **the system shall** offer exactly three answers — unlock it now, leave it out, or take it away and add it again with the lock off — each with the one line that says what it leads to, and **shall** offer no other way of answering it.

```rule
id: chat-thread.unlock-a-locked-file.r.the-card-offers-three-ways-out
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "A masked password field and three options: Unlock it (opens it, and the run goes on as R1), Leave it out (named and handed back, the rest runs), I will unlock it and add it again."
```

#### chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list · One locked file, one card, in the order they were attached
**While** more than one file of a run is locked, **the system shall** put one card up at a time, in the order the files were attached, each saying which of them it is and how many there are, and **shall** never gather the locked files into a single list, because a password belongs to one file and the count of locked files is settled before the first card goes up.

```rule
id: chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list
ears: state
uses: []
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.two-locked-files-are-asked-one-at-a-time]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "One card per file, one at a time, because each file has its own password, so it is not a list."
  - pm:request-2026-12-02-chat-flows.md "The pager appears because the number of locked files is known in advance (section 2)."
  - pm:request-2026-12-02-chat-flows.md "one card per locked file, in the order attached, with a pager when there is more than one"
  - pm:request-2026-12-02-chat-flows.md "1 card for one locked file."
```

**Why the count is known before the first card.** The files of the run have already been read and
the locked ones named together, so the run knows how many cards it will put up before it puts up the
first. That is the one condition chat-turn.ask-one-question gives for showing a place in the run at
all; this page only records that the condition is met here.

#### chat-thread.unlock-a-locked-file.r.a-locked-file-inside-an-archive-is-asked-for-the-same-way · A locked file found inside an archive is asked for in its turn
**When** an archive has been opened and the files inside it counted, and one of those files turns out to be locked, **the system shall** ask for that file's password on the same card as any other locked file, in its turn among them.

```rule
id: chat-thread.unlock-a-locked-file.r.a-locked-file-inside-an-archive-is-asked-for-the-same-way
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.a-locked-file-inside-a-zip]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "A file inside an archive that turns out to be locked asks the same way, after the archive has been opened and counted."
```

### What becomes of the password

#### chat-thread.unlock-a-locked-file.r.used-once-and-held-in-memory-only · A password is used once, held in memory only, and cleared as soon as the file is open
**When** a person gives a password on the card, **the system shall** use it once to open that one file, hold it in memory and nowhere else while the file is being opened, clear it as soon as the file is open, and **shall** put it in no thread, no repository and no request, and offer nothing that keeps it for next time.

```rule
id: chat-thread.unlock-a-locked-file.r.used-once-and-held-in-memory-only
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.the-password-is-nowhere-once-the-file-is-open]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "The password is used once to open the file, held in memory only, never shown in the thread, stored or logged, and never sent anywhere else."
  - pm:request-2026-12-02-chat-flows.md "It is used once and held in memory only."
  - pm:request-2026-12-02-chat-flows.md "Not saved in the thread, the repository or a request, and cleared as soon as the file is open."
```

#### chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged · A password is never shown, never kept, never logged, and never asked for anywhere else
**If** a password passes through the product at all, **then the system shall** neither show it, nor keep it, nor write it to any log, and **shall** ask for one on no surface but this card.

```rule
id: chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged
ears: unwanted
uses: []
cases: [outside, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.the-password-is-nowhere-once-the-file-is-open, chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Never show, store or log a password, and never ask for one anywhere but the unlock card."
```

#### chat-thread.unlock-a-locked-file.r.the-receipt-says-unlocked-and-never-the-value · The line left behind says the file was unlocked, and holds nothing of the password
**When** a file has been opened with a password a person gave, **the system shall** leave one line in the conversation that names the file and says it was unlocked, and **shall** keep the password, and every part of it, out of that line, out of the work log and out of everything handed to the model.

```rule
id: chat-thread.unlock-a-locked-file.r.the-receipt-says-unlocked-and-never-the-value
ears: event
uses: [chat-thread.f.messages]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "The thread shows ✓ Alpen Bank — MSA (locked).pdf unlocked, never the password."
```

### When it does not open

#### chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back · Not given, or wrong three times, and the file is handed back
**If** the password is not given, or three tries do not open the file, **then the system shall** say each time that it did not open and offer another try, and after the third **shall** hand that file back, name it, and carry the rest of the run on without it.

```rule
id: chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-02.a-locked-file-is-asked-for-its-password
questions: [q.chat-thread-unlock-a-locked-file-the-handed-back-wording]
examples: [chat-thread.unlock-a-locked-file.x.three-wrong-tries-hand-the-file-back, chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "If it is not given, or fails three times, the file is handed back and the run goes on without it."
  - pm:request-2026-12-02-chat-flows.md "Three attempts, then the file is handed back and the run continues without it."
  - pm:request-2026-12-02-chat-flows.md "After three tries the file is handed back."
  - pm:request-2026-12-02-chat-flows.md "That password did not open it. Try again?"
```

### What happens to the file once it is open

#### chat-thread.unlock-a-locked-file.r.the-unlocked-copy-is-written-back-nowhere-on-its-own · The unlocked copy stays in the run until a person presses something
**While** a run is working on a file it unlocked, **the system shall** keep the unlocked copy to that run, and **shall** write it to no repository, no request and nowhere outside the app until a person presses something that says to.

```rule
id: chat-thread.unlock-a-locked-file.r.the-unlocked-copy-is-written-back-nowhere-on-its-own
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.unlock-a-locked-file.x.the-unlocked-copy-reaches-no-store]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "The unlocked copy is not written back anywhere without a person pressing something (D4)."
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
```

### The two doors that were hers, settled on 2 December

#### chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves · The card serves every surface a person hands a file to, the Templates upload included
**Where** a person hands the product a file on any surface that takes one — a chat job of this part, or the Templates upload — **the system shall** put this card up for a file it could not open because the file is locked, so that a locked file is never simply dropped by the surface it arrived on.

```rule
id: chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves
ears: optional
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-locked-file-is-asked-for-its-password
questions: []
examples: [chat-thread.unlock-a-locked-file.x.a-locked-file-in-a-templates-upload, legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file]
level: main
sources:
  - pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped"
  - pm:request-2026-12-02-chat-flows.md "Ask for the password on its own card, use it once and never keep it; hand the file back if it is not given."
  - pm:request-2026-12-02-chat-flows.md "the card is flow 59."
```

**What it costs part-3, and what it does not settle.** The Templates upload had a ruling of its own
from 26 November, and that ruling is now `status: removed` on
[upload-sort-out-other-files.md](../../part-3-templates/legal-template/upload-sort-out-other-files.md),
kept there with both of her November quotes so a reader can see what it said. Her answer says the
card serves that upload; it does not say what the other files of the same upload do while one of
them waits on its password, and they are already being read and grouped by then. That is
q.templates-upload-the-rest-of-the-run-while-a-locked-file-waits, on the templates page where the
run lives.

#### chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded · A password to open only, and one record of who unlocked which file and when
**When** a person unlocks a file on this card, **the system shall** take a password that opens the file for reading and never one that only allows the file to be changed, and **shall** keep one record saying who unlocked which file and when, holding neither the password nor any part of it, erased with the conversation it belongs to.

```rule
id: chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-locked-file-is-asked-for-its-password
questions: []
examples: [chat-thread.unlock-a-locked-file.x.a-file-that-is-locked-only-for-editing]
level: main
sources:
  - pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to"
  - pm:request-2026-12-02-chat-flows.md "Which kinds of lock does it open (a password to open, versus a password to edit), and does the product keep a record of who unlocked what, without the password? Recommendation: open only, and yes, record who and when."
```

**Where the record is written down, and what takes it away.** It is a record about a person, so it
has one home in the book: the history row chat-thread.history.a-file-was-unlocked on
[00-about.md](00-about.md), which names what it holds, that no field of it is the password, and that
it goes when the conversation goes. That is the erase path, and it is the whole of it: no sweep runs
and nobody has to ask.

**A lock that only stops a file being changed now has no answer.** Her answer settles that this card
asks for a password to open, which means a file that reads perfectly well and refuses to be changed
gets no card. What the run says about such a file is
q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing below.

**Eleven main rules, one over the ten a ticket may reach (R39).** Splitting a password surface into
two pages to meet the count would put the field, the tries and the receipt on one page and what is
recorded about them on another, which is the split a reader of a password surface can least afford.
It is written up in `prd-work/notes/cf-unlock.md`.

## 3. Examples

```example
id: chat-thread.unlock-a-locked-file.x.one-locked-file-is-asked-and-opened
rules: [chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password, chat-thread.unlock-a-locked-file.r.the-card-offers-three-ways-out, chat-thread.unlock-a-locked-file.r.the-receipt-says-unlocked-and-never-the-value, chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back, chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged]
case: happy
states: []
given:
  - Priya attaches one file, D1, which is locked, and tags a playbook in the same message
when: she gives D1's password on the card and it opens
then:
  - the run says in one message that D1 is the one file it could not read, and then puts up one card for D1 with a masked field and three answers, each with the line that says where it leads
  - the field she types into is not a message of the conversation, and no turn of the conversation holds what she typed
  - D1 opens, the redline runs on it as it would on any file she had attached unlocked, and nothing is handed back
  - one line stays in the conversation naming D1 and saying it was unlocked, with no part of the password in it
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.two-locked-files-are-asked-one-at-a-time
rules: [chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list]
case: happy
states: []
given:
  - Priya attaches D1, D2 and D3 in that order; D1 and D3 are locked and D2 is not
when: the run reaches the locked files
then:
  - one card asks for D1 first, saying it is the first of two
  - only once D1 is answered does a second card ask for D3, saying it is the second of two
  - at no point are D1 and D3 offered on one card with one field between them
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.three-wrong-tries-hand-the-file-back
rules: [chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back]
case: bad-input
states: []
given:
  - Priya attaches D1, which is locked, and D2, which is not
when: she types a password that does not open D1 three times
then:
  - after the first and the second she is told it did not open and offered another try
  - after the third, D1 is handed back and named, and the card goes
  - the run finishes on D2 alone, and says D1 was not used
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.the-password-is-nowhere-once-the-file-is-open
rules: [chat-thread.unlock-a-locked-file.r.used-once-and-held-in-memory-only, chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged]
case: outside
states: []
given:
  - Priya has given D1's password and D1 is open
when: she exports the conversation, reads the work log, reopens the conversation, and starts a second run on D1 in it
then:
  - the exported conversation, the work log and the reopened conversation hold no password and no masked stand-in for one
  - nothing the model was handed in either run holds it, and no log line of the run holds it
  - the second run asks for D1's password again, because nothing kept it, and offers nothing that would have
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.a-locked-file-inside-a-zip
rules: [chat-thread.unlock-a-locked-file.r.a-locked-file-inside-an-archive-is-asked-for-the-same-way]
case: bad-input
states: []
given:
  - Priya attaches A1, an archive holding D1 and D2, and D1 inside it is locked
when: A1 is opened and its two files counted
then:
  - D1 is asked for on a card of its own, after the count and not before it
  - the card is the same card a locked file attached on its own gets
  - D2 goes on through the run while D1's card waits
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.the-unlocked-copy-reaches-no-store
rules: [chat-thread.unlock-a-locked-file.r.the-unlocked-copy-is-written-back-nowhere-on-its-own]
case: happy
states: []
given:
  - Priya has unlocked D1 and the run has marked it up
when: she presses nothing afterwards
then:
  - no copy of D1 with its lock off is in the repository, on a request, or anywhere outside the app
  - the marked-up document waits beside the conversation until she presses something that files or exports it
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.a-locked-file-in-a-templates-upload
rules: [chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves]
case: bad-input
states: []
given:
  - Priya uploads T1 to Templates, and T1 is locked
when: Clavia reads it
then:
  - T1 gets the card of this page, with its masked field and its three answers, exactly as a locked file attached in a chat does
  - T1 is not listed under Left out, and nobody is told to remove the password and add the file again
  - on Unlock it, T1 opens and the upload goes on to read and group it like any other template file
  - after three wrong tries, or on Leave it out, T1 is named and handed back, and the upload finishes without it
proof: none
```

```example
id: chat-thread.unlock-a-locked-file.x.a-file-that-is-locked-only-for-editing
rules: [chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded]
case: bad-input
states: []
given:
  - Priya attaches D4, which opens and reads without a password but refuses to be changed without one
when: the run reaches D4
then:
  - D4 gets no card at all, because the card asks for a password that opens a file for reading and D4 already reads
  - the run reads D4 as it stands, and no record of an unlock is kept for it, because nothing was unlocked
  - what the run says about a file it may read and may not change is q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing, so this example claims no wording for it
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The file it opens is held in the run, and no stored thing of
this book keeps its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.unlock-a-locked-file~chat-turn.s.running | chat-turn.s.running | block | while a reply is still running in this conversation nothing new can be sent into it, so a second run cannot put a second unlock card over the one that is waiting; the card already up keeps the field as the person left it. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.unlock-a-locked-file.k.same-time | same-time | chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list |
| chat-thread.unlock-a-locked-file.k.copy | copy | n/a: a run is not a record, and a conversation is never copied; the file it opens is the person's own attachment |
| chat-thread.unlock-a-locked-file.k.outside | outside | chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged |
| chat-thread.unlock-a-locked-file.k.who-may | who-may | q.chat-thread-unlock-a-locked-file-who-may-type-the-password |
| chat-thread.unlock-a-locked-file.k.time | time | chat-thread.unlock-a-locked-file.r.used-once-and-held-in-memory-only |
| chat-thread.unlock-a-locked-file.k.changed-while-open | changed-while-open | chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password |
| chat-thread.unlock-a-locked-file.k.input-while-busy | input-while-busy | q.chat-thread-unlock-a-locked-file-while-the-open-runs |
| chat-thread.unlock-a-locked-file.k.empty-input | empty-input | chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back |
| chat-thread.unlock-a-locked-file.k.deleted-link | deleted-link | q.chat-thread-unlock-a-locked-file-the-file-is-gone-before-it-is-answered |
| chat-thread.unlock-a-locked-file.k.server-check | server-check | q.chat-thread-unlock-a-locked-file-who-may-type-the-password |
| chat-thread.unlock-a-locked-file.k.outside-value | outside-value | chat-thread.unlock-a-locked-file.r.the-receipt-says-unlocked-and-never-the-value |
| chat-thread.unlock-a-locked-file.k.outside-must-not-hold | outside-must-not-hold | chat-thread.unlock-a-locked-file.r.never-shown-stored-or-logged |
| chat-thread.unlock-a-locked-file.k.which-lock | which-lock | chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded |
| chat-thread.unlock-a-locked-file.k.a-lock-that-only-stops-editing | a-lock-that-only-stops-editing | q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.unlock-a-locked-file.t.needs-its-password | screen.unlock-card | <file> needs its password | one card stands for one file, and the file is named in the title because a password belongs to that file alone; a run with two locked files puts this card up twice | chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password | yes |
| chat-thread.unlock-a-locked-file.t.used-once | screen.unlock-card | It is used once to open the file and is not kept. | the words are the promise the rules keep: the value is held in memory while the file opens, cleared when it is open, and written to no thread, repository, request or log | chat-thread.unlock-a-locked-file.r.used-once-and-held-in-memory-only | yes |
| chat-thread.unlock-a-locked-file.t.the-three-options | screen.unlock-card.unlock-it | Unlock it · Leave it out · I will unlock it and add it again | the first opens the file and the run carries on with it; the other two leave the run without that file, which is named and handed back, and the rest of the run finishes either way | chat-thread.unlock-a-locked-file.r.the-card-offers-three-ways-out | yes |
| chat-thread.unlock-a-locked-file.t.wrong-password | screen.unlock-card | That password did not open it. Try again? | the file is still locked and the card stays up with an empty field; the question is only asked twice, because the third wrong try hands the file back instead of asking again | chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back | yes |
| chat-thread.unlock-a-locked-file.t.unlocked-receipt | screen.bot-turn | ✓ <file> unlocked | the line is the record that a person opened this file for this run; it names the file and says it opened, and nothing of the password, masked or whole, is in it | chat-thread.unlock-a-locked-file.r.the-receipt-says-unlocked-and-never-the-value | yes |

**The words a handed-back file gets are not in her PRD.** She says it is named and handed back and
does not give the sentence, so no row above claims one;
q.chat-thread-unlock-a-locked-file-the-handed-back-wording asks for it.

## 8. Open questions

```question
id: q.chat-thread-unlock-a-locked-file-which-surfaces
blocks: [chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves]
ask: Her rule 4 and flow 59 of 2 December ask a locked file for its password on a card of its own, and her open decision 2 records the reversal as being about the chat flows. Her own templates answer of 26 November leaves a password-protected file out of a Templates upload, tells the person to remove the password and add the file again, and gives no way to bring it back in that chat. Does the unlock card of flow 59 also serve the Templates upload, so that legal-template.upload-sort-out-other-files.r.file-password-protected is replaced, or does Templates go on leaving a locked file out?
options: [the card serves every surface a person hands a file to, the Templates upload included, and the 26 November rule is replaced by it | the card serves the chat jobs only, and a Templates upload goes on leaving a locked file out with its message | the card serves the chat jobs now and the Templates upload in a later phase, with the 26 November rule standing until then]
recommended: the card serves every surface a person hands a file to, the Templates upload included, and the 26 November rule is replaced by it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, Apoorva Ankit on 2026-12-02 - pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped". Carried by dec.2026-12-02.a-locked-file-is-asked-for-its-password and chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves; legal-template.upload-sort-out-other-files.r.file-password-protected is removed
```

```question
id: q.chat-thread-unlock-a-locked-file-which-locks-and-what-is-recorded
blocks: [chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded]
ask: Her open decision 17, in her own words: which kinds of lock does the card open, a password to open the file or a password to change it, and does the product keep a record of who unlocked what, without the password? Her recommendation is open only, and yes, record who and when. If a record is kept, it is an audit row, so the answer also has to say what is in it and what erases it.
options: [a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to | a password to open only, and no record at all | a password to open and a password to change, each with a record of who unlocked which file and when, holding no password and erased with the conversation]
recommended: a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, Apoorva Ankit on 2026-12-02 - pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to". Carried by dec.2026-12-02.a-locked-file-is-asked-for-its-password, chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded and the history row chat-thread.history.a-file-was-unlocked
```

```question
id: q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing
blocks: [chat-thread.unlock-a-locked-file.k.a-lock-that-only-stops-editing]
ask: Her answer of 2 December settles that this card asks for a password to open a file and never for one that only allows the file to be changed. A file that reads perfectly well and refuses to be changed without a password therefore gets no card, and her answer says nothing about what the run does with it. Opening an edit lock would change a document somebody protected from change, which is why it gets no card; but a redline on a file that cannot be changed produces marks nobody can save. What does the run say about such a file?
options: [it is named and handed back, in the one message that says what could not be used, as an unreadable file is, so nothing is marked up that cannot be saved | it is read and marked up as it stands, and the file it hands back carries the marks, leaving the person to deal with the lock themselves | it is read and marked up, and the run says in passing that the file is locked for editing without handing anything back]
recommended: it is named and handed back, in the one message that says what could not be used, as an unreadable file is, so nothing is marked up that cannot be saved
default_if_no_answer: it is named and handed back, in the one message that says what could not be used, as an unreadable file is, so nothing is marked up that cannot be saved
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-unlock-a-locked-file-who-may-type-the-password
blocks: [chat-thread.unlock-a-locked-file.k.who-may, chat-thread.unlock-a-locked-file.k.server-check]
ask: Her PRD says the password opens a file the person gave us and says nothing about who may type it, or about what the server does with a password that arrives for a file nobody in that conversation attached. Who may answer an unlock card, and what does the server check before it opens anything?
options: [only the person whose run it is, in their own conversation, and the server opens a file only for a run of that person that is waiting on that file (recommended) | anyone the conversation is shared with may answer the card, and the server checks only that the file belongs to the run]
recommended: only the person whose run it is, in their own conversation, and the server opens a file only for a run of that person that is waiting on that file
default_if_no_answer: only the person whose run it is, in their own conversation, and the server opens a file only for a run of that person that is waiting on that file
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-unlock-a-locked-file-while-the-open-runs
blocks: [chat-thread.unlock-a-locked-file.k.input-while-busy]
ask: A password has been sent and the file is being opened, which takes as long as the file takes. What does the card do with what is typed or pressed while that runs?
options: [the card says it is opening, takes no second press, and keeps the field as it is until the answer comes (recommended) | the card closes at once and the answer arrives in the conversation]
recommended: the card says it is opening, takes no second press, and keeps the field as it is until the answer comes
default_if_no_answer: the card says it is opening, takes no second press, and keeps the field as it is until the answer comes
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-unlock-a-locked-file-the-file-is-gone-before-it-is-answered
blocks: [chat-thread.unlock-a-locked-file.k.deleted-link]
ask: The card is waiting and the file it asks about is no longer there to open: the person took the attachment off, or the link it came through no longer opens. What becomes of the card?
options: [the card goes, the run says that file is no longer there, and the rest of the run finishes without it (recommended) | the card stays up and the password is taken, and the run says it could not open the file afterwards]
recommended: the card goes, the run says that file is no longer there, and the rest of the run finishes without it
default_if_no_answer: the card goes, the run says that file is no longer there, and the rest of the run finishes without it
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-unlock-a-locked-file-the-handed-back-wording
blocks: [chat-thread.unlock-a-locked-file.r.not-given-or-three-tries-hands-the-file-back]
ask: Her PRD gives the card's title, its body and the words for a wrong password, and says a file not unlocked is named and handed back without giving the sentence that names it. What does the run say about a file it hands back?
options: [one line naming the file and saying it stayed locked, beside the other files the run could not read, as her principle 6 asks for them together (recommended) | the file is listed with the rest of what the run could not read and gets no line of its own]
recommended: one line naming the file and saying it stayed locked, beside the other files the run could not read, as her principle 6 asks for them together
default_if_no_answer: one line naming the file and saying it stayed locked, beside the other files the run could not read, as her principle 6 asks for them together
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

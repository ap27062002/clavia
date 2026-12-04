---
id: chat-thread.read-my-habits
kind: action
thing: chat-thread
verb: domain
title: Read the person's own habits out of the notes they have sent
feature: feat.chat-the-note.scope.my-habits
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-email]
ours: no-code-yet
status: draft
old_ids: []
---

# Read the person's own habits out of the notes they have sent

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-read-my-habits.md](../../answers/chat-thread-read-my-habits.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Before a note is drafted in the person's own tone, Clavia reads the last five notes that person
sent, for habits rather than for content, and states what it found in the conversation. Each habit
comes with how often it holds and where it was seen, and the person can turn any of them off.

Nothing about this is built. The tone itself is never a claim Clavia makes on its own: the PM's own
sentence is that tone is observable or it is flattery, which is why every habit on this page owes
both a frequency and a place it was seen.

**This page is the one that touches somebody's own words.** The notes it reads are a person's sent
mail, which part-4-requests holds as its email rows and does not write here. Reading them is read
only: this action writes no field, no history row and no stored copy anywhere. Where a habit it has
read, or a habit the person turned off, would be kept once the conversation ends is not written
anywhere in her PRD, and that gap is the one-way question at the foot of this page.

## 2. Rules

#### chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent · Habits come from the last five notes that person sent, read for habits and not for content
**When** a note is asked for in the person's own tone, **the system shall** read the five most recent notes that person themselves sent, for habits rather than for content, with no search and no filter over them, and shall offer no habit it did not read there.

```rule
id: chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent
ears: event
uses: []
cases: [scope, read-cap, time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read]
examples: [chat-thread.read-my-habits.x.five-sent-notes-are-read-for-habits]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Tone is observable or it is flattery. It reads the person's last five sent notes for habits rather than content."
  - pm:request-2026-12-02-chat-flows.md "then the last five notes sent on matters like this"
```

**The scope is the person's own mail and nobody else's.** It is their habits that are being read, so
a note somebody else sent is not in the read however near the matter sits. Which notes count as the
five — every note they sent, or only those on matters like this one — is the first question below;
her two sentences say both, in the principle and in the flow row.

#### chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen · Each habit says how often it holds and where it was seen
**When** habits are shown to the person, **the system shall** give each one how often it holds and where it was seen, and shall show no habit it cannot place.

```rule
id: chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen
ears: event
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.read-my-habits.x.a-habit-carries-its-frequency-and-its-place]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "Each habit says how often it holds and where it was seen"
  - pm:request-2026-12-02-chat-flows.md "Habits are said, not asked, and each says where it was seen."
```

**Frequency and place are what make a habit checkable.** A habit with neither is a compliment, and
the person cannot tell a reading from a flattery. Her own illustration counts four of five notes;
that figure is sample data, and the rule is that a figure and a place are given, never which figures
they are or which habits exist. The five habits she lists in flow 43 are her sample run and no part
of any rule.

#### chat-thread.read-my-habits.r.the-habits-are-said-and-never-asked · The habits are stated in the thread with where they came from, and never asked
**When** the habits have been read, **the system shall** state them in the thread with where each one came from, before any question is asked, and shall never ask the person to confirm them.

```rule
id: chat-thread.read-my-habits.r.the-habits-are-said-and-never-asked
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.read-my-habits.x.the-habits-are-said-and-no-card-opens]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "These are said, not asked."
  - pm:request-2026-12-02-chat-flows.md "Stated in the thread with where it came from, so a wrong inference can be caught. Never asked again."
```

**It is her sixth asking mode and not a choice of taste.** The record already answers it, so it is
said rather than asked, and saying it with its source is what lets a wrong reading be caught for
free. The mode itself is a value of the asking-mode kinds list, in kinds-asking-mode.md.

#### chat-thread.read-my-habits.r.a-habit-can-be-turned-off · Any habit can be turned off, and the note is drafted without it
**When** the person turns a habit off, **the system shall** draft the note in hand without that habit, and shall keep the remaining habits as they were read.

```rule
id: chat-thread.read-my-habits.r.a-habit-can-be-turned-off
ears: event
uses: []
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.read-my-habits.x.a-habit-is-turned-off-and-the-draft-drops-it]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "and can be turned off"
  - pm:request-2026-12-02-chat-flows.md "each with how often it holds, and the structure as a sequence. Any habit can be turned off."
```

**This rule reaches the note in hand and no further.** Whether a habit turned off stays off for the
next note, and where that would be kept, is the one-way question below, and no rule on this page
settles it.

## 3. Examples

```example
id: chat-thread.read-my-habits.x.five-sent-notes-are-read-for-habits
rules: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent]
case: scope
states: []
given:
  - a lawyer L1 who has sent eleven notes, and a colleague L2 who has sent forty
  - a request R1 that L1 asks for a note on, in her own tone
when: L1 presses Send
then:
  - the five most recent notes L1 sent are read, and the other six are not
  - not one of L2's forty notes is read, however close to R1 they sit
  - what is read is their habits and not what they said: no sentence of a sent note is carried into the draft
  - read back: the sentence in the thread names five notes, all of them L1's own
proof: none
```

```example
id: chat-thread.read-my-habits.x.a-habit-carries-its-frequency-and-its-place
rules: [chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen]
case: deleted-link
states: []
given:
  - five notes L1 sent, three of which number the points she is making
when: her habits are shown before the note is drafted
then:
  - the habit of numbering the points is shown with how often it holds and the notes it was seen in
  - a habit that appeared in no note read is not shown at all
  - a habit whose only note is gone by the time the habits are shown cannot be placed, so it is not shown
  - read back: every habit line in the thread carries both a frequency and a place
proof: none
```

```example
id: chat-thread.read-my-habits.x.the-habits-are-said-and-no-card-opens
rules: [chat-thread.read-my-habits.r.the-habits-are-said-and-never-asked]
case: empty-input
states: []
given:
  - a request R1, and five notes L1 sent
when: L1 asks for the note on R1 in her own tone
then:
  - the habits are stated in the thread, each with where it came from
  - no question card opens to confirm them, and none opens later in the run to ask them again
  - read back: the habits stay in the conversation as the record of what the tone was read from
proof: none
```

```example
id: chat-thread.read-my-habits.x.a-habit-is-turned-off-and-the-draft-drops-it
rules: [chat-thread.read-my-habits.r.a-habit-can-be-turned-off]
case: same-time
states: []
given:
  - the habits of the example above, stated in the thread, one of them being to offer a call
when: L1 turns the offer-of-a-call habit off before the note is drafted
then:
  - the drafted note offers no call
  - the other habits are drafted as they were read, and none of them is re-read
  - read back: reopening the note's card shows a draft with no offer of a call in it
proof: none
```

## 4. Ripple
None: `touches` is empty. Reading somebody's sent notes sets no link row of this book, and the habits
it finds are stated in the conversation rather than written onto any record.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.read-my-habits~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.read-my-habits.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-my-habits.k.copy | copy | n/a: the read makes no record, so there is nothing to copy; a conversation is never copied either |
| chat-thread.read-my-habits.k.outside | outside | n/a: the read sends nothing and changes nothing outside the app; it reads mail the firm already holds and states what it found in the conversation |
| chat-thread.read-my-habits.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.read-my-habits.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.read-my-habits.k.time | time | chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent |
| chat-thread.read-my-habits.k.scope | scope | chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent |
| chat-thread.read-my-habits.k.read-cap | read-cap | chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent |
| chat-thread.read-my-habits.k.empty-input | empty-input | q.chat-thread-read-my-habits-nothing-sent-to-read |
| chat-thread.read-my-habits.k.deleted-link | deleted-link | chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen |
| chat-thread.read-my-habits.k.where-a-remembered-value-is-kept | where-a-remembered-value-is-kept | q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it |

**The last row is a kind no `CASES.md` row asks.** It is written all the same, because this action
reads a person's own words and her PRD says a habit is remembered without saying where. Since
2026-12-02 where it is kept is settled —
dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists — and the row now
carries what is left of the question, which is the shape of the kept thing. A case kind on its own,
rather than a reason folded into `time`, is what keeps that visible to every later reader; the notes
file says so for the skill's owner.

## 7. Screen text that must match
None: nothing here is built, and the words a person sees are the habit lines of the reply, which are
the rules above. The switch that turns a habit off has no control id in the book yet: it is a new
control the screens page owes, and it is named in `prd-work/notes/cf-note.md` for the screens
writer rather than invented here.

## 8. Open questions

```question
id: q.chat-thread-where-a-remembered-habit-or-correction-is-kept
blocks: [chat-thread.read-my-habits.k.where-a-remembered-value-is-kept, chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one, chat-thread.take-a-correction.k.where-a-remembered-value-is-kept]
ask: A habit read from somebody's last five sent notes, a habit they turned off, and a correction they made in passing are all things about a person, read from that person's own words. Her PRD says a correction is remembered and that the memory is updated for next time, and it says nothing at all about where any of it is kept, for how long, or whether the person can see it and clear it. The nearest thing she has written is her open decision 7, What the thread keeps, about a file dropped in from a laptop, which she answers only with: a privacy door; needs the PM. Nothing in the book settles it either: the conversation's own keep rule says a conversation lasts as long as the open tab, and the PM's answer that a conversation survives a reload left the store to the developers and said nothing about anything read about a person. So: where is a remembered habit or correction kept, for how long, and can the person see it and clear it?
options: [nothing about a person is kept: the habits are read again from their sent notes on every run, a correction holds only for the conversation it was made in, and there is nothing to erase (recommended) | a profile of the person, kept until they clear it, shown on one screen with a way to turn each habit off and a way to delete the lot | a profile of the person, kept for a fixed period and then erased, with no screen to see it]
recommended: nothing about a person is kept: the habits are read again from their sent notes on every run, a correction holds only for the conversation it was made in, and there is nothing to erase
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the second option, Apoorva Ankit on 2026-12-02 - pm:answers.md "kept we have a screen for that already". A habit and a correction are kept past the conversation, and the person sees and clears them on screen.settings.general-instructions, which already exists. Carried by dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists and chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one
```

**Why it waited, and what her answer bought.** It is a privacy door and it is one-way: once
something read from a person's writing is kept, it has a lifetime, a place that should show it, an
erase path and a person-delete cascade, and none of those can be taken back by changing a rule
afterwards. The book's own checks say the same from the other end — a personal value kept with no
erase path is what F2 and K61 to K64 block — so until she answered, no rule here kept one. She did
not take the recommended option: she said it is kept, and that the screen for seeing it is already
built. That gives the two things a privacy door needs, a lifetime (until the person clears it) and a
place (screen.settings.general-instructions), without this feature inventing a screen of its own.

```question
id: q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it
blocks: [chat-thread.read-my-habits.k.where-a-remembered-value-is-kept, chat-thread.take-a-correction.k.where-a-remembered-value-is-kept]
ask: Her answer of 2026-12-02 keeps a habit and a correction past the conversation and sends the person to screen.settings.general-instructions to see and clear them. That screen has one box on it today, the person's own standing instructions, ai-agent-user-setting.f.instructions, which the book records as kept exactly as typed and which nothing in Legal Brain's chat reads yet (ai-agent-user-setting.r.the-chat-reads-the-profile). Her answer does not say whether a remembered habit is written into that box or kept as its own thing shown on the same screen beside it. Which is it?
options: [Clavia writes the habit or correction into the person's own instructions box, so there is one list of standing instructions whatever wrote each line | the habits and corrections are their own stored thing on the person's profile, shown as a second block on the same screen beside the instructions box, each with where it was seen and a way to clear it]
recommended: the habits and corrections are their own stored thing on the person's profile, shown as a second block on the same screen beside the instructions box, each with where it was seen and a way to clear it
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: open
answer: none
```

**Why the recommendation is the second, and what each option costs.** Writing into the box means
Clavia edits words a person typed, on a field the book already records as kept exactly as typed:
every habit it adds is then indistinguishable from an instruction the person wrote, a person who
rewrites the box by hand silently deletes what Clavia observed, and the one promise that screen
makes — that these are the person's own standing instructions — stops being true. Keeping it beside
the box costs more to build: a new stored thing on the person's profile with its own erase, and a
second block on a screen part-9 owns, which part-9 would have to take. It buys the thing a habit
needs and an instruction does not, which is that each line says where it was seen and can be turned
off one at a time, and it leaves the person's typed words alone. It is one-way because the first
option starts editing a person's own text, and text already edited cannot be unedited.

```question
id: q.chat-thread-read-my-habits-which-five-notes
blocks: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent]
ask: Her principle says the last five notes the person sent. Her flow 43 says the last five notes sent on matters like this. Those are two reads: one takes the five most recent notes whatever they were about, the other takes the five most recent on a matter of this kind, which may mean reading past far more than five. Which five are read, and what decides that a matter is like this one?
options: [the five most recent notes the person sent to a counterparty, whatever the matter, because that is the larger and plainer sample (recommended) | the five most recent on a matter of the same kind, with the kind read from the request's own type]
recommended: the five most recent notes the person sent to a counterparty, whatever the matter, because that is the larger and plainer sample
default_if_no_answer: the five most recent notes the person sent to a counterparty, whatever the matter, because that is the larger and plainer sample
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-read-my-habits-nothing-sent-to-read
blocks: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent, chat-thread.read-my-habits.k.empty-input]
ask: A person who has sent no notes yet, or fewer than five, gives the read nothing or almost nothing to go on. Her PRD does not say what happens, and the one thing it rules out is inventing a tone, because tone is observable or it is flattery. What is drafted for a person with nothing sent?
options: [it says it has no sent notes to read and drafts in a plain house tone, naming that in the thread, so nothing is passed off as the person's own voice (recommended) | it reads however many notes exist, however few, and says how many it read | it asks the person to describe their tone]
recommended: it says it has no sent notes to read and drafts in a plain house tone, naming that in the thread, so nothing is passed off as the person's own voice
default_if_no_answer: it says it has no sent notes to read and drafts in a plain house tone, naming that in the thread, so nothing is passed off as the person's own voice
door: two-way
level: edge
who: [product]
status: open
answer: none
```

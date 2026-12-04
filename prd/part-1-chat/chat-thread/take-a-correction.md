---
id: chat-thread.take-a-correction
kind: action
thing: chat-thread
verb: domain
title: Take a correction the person made in passing, say it back, and keep it
feature: feat.chat-the-note.scope.a-correction-kept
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

# Take a correction the person made in passing, say it back, and keep it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-take-a-correction.md](../../answers/chat-thread-take-a-correction.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer asks for a note and corrects one of her habits in the same breath — no call this time.
Clavia takes the correction without asking about it, drafts the note without that habit, and says
back in the thread which habit it left out and that she said so.

Nothing about this is built. The habits a correction corrects are read on
[read-my-habits.md](read-my-habits.md), and the note itself is drafted by
[write-a-note.md](write-a-note.md); neither is repeated here.

**What is remembered, and where it is cleared.** Apoorva Ankit settled it on 2026-12-02
(dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists): a correction is
kept past the conversation it was made in, and the person sees it and clears it on a screen the
product already has, screen.settings.general-instructions. What that screen shows and how it saves
is part-9's and is not repeated here. The one thing still undecided is whether a remembered
correction goes into the person's own typed instructions on that screen or sits beside them as a
thing of its own; that is asked on [read-my-habits.md](read-my-habits.md), because it decides a
remembered habit at the same time.

## 2. Rules

#### chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back · A correction made in passing is taken without a question, and said back
**When** the person's message carries a correction to one of her habits in passing, **the system shall** take it, draft the note in hand without that habit, and say back in the thread which habit it left out and that she said so, without opening a question card to confirm it.

```rule
id: chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.take-a-correction.x.no-call-this-time-is-said-back]
level: main
sources:
  - pm:request-2026-12-02-chat-flows.md "A correction said in passing is kept:"
  - pm:request-2026-12-02-chat-flows.md "None. The correction is said back and kept:"
```

**Saying it back is the whole of the safety.** A correction taken silently is indistinguishable from
a correction missed, and this one changes what the letter says. It is said and not asked for the same
reason the habits are: the sentence already answers it.

#### chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one · A correction is kept past the conversation, and the person clears it on the screen that already holds it
**Where** a correction has been taken, **the system shall** leave that habit out of the notes the person asks for after this one, **shall** keep it past the conversation it was made in rather than only for the one in hand, and **shall** show it to the person on screen.settings.general-instructions, where clearing it is what takes it away.

```rule
id: chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one
ears: optional
uses: []
cases: [time, where-a-remembered-value-is-kept]
states: []
status: decided
decision: dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists
questions: []
remembers: the person's own profile row, shown on screen.settings.general-instructions, either inside the typed words of ai-agent-user-setting.f.instructions or beside them as a thing of its own (open: q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it), until the person clears it on that screen
examples: [chat-thread.take-a-correction.x.the-next-note-still-leaves-the-call-out]
level: main
sources:
  - pm:answers.md "kept we have a screen for that already"
  - pm:request-2026-12-02-chat-flows.md "The redrafted note, and the memory updated for next time"
```

**Why this rule can be `decided` now.** Her own words said the memory is updated for next time, and
what was missing was the part a privacy door turns on: how long it lasts and whether the person can
get at it. Asked, she answered that it is kept and that the screen for it already exists, which
gives the kept thing both a lifetime — until the person clears it — and a place to be seen. The
screen is screen.settings.general-instructions and the typed words it already saves are
ai-agent-user-setting.f.instructions; what part-9 owns about that screen is not restated here. What
is still open is the shape of what is kept, not whether anything is: see
[read-my-habits.md](read-my-habits.md).

## 3. Examples

```example
id: chat-thread.take-a-correction.x.no-call-this-time-is-said-back
rules: [chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back]
case: empty-input
states: []
given:
  - a request R1, and habits already read for L1, one of them being to offer a call where there is more than one point
when: L1 asks for the note on R1 in her own tone and adds, in the same message, no call this time
then:
  - no question card opens to confirm the correction
  - the note is drafted with no offer of a call in it
  - the thread says which habit was left out, and that she said so
  - read back: reopening the note's card shows a draft with no offer of a call, and the sentence saying why stays in the conversation
proof: none
```

```example
id: chat-thread.take-a-correction.x.the-next-note-still-leaves-the-call-out
rules: [chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one]
case: time
states: []
given:
  - the correction of the example above, taken in this conversation
when: L1 asks for a second note on another request, later, naming no correction this time
then:
  - the second note offers no call either, because the correction holds past the note it was made in
  - the habit shown for the offer of a call reads as turned off, and the thread says who turned it off
  - it still holds after she reloads the page, closes the conversation and signs in again, because the correction is kept past the conversation it was made in
  - read back: the second note's card opens a draft with no offer of a call in it
proof: none
```

## 4. Ripple
None: `touches` is empty. A correction sets no link row of this book. What holds it is unwritten and
is the one-way question this page names, so no link, field or history row can be claimed for it yet.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.take-a-correction~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot send a correction in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled, so a correction is never taken half way through a draft. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.take-a-correction.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.take-a-correction.k.copy | copy | n/a: a correction is not a record of this book, so nothing copies one; a conversation is never copied either |
| chat-thread.take-a-correction.k.outside | outside | n/a: nothing leaves the app. The correction changes the draft in the conversation and no system outside is told anything |
| chat-thread.take-a-correction.k.outside-must-not-hold | outside-must-not-hold | chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side |
| chat-thread.take-a-correction.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.take-a-correction.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.take-a-correction.k.time | time | chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one |
| chat-thread.take-a-correction.k.empty-input | empty-input | chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back |
| chat-thread.take-a-correction.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: a request that is gone, or is not theirs to open, is named in the reply and nothing runs until the person picks another |
| chat-thread.take-a-correction.k.read-cap | read-cap | n/a: the read is the one request the note is about, so no read of this action reaches a row limit; the five sent notes a correction corrects are capped by chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent |
| chat-thread.take-a-correction.k.changed-while-open | changed-while-open | n/a: the correction is read out of the message the person just sent, so nothing of this action is on screen waiting to be overtaken by another write |
| chat-thread.take-a-correction.k.where-a-remembered-value-is-kept | where-a-remembered-value-is-kept | q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it |

**The last row is a kind no `CASES.md` row asks**, written for the same reason as on
[read-my-habits.md](read-my-habits.md): a value kept about a person needs a visible home in the
book. Since 2026-12-02 the row no longer asks whether anything is kept — it is — but which shape it
takes on the screen that shows it.

## 7. Screen text that must match
None: nothing here is built, and the only words a person sees are the sentence saying which habit was
left out, which is chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back itself. Her
own wording of that sentence is sample text and no part of the rule.

## 8. Open questions
None of its own. The one question this page still waits on is
q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it, written on
[read-my-habits.md](read-my-habits.md) because it decides a remembered habit and a remembered
correction together, and a question written twice would be answered twice.

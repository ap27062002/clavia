---
id: chat-turn.export-the-memo
kind: action
thing: chat-turn
verb: domain
title: The memo as a PDF and as Markdown: the same words, another file
feature: feat.chat-outputs-from-one-analysis.scope.output-memo-export
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.make-something-else-from-this]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# The memo as a PDF and as Markdown: the same words, another file

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-export-the-memo.md](../../answers/chat-turn-export-the-memo.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

**Its way in is gone this phase.** Both files are choices of the chooser, which a follow-on pill opened,
and dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase settles that no such pill
is this phase's product. The rules below keep their sentences with `status: removed`, and no other door
is invented here: a file of a memo nobody can ask for is not a thing to design around.

Two of the eleven outputs behind Make something else from this are not new documents at all: the memo as
a PDF and the memo as Markdown. Both are the memo of the same analysis, for the same reader, in another
file. Her own rule for both rows is that they are the same words in another file.

**The memo itself is not here.** What a memo from an analysis holds is chat-turn.write-a-document, which
every memo in this book is written by, and the formats a document leaves in are already that page's
rule, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, which names Word, PDF and
Markdown. This page holds only what is new about these two choices of the eleven: that each is a file of
a memo that already exists, that nothing in it is written or judged a second time, and what happens when
the person picks one of them before any memo has been made.

The chooser is chat-thread.make-something-else-from-this. The pills stay up by
chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place.

## 2. Rules

#### chat-turn.export-the-memo.r.the-same-words-in-another-file · The memo as a PDF or as Markdown carries the same words, and writes nothing again
**When** the memo as a PDF or the memo as Markdown is chosen from the eleven, **the system shall** carry the words of the memo already made into that file, word for word, and **shall not** write the memo again, judge the analysis again, or leave the two files saying different things.

```rule
id: chat-turn.export-the-memo.r.the-same-words-in-another-file
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.export-the-memo.x.the-pdf-says-what-the-memo-says]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Same words, another file"
  - pm:request-2026-12-02-chat-flows.md "The memo as a PDF"
  - pm:request-2026-12-02-chat-flows.md "The memo as Markdown"
```

**Removed this phase.** dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes the two file choices out with the other nine, because each of the eleven is reached only by pressing the chooser pill.

#### chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first · Picking the file before the memo makes the memo first, and then the file
**If** the memo as a PDF or as Markdown is chosen while no memo has been made from this analysis, **then the system shall** write the memo first, as chat-turn.write-a-document does for the memo choice, and then make the file of it, rather than refusing the choice or handing over an empty file.

```rule
id: chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first
ears: unwanted
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
questions: [q.chat-turn-export-the-memo-a-file-before-the-memo]
examples: [chat-turn.export-the-memo.x.the-pdf-is-picked-with-no-memo-yet, chat-turn.export-the-memo.x.the-pdf-says-what-the-memo-says]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Same words, another file"
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Nobody can pick a file before the memo, because nobody can pick anything; the question below keeps the case for whenever they can.

**Her PRD does not settle this one.** Her two rows say only that these are the same words in another
file, and her chooser offers the eleven in any order, so a person can pick the PDF without ever having
picked the memo. Whichever way it is answered, nothing is written twice: the words are the memo's.

## 3. Examples

```example
id: chat-turn.export-the-memo.x.the-pdf-says-what-the-memo-says
rules: [chat-turn.export-the-memo.r.the-same-words-in-another-file, chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first]
case: outside
states: []
given:
  - an analysis of a marked-up agreement whose memo has already been made from the eleven, saying nine departures and naming two as serious
when: Ana goes back to the same reply and picks the memo as a PDF, and then the memo as Markdown
then:
  - the memo is not written again: both files carry the words of the memo already made
  - the PDF says nine departures and names the same two as serious, in the same order
  - the Markdown says the same, in the same order
  - read back: reading the three side by side, the memo, the PDF and the Markdown say the same words
proof: none
```

```example
id: chat-turn.export-the-memo.x.the-pdf-is-picked-with-no-memo-yet
rules: [chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first]
case: outside
states: []
given:
  - an analysis of a marked-up agreement from which nothing has been made yet
when: Ana picks the memo as a PDF, without having picked the memo
then:
  - the memo is written first, as the memo choice would have written it
  - the PDF is made of those words, and says the same thing
  - she is not refused, and no empty file is handed over
  - read back: the conversation holds a memo and a PDF of it, saying the same words
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Each file is a platform record, and the card that opens it is the
reply's own (chat-turn.f.artifact); where a reply keeps a card and the record behind it is
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The chooser that starts this has that row
(chat-thread.make-something-else-from-this~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.export-the-memo.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.export-the-memo.k.copy | copy | chat-turn.export-the-memo.r.the-same-words-in-another-file |
| chat-turn.export-the-memo.k.outside | outside | n/a: both files stay in the app. A download is the person's own act in the platform's viewer, as it is for every document (chat-turn.write-a-document.k.outside), and this action sends nothing |
| chat-turn.export-the-memo.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.export-the-memo.k.time | time | n/a: nothing turns on a date or a timer. What each file keeps of time is the moment the memo was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.export-the-memo.k.empty-input | empty-input | chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first |
| chat-turn.export-the-memo.k.deleted-link | deleted-link | n/a: it carries the words of the memo it is handed at that moment, and reads nothing later. A memo or an analysis changed or gone afterwards leaves the file as it was made (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place), so the file is never silently re-cut from something else |
| chat-turn.export-the-memo.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.export-the-memo.k.outside-value | outside-value | n/a: every word in both files comes from the memo already made, and no value is read from an outside system or fixed at install |
| chat-turn.export-the-memo.k.outside-must-not-hold | outside-must-not-hold | n/a: neither file is handed to anybody outside the app by this action; what the memo itself may hold is the memo's (chat-turn.write-a-document), and what an output handed outside the app carries, whoever reads it, is the words the job drafted as they stand, settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold |

**Two of the rows above, said out loud.** The `copy` row: these two outputs are the nearest thing
in the eleven to a copy, and what they copy is the words, never a judgement; picking one of them twice
makes another file beside the first
(chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place). The
`empty-input` row: picked with no memo made, the memo is written first; picked with no analysis at all,
the pill is never offered (chat-thread.make-something-else-from-this.k.empty-input).

## 7. Screen text that must match
None: the words of both files are the memo's, which chat-turn.write-a-document says. The viewer's own
controls are the platform's.

## 8. Open questions

```question
id: q.chat-turn-export-the-memo-a-file-before-the-memo
blocks: [chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first]
ask: Two of the eleven outputs are the memo as a PDF and the memo as Markdown, the same words in another file. The eleven can be picked in any order, so a person can pick the PDF without having picked the memo. What happens then?
options: [the memo is written first and the file is made of it, so the person gets both and they say the same words | only the file is made, and no memo document is kept beside it | the choice says the memo has to be made first, and offers the memo]
recommended: the memo is written first and the file is made of it, so the person gets both and they say the same words
default_if_no_answer: the memo is written first and the file is made of it, so the person gets both and they say the same words
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

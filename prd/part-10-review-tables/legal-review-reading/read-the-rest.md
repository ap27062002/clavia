---
id: legal-review-reading.read-the-rest
kind: action
thing: legal-review-reading
verb: create
title: Read the other N after a reading was stopped
feature: feat.review-table-reading.scope.stop
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-chat-reading-row.read-the-rest]
started_by: []
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-row, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Read the other N after a reading was stopped

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-read-the-rest.md](../../answers/legal-review-reading-read-the-rest.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A stopped reading keeps what it read, and its message offers Read the other N
(legal-review-reading.stop.r.the-row-becomes-stopped-after); an answer in the chat that rests on a column a
stopped reading left part read offers it too (legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read).
Pressing it starts a new reading (legal-review-reading.start, kind read-the-rest) of the same columns for the
documents the stopped reading did not reach, as that reading would have read them. The stopped reading stays
Stopped. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left · Read the other N reads the documents the stopped reading did not reach
**When** a person who may run that reading presses Read the other N, **the system shall** start a new reading of the stopped reading's columns for the N documents it had not read, as that reading would have read them, the stopped reading itself staying Stopped.

```rule
id: legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left
ears: event
uses: [legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.reread-verified, legal-review-reading.f.started-by, legal-review-reading.f.kind]
cases: []
states: [legal-review-reading.s.stopped, legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.read-the-rest.x.grace-reads-the-other-39]
sources:
  - pm:request-2026-11-30-review-tables.md " with **Read the other N**. (Fixes the prototype, which pointed to a toolbar Run all for this; Run all belongs to preview columns only, A15.3.)"
  - pm:request-2026-11-30-review-tables.md "Clavia then offers to read the rest."
```

A stopped re-run is finished as a re-run: the answers it reaches get their re-run outcomes, and verified
answers are replaced only if the stopped one was to replace them (legal-review-reading.f.reread-verified). The new
reading waits its turn like any other (legal-review-reading.start.r.one-reading-at-a-time-per-table).

#### legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since · Rows removed, or read again, since the Stop are left out
**When** the rest is read, **the system shall** leave out the rows and columns removed since the Stop, and the cells another reading has written since, so each is read once; N on the button counts what is left at the press.

```rule
id: legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since
ears: event
uses: [legal-review-reading.f.rows, legal-review-reading.f.columns, legal-review-reading.f.total]
cases: [deleted-link]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.read-the-rest.x.two-rows-removed-meanwhile]
sources:
  - pm:request-2026-11-30-review-tables.md "with **Read the other N**."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

#### legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading · Read the other N is for those who may run a reading
**If** a person who may not run that kind of reading (a Review or View person, or anyone while the table is archived) tries Read the other N, **then the system shall** show them no Read the other N and refuse the call on the server.

```rule
id: legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-reading.f.started-by]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.read-the-rest.x.lena-sees-no-button, legal-review-reading.read-the-rest.x.grace-reads-the-other-39]
sources:
  - pm:request-2026-11-30-review-tables.md " and **Read the other N** (for those who may run a reading)."
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

#### legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice · A second press reads nothing twice
**If** Read the other N is pressed again for a stopped reading whose rest is already being read or read, **then the system shall** start no second reading, and the button goes once its rest is read.

```rule
id: legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice
ears: unwanted
uses: [legal-review-reading.f.state, legal-review-reading.f.rows]
cases: [same-time]
states: [legal-review-reading.s.stopped, legal-review-reading.s.running, legal-review-reading.s.done]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.read-the-rest.x.grace-and-matt-both-press]
sources:
  - pm:request-2026-11-30-review-tables.md "with **Read the other N**."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

The stopped reading's rows and the new reading's rows hold what was asked for; the stored readings, not the
screen, tell a second press that the rest is taken.

## 3. Examples

```example
id: legal-review-reading.read-the-rest.x.grace-reads-the-other-39
rules: [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left, legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading]
case: happy path
states: [legal-review-reading.s.stopped, legal-review-reading.s.running]
given:
  - Grace stopped the reading of Notice deadline at Stopped after 20 of 59; the message offers Read the other 39
when: Grace, the owner, presses Read the other 39 after her call
then:
  - a reading of kind read-the-rest reads Notice deadline for the 39 documents it had not read; the chat shows Reading N of 39 with Stop
  - the first 20 answers are not read again; the stopped reading still says Stopped after 20 of 59
  - read back: Grace reloads the table when it is Done; Notice deadline holds 59 answers
proof: none
```

```example
id: legal-review-reading.read-the-rest.x.two-rows-removed-meanwhile
rules: [legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since]
case: deleted-link
states: [legal-review-reading.s.running]
given:
  - a reading of Notice deadline stopped after 20 of 59; since then Matt removed 2 of the 39 unread documents and re-ran the Pylon row
when: Grace presses Read the other N
then:
  - the button reads Read the other 36, and the reading reads 36 documents, leaving out the 2 removed and Pylon, read since
  - read back: after it is Done, Pylon's Notice deadline History shows one reading from Matt's re-run and none from this one
proof: none
```

```example
id: legal-review-reading.read-the-rest.x.lena-sees-no-button
rules: [legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading]
case: who-may
states: [legal-review-reading.s.stopped]
given:
  - a reading of Supplier renewals stopped after 20 of 59; Lena has Review and sees the chat
when: Lena reads the stopped message, and a read-the-rest call is sent to the server in her name
then:
  - the message shows Stopped after 20 of 59 with no Read the other 39 for her; the call is refused
  - read back: Grace opens the chat; Read the other 39 is still offered and no reading runs
proof: none
```

```example
id: legal-review-reading.read-the-rest.x.grace-and-matt-both-press
rules: [legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice]
case: same-time
states: [legal-review-reading.s.running]
given:
  - a reading stopped after 20 of 59; Grace and Matt both see Read the other 39
when: both press it at the same moment
then:
  - one reading of the 39 starts; the second press starts nothing
  - read back: when it is Done, each of the 39 answers' History shows one reading
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.read-the-rest~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table itself is not changed; only the cells left unread get answers | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | decided | see legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | the stopped reading's columns are read for the rest; no column changes | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | decided | see legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | the rows left unread keep their file, name and assignee and get their answers | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | decided | see legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the new reading keeps the id of the person who pressed | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | decided | see legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.read-the-rest.k.same-time | same-time | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice |
| legal-review-reading.read-the-rest.k.copy | copy | n/a: a reading is never copied |
| legal-review-reading.read-the-rest.k.outside | outside | legal-review-reading.start.r.each-cell-is-read-by-the-model |
| legal-review-reading.read-the-rest.k.who-may | who-may | legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading |
| legal-review-reading.read-the-rest.k.server-check | server-check | legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading |
| legal-review-reading.read-the-rest.k.time | time | n/a: Read the other N may be pressed any time after the Stop; how long the stopped reading is kept is q.legal-review-reading-how-long-kept |
| legal-review-reading.read-the-rest.k.part-done | part-done | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.read-the-rest.k.call-fails | call-fails | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.read-the-rest.k.empty-input | empty-input | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since |
| legal-review-reading.read-the-rest.k.deleted-link | deleted-link | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since |
| legal-review-reading.read-the-rest.k.read-cap | read-cap | n/a: it reads every cell the stopped reading left, at most a table's 10,000 documents and 100 columns (feat.review-table-documents.scope.limits) |
| legal-review-reading.read-the-rest.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-reading.read-the-rest.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.read-the-rest.k.numeric-range | numeric-range | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.read-the-rest.k.lands-where | lands-where | n/a: the new reading is filed on the stopped reading's table; nobody picks another |
| legal-review-reading.read-the-rest.k.lost-answer | lost-answer | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice |
| legal-review-reading.read-the-rest.k.input-while-busy | input-while-busy | legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.read-the-rest.t.read-the-other-n | screen.review-chat-reading-row.read-the-rest | Read the other N | starts one new reading of the stopped reading's columns for the N documents it had not read; the answers already read stay as they are | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-the-rest-after-changes
blocks: [legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since, legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice]
ask: Read the other N is pressed some time after a Stop. Rows may have been removed or read again since, and someone may press it twice. What does it read?
options: [only the cells still unread by any reading since the Stop, rows and columns removed left out; N counts what is left; a second press starts nothing (recommended) | every cell the stopped reading did not reach, as it was at the Stop, even those read since]
recommended: only the cells still unread by any reading since the Stop, rows and columns removed left out; N counts what is left; a second press starts nothing
default_if_no_answer: only the cells still unread by any reading since the Stop, rows and columns removed left out; N counts what is left; a second press starts nothing
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: only the cells still unread by any reading since the Stop, rows and columns removed left out; N counts what is left; a second press starts nothing, carried into legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since, legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice
```

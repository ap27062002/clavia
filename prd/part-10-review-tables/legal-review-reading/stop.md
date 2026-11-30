---
id: legal-review-reading.stop
kind: action
thing: legal-review-reading
verb: update
title: Stop a reading of a review table, keeping what was read
feature: feat.review-table-reading.scope.stop
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-chat-reading-row.stop]
started_by: []
touches: [legal-review-reading.l.table]
writes_fields: [legal-review-reading.f.state]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Stop a reading of a review table, keeping what was read

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-stop.md](../../answers/legal-review-reading-stop.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
While Clavia reads part of a table, the table's chat shows the reading row, Reading N of M, with Stop
(legal-review-reading.start.r.the-reading-row-with-stop). Pressing Stop ends that reading at once. Every answer
it has written stays; the cells it had not reached keep what they had. The row becomes Stopped after N of M, and
Clavia's message offers Read the other N, which starts a new reading of the rest
(legal-review-reading.read-the-rest). The next reading waiting on the table then runs
(legal-review-reading.start.r.reading-runs-time-per-table-others). The owner, Edit and Legal Admins
have Stop, not only the starter (legal-review-reading.stop.r.who-may-stop). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.stop.r.stop-keeps-what-was-read · Stop ends the reading and keeps what was read
**When** a person who may stop it presses Stop on a running reading, **the system shall** set the reading Stopped at once, keep every answer it has written, leave each cell it had not reached as it was, and say Stopped. The answers read so far are kept.

```rule
id: legal-review-reading.stop.r.stop-keeps-what-was-read
ears: event
uses: [legal-review-reading.f.state, legal-review-reading.f.read, legal-review-reading.f.started-by]
cases: [part-done]
states: [legal-review-reading.s.running, legal-review-reading.s.stopped]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.stop.x.grace-stops-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat shows the reading with **Stop** (B6.12). Stop keeps what was read: "
  - pm:request-2026-11-30-review-tables.md "Stopped. The answers read so far are kept."
```

The reading keeps who started it; stopping it gives the person who pressed Stop no hold on it either. A cell
being read at the moment of the press is left as it was, so no half-read answer is written. A Stop of a re-run
leaves the answers it re-read with their outcomes, and writes no re-run box.

#### legal-review-reading.stop.r.the-row-becomes-stopped-after · The row becomes Stopped after N of M, and the message offers the rest
**When** a reading is stopped, **the system shall** turn its reading row into Stopped after N of M, and its message into the stopped form, such as Added the <A> column. Reading stopped after N of M., with Read the other N for those who may run a reading.

```rule
id: legal-review-reading.stop.r.the-row-becomes-stopped-after
ears: event
uses: [legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.kind]
cases: []
states: [legal-review-reading.s.stopped]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.stop.x.grace-stops-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md " The row becomes "
  - pm:request-2026-11-30-review-tables.md ", and the message: "
  - pm:request-2026-11-30-review-tables.md "Added the <A> column. Reading stopped after N of M."
```

Read the other N is legal-review-reading.read-the-rest. The request gives the message for an added column;
another kind of reading names what it was started for the same way. Run all belongs to preview columns only,
and the stopped message never points to it (the request fixes the prototype here).

#### legal-review-reading.stop.r.who-may-stop · Who may press Stop
**If** a person who may not run that kind of reading presses Stop, or the call reaches the server in their name, **then the system shall** show them no Stop and refuse the call, and the reading goes on.

```rule
id: legal-review-reading.stop.r.who-may-stop
ears: unwanted
uses: [legal-review-reading.f.started-by, legal-review-reading.f.kind, legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents]
cases: [who-may, server-check]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.stop.x.lena-sees-no-stop, legal-review-reading.stop.x.grace-stops-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

The request shows Stop to everyone with the chat and says nothing of who may press it on a reading another
person started. Group 8's answer (q.legal-review-reading-who-may-stop): anyone
who may run that reading may stop it, the owner, Edit and Legal Admins; a Review person, who has the chat
(legal-review-table.c.may-use-the-chat), sees the reading row with no Stop.

#### legal-review-reading.stop.r.stop-after-the-end-changes-nothing · A Stop that comes after the end changes nothing
**If** Stop reaches a reading that has already ended, Done or Stopped, **then the system shall** change nothing, and the row shows the reading's end as it is.

```rule
id: legal-review-reading.stop.r.stop-after-the-end-changes-nothing
ears: unwanted
uses: [legal-review-reading.f.state]
cases: [same-time]
states: [legal-review-reading.s.done, legal-review-reading.s.stopped]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.stop.x.two-stops-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "Done: the message turns to the past tense."
```

A Done or Stopped reading is final (legal-review-reading.s.done, legal-review-reading.s.stopped).

#### legal-review-reading.stop.r.a-waiting-reading-is-dropped · Stop on a waiting reading
**When** a person who may stop it presses Stop on a reading that still waits for another to finish, **the system shall** drop it before it reads anything, Stopped after 0 of M, with Read the other M.

```rule
id: legal-review-reading.stop.r.a-waiting-reading-is-dropped
ears: event
uses: [legal-review-reading.f.state, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.stopped]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.stop.x.matt-drops-a-waiting-rerun]
sources:
  - pm:request-2026-11-30-review-tables.md "Waiting for the current reading to finish"
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

Group 3's answer (q.legal-review-reading-stop-a-waiting-reading) lets a waiting reading be stopped too, so
legal-review-reading.s.stopped enters from Waiting as well as from Reading.

## 3. Examples

```example
id: legal-review-reading.stop.x.grace-stops-notice-deadline
rules: [legal-review-reading.stop.r.stop-keeps-what-was-read, legal-review-reading.stop.r.the-row-becomes-stopped-after, legal-review-reading.stop.r.who-may-stop]
case: part-done
states: [legal-review-reading.s.running, legal-review-reading.s.stopped]
given:
  - Matt added Notice deadline to Supplier renewals; the reading row says Reading 20 of 59 with Stop
  - Grace, the owner, needs the table for a call now
when: Grace presses Stop
then:
  - the reading is Stopped; Stopped. The answers read so far are kept. shows
  - the 20 answers stay; the other 39 cells of Notice deadline are empty, none half written
  - the row reads Stopped after 20 of 59, and the message Added the Notice deadline column. Reading stopped after 20 of 59. with Read the other 39
  - read back: Matt reloads the table; Notice deadline has 20 answers, and the chat still shows Stopped after 20 of 59 with Read the other 39
proof: none
```

```example
id: legal-review-reading.stop.x.lena-sees-no-stop
rules: [legal-review-reading.stop.r.who-may-stop]
case: who-may
states: [legal-review-reading.s.running]
given:
  - Matt's reading of Notice deadline runs on Supplier renewals; Lena has Review and sees the table's chat
when: Lena looks at the reading row, and a Stop call is sent to the server in her name
then:
  - her reading row shows Reading N of 59 with no Stop; the call is refused and the reading goes on
  - read back: Matt's chat still shows the reading running, then Done
proof: none
```

```example
id: legal-review-reading.stop.x.two-stops-at-once
rules: [legal-review-reading.stop.r.stop-after-the-end-changes-nothing]
case: same-time
states: [legal-review-reading.s.stopped]
given:
  - a reading of Supplier renewals runs; Grace and Matt both see Stop
when: both press Stop at the same moment
then:
  - the reading is stopped once, at the first press; the second changes nothing
  - read back: the chat shows one Stopped after N of M row and one stopped message
proof: none
```

```example
id: legal-review-reading.stop.x.matt-drops-a-waiting-rerun
rules: [legal-review-reading.stop.r.a-waiting-reading-is-dropped]
case: same-time
states: [legal-review-reading.s.waiting, legal-review-reading.s.stopped]
given:
  - Grace's add of Notice deadline runs; Matt's re-run of Liability cap waits behind it
when: Matt presses Stop on his waiting re-run
then:
  - it is dropped before reading anything, Stopped after 0 of 59, with Read the other 59; Grace's reading goes on
  - read back: when Grace's reading is Done, no re-run of Liability cap runs
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.stop~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table keeps every answer read so far; the next waiting reading of it runs | legal-review-reading.stop.r.stop-keeps-what-was-read | decided | see legal-review-reading.stop.r.stop-keeps-what-was-read |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.stop.k.same-time | same-time | legal-review-reading.stop.r.stop-after-the-end-changes-nothing |
| legal-review-reading.stop.k.copy | copy | n/a: a reading is never copied |
| legal-review-reading.stop.k.outside | outside | n/a: Stop sends nothing out; it only stops the calls to the model that were still to come |
| legal-review-reading.stop.k.who-may | who-may | legal-review-reading.stop.r.who-may-stop |
| legal-review-reading.stop.k.server-check | server-check | legal-review-reading.stop.r.who-may-stop |
| legal-review-reading.stop.k.time | time | n/a: Stop acts at the moment it is pressed; no timer or date changes it |
| legal-review-reading.stop.k.changed-while-open | changed-while-open | legal-review-reading.start.r.everyone-on-the-table-sees-a-reading |
| legal-review-reading.stop.k.empty-input | empty-input | n/a: Stop takes no input; it acts on the reading whose row it is on |
| legal-review-reading.stop.k.deleted-link | deleted-link | legal-review-reading.stop.r.stop-after-the-end-changes-nothing |
| legal-review-reading.stop.k.read-cap | read-cap | n/a: it reads only the one reading and its table; no list of rows is read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.stop.t.stopped | screen.review-chat-reading-row.stop | Stopped. The answers read so far are kept. | the reading has ended; every answer it wrote stays, and the cells it had not reached keep what they had | legal-review-reading.stop.r.stop-keeps-what-was-read | n/a: no code yet |
| legal-review-reading.stop.t.stopped-after | screen.review-chat-reading-row.read-the-rest | Stopped after N of M | how many documents the reading had read when it was stopped, out of how many it was started for; Read the other N reads the rest (legal-review-reading.read-the-rest) | legal-review-reading.stop.r.the-row-becomes-stopped-after | n/a: no code yet |
| legal-review-reading.stop.t.reading-stopped-message | screen.review-chat-reading-row.read-the-rest | Added the <A> column. Reading stopped after N of M. | the column was added with N of its M documents read; the rest are empty until Read the other N is pressed | legal-review-reading.stop.r.the-row-becomes-stopped-after | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-who-may-stop
blocks: [legal-review-reading.stop.r.who-may-stop, legal-review-reading.r.who-started-it-has-no-hold-on-it]
ask: Who may press Stop on a reading another person started?
options: [anyone who may run that reading: the owner, Edit and Legal Admins; a Review person sees the row with no Stop (recommended) | only the person who started it, and the owner and Legal Admins | everyone with the chat, Review included]
recommended: anyone who may run that reading: the owner, Edit and Legal Admins; a Review person sees the row with no Stop
default_if_no_answer: anyone who may run that reading: the owner, Edit and Legal Admins; a Review person sees the row with no Stop
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: anyone who may run that reading: the owner, Edit and Legal Admins; a Review person sees the row with no Stop, carried into legal-review-reading.r.who-started-it-has-no-hold-on-it, legal-review-reading.stop.r.who-may-stop
```

Recommended because a reading belongs to the table, not to the person who started it, and Stop and Read the
other N then go to the same people.
```question
id: q.legal-review-reading-stop-a-waiting-reading
blocks: [legal-review-reading.stop.r.a-waiting-reading-is-dropped]
ask: A reading waits behind another on the same table. Can it be stopped before it starts?
options: [yes: its row shows Waiting for the current reading to finish with Stop, which drops it before it reads anything, with Read the other M (recommended) | no: Stop shows only on the running reading; a waiting one runs in its turn]
recommended: yes: its row shows Waiting for the current reading to finish with Stop, which drops it before it reads anything, with Read the other M
default_if_no_answer: yes: its row shows Waiting for the current reading to finish with Stop, which drops it before it reads anything, with Read the other M
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: yes: its row shows Waiting for the current reading to finish with Stop, which drops it before it reads anything, with Read the other M, carried into legal-review-reading.stop.r.a-waiting-reading-is-dropped
```

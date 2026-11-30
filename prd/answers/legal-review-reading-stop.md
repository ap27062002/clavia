---
id: book.answer-legal-review-reading-stop
kind: generated
title: What happens when someone does this: Stop a reading of a review table, keeping what was read
status: generated
---

# What happens when: Stop a reading of a review table, keeping what was read

Action `legal-review-reading.stop`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-reading/stop.md](../part-10-review-tables/legal-review-reading/stop.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Stop, beside Reading N of M and its bar" on Reading row in the table's chat (ours: the reading row, while the reading runs).
- **Where the code starts it:** `screen.review-chat-reading-row.stop`.
- **Its own rules:** 5 (3 decided, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

While Clavia reads part of a table, the table's chat shows the reading row, Reading N of M, with Stop
(legal-review-reading.start.r.the-reading-row-with-stop). Pressing Stop ends that reading at once. Every answer
it has written stays; the cells it had not reached keep what they had. The row becomes Stopped after N of M, and
Clavia's message offers Read the other N, which starts a new reading of the rest
(legal-review-reading.read-the-rest). The next reading waiting on the table then runs
(legal-review-reading.start.r.reading-runs-time-per-table-others). Who may press Stop on a reading another person
started is open (q.legal-review-reading-who-may-stop). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-reading/stop.md](../part-10-review-tables/legal-review-reading/stop.md))

## 2. Rules it follows

#### legal-review-reading.stop.r.stop-keeps-what-was-read · Stop ends the reading and keeps what was read
**When** a person who may stop it presses Stop on a running reading, **the system shall** set the reading Stopped at once, keep every answer it has written, leave each cell it had not reached as it was, and say Stopped. The answers read so far are kept.
- Status: decided.
- Example legal-review-reading.stop.x.grace-stops-notice-deadline: Given Matt added Notice deadline to Supplier renewals; the reading row says Reading 20 of 59 with Stop; Grace, the owner, needs the table for a call now. When Grace presses Stop. Then the reading is Stopped; Stopped. The answers read so far are kept. shows; the 20 answers stay; the other 39 cells of Notice deadline are empty, none half written; the row reads Stopped after 20 of 59, and the message Added the Notice deadline column. Reading stopped after 20 of 59. with Read the other 39; read back: Matt reloads the table; Notice deadline has 20 answers, and the chat still shows Stopped after 20 of 59 with Read the other 39.

#### legal-review-reading.stop.r.the-row-becomes-stopped-after · The row becomes Stopped after N of M, and the message offers the rest
**When** a reading is stopped, **the system shall** turn its reading row into Stopped after N of M, and its message into the stopped form, such as Added the <A> column. Reading stopped after N of M., with Read the other N for those who may run a reading.
- Status: decided.
- Example legal-review-reading.stop.x.grace-stops-notice-deadline: Given Matt added Notice deadline to Supplier renewals; the reading row says Reading 20 of 59 with Stop; Grace, the owner, needs the table for a call now. When Grace presses Stop. Then the reading is Stopped; Stopped. The answers read so far are kept. shows; the 20 answers stay; the other 39 cells of Notice deadline are empty, none half written; the row reads Stopped after 20 of 59, and the message Added the Notice deadline column. Reading stopped after 20 of 59. with Read the other 39; read back: Matt reloads the table; Notice deadline has 20 answers, and the chat still shows Stopped after 20 of 59 with Read the other 39.

#### legal-review-reading.stop.r.who-may-stop · Who may press Stop
**If** a person who may not run that kind of reading presses Stop, or the call reaches the server in their name, **then the system shall** show them no Stop and refuse the call, and the reading goes on.
- Status: unknown; open: q.legal-review-reading-who-may-stop.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-reading.stop.x.lena-sees-no-stop: Given Matt's reading of Notice deadline runs on Supplier renewals; Lena has Review and sees the table's chat. When Lena looks at the reading row, and a Stop call is sent to the server in her name. Then her reading row shows Reading N of 59 with no Stop; the call is refused and the reading goes on; read back: Matt's chat still shows the reading running, then Done.
- Example legal-review-reading.stop.x.grace-stops-notice-deadline: Given Matt added Notice deadline to Supplier renewals; the reading row says Reading 20 of 59 with Stop; Grace, the owner, needs the table for a call now. When Grace presses Stop. Then the reading is Stopped; Stopped. The answers read so far are kept. shows; the 20 answers stay; the other 39 cells of Notice deadline are empty, none half written; the row reads Stopped after 20 of 59, and the message Added the Notice deadline column. Reading stopped after 20 of 59. with Read the other 39; read back: Matt reloads the table; Notice deadline has 20 answers, and the chat still shows Stopped after 20 of 59 with Read the other 39.

#### legal-review-reading.stop.r.stop-after-the-end-changes-nothing · A Stop that comes after the end changes nothing
**If** Stop reaches a reading that has already ended, Done or Stopped, **then the system shall** change nothing, and the row shows the reading's end as it is.
- Status: decided.
- Example legal-review-reading.stop.x.two-stops-at-once: Given a reading of Supplier renewals runs; Grace and Matt both see Stop. When both press Stop at the same moment. Then the reading is stopped once, at the first press; the second changes nothing; read back: the chat shows one Stopped after N of M row and one stopped message.

#### legal-review-reading.stop.r.a-waiting-reading-is-dropped · Stop on a waiting reading
**When** a person who may stop it presses Stop on a reading that still waits for another to finish, **the system shall** drop it before it reads anything, Stopped after 0 of M, with Read the other M.
- Status: unknown; open: q.legal-review-reading-stop-a-waiting-reading.
- Example legal-review-reading.stop.x.matt-drops-a-waiting-rerun: Given Grace's add of Notice deadline runs; Matt's re-run of Liability cap waits behind it. When Matt presses Stop on his waiting re-run. Then it is dropped before reading anything, Stopped after 0 of 59, with Read the other 59; Grace's reading goes on; read back: when Grace's reading is Done, no re-run of Liability cap runs.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.table** (legal-review-reading → legal-review-table): **keep**. The table keeps every answer read so far; the next waiting reading of it runs.
  - Rule [legal-review-reading.stop.r.stop-keeps-what-was-read](../part-10-review-tables/legal-review-reading/stop.md) · Stop ends the reading and keeps what was read (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-reading.start.r.everyone-on-the-table-sees-a-reading](../part-10-review-tables/legal-review-reading/start.md) · Everyone with the table open sees the reading live (decided).
- **copy**: n/a, a reading is never copied.
- **deleted-link**: [legal-review-reading.stop.r.stop-after-the-end-changes-nothing](../part-10-review-tables/legal-review-reading/stop.md) · A Stop that comes after the end changes nothing (decided).
- **empty-input**: n/a, Stop takes no input; it acts on the reading whose row it is on.
- **outside**: n/a, Stop sends nothing out; it only stops the calls to the model that were still to come.
- **read-cap**: n/a, it reads only the one reading and its table; no list of rows is read.
- **same-time**: [legal-review-reading.stop.r.stop-after-the-end-changes-nothing](../part-10-review-tables/legal-review-reading/stop.md) · A Stop that comes after the end changes nothing (decided).
- **server-check**: [legal-review-reading.stop.r.who-may-stop](../part-10-review-tables/legal-review-reading/stop.md) · Who may press Stop (unknown; open: q.legal-review-reading-who-may-stop).
- **time**: n/a, Stop acts at the moment it is pressed; no timer or date changes it.
- **who-may**: [legal-review-reading.stop.r.who-may-stop](../part-10-review-tables/legal-review-reading/stop.md) · Who may press Stop (unknown; open: q.legal-review-reading-who-may-stop).

## 8. Where the screen says something else

- screen.review-chat-reading-row.stop shows: Stopped. The answers read so far are kept.. What really happens: the reading has ended; every answer it wrote stays, and the cells it had not reached keep what they had (rule [legal-review-reading.stop.r.stop-keeps-what-was-read](../part-10-review-tables/legal-review-reading/stop.md)).
- screen.review-chat-reading-row.read-the-rest shows: Stopped after N of M. What really happens: how many documents the reading had read when it was stopped, out of how many it was started for; Read the other N reads the rest (legal-review-reading.read-the-rest) (rule [legal-review-reading.stop.r.the-row-becomes-stopped-after](../part-10-review-tables/legal-review-reading/stop.md)).
- screen.review-chat-reading-row.read-the-rest shows: Added the <A> column. Reading stopped after N of M.. What really happens: the column was added with N of its M documents read; the rest are empty until Read the other N is pressed (rule [legal-review-reading.stop.r.the-row-becomes-stopped-after](../part-10-review-tables/legal-review-reading/stop.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.everyone-on-the-table-sees-a-reading](../part-10-review-tables/legal-review-reading/start.md) · Everyone with the table open sees the reading live (decided).

## 10. Open questions on the way

- [q.legal-review-reading-stop-a-waiting-reading](../part-10-review-tables/legal-review-reading/stop.md) (two-way door, open): A reading waits behind another on the same table. Can it be stopped before it starts? If no answer: yes: its row shows Waiting for the current reading to finish with Stop, which drops it before it reads anything, with Read the other M.
- [q.legal-review-reading-who-may-stop](../part-10-review-tables/legal-review-reading/stop.md) (two-way door, open): Who may press Stop on a reading another person started? If no answer: anyone who may run that reading: the owner, Edit and Legal Admins; a Review person sees the row with no Stop.

See also: [the legal-review-reading page](../part-10-review-tables/legal-review-reading/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: legal-review-reading.start
kind: action
thing: legal-review-reading
verb: create
title: A reading of a review table starts, waits its turn, shows its progress and ends
feature: feat.review-table-reading.scope.one-reading-at-a-time
who_may: [actor.clavia]
started_from: [kind.legal-review-reading.new-column, kind.legal-review-reading.new-rows, kind.legal-review-reading.preview, kind.legal-review-reading.run-preview, kind.legal-review-reading.preview-again, kind.legal-review-reading.rerun-column, kind.legal-review-reading.rerun-row, kind.legal-review-reading.rerun-rows, kind.legal-review-reading.rerun-answer, kind.legal-review-reading.rerun-after-an-instruction, kind.legal-review-reading.update-changed-files, kind.legal-review-reading.better-copy, kind.legal-review-reading.duplicate, kind.legal-review-reading.read-the-rest]
started_by: [legal-review-column.add, legal-review-column.add-several, legal-review-column.preview, legal-review-column.run-preview, legal-review-column.preview-again, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates, legal-review-column.edit, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat, legal-review-row.upload-a-better-copy, legal-review-table.duplicate, legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-reading.rerun-after-an-instruction, legal-review-reading.update-changed-files, legal-review-reading.read-the-rest, legal-review-answer.rerun-one]
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-row, legal-review-answer, legal-review-instruction]
ours: no-code-yet
status: draft
old_ids: []
---

# A reading of a review table starts, waits its turn, shows its progress and ends

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-start.md](../../answers/legal-review-reading-start.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Every add, preview, run and re-run of a review table starts a reading: a new column or new rows, a preview on
5 documents and its run, a re-run of a column, a row, ticked rows or one answer, the re-run an instruction
offers, Sync on changed files, a better copy of an unreadable file, a duplicated table, and Read the other N
after a Stop. The kind of reading says which (kind.legal-review-reading). This page is what every reading does
whatever started it: it is made, waits while another reading of the same table runs, shows its progress to
everyone on the table, reads each cell, and ends Done, or Stopped (legal-review-reading.stop).

Each cell is written by legal-review-answer.read when it has no answer, or legal-review-answer.reread when it
has one, and how Clavia reads it is conv.review-reading; what is read is the thing's rule
legal-review-reading.r.what-a-reading-reads. No person starts this action by itself, so who may start a
reading is decided by the action that starts it. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.start.r.makes-a-reading-for-what-started-it · A reading is made for the columns and rows its action names
**When** an action starts a reading of a table, **the system shall** make one reading of that table, holding its kind, the columns to read (each after the columns it mentions), the rows to read, the person whose act started it, how many documents it has to read and none read yet, and for a re-run whether verified answers are read again and replaced.

```rule
id: legal-review-reading.start.r.makes-a-reading-for-what-started-it
ears: event
uses: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.total, legal-review-reading.f.read, legal-review-reading.f.reread-verified]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "A column is read **after** the columns it mentions."
  - pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table."
```

The person is kept so the reading reads only what they may open (conv.review-reading.r.reads-only-that-file);
it gives them no hold on the reading (legal-review-reading.r.who-started-it-has-no-hold-on-it). N of M
counts documents (legal-review-reading.r.progress-counts-documents).

#### legal-review-reading.start.r.one-reading-at-a-time-per-table · A second reading of the same table waits
**While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.

```rule
id: legal-review-reading.start.r.one-reading-at-a-time-per-table
ears: complex
uses: [legal-review-reading.c.another-runs-on-the-table, legal-review-reading.f.state, legal-review-reading.f.table]
cases: [same-time]
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.grace-reruns-while-matt-adds]
sources:
  - pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; a second waits: "
  - pm:request-2026-11-30-review-tables.md "Waiting for the current reading to finish"
```

A message sent to Clavia while it works waits in the box, as in every chat
(conv.review-table-chat.r.one-message-is-answered-at-a-time); this rule is about readings, not messages.

#### legal-review-reading.start.r.reading-runs-time-per-table-others · The next waiting reading runs when the running one ends
**When** the running reading of a table ends, Done or Stopped, **the system shall** run the next reading that waits on that table, in the order the waiting readings were started.

```rule
id: legal-review-reading.start.r.reading-runs-time-per-table-others
ears: event
uses: [legal-review-reading.f.state, legal-review-reading.c.another-runs-on-the-table]
cases: [same-time]
states: [legal-review-reading.s.waiting, legal-review-reading.s.running, legal-review-reading.s.done, legal-review-reading.s.stopped]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.grace-reruns-while-matt-adds]
sources:
  - pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait ("
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

The request says the others wait, not in what order they then run.

#### legal-review-reading.start.r.the-reading-row-with-stop · The chat shows the reading with a bar and Stop
**While** a reading runs, **the system shall** show in the table's chat a reading row, Reading N of M, with a bar and Stop.

```rule
id: legal-review-reading.start.r.the-reading-row-with-stop
ears: state
uses: [legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "While reading: a row "
  - pm:request-2026-11-30-review-tables.md " with a bar and **Stop**. A second request waits: "
```

What Stop does, and who may press it, is legal-review-reading.stop. View has no chat
(legal-review-chat.r.view-opens-table-without-chat-cant), so a View person sees the progress only in the table.

#### legal-review-reading.start.r.everyone-on-the-table-sees-a-reading · Everyone with the table open sees the reading live
**While** a reading runs, **the system shall** show its progress, the reading row, the column headers' counts and the cells being read, to everyone who has the table open, whoever started it and without a reload.

```rule
id: legal-review-reading.start.r.everyone-on-the-table-sees-a-reading
ears: state
uses: [legal-review-reading.f.read, legal-review-reading.f.started-by, legal-review-table.c.may-see]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table."
  - pm:request-2026-11-30-review-tables.md "show **live**, without reloading."
```

#### legal-review-reading.start.r.a-filling-column-shows-its-progress · A column being filled in shows its count in its header
**While** a reading fills in a column, **the system shall** show in that column's header how many of its documents are read, such as 12 of 54, until the column is filled in.

```rule
id: legal-review-reading.start.r.a-filling-column-shows-its-progress
ears: state
uses: [legal-review-reading.f.columns, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "While a column fills in, its header shows the progress: "
```

The message once it is filled in is the adding action's (legal-review-column.add.t.filled-in).

#### legal-review-reading.start.r.while-column-row-read-cells-show · Cells still to be read show as being read
**While** a reading reads a column or a row, **the system shall** show each of its cells that is still to be read as being read, for everyone on the table, until its answer is written.

```rule
id: legal-review-reading.start.r.while-column-row-read-cells-show
ears: state
uses: [legal-review-reading.f.columns, legal-review-reading.f.rows]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "While a column or row is read, its cells show as being read; clicking one says "
```

What a click on such a cell says is legal-review-answer.r.being-read-being-read-click-says; its words are the
text row legal-review-reading.start.t.still-reading. A cell of a waiting reading keeps what it has until its
reading runs.

#### legal-review-reading.start.r.done-turns-the-message-past-tense · When every cell is read, the reading is Done and its message turns to the past tense
**When** a reading has read every cell it was started for, **the system shall** set it Done, take away the reading row, and turn its message in the chat and its Thoughts to the past tense.

```rule
id: legal-review-reading.start.r.done-turns-the-message-past-tense
ears: event
uses: [legal-review-reading.f.state, legal-review-reading.f.read, legal-review-reading.f.total, chat-turn.f.steps]
cases: []
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.matt-adds-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "Done: the message turns to the past tense."
  - pm:request-2026-11-30-review-tables.md "when done they fold, in the past tense, with counts."
```

#### legal-review-reading.start.r.ready-when-the-person-is-elsewhere · A person away from the table is told it is ready
**When** a reading ends Done while the person whose act started it is not on the table's chat, **the system shall** tell them <table> is ready. with Open, which opens the table beside its chat, and mark that chat unread.

```rule
id: legal-review-reading.start.r.ready-when-the-person-is-elsewhere
ears: event
uses: [legal-review-reading.f.started-by, legal-review-table.f.name, legal-review-table.f.chat]
cases: [outside]
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.grace-is-on-intake]
sources:
  - pm:request-2026-11-30-review-tables.md "If the person is elsewhere: "
  - pm:request-2026-11-30-review-tables.md " with Open, and the chat is marked unread."
```

The notice is in the app's one message area, inside the app only: no email and no bell
(conv.messages.r.every-message-uses-the-one-message-area). Open is legal-review-chat.open-a-table.

#### legal-review-reading.start.r.each-cell-is-read-by-the-model · A smaller model reads the fixed-answer columns, the chat's model reads Free text
**When** a reading runs, **the system shall** send each cell to a model with what conv.review-reading says it reads, one cell or one row at a time: a smaller model for a Date, Number, Single select, Multi-select or Yes / No column, and the model the app's chat uses for a Free text column.

```rule
id: legal-review-reading.start.r.each-cell-is-read-by-the-model
ears: event
uses: [legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.total]
cases: [outside]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns
questions: [q.legal-review-reading-model-and-cost]
examples: [legal-review-reading.start.x.a-cell-call-fails, legal-review-reading.start.x.two-models-one-ceiling]
sources:
  - pm:request-2026-11-30-review-tables.md "Limits: 10,000 documents, 100 columns, preview on 5 documents, export over 10,000 cells sent by email."
  - pm:answers.md "a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling"
```

One reading may read up to a million cells (10,000 documents by 100 columns). Against the book's recommended
single model, dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns picks two models, the smaller one for the five column types whose answer is a fixed shape. Both read
under one ceiling per reading; what that ceiling is waits on the reading feature's numbers
(q.feat-review-table-reading-load-and-cost), in the next rule.

#### legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling · A reading stays within one cost ceiling, whichever models read it
**While** a reading runs, **the system shall** keep the cost of all its cells, read by either model, within the one cost ceiling the goals page sets for a reading.

```rule
id: legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling
ears: state
uses: [legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.running]
status: unknown
decision: none
questions: [q.feat-review-table-reading-load-and-cost]
examples: [legal-review-reading.start.x.two-models-one-ceiling]
sources:
  - pm:answers.md "under the same ceiling"
  - pm:request-2026-11-30-review-tables.md "Limits: 10,000 documents, 100 columns, preview on 5 documents, export over 10,000 cells sent by email."
```

The ceiling is one number for the whole reading, whichever model reads a cell (pm:answers.md "under the same ceiling").
The number is not set: it comes from q.feat-review-table-reading-load-and-cost, open for engineering with a default.

#### legal-review-reading.start.r.a-cell-that-fails-is-tried-again · A cell whose read fails is tried again, then left as it was
**If** the model's read of a cell fails, times out or never answers, **then the system shall** try that cell once more; if it fails again, leave the cell as it was, go on with the rest, and say on the reading row how many cells could not be read.

```rule
id: legal-review-reading.start.r.a-cell-that-fails-is-tried-again
ears: unwanted
uses: [legal-review-reading.f.read, legal-review-reading.f.total]
cases: [call-fails, part-done]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.a-cell-call-fails]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia never hangs on a limit: at 100 columns or 10,000 documents it says so and stops (B14)."
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
```

The request says what a file with no text gives (conv.review-reading.r.scanned-pdfs-read-text-recognition-file)
and that Clavia never hangs, but not what a failed read of one cell gives.

#### legal-review-reading.start.r.a-reading-with-nothing-to-read · A reading with no cells to read
**If** a reading would have no cell to read, as a new column on a table with no rows, **then the system shall** make no reading and show no reading row.

```rule
id: legal-review-reading.start.r.a-reading-with-nothing-to-read
ears: unwanted
uses: [legal-review-reading.f.rows, legal-review-reading.f.columns, legal-review-reading.f.total]
cases: [empty-input, numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.a-column-on-an-empty-table]
sources:
  - pm:request-2026-11-30-review-tables.md "A table with no rows: "
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

#### legal-review-reading.start.r.the-sum-up-after-reading · A finished reading hands over to the message after reading
**When** a reading ends Done, **the system shall** start legal-review-chat.sum-up-after-reading, whose own rule says whether this reading gets a message that sums up what stands out (legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large).

```rule
id: legal-review-reading.start.r.the-sum-up-after-reading
ears: event
uses: [legal-review-reading.f.kind, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.done]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.start.x.grace-is-on-intake]
sources:
  - pm:request-2026-11-30-review-tables.md "After the first columns are read (B3.1), and after a large reading, Clavia sums up what stands out, and says its counts are **its readings**, then how many need review:"
```

## 3. Examples

```example
id: legal-review-reading.start.x.matt-adds-notice-deadline
rules: [legal-review-reading.start.r.makes-a-reading-for-what-started-it, legal-review-reading.start.r.the-reading-row-with-stop, legal-review-reading.start.r.everyone-on-the-table-sees-a-reading, legal-review-reading.start.r.a-filling-column-shows-its-progress, legal-review-reading.start.r.while-column-row-read-cells-show, legal-review-reading.start.r.done-turns-the-message-past-tense]
case: happy path
states: [legal-review-reading.s.running, legal-review-reading.s.done]
given:
  - Supplier renewals has 54 agreements and no reading running; Matt has Edit, Grace is the owner, Sam has View
  - Matt asks in the chat to add a Notice deadline column, whose prompt mentions @Renewal date, a column the table has
when: the column is added and its reading runs
then:
  - one reading of kind new-column is made for Notice deadline and the 54 rows, started by Matt, 0 of 54 read
  - the chat shows Reading 12 of 54 with a bar and Stop, for Matt and for Grace, who did not start it, without a reload
  - Notice deadline's header shows 12 of 54, and its 42 cells still to read show as being read, for Sam too
  - when the 54th is read the reading is Done, the reading row goes, and the message Adding the Notice deadline column. reads Added the Notice deadline column to the table.
  - read back: Grace reloads the table; Notice deadline holds 54 answers, none shows as being read, and no reading row is in the chat
proof: none
```

```example
id: legal-review-reading.start.x.grace-reruns-while-matt-adds
rules: [legal-review-reading.start.r.one-reading-at-a-time-per-table, legal-review-reading.start.r.reading-runs-time-per-table-others]
case: same-time
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - Matt's reading of Notice deadline on Supplier renewals is at 20 of 54
  - a reading of the table Customer DPAs is running too
when: Grace presses Run again on Liability cap of Supplier renewals, then Matt re-runs the Brightline row
then:
  - Grace's re-run waits and says Waiting for the current reading to finish; Matt's re-run of the row waits after it
  - the Customer DPAs reading goes on as before
  - when Matt's Notice deadline reading is Done, Grace's re-run of Liability cap runs, then Matt's re-run of the row
  - read back: Grace reopens the chat after both are done; it shows Grace's re-run ended before Matt's row re-run began
proof: none
```

```example
id: legal-review-reading.start.x.grace-is-on-intake
rules: [legal-review-reading.start.r.ready-when-the-person-is-elsewhere, legal-review-reading.start.r.the-sum-up-after-reading]
case: outside
states: [legal-review-reading.s.done]
given:
  - Grace started Supplier renewals from Home, and its first seven columns are being read for 59 agreements
when: Grace goes to Intake, and the reading ends Done
then:
  - Grace sees Supplier renewals is ready. with Open, and the table's chat is marked unread in History
  - the message after reading (legal-review-chat.sum-up-after-reading) is in the chat when she opens it
  - read back: Grace presses Open; the table opens beside its chat, and the chat is no longer marked unread
proof: none
```

```example
id: legal-review-reading.start.x.two-models-one-ceiling
rules: [legal-review-reading.start.r.each-cell-is-read-by-the-model, legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling]
case: outside
states: [legal-review-reading.s.running]
given:
  - a table of 59 agreements gets two new columns at once: Renewal date (Date) and Termination rights (Free text)
when: the reading runs
then:
  - the 59 Renewal date cells are read by the smaller model, and the 59 Termination rights cells by the model the app's chat uses
  - the cost of all 118 cells counts against the one ceiling for this reading
  - read back: each answer shows as the column's type asks, a date for Renewal date and words for Termination rights
proof: none
```

```example
id: legal-review-reading.start.x.a-cell-call-fails
rules: [legal-review-reading.start.r.each-cell-is-read-by-the-model, legal-review-reading.start.r.a-cell-that-fails-is-tried-again]
case: call-fails
states: [legal-review-reading.s.running]
given:
  - a reading of Liability cap for 59 agreements is running; the model's answer for the Orbit MSA times out twice
when: the reading goes on
then:
  - Orbit's Liability cap is tried once more, then left as it was, with no answer made up
  - the other 58 are read and written; the reading row says 1 cell could not be read
  - read back: after the reading is Done, the Orbit cell reloads with no answer, and a re-run of the row can read it again
proof: none
```

```example
id: legal-review-reading.start.x.a-column-on-an-empty-table
rules: [legal-review-reading.start.r.a-reading-with-nothing-to-read]
case: empty-input
states: []
given:
  - Customer DPAs has columns and no rows yet
when: Matt adds a Governing law column
then:
  - the column is added; no reading is made, and no reading row shows in the chat
  - read back: Matt adds 3 documents; one reading of kind new-rows reads Governing law for the 3
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.start~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table is not changed by the reading itself; its cells change through legal-review-answer.read and legal-review-answer.reread | legal-review-reading.start.r.makes-a-reading-for-what-started-it | decided | see legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | the columns read keep their name, prompt, type and place; only their answers are written | legal-review-reading.start.r.makes-a-reading-for-what-started-it | decided | see legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | the rows read keep their file, name and assignee; only their answers are written | legal-review-reading.start.r.makes-a-reading-for-what-started-it | decided | see legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the reading keeps their id | legal-review-reading.start.r.makes-a-reading-for-what-started-it | decided | see legal-review-reading.start.r.makes-a-reading-for-what-started-it |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.start.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.start.k.copy | copy | n/a: a reading is never copied; a duplicated table starts a reading of its own, kind duplicate (legal-review-reading.l.table) |
| legal-review-reading.start.k.outside | outside | legal-review-reading.start.r.each-cell-is-read-by-the-model |
| legal-review-reading.start.k.who-may | who-may | n/a: no person starts it by itself; the action that starts it checks who may on the server first (for example legal-review-column.add.r.owner-edit-legal-admin-add-column), and the reading then reads only what that person may open (conv.review-reading.r.reads-only-that-file) |
| legal-review-reading.start.k.server-check | server-check | n/a: no screen call starts it; it runs only behind an action whose server check has passed |
| legal-review-reading.start.k.time | time | legal-review-reading.start.r.reading-runs-time-per-table-others |
| legal-review-reading.start.k.part-done | part-done | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.start.k.call-fails | call-fails | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.start.k.empty-input | empty-input | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.start.k.numeric-range | numeric-range | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.start.k.deleted-link | deleted-link | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-reading.start.k.read-cap | read-cap | n/a: a reading reads every row and column it names; a table holds at most 10,000 documents and 100 columns (feat.review-table-documents.scope.limits, feat.review-table-columns.scope.limits), and no page size stops it short |
| legal-review-reading.start.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-reading.start.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.start.k.lands-where | lands-where | n/a: a reading is filed on the table whose action started it; nobody picks another |
| legal-review-reading.start.k.archived | archived | legal-review-reading.r.archiving-the-table-stops-its-readings |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.start.t.reading-n-of-m | screen.review-chat-reading-row.stop | Reading N of M | the row in the table's chat that shows how many documents of the reading are read, with a bar and Stop beside it | legal-review-reading.start.r.the-reading-row-with-stop | n/a: no code yet |
| legal-review-reading.start.t.waiting | screen.review-chat-reading-row.stop | Waiting for the current reading to finish | this reading has not read anything yet; it runs when the reading of the same table before it ends | legal-review-reading.start.r.one-reading-at-a-time-per-table | n/a: no code yet |
| legal-review-reading.start.t.still-reading | screen.review-table.cell | Still reading this document. | the cell is in a running reading and has no new answer yet; opening it waits until it is read | legal-review-reading.start.r.while-column-row-read-cells-show | n/a: no code yet |
| legal-review-reading.start.t.column-progress | screen.review-table.header-cell | 12 of 54 | how many of the column's documents this reading has read so far, out of the documents it reads | legal-review-reading.start.r.a-filling-column-shows-its-progress | n/a: no code yet |
| legal-review-reading.start.t.table-is-ready | screen.review-toast.open | <table> is ready. | the reading started by this person is Done while they are elsewhere; Open opens the table beside its chat (legal-review-chat.open-a-table) | legal-review-reading.start.r.ready-when-the-person-is-elsewhere | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-model-and-cost
blocks: [legal-review-reading.start.r.each-cell-is-read-by-the-model]
ask: Which model reads a review table's cells, and what may one reading cost at most? A table may hold 10,000 documents and 100 columns.
options: [the model the app's chat uses, with a cost ceiling per reading on the goals page, set from the reading feature's load and cost answer (recommended) | a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling | no ceiling: every reading runs to the end whatever it costs]
recommended: the model the app's chat uses, with a cost ceiling per reading on the goals page, set from the reading feature's load and cost answer
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
seen: pm:request-2026-11-30-review-tables.md "Dev team to decide"
answer: not the recommended option: a smaller model for the fixed-answer columns, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling". Carried by dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns; the ceiling itself waits on q.feat-review-table-reading-load-and-cost (legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling)
```

One-way: it spends money on every reading. Recommended because the chat's model already reads the same documents
for the same people, and one ceiling on the goals page can be proved.
```question
id: q.legal-review-reading-waiting-order
blocks: [legal-review-reading.start.r.reading-runs-time-per-table-others]
ask: Two or more readings wait on one table. In what order do they run when the running one ends?
options: [in the order they were started (recommended) | the newest first | a re-run before an add]
recommended: in the order they were started
default_if_no_answer: in the order they were started
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: in the order they were started, carried into legal-review-reading.start.r.reading-runs-time-per-table-others
```
```question
id: q.legal-review-reading-a-cell-fails
blocks: [legal-review-reading.start.r.a-cell-that-fails-is-tried-again]
ask: The model's read of one cell fails or times out during a reading. What happens to that cell and the reading?
options: [the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read (recommended) | the reading stops there, keeping what was read, as a Stop | the cell is marked Unreadable]
recommended: the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read
default_if_no_answer: the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read, carried into legal-review-reading.start.r.a-cell-that-fails-is-tried-again
```

Unreadable is for a file with no text, so it would say something false of a readable file.
```question
id: q.legal-review-reading-nothing-to-read
blocks: [legal-review-reading.start.r.a-reading-with-nothing-to-read]
ask: An add or a re-run would read no cell (a column added to a table with no rows). Is a reading made?
options: [no reading is made and no reading row shows (recommended) | a reading is made and ends Done at once, Reading 0 of 0]
recommended: no reading is made and no reading row shows
default_if_no_answer: no reading is made and no reading row shows
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no reading is made and no reading row shows, carried into legal-review-reading.start.r.a-reading-with-nothing-to-read
```

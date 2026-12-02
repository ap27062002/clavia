---
id: legal-review-answer.read
kind: action
thing: legal-review-answer
verb: create
title: Read a document and write its answer
feature: feat.review-table-reading.scope.what-clavia-reads
who_may: [actor.clavia]
started_from: []
started_by: [legal-review-reading.start]
touches: [legal-review-answer.l.row, legal-review-answer.l.column]
writes_fields: [legal-review-answer.f.row, legal-review-answer.f.column, legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable, legal-review-answer.f.review-state, legal-review-answer.f.needs-review, legal-review-answer.f.two-answers, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.clavias-reading]
writes_history: [kind.legal-review-answer-event.found-a-value, kind.legal-review-answer-event.found-nothing, kind.legal-review-answer-event.marked-not-applicable, kind.legal-review-answer-event.could-not-read, kind.legal-review-answer-event.marked-needs-review]
edits_kinds: []
reads: [legal-review-row, legal-review-column, legal-review-instruction, legal-review-reading]
ours: no-code-yet
status: draft
old_ids: []
---

# Read a document and write its answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-read.md](../../answers/legal-review-answer-read.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Every reading (legal-review-reading.start) starts this action once for each cell it reads that holds no reading
yet: a new column, new rows, a preview, a duplicated table, a better copy of an unreadable file. Clavia reads the
row's whole file for the column's question and writes the cell's one answer: the value as the column's answer
type holds it, or Not found or Not applicable, with its reasoning and citations, and the Needs review mark when its
confidence is low. Every answer starts Not yet verified; only a person verifies. A file with no text makes every
cell of its row Unreadable. How Clavia reads and words an answer is one conventions page, conv.review-reading;
this page says what is written. A cell that already holds an answer is read again by legal-review-answer.reread.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.read.r.a-reading-writes-one-answer-per-cell · A reading writes one answer for each cell it reads
**When** a reading reaches a cell of its row and column that holds no reading, **the system shall** write that cell's one answer, filed under the row and the column (legal-review-answer.f.row, legal-review-answer.f.column) and never under another: read as conv.review-reading says (conv.review-reading.r.cell-clavia-reads-whole-file-row, conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.every-reading-follows-the-tables-instructions), with its reasoning and citations (conv.review-reading.r.reasoning-few-sentences-document-says-clavia, conv.review-reading.r.citations-every-fact-ends-number-before), kept also as Clavia's reading (legal-review-answer.f.clavias-reading), and Not yet verified, with no one recorded as having verified or flagged it.

```rule
id: legal-review-answer.read.r.a-reading-writes-one-answer-per-cell
ears: event
uses: [legal-review-answer.f.row, legal-review-answer.f.column, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.clavias-reading, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.unreadable, legal-review-answer.f.needs-review, conv.review-reading.r.cell-clavia-reads-whole-file-row, conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.every-reading-follows-the-tables-instructions]
cases: [lands-where, outside]
states: [legal-review-answer.s.not-yet-verified, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- For each cell, Clavia reads **the whole file** of that row: the body, schedules, annexes, and anything else in it. It reads **only that file** (one row per file, A2.2)."
  - pm:request-2026-11-30-review-tables.md "- 2.5 Answers and their review states: **Not yet verified**"
```

How each answer type is written is conv.review-reading's (conv.review-reading.r.how-a-date-answer-is-written and its
five siblings). Clavia never verifies (conv.review-reading.r.reviewed-like-other-answer-nothing-verified).

#### legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low · The Needs review mark when confidence is low
**When** Clavia writes an answer it is not sure of (conv.review-reading.r.clavia-marks-answer-needs-review-confidence names the cases), **the system shall** set legal-review-answer.f.needs-review on it, write no reason beside the mark (conv.review-reading.r.no-separate-reason-written-next-mark), and write the History line legal-review-answer.read.t.history-marked-needs-review.

```rule
id: legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low
ears: event
uses: [legal-review-answer.f.needs-review, conv.review-reading.r.clavia-marks-answer-needs-review-confidence, conv.review-reading.r.no-separate-reason-written-next-mark]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia marks an answer **Needs review** when its confidence is low: for example, two possible answers, unclear or conflicting wording, the answer found only in a schedule or in what looks like an amendment, a scan that is hard to read, or a mentioned column's answer changed (15.7)."
```

#### legal-review-answer.read.r.two-readings-are-both-kept · Two readings the document allows are both kept
**When** the document allows two answers to the question (conv.review-reading.r.needs-review-when-two-possible-answers), **the system shall** keep both, each with its clause and page, in legal-review-answer.f.two-answers, show the cell as <A> or <B>, and mark it Needs review, so a person picks one with Use (legal-review-answer.choose-an-answer).

```rule
id: legal-review-answer.read.r.two-readings-are-both-kept
ears: event
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.needs-review, conv.review-reading.r.needs-review-when-two-possible-answers]
cases: []
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- two possible answers (both shown, A18.2);"
```

#### legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable · An empty answer is Not found or Not applicable
**When** the document doesn't say, or the question doesn't apply to it, **the system shall** write no value and set legal-review-answer.f.empty-kind to not-found or not-applicable as conv.review-reading.r.not-found-document-doesnt-say-contract and conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt say, with reasoning that cites where Clavia looked (conv.review-reading.r.empty-answer-cites-clavia-looked), and write the History line legal-review-answer.read.t.history-found-nothing or legal-review-answer.read.t.history-marked-not-applicable.

```rule
id: legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.value, legal-review-answer.f.citations, conv.review-reading.r.not-found-document-doesnt-say-contract, conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt]
cases: [empty-input]
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- No answer without a citation. When the document doesn't say, the answer is Not found; Clavia never fills a gap from what such contracts usually say."
```

#### legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable · A file with no text makes every cell of its row Unreadable
**If** the row's file gives no text Clavia can read, even with text recognition (conv.review-reading.r.scanned-pdfs-read-text-recognition-file), **then the system shall** set legal-review-answer.f.unreadable on every answer of the row, with no value and no reasoning, write the History line legal-review-answer.read.t.history-could-not-read, and never drop the row; when a better copy is uploaded (legal-review-row.upload-a-better-copy), its reading reads each of the row's cells as a new one and clears the mark.

```rule
id: legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable
ears: unwanted
uses: [legal-review-answer.f.unreadable, legal-review-answer.f.value, conv.review-reading.r.scanned-pdfs-read-text-recognition-file, legal-review-row.upload-a-better-copy]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.the-orion-scan, legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- Scanned PDFs are read with text recognition. A file with no text gives Unreadable cells (A13.7)."
  - pm:request-2026-11-30-review-tables.md "- An unreadable row is never dropped silently. It can be removed like any row (16.2)."
```

#### legal-review-answer.read.r.history-says-what-clavia-found · History says what Clavia found
**When** an answer is written by a reading, **the system shall** write History lines under Clavia's quill: legal-review-answer.read.t.history-found-a-value when it read a value, the empty and unreadable lines of the rules above, and legal-review-answer.read.t.history-marked-needs-review when it marked the answer; the list ends with Column added to the table (legal-review-answer.r.line-per-event-newest-first-grouped).

```rule
id: legal-review-answer.read.r.history-says-what-clavia-found
ears: event
uses: [legal-review-answer.r.an-answer-keeps-a-history-of-every-act, legal-review-answer.f.value, legal-review-answer.f.citations]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- 20.3 History: Clavia read a value"
  - pm:request-2026-11-30-review-tables.md "- 20.3 History: Low confidence"
```

#### legal-review-answer.read.r.when-the-call-to-read-fails · When Clavia cannot get an answer for a cell
**If** Clavia's call to read a cell fails or never answers (not a file with no text), **then the system shall** try the cell once more; if that fails too, the cell holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest, as after a Stop.

```rule
id: legal-review-answer.read.r.when-the-call-to-read-fails
ears: unwanted
uses: [legal-review-reading.f.read, legal-review-answer.f.value]
cases: [call-fails]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.a-call-times-out, legal-review-answer.read.x.clavia-reads-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia never states a figure it didn't read or work out from read figures."
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
```

#### legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read · A cell whose row or column goes is left out of the reading
**If** a row or a column is removed while a reading still has its cells to read, **then the system shall** leave those cells out of the reading, take them off its total, write no answer for them, and go on with the rest.

```rule
id: legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read
ears: unwanted
uses: [legal-review-reading.l.rows, legal-review-reading.l.columns, legal-review-answer.f.value]
cases: [deleted-link]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.read.x.a-row-goes-mid-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

Group 2's answer to q.legal-review-reading-a-column-or-row-goes-while-read: a
reading never writes to something gone, and the rest goes on.

## 3. Examples

```example
id: legal-review-answer.read.x.clavia-reads-supplier-renewals
rules: [legal-review-answer.read.r.a-reading-writes-one-answer-per-cell, legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low, legal-review-answer.read.r.two-readings-are-both-kept, legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable, legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable, legal-review-answer.read.r.history-says-what-clavia-found, legal-review-answer.read.r.when-the-call-to-read-fails]
case: happy path
states: [legal-review-reading.s.running, legal-review-answer.s.not-yet-verified]
given:
  - Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA
  - Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew
when: the reading of the new column reads the three rows
then:
  - Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table
  - Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review
  - Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable
  - read back: Matt reloads the table; the three cells show the same, none is Verified, and the progress line reads 0 of 3 answers verified · 1 need review
proof: none
```

```example
id: legal-review-answer.read.x.the-orion-scan
rules: [legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable]
case: n/a: a file with no text
states: []
given:
  - Orion lease is a scanned PDF from which text recognition gets no text; the table has 4 columns
when: a reading reads Orion's row
then:
  - all 4 cells read Unreadable, with no answer; each History reads Clavia could not read the file
  - the row stays in the table, with No text could be read from this file. under its name for the owner, Edit and Legal Admins
  - read back: Grace uploads a better copy; after its reading the 4 cells hold answers, Not yet verified, and none reads Unreadable
proof: none
```

```example
id: legal-review-answer.read.x.a-call-times-out
rules: [legal-review-answer.read.r.when-the-call-to-read-fails]
case: call-fails
states: [legal-review-reading.s.running]
given:
  - a reading of 54 documents; Clavia's call for Ridge DPA's cell never answers
when: the reading goes on
then:
  - the cell is tried once more; if it fails again it holds no answer and shows as not read, and the chat's reading message offers to read the rest, as after a Stop
  - read back: Grace reloads the table; Ridge's cell shows no answer and no made-up value
proof: none
```

```example
id: legal-review-answer.read.x.a-row-goes-mid-reading
rules: [legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read]
case: deleted-link
states: [legal-review-reading.s.running]
given:
  - a reading of Notice period on 54 documents has read 20; Grace removes Ridge DPA, not yet read
when: the reading goes on
then:
  - Ridge DPA's cell is left out, the reading's total drops to 53, and the other 33 are read
  - read back: Matt reloads the table; Ridge DPA is gone and no answer was written for it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-answer.read~legal-review-answer.l.row | legal-review-answer.l.row | keep | the row gains this cell's answer and is otherwise unchanged | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell | decided | see legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |
| legal-review-answer.read~legal-review-answer.l.column | legal-review-answer.l.column | keep | the column gains this row's answer; its header shows the reading's progress (legal-review-reading.start.r.a-filling-column-shows-its-progress) | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell | decided | see legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5). The
reading's own states are on legal-review-reading.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.read.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-answer.read.k.copy | copy | n/a: an answer is never copied; a duplicated table reads its answers from the start (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.read.k.outside | outside | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |
| legal-review-answer.read.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-answer.read.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.cell-clavia-reads-whole-file-row |
| legal-review-answer.read.k.who-may | who-may | n/a: no person calls it; the reading that starts it checks who may start it (legal-review-reading.start), and the model sees only the row's own file |
| legal-review-answer.read.k.time | time | n/a: an answer is written when its cell is read; no timer or date changes it, and a date in it is read from the document (conv.review-reading.r.how-a-date-answer-is-written) |
| legal-review-answer.read.k.empty-input | empty-input | legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable |
| legal-review-answer.read.k.deleted-link | deleted-link | legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read |
| legal-review-answer.read.k.lands-where | lands-where | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |
| legal-review-answer.read.k.read-cap | read-cap | n/a: it reads one row's whole file, its column, the table's instructions and the mentioned answers of that row; no list of rows is read. A table holds at most 10,000 documents and 100 columns (legal-review-table.r.the-limits) |
| legal-review-answer.read.k.call-fails | call-fails | legal-review-answer.read.r.when-the-call-to-read-fails |
| legal-review-answer.read.k.unreadable | unreadable | legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.read.t.history-found-a-value | screen.review-side-panel.tab-history | found <value> in <clause> | History's line, under Clavia's quill, for a value read from the document; the clause is a link that opens the document there | legal-review-answer.read.r.history-says-what-clavia-found | n/a: no code yet |
| legal-review-answer.read.t.history-found-nothing | screen.review-side-panel.tab-history | found nothing in the document | History's line for a Not found answer: the document does not say | legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable | n/a: no code yet |
| legal-review-answer.read.t.history-marked-not-applicable | screen.review-side-panel.tab-history | marked it Not applicable | History's line for a Not applicable answer: the question does not apply to this document | legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable | n/a: no code yet |
| legal-review-answer.read.t.history-could-not-read | screen.review-side-panel.tab-history | could not read the file | History's line on every answer of a row whose file gave no text, even with text recognition | legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable | n/a: no code yet |
| legal-review-answer.read.t.history-marked-needs-review | screen.review-side-panel.tab-history | marked it Needs review | History's line when Clavia's confidence in the answer was low; the reasoning says why | legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-read-call-fails
blocks: [legal-review-answer.read.r.when-the-call-to-read-fails]
ask: While a reading runs, Clavia's call for one cell fails or never answers (the file is fine; the model or the network is not). What does the cell show, and what does the reading do?
options: [the cell is tried once more; if that fails too it holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest as after a Stop (recommended) | the cell reads Unreadable | the whole reading stops at that cell]
recommended: the cell is tried once more; if that fails too it holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest as after a Stop
default_if_no_answer: the cell is tried once more; if that fails too it holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest as after a Stop
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the cell is tried once more; if that fails too it holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest as after a Stop, carried into legal-review-answer.read.r.when-the-call-to-read-fails
```

The request settles only a file with no text (Unreadable) and a Stop; a failed call is neither, and Clavia never
makes up an answer for it.

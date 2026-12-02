---
id: book.answer-legal-review-answer-read
kind: generated
title: What happens when someone does this: Read a document and write its answer
status: generated
---

# What happens when: Read a document and write its answer

Action `legal-review-answer.read`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/read.md](../part-10-review-tables/legal-review-answer/read.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the could not read the file kind on Answer history events; the found <value> in <clause> (Clavia read a value; the clause opens the document there) kind on Answer history events; the found nothing in the document (Clavia found nothing: Not found) kind on Answer history events; the marked it Needs review (low confidence) kind on Answer history events; the marked it Not applicable kind on Answer history events; the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell; the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell; the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell; the Not run — Clavia has not read that document for that column, so the cell holds no answer and is not reviewed (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); whether a column condition can leave cells Not run is dec.2026-12-02.no-column-conditions-in-this-version kind on Statuses of a review-table cell; the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell; the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell; the action A reading of a review table starts, waits its turn, shows its progress and ends.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-answer.l.column → keep; legal-review-answer.l.row → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Every reading (legal-review-reading.start) starts this action once for each cell it reads that holds no reading
yet: a new column, new rows, a preview, a duplicated table, a better copy of an unreadable file. Clavia reads the
row's whole file for the column's question and writes the cell's one answer: the value as the column's answer
type holds it, or Not found or Not applicable, with its reasoning and citations, and the Needs review mark when its
confidence is low. Every answer starts Not yet verified; only a person verifies. A file with no text makes every
cell of its row Unreadable. How Clavia reads and words an answer is one conventions page, conv.review-reading;
this page says what is written. A cell that already holds an answer is read again by legal-review-answer.reread.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/read.md](../part-10-review-tables/legal-review-answer/read.md))

## 2. Rules it follows

#### legal-review-answer.read.r.a-reading-writes-one-answer-per-cell · A reading writes one answer for each cell it reads
**When** a reading reaches a cell of its row and column that holds no reading, **the system shall** write that cell's one answer, filed under the row and the column (legal-review-answer.f.row, legal-review-answer.f.column) and never under another: read as conv.review-reading says (conv.review-reading.r.cell-clavia-reads-whole-file-row, conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.every-reading-follows-the-tables-instructions), with its reasoning and citations (conv.review-reading.r.reasoning-few-sentences-document-says-clavia, conv.review-reading.r.citations-every-fact-ends-number-before), kept also as Clavia's reading (legal-review-answer.f.clavias-reading), and Not yet verified, with no one recorded as having verified or flagged it.
- Status: decided.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low · The Needs review mark when confidence is low
**When** Clavia writes an answer it is not sure of (conv.review-reading.r.clavia-marks-answer-needs-review-confidence names the cases), **the system shall** set legal-review-answer.f.needs-review on it, write no reason beside the mark (conv.review-reading.r.no-separate-reason-written-next-mark), and write the History line legal-review-answer.read.t.history-marked-needs-review.
- Status: decided.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.two-readings-are-both-kept · Two readings the document allows are both kept
**When** the document allows two answers to the question (conv.review-reading.r.needs-review-when-two-possible-answers), **the system shall** keep both, each with its clause and page, in legal-review-answer.f.two-answers, show the cell as <A> or <B>, and mark it Needs review, so a person picks one with Use (legal-review-answer.choose-an-answer).
- Status: decided.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable · An empty answer is Not found or Not applicable
**When** the document doesn't say, or the question doesn't apply to it, **the system shall** write no value and set legal-review-answer.f.empty-kind to not-found or not-applicable as conv.review-reading.r.not-found-document-doesnt-say-contract and conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt say, with reasoning that cites where Clavia looked (conv.review-reading.r.empty-answer-cites-clavia-looked), and write the History line legal-review-answer.read.t.history-found-nothing or legal-review-answer.read.t.history-marked-not-applicable.
- Status: decided.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable · A file with no text makes every cell of its row Unreadable
**If** the row's file gives no text Clavia can read, even with text recognition (conv.review-reading.r.scanned-pdfs-read-text-recognition-file), **then the system shall** set legal-review-answer.f.unreadable on every answer of the row, with no value and no reasoning, write the History line legal-review-answer.read.t.history-could-not-read, and never drop the row; when a better copy is uploaded (legal-review-row.upload-a-better-copy), its reading reads each of the row's cells as a new one and clears the mark.
- Status: decided.
- Example legal-review-answer.read.x.the-orion-scan: Given Orion lease is a scanned PDF from which text recognition gets no text; the table has 4 columns. When a reading reads Orion's row. Then all 4 cells read Unreadable, with no answer; each History reads Clavia could not read the file; the row stays in the table, with No text could be read from this file. under its name for the owner, Edit and Legal Admins; read back: Grace uploads a better copy; after its reading the 4 cells hold answers, Not yet verified, and none reads Unreadable.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.history-says-what-clavia-found · History says what Clavia found
**When** an answer is written by a reading, **the system shall** write History lines under Clavia's quill: legal-review-answer.read.t.history-found-a-value when it read a value, the empty and unreadable lines of the rules above, and legal-review-answer.read.t.history-marked-needs-review when it marked the answer; the list ends with Column added to the table (legal-review-answer.r.line-per-event-newest-first-grouped).
- Status: decided.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.when-the-call-to-read-fails · When Clavia cannot get an answer for a cell
**If** Clavia's call to read a cell fails or never answers (not a file with no text), **then the system shall** try the cell once more; if that fails too, the cell holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest, as after a Stop.
- Status: decided.
- Example legal-review-answer.read.x.a-call-times-out: Given a reading of 54 documents; Clavia's call for Ridge DPA's cell never answers. When the reading goes on. Then the cell is tried once more; if it fails again it holds no answer and shows as not read, and the chat's reading message offers to read the rest, as after a Stop; read back: Grace reloads the table; Ridge's cell shows no answer and no made-up value.
- Example legal-review-answer.read.x.clavia-reads-supplier-renewals: Given Grace adds a Notice period column (Number) to Supplier renewals, which has Pylon MSA, Brightline and Kestrel NDA; Pylon's clause 14.2 says 90 days; Brightline says 60 days in clause 9.1 and 90 days in Schedule 2; Kestrel NDA is fixed-term and does not renew. When the reading of the new column reads the three rows. Then Pylon's cell reads 90 days, Not yet verified, with reasoning citing [1] clause 14.2; History reads Clavia found 90 days in clause 14.2, then Column added to the table; Brightline's cell reads 60 days or 90 days with the Needs review mark; History reads Clavia marked it Needs review; Kestrel's cell reads Not applicable, with reasoning saying it doesn't renew by itself and citing the term clause; History reads Clavia marked it Not applicable; read back: Matt reloads the table; the three cells show the same, none is Verified, and the footer reads 0 of 3 answers verified · 1 need review.

#### legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read · A cell whose row or column goes is left out of the reading
**If** a row or a column is removed while a reading still has its cells to read, **then the system shall** leave those cells out of the reading, take them off its total, write no answer for them, and go on with the rest.
- Status: decided.
- Example legal-review-answer.read.x.a-row-goes-mid-reading: Given a reading of Notice period on 54 documents has read 20; Grace removes Ridge DPA, not yet read. When the reading goes on. Then Ridge DPA's cell is left out, the reading's total drops to 53, and the other 33 are read; read back: Matt reloads the table; Ridge DPA is gone and no answer was written for it.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.column** (legal-review-answer → legal-review-column): **keep**. The column gains this row's answer; its header shows the reading's progress (legal-review-reading.start.r.a-filling-column-shows-its-progress).
  - Rule [legal-review-answer.read.r.a-reading-writes-one-answer-per-cell](../part-10-review-tables/legal-review-answer/read.md) · A reading writes one answer for each cell it reads (its words are above).
  - Rule [legal-review-reading.start.r.a-filling-column-shows-its-progress](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** a reading fills in a column, **the system shall** show in that column's header how many of its documents are read, such as 12 of 54, until the column is filled in.
- **legal-review-answer.l.row** (legal-review-answer → legal-review-row): **keep**. The row gains this cell's answer and is otherwise unchanged.
  - Rule [legal-review-answer.read.r.a-reading-writes-one-answer-per-cell](../part-10-review-tables/legal-review-answer/read.md) · A reading writes one answer for each cell it reads (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- could not read the file (kind.legal-review-answer-event.could-not-read): the could not read the file kind on Answer history events. Home: [kind.legal-review-answer-event.could-not-read](../part-10-review-tables/kinds-legal-review-answer-event.md).
- found <value> in <clause> (Clavia read a value; the clause opens the document there) (kind.legal-review-answer-event.found-a-value): the found <value> in <clause> (Clavia read a value; the clause opens the document there) kind on Answer history events. Home: [kind.legal-review-answer-event.found-a-value](../part-10-review-tables/kinds-legal-review-answer-event.md).
- found nothing in the document (Clavia found nothing: Not found) (kind.legal-review-answer-event.found-nothing): the found nothing in the document (Clavia found nothing: Not found) kind on Answer history events. Home: [kind.legal-review-answer-event.found-nothing](../part-10-review-tables/kinds-legal-review-answer-event.md).
- marked it Needs review (low confidence) (kind.legal-review-answer-event.marked-needs-review): the marked it Needs review (low confidence) kind on Answer history events. Home: [kind.legal-review-answer-event.marked-needs-review](../part-10-review-tables/kinds-legal-review-answer-event.md).
- marked it Not applicable (kind.legal-review-answer-event.marked-not-applicable): the marked it Not applicable kind on Answer history events. Home: [kind.legal-review-answer-event.marked-not-applicable](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) (kind.legal-review-cell-status.needs-review): the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.needs-review](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-cell-status.not-applicable): the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-applicable](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-cell-status.not-found): the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-found](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not run — Clavia has not read that document for that column, so the cell holds no answer and is not reviewed (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); whether a column condition can leave cells Not run is dec.2026-12-02.no-column-conditions-in-this-version (kind.legal-review-cell-status.not-run): the Not run — Clavia has not read that document for that column, so the cell holds no answer and is not reviewed (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); whether a column condition can leave cells Not run is dec.2026-12-02.no-column-conditions-in-this-version kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-run](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not yet verified — Clavia read it and no one has checked it (kind.legal-review-cell-status.not-yet-verified): the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-yet-verified](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed (kind.legal-review-cell-status.unreadable): the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.unreadable](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- found <value> in <clause> (Clavia read a value; the clause opens the document there) (kind.legal-review-answer-event.found-a-value). Triggers that listen: none.
- found nothing in the document (Clavia found nothing: Not found) (kind.legal-review-answer-event.found-nothing). Triggers that listen: none.
- marked it Not applicable (kind.legal-review-answer-event.marked-not-applicable). Triggers that listen: none.
- could not read the file (kind.legal-review-answer-event.could-not-read). Triggers that listen: none.
- marked it Needs review (low confidence) (kind.legal-review-answer-event.marked-needs-review). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type found <value> in <clause> (Clavia read a value; the clause opens the document there) (kind.legal-review-answer-event.found-a-value); see [kind.legal-review-answer-event.found-a-value](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type found nothing in the document (Clavia found nothing: Not found) (kind.legal-review-answer-event.found-nothing); see [kind.legal-review-answer-event.found-nothing](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type marked it Not applicable (kind.legal-review-answer-event.marked-not-applicable); see [kind.legal-review-answer-event.marked-not-applicable](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type could not read the file (kind.legal-review-answer-event.could-not-read); see [kind.legal-review-answer-event.could-not-read](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type marked it Needs review (low confidence) (kind.legal-review-answer-event.marked-needs-review); see [kind.legal-review-answer-event.marked-needs-review](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **call-fails**: [legal-review-answer.read.r.when-the-call-to-read-fails](../part-10-review-tables/legal-review-answer/read.md) · When Clavia cannot get an answer for a cell (decided).
- **copy**: n/a, an answer is never copied; a duplicated table reads its answers from the start (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read](../part-10-review-tables/legal-review-answer/read.md) · A cell whose row or column goes is left out of the reading (decided).
- **empty-input**: [legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable](../part-10-review-tables/legal-review-answer/read.md) · An empty answer is Not found or Not applicable (decided).
- **lands-where**: [legal-review-answer.read.r.a-reading-writes-one-answer-per-cell](../part-10-review-tables/legal-review-answer/read.md) · A reading writes one answer for each cell it reads (decided).
- **outside**: [legal-review-answer.read.r.a-reading-writes-one-answer-per-cell](../part-10-review-tables/legal-review-answer/read.md) · A reading writes one answer for each cell it reads (decided).
- **outside-must-not-hold**: [conv.review-reading.r.cell-clavia-reads-whole-file-row](../conventions/review-reading.md) · Each cell is read from the whole file of its row (decided).
- **outside-value**: [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).
- **read-cap**: n/a, it reads one row's whole file, its column, the table's instructions and the mentioned answers of that row; no list of rows is read. A table holds at most 10,000 documents and 100 columns (legal-review-table.r.the-limits).
- **same-time**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **time**: n/a, an answer is written when its cell is read; no timer or date changes it, and a date in it is read from the document (conv.review-reading.r.how-a-date-answer-is-written).
- **unreadable**: [legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable](../part-10-review-tables/legal-review-answer/read.md) · A file with no text makes every cell of its row Unreadable (decided).
- **who-may**: n/a, no person calls it; the reading that starts it checks who may start it (legal-review-reading.start), and the model sees only the row's own file.

## 8. Where the screen says something else

- screen.review-side-panel.tab-history shows: found <value> in <clause>. What really happens: History's line, under Clavia's quill, for a value read from the document; the clause is a link that opens the document there (rule [legal-review-answer.read.r.history-says-what-clavia-found](../part-10-review-tables/legal-review-answer/read.md)).
- screen.review-side-panel.tab-history shows: found nothing in the document. What really happens: History's line for a Not found answer: the document does not say (rule [legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable](../part-10-review-tables/legal-review-answer/read.md)).
- screen.review-side-panel.tab-history shows: marked it Not applicable. What really happens: History's line for a Not applicable answer: the question does not apply to this document (rule [legal-review-answer.read.r.an-empty-answer-is-not-found-or-not-applicable](../part-10-review-tables/legal-review-answer/read.md)).
- screen.review-side-panel.tab-history shows: could not read the file. What really happens: History's line on every answer of a row whose file gave no text, even with text recognition (rule [legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable](../part-10-review-tables/legal-review-answer/read.md)).
- screen.review-side-panel.tab-history shows: marked it Needs review. What really happens: History's line when Clavia's confidence in the answer was low; the reasoning says why (rule [legal-review-answer.read.r.the-needs-review-mark-when-confidence-is-low](../part-10-review-tables/legal-review-answer/read.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.a-filling-column-shows-its-progress](../part-10-review-tables/legal-review-reading/start.md) · A column being filled in shows its count in its header (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [conv.review-reading.r.cell-clavia-reads-whole-file-row](../conventions/review-reading.md) · Each cell is read from the whole file of its row (decided).
- [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).
- [legal-review-table.r.the-limits](../part-10-review-tables/legal-review-table/00-about.md) · The limits of a table (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [conv.review-reading.r.how-a-date-answer-is-written](../conventions/review-reading.md) · A Date answer (decided).

## 10. Open questions on the way

- [q.legal-review-answer-read-call-fails](../part-10-review-tables/legal-review-answer/read.md) (two-way door, answered): While a reading runs, Clavia's call for one cell fails or never answers (the file is fine; the model or the network is not). What does the cell show, and what does the reading do? If no answer: the cell is tried once more; if that fails too it holds no answer and counts as not read, the reading goes on, and its message at the end offers to read the rest as after a Stop.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

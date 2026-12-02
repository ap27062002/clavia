---
id: conv.review-reading
kind: conventions
title: How Clavia reads one answer of a review table, in every reading
status: draft
old_ids: [conv.review-reading.r.reasoning-says-what-where-and-how -> conv.review-reading.r.reasoning-few-sentences-document-says-clavia]
---

# How Clavia reads one answer of a review table, in every reading

## 1. What it covers
Every reading of a review table writes its cells the same way, whatever started it: a new column, new rows,
a preview, a run, a re-run, an update of changed files, a better copy, a duplicate or the rest of a stopped
reading. The reading is legal-review-reading.start; a cell with no answer yet is written by
legal-review-answer.read, one that has an answer by legal-review-answer.reread. These rules say what Clavia reads for one cell, how it
words the answer for each answer type, what its reasoning and citations hold, when it marks the answer Needs
review, when the answer is Not found or Not applicable, what it does with an amendment in the table, how it
works out an answer from other columns, and what it never makes up. They are section B8 of Hitansh Chandra's
request of 30 Nov 2026 for the PM team, with section A17.3, and are written here in full, list by list.

Every rule is `decided` under dec.2026-10-27.pm-is-the-reference, quoting the request; nothing here is built.
What happens to an answer that already exists when it reads differently (kept, updated, or waiting for Accept
or Reject) is the re-run's, on legal-review-answer.reread; how a person reviews an answer is the answer's own
pages. Clavia's exact words for a reading sit in the examples of section 3, since this page has no text rows;
the cell, the card and the chat pages that show such words name the rule here in their own text rows.

## 2. Rules

### What Clavia reads for one cell

#### conv.review-reading.r.cell-clavia-reads-whole-file-row · Each cell is read from the whole file of its row
**When** a reading reads a cell, **the system shall** have Clavia read the whole file of that cell's row: its body, its schedules, its annexes and anything else in the file, never only its first pages or the part a search found.

```rule
id: conv.review-reading.r.cell-clavia-reads-whole-file-row
ears: event
uses: [legal-review-row.f.file, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "For each cell, Clavia reads **the whole file** of that row: the body, schedules, annexes, and anything else in it."
```

#### conv.review-reading.r.reads-only-that-file · A cell is answered from its own row's file alone
**The system shall** answer each cell from its own row's file alone, never from another document of the table, another chat, what Clavia knows of contracts in general, or anything outside the company's own documents; and the model reading it is given only what the person whose act started the reading may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).

```rule
id: conv.review-reading.r.reads-only-that-file
ears: ubiquitous
uses: [legal-review-row.f.file, legal-review-reading.f.started-by, legal-review-table.c.may-open-the-document]
cases: [outside]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa, conv.review-reading.x.amendment-no-2-is-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "It reads **only that file** (one row per file, A2.2)."
  - pm:request-2026-11-30-review-tables.md "Nothing is answered from memory, from other chats, or from general knowledge about contracts."
```

Another document of the table is still named in the reasoning when it looks like an amendment to this one
(conv.review-reading.r.row-per-file-another-document-same), but its words never go into this answer.

#### conv.review-reading.r.follows-column-prompt-answer-type-options · Clavia follows the column, the instructions and the mentioned answers
**When** a reading reads a cell, **the system shall** have Clavia follow the column's prompt, its answer type and its options, the table's instructions, and, when the prompt mentions other columns, the answers of those columns on the same row.

```rule
id: conv.review-reading.r.follows-column-prompt-answer-type-options
ears: event
uses: [legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.mentions, legal-review-table.f.instructions]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa, conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "It follows the column's prompt, its answer type and options, the table's instructions (B9.2), and, when the prompt mentions columns, their answers on that row (A15.7)."
```

#### conv.review-reading.r.every-reading-follows-the-tables-instructions · Every reading follows the table's instructions, and Thoughts say so
**While** a table has instructions, **the system shall** make every reading of it that starts afterwards follow each of them in the answers it writes, and end that reading's Thoughts with Following N table instructions., N being how many it followed.

```rule
id: conv.review-reading.r.every-reading-follows-the-tables-instructions
ears: state
uses: [legal-review-table.f.instructions, legal-review-instruction.f.rule, chat-turn.f.steps]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-12-month-cap-is-standard]
sources:
  - pm:request-2026-11-30-review-tables.md "Every reading step after that ends its Thoughts with "
  - pm:request-2026-11-30-review-tables.md "and the answers do follow them. (Fixes the prototype, where saved instructions changed nothing.)"
```

An instruction saved while a reading runs applies from the next reading on: the request has instructions
apply to columns added or re-run afterwards (legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards).
The Thoughts step is kind.review-thoughts-step.following-n-instructions.

#### conv.review-reading.r.scanned-pdfs-read-text-recognition-file · A scan is read with text recognition; a file with no text is Unreadable
**When** a reading reaches a scanned PDF, **the system shall** read it with text recognition (actor.ocr); and **if** the file still gives no text, **then the system shall** make every cell of its row Unreadable, with no answer, instead of answering from nothing.

```rule
id: conv.review-reading.r.scanned-pdfs-read-text-recognition-file
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.unreadable, legal-review-answer.f.unreadable]
cases: [outside]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-scan-with-no-text]
sources:
  - pm:request-2026-11-30-review-tables.md "Scanned PDFs are read with text recognition. A file with no text gives Unreadable cells (A13.7)."
```

What the row then shows, and Upload a better copy, are the row's (legal-review-row.r.an-unreadable-row-says-so-under-its-name,
legal-review-row.upload-a-better-copy).

### How the answer is written, by answer type

These are the six rows of the request's table "How Clavia writes it", one rule each; the two pick lists share
one row there and one rule here.

#### conv.review-reading.r.how-a-free-text-answer-is-written · A Free text answer
**When** Clavia writes the answer of a Free text column, **the system shall** write one or two plain sentences that answer the prompt, with the key figure first.

```rule
id: conv.review-reading.r.how-a-free-text-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-11-30-review-tables.md "B8.2 The answer: Free text · One or two plain sentences that answer the prompt, with the key figure first"
```

#### conv.review-reading.r.how-a-date-answer-is-written · A Date answer
**When** Clavia writes the answer of a Date column, **the system shall** write one date, as 30 Jun 2027; and when the document gives a rule instead of a date, write the date the rule works out to, with the rule itself in the reasoning.

```rule
id: conv.review-reading.r.how-a-date-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type, conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "When the document gives a rule, the date it works out to, with the rule in the reasoning"
  - pm:request-2026-11-30-review-tables.md "B8.2 The answer: Date · One date, "
  - pm:request-2026-11-30-review-tables.md "30 Jun 2027"
```

How a date is shown everywhere is legal-review-answer.r.dates-in-answers-read-d-mon-yyyy.

#### conv.review-reading.r.how-a-number-answer-is-written · A Number answer
**When** Clavia writes the answer of a Number column, **the system shall** write the number with its unit as the document puts it, such as 90 days or 3 years.

```rule
id: conv.review-reading.r.how-a-number-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-11-30-review-tables.md "B8.2 The answer: Number · The number and its unit as the document puts it"
  - pm:request-2026-11-30-review-tables.md "90 days"
  - pm:request-2026-11-30-review-tables.md "3 years"
```

#### conv.review-reading.r.how-a-currency-answer-is-written · A Currency answer
**When** Clavia writes the answer of a Currency column, **the system shall** write the amount with its currency, such as USD 627,000; and when the document gives no figure, write the rule in words, such as 12 months of fees.

```rule
id: conv.review-reading.r.how-a-currency-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-11-30-review-tables.md "a rule in words when the document gives no figure ("
  - pm:request-2026-11-30-review-tables.md "B8.2 The answer: Currency · The amount with its currency"
  - pm:request-2026-11-30-review-tables.md "USD 627,000"
  - pm:request-2026-11-30-review-tables.md "12 months of fees"
```

#### conv.review-reading.r.how-a-pick-list-answer-is-written · A Single select or Multi-select answer
**When** Clavia writes the answer of a Single select or Multi-select column, **the system shall** pick exactly one option for a Single select, or every option that applies for a Multi-select, and never a value outside the column's options; and **if** no option fits, **then the system shall** write the answer as Not applicable, with the reasoning saying why.

```rule
id: conv.review-reading.r.how-a-pick-list-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-answer.f.value, legal-review-answer.f.empty-kind]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-11-30-review-tables.md "Exactly one option (one), or every option that applies (many); never a value outside the options. When none fits: Not applicable, with why"
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
```

#### conv.review-reading.r.how-a-yes-no-answer-is-written · A Yes / No answer
**When** Clavia writes the answer of a Yes / No column, **the system shall** write Yes or No, and never another value; a document that does not say is Not found, and one the question does not fit is Not applicable, as for every type.

```rule
id: conv.review-reading.r.how-a-yes-no-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier"
  - pm:request-2026-12-02-review-tables-new-design.md "It shows as a Yes or No chip, is edited by picking, is filtered with Is / Is not, sorts Yes before No with empty answers last, and can still be Not found or Not applicable."
```

#### conv.review-reading.r.how-a-clause-text-answer-is-written · (removed) A Clause text answer
Removed on 2026-12-02 by dec.2026-12-02.seven-answer-types-with-yes-no: Clause text is no longer an answer type.

```rule
id: conv.review-reading.r.how-a-clause-text-answer-is-written
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: []
status: removed
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: []
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Clause text goes."
```

### Reasoning and citations

#### conv.review-reading.r.reasoning-few-sentences-document-says-clavia · The reasoning says what the document says, where, and how Clavia got to the answer
**When** Clavia writes an answer, **the system shall** write with it a reasoning of a few sentences: what the document says, where it says it, and how Clavia got from those words to the answer.

```rule
id: conv.review-reading.r.reasoning-few-sentences-document-says-clavia
ears: event
uses: [legal-review-answer.f.reasoning]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "**Reasoning:** a few sentences on what the document says, where, and how Clavia got from it to the answer: "
```

The reasoning is shown on the card under the answer (legal-review-answer.r.the-reasoning-on-the-card) and stays as
Clavia wrote it after a person's edit (legal-review-answer.edit.r.the-reasoning-stays-after-an-edit).

#### conv.review-reading.r.says-checked-checked-schedules-amendments-file · The reasoning says what Clavia checked and what it isn't sure of
**When** Clavia writes the reasoning, **the system shall** have it say what else Clavia checked in the file (the schedules, the amendments) and what it found there, and what Clavia isn't sure of, such as another cap in a schedule that may apply.

```rule
id: conv.review-reading.r.says-checked-checked-schedules-amendments-file
ears: event
uses: [legal-review-answer.f.reasoning]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa, conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "It says what it checked ("
  - pm:request-2026-11-30-review-tables.md ") and what it isn't sure of ("
```

#### conv.review-reading.r.citations-every-fact-ends-number-before · Every fact ends with a citation number
**When** Clavia writes the reasoning, **the system shall** end every fact in it with a citation number before the full stop, never at the start of a line, and keep with each number the clause, its heading, the page and the exact quote it stands for.

```rule
id: conv.review-reading.r.citations-every-fact-ends-number-before
ears: event
uses: [legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "**Citations:** every fact ends with a number before the full stop, never at the start of a line. Each number keeps the clause, its heading, the page, and the exact quote."
```

What a hover and a click on a number do are the card's (legal-review-answer.r.hovering-a-number-previews-the-clause,
legal-review-answer.r.clicking-a-number-opens-the-document-at-the-clause).

#### conv.review-reading.r.empty-answer-cites-clavia-looked · An empty answer cites the places Clavia looked
**When** Clavia writes an empty answer, Not found or Not applicable, **the system shall** still write its reasoning with citation numbers to each place in the file it looked, so the document can be opened there.

```rule
id: conv.review-reading.r.empty-answer-cites-clavia-looked
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal]
sources:
  - pm:request-2026-11-30-review-tables.md "An empty answer cites where Clavia looked (A18.3)."
```

How the card shows it is legal-review-answer.r.an-empty-answer-cites-where-clavia-looked.

### Needs review

#### conv.review-reading.r.clavia-marks-answer-needs-review-confidence · Clavia marks an answer Needs review when its confidence is low
**When** Clavia writes an answer whose confidence is low, **the system shall** set the answer's Needs review mark and leave it Not yet verified; the cases are the six rules below, each its own.

```rule
id: conv.review-reading.r.clavia-marks-answer-needs-review-confidence
ears: event
uses: [legal-review-answer.f.needs-review, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3, conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia marks an answer **Needs review** when its confidence is low: for example, two possible answers, unclear or conflicting wording, the answer found only in a schedule or in what looks like an amendment, a scan that is hard to read, or a mentioned column's answer changed (15.7)."
  - pm:request-2026-11-30-review-tables.md "E1 Needs review only when Clavia's confidence is low"
```

Needs review is a mark, never a fourth state (legal-review-answer.r.needs-review-is-not-a-fourth-state). The
decisions log's E1 names an amendment elsewhere as a case too: that is
conv.review-reading.r.needs-review-when-only-in-a-schedule-side-letter-or-amendment.

#### conv.review-reading.r.needs-review-when-confidence-is-low · Confidence is held only as the mark, never as a number
**The system shall** keep Clavia's confidence in an answer only as the Needs review mark, on or off: no number or percentage of it is stored with the answer, or given to the cell, the card, the chat or an export.

```rule
id: conv.review-reading.r.needs-review-when-confidence-is-low
ears: ubiquitous
uses: [legal-review-answer.f.needs-review]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia marks an answer Needs review when its confidence is low. It never shows a number. Typical cases:"
  - pm:request-2026-11-30-review-tables.md "Never a percentage."
```

What the screens never show is legal-review-answer.r.confidence-is-never-shown-as-a-number; this rule is what
a reading keeps.

#### conv.review-reading.r.needs-review-when-two-possible-answers · Needs review: two possible answers
**When** the document allows two answers to a cell, **the system shall** write both, each with its clause and page, and mark the answer Needs review.

```rule
id: conv.review-reading.r.needs-review-when-two-possible-answers
ears: event
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "- two possible answers (both shown, A18.2);"
```

Choosing one of the two is legal-review-answer.choose-an-answer.

#### conv.review-reading.r.needs-review-when-unclear-or-conflicting-wording · Needs review: unclear or conflicting wording
**When** the words an answer rests on are unclear, or two parts of the file say different things on it, **the system shall** mark the answer Needs review.

```rule
id: conv.review-reading.r.needs-review-when-unclear-or-conflicting-wording
ears: event
uses: [legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "- unclear or conflicting wording;"
```

#### conv.review-reading.r.needs-review-when-only-in-a-schedule-side-letter-or-amendment · Needs review: found only in a schedule, a side letter or what looks like an amendment
**When** Clavia finds an answer only in a schedule or a side letter of the file, or only in a document of the table that looks like an amendment to this one, **the system shall** mark the answer Needs review.

```rule
id: conv.review-reading.r.needs-review-when-only-in-a-schedule-side-letter-or-amendment
ears: event
uses: [legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3, conv.review-reading.x.amendment-no-2-is-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- the answer found only in a schedule, a side letter, or a document in the table that looks like an amendment to this one (B8.6);"
```

#### conv.review-reading.r.needs-review-when-a-hard-scan · Needs review: a scan that is hard to read
**When** the answer comes from a scanned page that text recognition read with difficulty, **the system shall** mark the answer Needs review.

```rule
id: conv.review-reading.r.needs-review-when-a-hard-scan
ears: event
uses: [legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-scan-with-no-text]
sources:
  - pm:request-2026-11-30-review-tables.md "- a scan that is hard to read;"
```

#### conv.review-reading.r.needs-review-when-a-mentioned-answer-changed · Needs review: a mentioned column's answer changed
**When** an answer that a column's prompt mentions changes on a row, by an edit, a re-run or a restore, **the system shall** count that row's answer in the mentioning column as one Clavia's confidence is low on, and so mark it Needs review unless it is verified, through legal-review-answer.mark-a-mentioning-answer.

```rule
id: conv.review-reading.r.needs-review-when-a-mentioned-answer-changed
ears: event
uses: [legal-review-column.f.mentions, legal-review-answer.f.needs-review, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "- a mentioned column's answer changed (A15.7);"
  - pm:request-2026-11-30-review-tables.md "When a mentioned answer changes (edited, re-run, restored), that row's answer in the mentioning column is marked **Needs review** if it is not verified. **A verified answer stays verified.**"
```

The mentioning answer is not read again by itself: the mark asks a person to look, and a re-run reads it again.

#### conv.review-reading.r.needs-review-when-nothing-found-where-expected · Needs review: nothing found where the column expects an answer
**When** Clavia finds nothing for a cell where the column expects an answer, such as no Notice period in a contract that renews, **the system shall** write the answer Not found and mark it Needs review.

```rule
id: conv.review-reading.r.needs-review-when-nothing-found-where-expected
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal]
sources:
  - pm:request-2026-11-30-review-tables.md "- nothing found where the column expects an answer (a Notice period on a contract that renews)."
```

#### conv.review-reading.r.the-reasoning-says-which · The reasoning names which case made it Needs review
**When** Clavia marks an answer Needs review, **the system shall** have the answer's reasoning name which of the cases above applies (the two readings, the unclear words, the schedule, side letter or amendment, the hard scan, the changed column, the missing answer).

```rule
id: conv.review-reading.r.the-reasoning-says-which
ears: event
uses: [legal-review-answer.f.needs-review, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "The reasoning says which; no separate reason line is shown (A17.3)."
```

#### conv.review-reading.r.no-separate-reason-written-next-mark · No reason is written next to the mark
**The system shall** write no reason of its own beside the Needs review mark, in the cell, the card, the document view or review mode: the reasoning already says what Clavia found and what it isn't sure of.

```rule
id: conv.review-reading.r.no-separate-reason-written-next-mark
ears: ubiquitous
uses: [legal-review-answer.f.needs-review, legal-review-answer.f.reasoning]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.a-second-cap-in-schedule-3]
sources:
  - pm:request-2026-11-30-review-tables.md "No separate reason is written next to the mark: Clavia's reasoning (18.3) already says what it found and what it isn't sure of."
```

### Not found and Not applicable

#### conv.review-reading.r.not-found-document-doesnt-say-contract · Not found: the document doesn't say
**When** the file doesn't say what the column asks, **the system shall** write the answer as Not found, with a reasoning such as This contract has no clause on <topic>. or There are no fees in this contract., saying where Clavia looked.

```rule
id: conv.review-reading.r.not-found-document-doesnt-say-contract
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal]
sources:
  - pm:request-2026-11-30-review-tables.md "**Not found** — the document doesn't say: "
  - pm:request-2026-11-30-review-tables.md "This contract has no clause on <topic>."
  - pm:request-2026-11-30-review-tables.md "There are no fees in this contract."
```

#### conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt · Not applicable: the question doesn't apply
**When** the column's question doesn't apply to the document, such as a Notice period on a fixed-term contract, **the system shall** write the answer as Not applicable, never as Not found, with a reasoning such as It doesn’t renew by itself, so there is no notice to give.

```rule
id: conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal]
sources:
  - pm:request-2026-11-30-review-tables.md "**Not applicable** — the question doesn't apply: "
  - pm:request-2026-11-30-review-tables.md "It doesn’t renew by itself, so there is no notice to give."
```

The prototype called these Not in contract; the request fixes that, and no answer is ever written so.

#### conv.review-reading.r.answer-like-none-doesnt-renew-written · An answer like None (doesn’t renew) is Not applicable
**If** the answer Clavia would write is a none of a kind, such as None (doesn’t renew), **then the system shall** write it as Not applicable, not as a Free text answer or a pick-list option.

```rule
id: conv.review-reading.r.answer-like-none-doesnt-renew-written
ears: unwanted
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.value]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal, conv.review-reading.x.one-answer-of-each-type]
sources:
  - pm:request-2026-11-30-review-tables.md "An answer like "
  - pm:request-2026-11-30-review-tables.md " is written as Not applicable, not as a free-text answer."
```

### Amendments and related documents

#### conv.review-reading.r.row-per-file-another-document-same · Another document in the table that looks like an amendment is named, and the answer is marked
**When** another document in the same table looks like an amendment, an order form or a side letter to the row's file (the same counterparty, it refers to this one, a later date), **the system shall** have Clavia say so in the reasoning, naming that document, and mark the answer Needs review, without reading the other file into this answer.

```rule
id: conv.review-reading.r.row-per-file-another-document-same
ears: event
uses: [legal-review-row.f.name, legal-review-answer.f.reasoning, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.amendment-no-2-is-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "One row per file. When another document **in the same table** looks like an amendment, order form or side letter to this one (same counterparty, refers to it, later date), Clavia says so in the reasoning ("
  - pm:request-2026-11-30-review-tables.md ") and marks the answer **Needs review**. It doesn't read the other file into this answer."
```

Which document in the table looks like an amendment is Clavia's judgement from those three signs; a document
outside the table is never looked for.

#### conv.review-reading.r.an-amendment-in-the-table-is-said-and-marked · An agreement and its amendment stay two rows, each read alone
**The system shall** keep an agreement and a document that amends it as two rows, each read from its own file, and never group them into one row or read them together; grouping is planned for later (feat.review-table-documents.scope.grouping-amendments).

```rule
id: conv.review-reading.r.an-amendment-in-the-table-is-said-and-marked
ears: ubiquitous
uses: [legal-review-row.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.amendment-no-2-is-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "C8 One row per file. An amendment-looking document elsewhere in the table → said in the reasoning, answer marked Needs review. Grouping later."
```

### Worked-out answers and @mentions

#### conv.review-reading.r.worked-answer-asked-prompt-mentions-depends · A worked-out answer uses the mentioned answers of the row, checked against the document
**When** a column's prompt asks for a worked-out answer and mentions other columns, **the system shall** have Clavia take the mentioned answers from the same row, check them against the document, work the answer out, and show the working in the reasoning.

```rule
id: conv.review-reading.r.worked-answer-asked-prompt-mentions-depends
ears: event
uses: [legal-review-column.f.prompt, legal-review-column.f.mentions, legal-review-answer.f.value, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "A worked-out answer is asked for in the prompt, with @mentions when it depends on other columns: "
  - pm:request-2026-11-30-review-tables.md " Clavia uses the mentioned answers from that row, checks them against the document, and works it out. The reasoning shows the working: "
```

The mentioned columns are read first (legal-review-reading.f.columns).

#### conv.review-reading.r.a-worked-out-answer-is-asked-for-in-the-prompt · A worked-out answer is read, never calculated
**The system shall** have no calculated column type: a worked-out value is a column whose prompt asks for it, written by a reading with its reasoning and citations like any answer, and never worked out again by itself when an answer it uses changes.

```rule
id: conv.review-reading.r.a-worked-out-answer-is-asked-for-in-the-prompt
ears: ubiquitous
uses: [legal-review-column.f.answer-type, legal-review-column.f.prompt, legal-review-answer.f.needs-review]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "D6 No calculated type; worked-out things (notice deadline) asked for in the prompt and read like any answer, reviewed like any answer."
```

When an answer it uses changes, the worked-out answer is marked Needs review
(conv.review-reading.r.needs-review-when-a-mentioned-answer-changed) and is read again only by a re-run.

#### conv.review-reading.r.month-arithmetic-keeps-month-end-jan · Month arithmetic keeps to the month's end
**When** Clavia works out a date by adding or taking away months, **the system shall** keep to the month's end, so 31 Jan less 2 months is 30 Nov.

```rule
id: conv.review-reading.r.month-arithmetic-keeps-month-end-jan
ears: event
uses: [legal-review-answer.f.value]
cases: [time]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "Month arithmetic keeps to the month's end (31 Jan less 2 months is 30 Nov)."
```

#### conv.review-reading.r.mentioned-answer-empty-answer-not-applicable · When a mentioned answer is empty, so is the worked-out one
**If** a mentioned answer on the row is empty (Not found or Not applicable), **then the system shall** write the worked-out answer as Not applicable or Not found too, with the reasoning saying why, such as There is no notice period, so there is no notice deadline.

```rule
id: conv.review-reading.r.mentioned-answer-empty-answer-not-applicable
ears: unwanted
uses: [legal-review-column.f.mentions, legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning]
cases: [empty-input]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal, conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "When a mentioned answer is empty: the answer is Not applicable or Not found, with why ("
  - pm:request-2026-11-30-review-tables.md "There is no notice period, so there is no notice deadline."
```

#### conv.review-reading.r.reviewed-like-other-answer-nothing-verified · Every answer a reading writes waits for a person
**The system shall** write every new answer of a reading, a worked-out one included, as Not yet verified, to be reviewed like any other answer; no reading verifies anything by itself. A re-run that reads an answer the cell already holds writes its state as legal-review-answer.reread says: the same answer keeps its state (legal-review-answer.reread.r.the-same-answer-keeps-its-state), and a different one to a verified or hand-edited answer waits while the old one stays (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).

```rule
id: conv.review-reading.r.reviewed-like-other-answer-nothing-verified
ears: ubiquitous
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.notice-deadline-is-worked-out]
sources:
  - pm:request-2026-11-30-review-tables.md "It is reviewed like any other answer; nothing is verified by itself."
```

A verified or hand-edited answer that a re-run reads differently is not overwritten: it waits for Accept or
Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).

### Never making things up

#### conv.review-reading.r.no-answer-without-citation-document-doesnt · No answer without a citation; a gap is Not found
**If** Clavia has no place in the file to cite for an answer, **then the system shall** write no value: the answer is Not found, and Clavia never fills the gap from what such contracts usually say.

```rule
id: conv.review-reading.r.no-answer-without-citation-document-doesnt
ears: unwanted
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.citations]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.no-fees-and-no-renewal, conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "No answer without a citation. When the document doesn't say, the answer is Not found; Clavia never fills a gap from what such contracts usually say."
```

#### conv.review-reading.r.clavia-never-states-figure-didnt-read · Clavia never states a figure it didn't read or work out
**If** a figure is neither read in the file nor worked out from figures read in it, **then the system shall** keep it out of the answer and the reasoning.

```rule
id: conv.review-reading.r.clavia-never-states-figure-didnt-read
ears: unwanted
uses: [legal-review-answer.f.value, legal-review-answer.f.reasoning]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-reading.x.one-answer-of-each-type, conv.review-reading.x.renewal-date-of-the-pylon-msa]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia never states a figure it didn't read or work out from read figures."
```

## 3. Examples

```example
id: conv.review-reading.x.renewal-date-of-the-pylon-msa
rules: [conv.review-reading.r.cell-clavia-reads-whole-file-row, conv.review-reading.r.reads-only-that-file, conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.how-a-date-answer-is-written, conv.review-reading.r.reasoning-few-sentences-document-says-clavia, conv.review-reading.r.says-checked-checked-schedules-amendments-file, conv.review-reading.r.citations-every-fact-ends-number-before, conv.review-reading.r.clavia-marks-answer-needs-review-confidence, conv.review-reading.r.no-answer-without-citation-document-doesnt, conv.review-reading.r.clavia-never-states-figure-didnt-read]
case: happy path
states: [legal-review-reading.s.running]
given:
  - Supplier renewals has a row for the Pylon MSA, a 30-page PDF with Schedules 1 to 4, and a Date column Renewal date with the prompt When does the current term end?
  - clause 14.1 says the term is 24 months from the start date of 1 Mar 2025, and clause 14.2 renews it for 12 months unless 90 days' notice is given
  - another row of the table is the Kestrel MSA, which gives 1 Jan 2027
when: a reading reads Pylon's Renewal date
then:
  - the answer is 1 Mar 2027, Not yet verified, with no Needs review mark, because the term and the date are clear
  - the reasoning reads The current term ends on 1 Mar 2027, counting 24 months from the start date in clause 14.1.[1] Clause 14.2 renews it for further periods of 12 months unless either party gives at least 90 days’ written notice before then.[2] Counting back 90 days from 1 Mar 2027 gives 1 Dec 2026. I also checked the schedules and the amendments in the file and found nothing that changes this.
  - citation 1 keeps clause 14.1, its heading Term, its page and its exact words; citation 2 the same for 14.2; neither number starts a line
  - nothing of the Kestrel MSA is in the answer or the reasoning, and no date is given that the file does not hold or work out to
proof: none
```

```example
id: conv.review-reading.x.one-answer-of-each-type
rules: [conv.review-reading.r.how-a-free-text-answer-is-written, conv.review-reading.r.how-a-date-answer-is-written, conv.review-reading.r.how-a-number-answer-is-written, conv.review-reading.r.how-a-currency-answer-is-written, conv.review-reading.r.how-a-pick-list-answer-is-written, conv.review-reading.r.how-a-yes-no-answer-is-written, conv.review-reading.r.answer-like-none-doesnt-renew-written, conv.review-reading.r.clavia-never-states-figure-didnt-read]
case: happy path
states: [legal-review-reading.s.running]
given:
  - the Brightline MSA row of Supplier renewals, whose clause 12.2 caps liability at the fees paid in the 12 months before the claim, with death, personal injury and fraud outside the cap, and whose fees run at about $627,000 a year
  - the columns Liability cap (Free text), Cap amount (Currency), Notice period (Number), Renewal type (Single select, options Automatic, Manual, None), Data regions (Multi-select, options EU, UK, US) and Signed by both (Yes / No)
  - the Kestrel MSA row, whose cap clause gives no figure, only 12 months of fees, and which does not renew by itself
when: a reading reads both rows
then:
  - Brightline's Liability cap is Capped at the fees paid in the 12 months before the claim, about $627,000 at current fees. Death, personal injury and fraud are outside the cap.
  - Brightline's Cap amount is USD 627,000; Kestrel's is 12 months of fees, in words, as no figure is given
  - Brightline's Notice period is 90 days, the unit as clause 14.2 puts it
  - Brightline's Renewal type is Automatic, one option; its Data regions are EU and UK, every option that applies, and nothing outside the options
  - Brightline's Signed by both is Yes, and never another value
  - Kestrel's Renewal type is Not applicable, with the reasoning saying it does not renew by itself; no None is written as a value
proof: none
```

```example
id: conv.review-reading.x.a-second-cap-in-schedule-3
rules: [conv.review-reading.r.says-checked-checked-schedules-amendments-file, conv.review-reading.r.clavia-marks-answer-needs-review-confidence, conv.review-reading.r.needs-review-when-confidence-is-low, conv.review-reading.r.needs-review-when-two-possible-answers, conv.review-reading.r.needs-review-when-unclear-or-conflicting-wording, conv.review-reading.r.needs-review-when-only-in-a-schedule-side-letter-or-amendment, conv.review-reading.r.the-reasoning-says-which, conv.review-reading.r.no-separate-reason-written-next-mark]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline's clause 12.2 caps liability at 12 months of fees, and its Schedule 3 gives a cap of USD 2,000,000 for data breaches
  - Pylon's only cap is in Schedule 2; Orbit's clause 9 and clause 21 give two different caps
when: a reading reads the Cap amount column of the three rows
then:
  - Brightline's answer shows both readings, each with its clause and page, and is Not yet verified with Needs review; its reasoning says Schedule 3 gives a different cap for data breaches, so check which applies.
  - Pylon's answer is the Schedule 2 cap, marked Needs review, its reasoning saying the cap is found only in a schedule
  - Orbit's answer is marked Needs review, its reasoning naming the clash between clause 9 and clause 21
  - no cell, card or export shows a confidence number, and no reason line sits beside any Needs review mark
proof: none
```

```example
id: conv.review-reading.x.no-fees-and-no-renewal
rules: [conv.review-reading.r.empty-answer-cites-clavia-looked, conv.review-reading.r.needs-review-when-nothing-found-where-expected, conv.review-reading.r.not-found-document-doesnt-say-contract, conv.review-reading.r.not-applicable-question-doesnt-apply-doesnt, conv.review-reading.r.answer-like-none-doesnt-renew-written, conv.review-reading.r.mentioned-answer-empty-answer-not-applicable, conv.review-reading.r.no-answer-without-citation-document-doesnt]
case: empty-input
states: [legal-review-answer.s.not-yet-verified]
given:
  - the Kestrel MSA is a fixed term of 3 years that does not renew, and says nothing of fees
  - the Halden MSA renews each year but has no notice clause
  - the columns Fees (Currency), Notice period (Number) and Notice deadline, whose prompt mentions @Renewal date and @Notice period
when: a reading reads Kestrel's and Halden's cells
then:
  - Kestrel's Fees is Not found, its reasoning There are no fees in this contract., with numbers to the payment and the schedule clauses Clavia looked in
  - Kestrel's Notice period is Not applicable, not Not found, its reasoning It doesn’t renew by itself, so there is no notice to give.
  - Kestrel's Notice deadline is Not applicable, its reasoning There is no notice period, so there is no notice deadline.
  - Halden's Notice period is Not found and marked Needs review, since a contract that renews is expected to have one; no usual 90 days is filled in
proof: none
```

```example
id: conv.review-reading.x.amendment-no-2-is-in-the-table
rules: [conv.review-reading.r.reads-only-that-file, conv.review-reading.r.needs-review-when-only-in-a-schedule-side-letter-or-amendment, conv.review-reading.r.row-per-file-another-document-same, conv.review-reading.r.an-amendment-in-the-table-is-said-and-marked]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Supplier renewals holds the Pylon MSA (2025) and, as another row, Pylon Amendment No. 2 (2026), which refers to the MSA and changes its term
when: a reading reads Pylon MSA's Renewal date
then:
  - the answer is read from the MSA alone and is marked Needs review
  - its reasoning says Amendment No. 2, also in this table, may change the term.
  - the amendment stays its own row, read from its own file; the two are never one row
proof: none
```

```example
id: conv.review-reading.x.notice-deadline-is-worked-out
rules: [conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.needs-review-when-a-mentioned-answer-changed, conv.review-reading.r.worked-answer-asked-prompt-mentions-depends, conv.review-reading.r.a-worked-out-answer-is-asked-for-in-the-prompt, conv.review-reading.r.month-arithmetic-keeps-month-end-jan, conv.review-reading.r.mentioned-answer-empty-answer-not-applicable, conv.review-reading.r.reviewed-like-other-answer-nothing-verified]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Notice deadline has the prompt The last day to give notice: @Renewal date minus @Notice period.
  - Pylon's Renewal date is 1 Mar 2027 and its Notice period 90 days; Orbit's Renewal date is 31 Jan 2027 and its Notice period 2 months
when: a reading reads Notice deadline for both rows, and later Grace edits Pylon's Notice period to 60 days
then:
  - Pylon's Notice deadline is 1 Dec 2026, its reasoning Renewal date 1 Mar 2027 minus 90 days is 1 Dec 2026. The notices clause says notice counts when received, so it has to arrive by then.
  - Orbit's Notice deadline is 30 Nov 2026, keeping to the month's end
  - both are Not yet verified, to be reviewed like any answer
  - after Grace's edit, Pylon's Notice deadline still reads 1 Dec 2026 and is marked Needs review; it is not worked out again until a re-run
proof: none
```

```example
id: conv.review-reading.x.a-scan-with-no-text
rules: [conv.review-reading.r.scanned-pdfs-read-text-recognition-file, conv.review-reading.r.needs-review-when-a-hard-scan]
case: outside
states: [legal-review-reading.s.running]
given:
  - Supplier renewals has a scanned Halden NDA with faint pages, and a scanned Orbit letter that gives no text at all
when: a reading reads the Liability cap column
then:
  - the Halden NDA is read with text recognition; its answer comes from a faint page and is marked Needs review
  - every cell of the Orbit letter's row is Unreadable, with no answer and no reasoning made up
proof: none
```

```example
id: conv.review-reading.x.a-12-month-cap-is-standard
rules: [conv.review-reading.r.every-reading-follows-the-tables-instructions]
case: happy path
states: [legal-review-reading.s.running]
given:
  - Supplier renewals has two instructions: 1. treat a 12-month cap as standard; mark anything lower Needs review. 2. write dates as 30 Jun 2027
when: Matt adds a Cap period column, and a reading reads it for 59 documents
then:
  - every answer under 12 months is marked Needs review, and every date in the reasonings is written as 30 Jun 2027
  - the reading's Thoughts end with Following 2 table instructions.
proof: none
```

## 4. Open questions
None: the request settles every rule on this page.

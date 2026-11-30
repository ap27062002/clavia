---
id: legal-review-chat.answer-review-questions
kind: action
thing: legal-review-chat
verb: domain
title: Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed)
feature: feat.review-table-chat-answers.scope.review-questions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-review-questions.md](../../answers/legal-review-chat-answer-review-questions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks about the review: how many answers are verified, which need review or are flagged,
what is assigned to them, who verified an answer, what changed in it and why, which documents could not be read, or
how many of a kind of document the table holds (row 8 of kind.review-table-message). Clavia answers from the answers'
review states and history and changes nothing. A Review person's answers cover their own rows only. The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover · Review questions are answered for everyone with a chat, and nothing changes
**When** a person with a chat asks a review question, **the system shall** answer it from the answers' review states (legal-review-answer.f.review-state, .f.needs-review) and change nothing; for a Review person the answer covers only the rows assigned to them (conv.review-table-chat.r.a-review-person-cites-only-their-rows).

```rule
id: legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover
ears: event
uses: [legal-review-table.c.may-use-the-chat, legal-review-row.c.is-assigned-to-them]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.how-many-are-verified, legal-review-chat.answer-review-questions.x.lena-whats-left]
sources:
  - pm:request-2026-11-30-review-tables.md "For everyone with a chat (a Review person's answers cover their own rows only, B5.4). Clavia answers from the review states; nothing is changed."
```

#### legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need · How many are verified: three counts and Start review
**When** a person asks how many answers are verified, **the system shall** reply with legal-review-chat.answer-review-questions.t.n-of-m-verified, its counts the answers counted by the table's progress line (legal-review-answer.c.is-counted), for a Review person over their own rows only, the same rows their progress line counts (legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover), and offer Start review, which opens review mode (screen.review-table.review-mode).

```rule
id: legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.c.is-counted, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.how-many-are-verified]
sources:
  - pm:request-2026-11-30-review-tables.md "How many answers are verified?"
  - pm:request-2026-11-30-review-tables.md "120 of 413 answers are verified. 65 need review and 4 are flagged."
```

#### legal-review-chat.answer-review-questions.r.answers-need-review-flagged-list-rule · Which need review or are flagged: the list rule
**When** a person asks which answers need review, or what is flagged, **the system shall** answer by the list rule of legal-review-chat.answer-which-ones: up to 5 listed as chips <document> · <column> · <answer>, and more than 5 asked with the card List them here, or filter the table?

```rule
id: legal-review-chat.answer-review-questions.r.answers-need-review-flagged-list-rule
ears: event
uses: [legal-review-answer.f.needs-review, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.how-many-are-verified]
sources:
  - pm:request-2026-11-30-review-tables.md "Which answers need review?"
  - pm:request-2026-11-30-review-tables.md " → the list rule of B7.2: up to 5 listed ("
```

#### legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers · What is assigned to me: rows, answers left and Review your N
**When** a person with at least one row assigned asks what is assigned to them or what is left for them, **the system shall** reply with legal-review-chat.answer-review-questions.t.you-have-n-rows, counting the rows assigned to them and the answers in those rows that still need review, and offer Review your N, which opens review mode on those answers; a person with no row assigned is told No rows are assigned to you in this table.

```rule
id: legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.c.is-assigned-to-them, legal-review-answer.c.is-in-the-queue]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.lena-whats-left]
sources:
  - pm:request-2026-11-30-review-tables.md "You have 12 rows; 7 answers in them still need review."
  - pm:request-2026-11-30-review-tables.md " + **Review your 7**."
```

The request gives no words for a person with no rows assigned; No rows are assigned to you in this table. is ours,
after the request's No rows are assigned to you yet. (group 1's answer, to
q.legal-review-chat-no-rows-assigned-words).

#### legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman · Who verified an answer: the person, the date and a chip
**When** a person asks who verified an answer, **the system shall** reply with legal-review-chat.answer-review-questions.t.verified-it-on, naming the person and the date from the answer (legal-review-answer.f.verified-by, .f.verified-on), with a chip to the cell.

```rule
id: legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman
ears: event
uses: [legal-review-answer.f.verified-by, legal-review-answer.f.verified-on]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.who-verified-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md "Grace Coleman verified it on 26 Oct."
  - pm:request-2026-11-30-review-tables.md " with a chip to the cell."
```

What is said when the answer is not verified yet the request does not give; the reply says it is not verified yet, the
words of legal-review-chat.answer-from-the-table.t.not-verified-yet's kind.

#### legal-review-chat.answer-review-questions.r.changed-ridge-notice-period-come-why · What changed, where it comes from, why: History or reasoning, in a line or two
**When** a person asks what changed in an answer, **the system shall** give its History (legal-review-answer.history.events) in one or two lines; **when** they ask where it comes from or why it is that value, **the system shall** give its reasoning and citation (legal-review-answer.f.reasoning, .f.citations).

```rule
id: legal-review-chat.answer-review-questions.r.changed-ridge-notice-period-come-why
ears: event
uses: [legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.why-is-it-16-sept]
sources:
  - pm:request-2026-11-30-review-tables.md " → the cell's History in one or two lines, or its reasoning and citation."
```

#### legal-review-chat.answer-review-questions.r.intent-words-are-answered-as-asked · Intent words are answered as asked
**If** a question about one answer is asked with an intent word (who verified it, where it comes from, why, what changed), **then the system shall** answer that intent, never the same answer for all of them.

```rule
id: legal-review-chat.answer-review-questions.r.intent-words-are-answered-as-asked
ears: unwanted
uses: [legal-review-answer.f.verified-by, legal-review-answer.f.reasoning]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.why-is-it-16-sept, legal-review-chat.answer-review-questions.x.who-verified-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md "- Intent words are answered as asked (who verified it, where it comes from, why, what changed: B6.7). (Fixes the prototype, which gave the same row answer to all of them.)"
```

#### legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read · Which documents could not be read, and Upload a better copy for those who may
**When** a person asks which documents could not be read, **the system shall** reply with legal-review-chat.answer-review-questions.t.couldnt-be-read and chips to those rows (legal-review-row.f.unreadable), adding Upload a better copy from each row. only for those who may change documents (legal-review-table.c.may-change-documents).

```rule
id: legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read
ears: event
uses: [legal-review-table.c.may-change-documents]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.two-scans-unreadable]
sources:
  - pm:request-2026-11-30-review-tables.md "2 documents couldn’t be read: <chips>. Upload a better copy from each row."
  - pm:request-2026-11-30-review-tables.md " (the last sentence for those who may)."
```

The row's Upload a better copy is legal-review-row.upload-a-better-copy (screen.review-table.better-copy-link).

#### legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents · How many of a kind: counted from the documents
**When** a person asks how many documents of a kind the table holds ("How many NDAs are in this table?"), **the system shall** count them from the documents, never from a column's answers: a Repository row by the Repository's type, an uploaded or folder row by Clavia's reading of the file.

```rule
id: legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-review-questions.x.how-many-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md " → counted from the documents."
```

When the table has no type column, a document's kind is the Repository's type for a Repository row and Clavia's
reading of the file for an uploaded or folder row: group 4's answer to
q.legal-review-chat-how-a-documents-kind-is-counted.

## 3. Examples

```example
id: legal-review-chat.answer-review-questions.x.how-many-are-verified
rules: [legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover, legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need, legal-review-chat.answer-review-questions.r.answers-need-review-flagged-list-rule]
case: happy path
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Supplier renewals has 413 counted answers: 120 verified, 65 need review, 4 flagged
when: Matt Rivera (Edit) asks "how many answers are verified?", then "what's flagged?"
then:
  - Clavia replies 120 of 413 answers are verified. 65 need review and 4 are flagged. with Start review
  - then the 4 flagged answers as chips, for example Kestrel Freight – Supplier Agreement · Notice period · 30 days
  - no answer's state changes
proof: none
```

```example
id: legal-review-chat.answer-review-questions.x.lena-whats-left
rules: [legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover, legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals and 12 rows assigned; 7 answers in them need review
when: Lena asks "what's left for me?"
then:
  - Clavia replies You have 12 rows; 7 answers in them still need review. with Review your 7
  - Review your 7 opens review mode on those 7 answers only
proof: none
```

```example
id: legal-review-chat.answer-review-questions.x.who-verified-pylon
rules: [legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman, legal-review-chat.answer-review-questions.r.intent-words-are-answered-as-asked]
case: happy path
states: [legal-review-answer.s.verified]
given:
  - Grace Coleman verified Pylon Systems' Renewal date on 26 Oct
when: Matt asks "who verified the Pylon renewal date?"
then:
  - Clavia replies Grace Coleman verified it on 26 Oct. with a chip to the cell; the date and the reasoning are not repeated
proof: none
```

```example
id: legal-review-chat.answer-review-questions.x.why-is-it-16-sept
rules: [legal-review-chat.answer-review-questions.r.changed-ridge-notice-period-come-why, legal-review-chat.answer-review-questions.r.intent-words-are-answered-as-asked]
case: happy path
states: []
given:
  - Ridge Utilities' Notice deadline is 16 Sept 2026; Matt edited its Notice period last week
when: Grace asks "why is the Ridge deadline 16 Sept?", then "what changed in the Ridge notice period?"
then:
  - the first gets the cell's reasoning and its citation (Renewal date minus Notice period, clause 14.2)
  - the second gets its History in a line or two: Edited by Matt Rivera, Clavia read 60 days
proof: none
```

```example
id: legal-review-chat.answer-review-questions.x.two-scans-unreadable
rules: [legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read]
case: who-may
states: []
given:
  - 2 rows of Supplier renewals are scans with no text; Matt has Edit, Lena has Review
when: Matt, then Lena, asks "which documents couldn't be read?"
then:
  - Matt gets 2 documents couldn’t be read: and 2 chips, then Upload a better copy from each row.
  - Lena gets the same without the last sentence
proof: none
```

```example
id: legal-review-chat.answer-review-questions.x.how-many-ndas
rules: [legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents]
case: happy path
states: []
given:
  - Contract review holds 40 rows: 14 NDAs and 26 others from the Repository; it has no type column
when: Grace asks "how many NDAs are in this table?"
then:
  - Clavia replies with 14, counted from the documents' types, and adds no column
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-review-questions.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-review-questions.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-review-questions.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-review-questions.k.who-may | who-may | legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover |
| legal-review-chat.answer-review-questions.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.answer-review-questions.k.time | time | n/a: the counts are the review states when the question is asked; no date is worked out |
| legal-review-chat.answer-review-questions.k.empty-input | empty-input | legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers |
| legal-review-chat.answer-review-questions.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.answer-review-questions.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.answer-review-questions.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-review-questions.k.read-cap | read-cap | n/a: it counts every answer of the open table, which holds at most 10,000 rows and 100 columns (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns); lists stop at 5 by the list rule |
| legal-review-chat.answer-review-questions.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-review-questions.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-review-questions.t.n-of-m-verified | screen.bot-turn | 120 of 413 answers are verified. 65 need review and 4 are flagged. | the three counts of the answers the progress line counts, then Start review, which opens review mode (screen.review-table.review-mode) | legal-review-chat.answer-review-questions.r.many-answers-verified-answers-verified-need | n/a: no code yet |
| legal-review-chat.answer-review-questions.t.you-have-n-rows | screen.bot-turn | You have 12 rows; 7 answers in them still need review. | the rows assigned to the asker and the answers in them that need review; Review your 7 opens review mode on those | legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers | n/a: no code yet |
| legal-review-chat.answer-review-questions.t.no-rows-assigned | screen.bot-turn | No rows are assigned to you in this table. | the asker has no row assigned in the open table; nothing else is offered | legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers | n/a: no code yet |
| legal-review-chat.answer-review-questions.t.verified-it-on | screen.bot-turn | Grace Coleman verified it on 26 Oct. | the verifier and the date stored on the answer, with a chip that selects the cell | legal-review-chat.answer-review-questions.r.verified-pylon-renewal-date-grace-coleman | n/a: no code yet |
| legal-review-chat.answer-review-questions.t.couldnt-be-read | screen.bot-turn | 2 documents couldn’t be read: <chips>. Upload a better copy from each row. | the rows marked unreadable; the last sentence only for those who may change documents, whose row has Upload a better copy (screen.review-table.better-copy-link) | legal-review-chat.answer-review-questions.r.documents-couldnt-read-documents-couldnt-read | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-no-rows-assigned-words
blocks: [legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers]
ask: A person with no rows assigned asks what's assigned to me? or what's left for me? What does Clavia say?
options: [No rows are assigned to you in this table. (recommended) | You have 0 rows; nothing needs review.]
recommended: No rows are assigned to you in this table.
default_if_no_answer: No rows are assigned to you in this table.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: No rows are assigned to you in this table., carried into legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers
```

```question
id: q.legal-review-chat-how-a-documents-kind-is-counted
blocks: [legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents]
ask: How many NDAs are in this table? is counted from the documents. Where does a document's kind come from when the table has no type column?
options: [the Repository's type for a Repository row, and Clavia's reading of the file for an uploaded or folder row (recommended) | Clavia's reading of every file | only rows from the Repository are counted, and the reply says so]
recommended: the Repository's type for a Repository row, and Clavia's reading of the file for an uploaded or folder row
default_if_no_answer: the Repository's type for a Repository row, and Clavia's reading of the file for an uploaded or folder row
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: the Repository's type for a Repository row, and Clavia's reading of the file for an uploaded or folder row, carried into legal-review-chat.answer-review-questions.r.many-ndas-table-counted-documents
```

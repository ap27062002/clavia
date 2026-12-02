---
id: legal-review-column.offer-from-a-question
kind: action
thing: legal-review-column
verb: create
title: Offer a column for a typed question, and add it on Add column
feature: feat.review-table-chat-answers.scope.offer-card
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.next]
started_by: [legal-review-chat.answer-from-the-table, legal-review-chat.summarise-and-compare]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Offer a column for a typed question, and add it on Add column

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-offer-from-a-question.md](../../answers/legal-review-column-offer-from-a-question.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person types a question in the table's chat that needs an answer from every document, and no column
of the table has it ("Which of these have a non-compete?"). Clavia does not add a column on its own: for
the owner, an Edit person or a Legal Admin it shows the **offer card** "Add a <Name> column?", with the
name and prompt it will use, both editable. **Add column** adds it, reads every document with Stop, and
then answers the question from the new answers (legal-review-chat.answer-from-the-table); **Not now**
adds nothing. A question the table already answers, or one about one document, gets no card
(legal-review-chat.answer-from-the-table, legal-review-chat.answer-one-document); a Review person, who
cannot add one, is answered from the columns the table has
(legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column). "Summarise each one in a
line" comes here through legal-review-chat.summarise-and-compare as a One-line summary column. The offer
card is part 1's question card, its Add column the card's main button. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card · A typed question that needs a missing column gets the offer card
**When** a typed question needs a column the table lacks, **the system shall** show the offer card legal-review-column.offer-from-a-question.t.add-a-column, with the column's name and prompt in it, both editable, and the buttons **Not now** and **Add column**; on Add column it adds the column as typed on the card, reads every document with Stop, and then answers the question.

```rule
id: legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card
ears: event
uses: [kind.review-table-card.add-a-column, kind.review-chat-change.adds-from-a-typed-question, legal-review-reading.start, legal-review-chat.answer-from-the-table, legal-review-column.offer-from-a-question.t.add-a-column]
cases: [confirm-first]
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.which-have-a-non-compete]
sources:
  - pm:request-2026-11-30-review-tables.md "- G2 Typed question needing a missing column → offer card "
  - pm:request-2026-11-30-review-tables.md "The card shows the **name and prompt** Clavia will use, both editable. **Add column** adds it and reads every document (with Stop), then answers; **Not now**: "
```

The name and prompt come from kinds-review-column-topic, or for anything else a short name of up to three
words from the question with the question as its prompt (kind.review-column-topic.anything-else). The
name typed on the card is checked as a new column's name is
(legal-review-column.add.r.a-name-already-in-the-table-is-refused), and at 100 columns the chat says
so (legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens).

#### legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once · An offer card adds its column once
**When** Add column is pressed on an offer card whose column was already added, by an earlier press on the same card (by anyone in the shared chat) or by another way, **the system shall** add nothing, show the card as added, and answer the question from the column the table has.

```rule
id: legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once
ears: event
uses: [kind.review-table-card.add-a-column, legal-review-chat.answer-from-the-table, legal-review-column.f.name]
cases: [same-time]
states: [legal-review-column.s.on-every-document]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.grace-and-matt-press-add-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- G2 Typed question needing a missing column → offer card "
  - pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)"
```

Group 13 (q.legal-review-column-an-offer-card-taken-twice): the card adds its column once.

#### legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit · For the owner, Edit and Legal Admins only
**While** a question is across documents and no column has it, **the system shall** show the offer card only to the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns), saying legal-review-column.offer-from-a-question.t.add-a-column, and on Not now say legal-review-column.offer-from-a-question.t.no-column-added and add nothing.

```rule
id: legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit
ears: state
uses: [legal-review-table.c.may-change-columns, legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column, legal-review-column.offer-from-a-question.t.no-column-added]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.lena-asks-across, legal-review-column.offer-from-a-question.x.which-have-a-non-compete]
sources:
  - pm:request-2026-11-30-review-tables.md "3. **Across documents, and no column has it**, for owner, Edit, Legal Admin: the **offer card** "
  - pm:request-2026-11-30-review-tables.md "The table doesn’t have this yet. I’ll fill it in for all N documents, then answer your question."
```

#### legal-review-column.offer-from-a-question.r.several-columns-add-columns · A question that needs several columns
**When** one question needs several columns the table lacks, **the system shall** offer them on one card, "Add <A>, <B> and <C> columns?", each with its name and prompt, and add all of them on Add columns.

```rule
id: legal-review-column.offer-from-a-question.r.several-columns-add-columns
ears: event
uses: [kind.review-table-card.add-a-column]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.renewals-and-notice]
sources:
  - pm:request-2026-11-30-review-tables.md "- Several columns: "
  - pm:request-2026-11-30-review-tables.md "Add <A>, <B> and <C> columns?"
```

#### legal-review-column.offer-from-a-question.r.questions-liability-caps-part-answered-turn · Two questions in one are answered in turn
**When** one message holds two questions ("…and what are their liability caps?"), **the system shall** answer each part in turn, and give each part that needs a column its own offer card.

```rule
id: legal-review-column.offer-from-a-question.r.questions-liability-caps-part-answered-turn
ears: event
uses: [kind.review-table-card.add-a-column, chat-turn.r.question-card-one-question-at-a-time]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.law-and-caps]
sources:
  - pm:request-2026-11-30-review-tables.md "): each part is answered in turn; each part needing a column gets its own card."
```

#### legal-review-column.offer-from-a-question.r.only-typed-questions-get-the-offer-card · Only typed questions get the offer card
**The system shall** show the offer card only for a typed question; a clicked suggestion, the first request's columns and "add a … column" add their columns at once with Undo (legal-review-column.add-from-chat, legal-review-column.add-first-columns-from-the-request).

```rule
id: legal-review-column.offer-from-a-question.r.only-typed-questions-get-the-offer-card
ears: ubiquitous
uses: [kind.review-chat-change.adds, kind.review-chat-change.adds-from-a-typed-question, legal-review-column.add-from-chat, legal-review-column.add-first-columns-from-the-request]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.offer-from-a-question.x.a-suggestion-adds-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "Suggestions clicked, the first request, and "
  - pm:request-2026-11-30-review-tables.md "are added at once (B3.1, B6.6); only typed questions get the offer card."
```

## 3. Examples

```example
id: legal-review-column.offer-from-a-question.x.grace-and-matt-press-add-column
rules: [legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once]
case: same-time
states: []
given:
  - Grace asked which agreements have a non-compete, and the offer card for Non-compete waits in the shared chat; Matt has Edit too
when: Grace and Matt both press Add column a moment apart
then:
  - one Non-compete column is added and read for every document; the card shows it as added
  - Matt's press adds nothing, and the question is answered from the one column
  - read back: Grace reloads; the table has one Non-compete column
proof: none
```

```example
id: legal-review-column.offer-from-a-question.x.which-have-a-non-compete
rules: [legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card, legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals (27 rows) has no column about non-competes; Grace owns it
when: Grace types "Which of these have a non-compete clause?", changes the card's name to Non-compete, and presses Add column
then:
  - the card read "Add a Non-compete clause column?" and "The table doesn’t have this yet. I’ll fill it in for all 27 documents, then answer your question.", with the name and the prompt "Which of these have a non-compete clause?" editable
  - Non-compete is added, read for the 27 with Stop, and Clavia then answers which have one from the new answers
  - read back: Matt opens the table later; Non-compete is the last column, with 27 answers
proof: none
```

```example
id: legal-review-column.offer-from-a-question.x.lena-asks-across
rules: [legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, which has no column about non-competes
when: Lena types "Which of these have a non-compete clause?"
then:
  - no offer card shows and no column is added
  - Clavia answers that the table has no such column and only people who can edit it can add one, from the columns it has
proof: none
```

```example
id: legal-review-column.offer-from-a-question.x.renewals-and-notice
rules: [legal-review-column.offer-from-a-question.r.several-columns-add-columns]
case: happy path
states: []
given:
  - the table has no Renewal date, Notice period or Notice deadline
when: Matt types "When must we give notice on each of these?"
then:
  - one card reads "Add Renewal date, Notice period and Notice deadline columns?", each with its name and prompt
  - on Add columns all three are added and read, Notice deadline after the two it mentions
  - read back: Grace opens the table later; the three columns are there, Notice deadline after Notice period
proof: none
```

```example
id: legal-review-column.offer-from-a-question.x.law-and-caps
rules: [legal-review-column.offer-from-a-question.r.questions-liability-caps-part-answered-turn]
case: happy path
states: []
given:
  - the table has Governing law and no column about liability caps
when: Grace types "Which law governs them, and what are their liability caps?", then presses Not now
then:
  - Clavia answers the governing law part from the Governing law answers
  - the caps part gets its own card "Add a Liability cap column?"; after Not now Clavia says "No column added."
  - read back: Grace reloads the table; it has no Liability cap column
proof: none
```

```example
id: legal-review-column.offer-from-a-question.x.a-suggestion-adds-at-once
rules: [legal-review-column.offer-from-a-question.r.only-typed-questions-get-the-offer-card]
case: happy path
states: []
given:
  - Clavia's reply has the suggestion "What are the payment terms?" under it
when: Grace clicks it
then:
  - Payment terms is added and read at once with Undo, with no offer card
  - read back: Grace reloads the table; Payment terms is the last column, read for every row
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.offer-from-a-question~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns an offered prompt mentions are added first or were there, and are not changed | legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline | decided | see legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline |
| legal-review-column.offer-from-a-question~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.offer-from-a-question~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.offer-from-a-question~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.offer-from-a-question.k.same-time | same-time | legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once |
| legal-review-column.offer-from-a-question.k.copy | copy | n/a: the offered column is new; nothing is copied |
| legal-review-column.offer-from-a-question.k.outside | outside | n/a: the column saves inside the app and nothing is sent to anyone; the question goes only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.offer-from-a-question.k.who-may | who-may | legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit |
| legal-review-column.offer-from-a-question.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.offer-from-a-question.k.time | time | n/a: the card waits for Add column or Not now with no time limit, and it goes when anything else is asked, as suggestions do (legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message) |
| legal-review-column.offer-from-a-question.k.empty-input | empty-input | legal-review-column.add.r.the-prompt-is-required |
| legal-review-column.offer-from-a-question.k.bad-input | bad-input | legal-review-column.add.r.a-name-already-in-the-table-is-refused |
| legal-review-column.offer-from-a-question.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-column.offer-from-a-question.k.read-cap | read-cap | n/a: the offer reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.offer-from-a-question.k.numeric-range | numeric-range | legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens |
| legal-review-column.offer-from-a-question.k.lands-where | lands-where | n/a: the column goes at the end of the table open beside the chat (conv.review-table-chat.r.beside-table-clavia-acts-asker-role); there is no other place to pick |
| legal-review-column.offer-from-a-question.k.confirm-first | confirm-first | legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card |
| legal-review-column.offer-from-a-question.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.offer-from-a-question.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.offer-from-a-question.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.offer-from-a-question.t.add-a-column | screen.question-card.next | Add a <Name> column? — The table doesn’t have this yet. I’ll fill it in for all N documents, then answer your question. — Not now · Add column | Add column adds the column as named and prompted on the card, reads all N documents with Stop, then answers | legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card | yes |
| legal-review-column.offer-from-a-question.t.no-column-added | screen.bot-turn | No column added. | nothing is added; the question is left unanswered across documents | legal-review-column.offer-from-a-question.r.across-documents-no-column-owner-edit | yes |

## 8. Open questions

```question
id: q.legal-review-column-an-offer-card-taken-twice
blocks: [legal-review-column.offer-from-a-question.k.same-time]
ask: In the shared chat, Grace and Matt both press Add column on the same offer card, or someone adds the column by another way while the card waits. What happens?
options: [the first press adds the column; the card then shows it as added, and a later press adds nothing and answers the question from it (recommended) | each press adds its own column]
recommended: the first press adds the column; the card then shows it as added, and a later press adds nothing and answers the question from it
default_if_no_answer: the first press adds the column; the card then shows it as added, and a later press adds nothing and answers the question from it
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 13 of the open-question groups, given for every question of the group (owner rule: the later save wins and both see it live; each act writes its own History line; two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy); for this question it means the recommended option: the first press adds the column; the card then shows it as added, and a later press adds nothing and answers the question from it, carried into legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once (new), legal-review-column.offer-from-a-question.k.same-time
```

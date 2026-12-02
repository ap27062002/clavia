---
id: legal-review-column.add-first-columns-from-the-request
kind: action
title: Add a new table's first columns when the request says what to find
feature: feat.review-table-start.scope.first-columns
started_from: []
started_by: [legal-review-table.start-from-sent-documents, legal-review-table.start-from-found-documents, legal-review-table.start-from-a-template, legal-review-table.start-from-a-question]
thing: legal-review-column
verb: domain
who_may: [actor.legal-admin, actor.lawyer]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row]
ours: no-code-yet
status: draft
old_ids: [legal-review-column.add-first-columns.k.call-fails -> legal-review-column.add-first-columns-from-the-request.k.call-fails, legal-review-column.add-first-columns.k.copy -> legal-review-column.add-first-columns-from-the-request.k.copy, legal-review-column.add-first-columns.k.deleted-link -> legal-review-column.add-first-columns-from-the-request.k.deleted-link, legal-review-column.add-first-columns.k.lands-where -> legal-review-column.add-first-columns-from-the-request.k.lands-where, legal-review-column.add-first-columns.k.lost-answer -> legal-review-column.add-first-columns-from-the-request.k.lost-answer, legal-review-column.add-first-columns.k.numeric-range -> legal-review-column.add-first-columns-from-the-request.k.numeric-range, legal-review-column.add-first-columns.k.outside -> legal-review-column.add-first-columns-from-the-request.k.outside, legal-review-column.add-first-columns.k.part-done -> legal-review-column.add-first-columns-from-the-request.k.part-done, legal-review-column.add-first-columns.k.read-cap -> legal-review-column.add-first-columns-from-the-request.k.read-cap, legal-review-column.add-first-columns.k.same-time -> legal-review-column.add-first-columns-from-the-request.k.same-time, legal-review-column.add-first-columns.k.server-check -> legal-review-column.add-first-columns-from-the-request.k.server-check, legal-review-column.add-first-columns.k.time -> legal-review-column.add-first-columns-from-the-request.k.time, legal-review-column.add-first-columns.k.who-may -> legal-review-column.add-first-columns-from-the-request.k.who-may, legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used -> legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used, legal-review-column.add-first-columns.r.a-request-that-says-what-to-find-adds-those-columns -> legal-review-column.add-first-columns-from-the-request.r.a-request-that-says-what-to-find-adds-those-columns, legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia -> legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia, legal-review-column.add-first-columns.r.if-request-question-clavia-answers-new -> legal-review-column.add-first-columns-from-the-request.r.if-request-question-clavia-answers-new, legal-review-column.add-first-columns.r.request-words-sent-documents-names-find -> legal-review-column.add-first-columns-from-the-request.r.request-words-sent-documents-names-find, legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat -> legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat, legal-review-column.add-first-columns.x.after-a-template -> legal-review-column.add-first-columns-from-the-request.x.after-a-template, legal-review-column.add-first-columns.x.board-4-supplier-agreements -> legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements, legal-review-column.add-first-columns.x.which-renew-before-june -> legal-review-column.add-first-columns-from-the-request.x.which-renew-before-june, legal-review-column.add-first-columns~legal-review-column.l.mentions -> legal-review-column.add-first-columns-from-the-request~legal-review-column.l.mentions, legal-review-column.add-first-columns~legal-review-reading.l.columns -> legal-review-column.add-first-columns-from-the-request~legal-review-reading.l.columns, legal-review-column.add-first-columns~legal-review-view.l.filter-columns -> legal-review-column.add-first-columns-from-the-request~legal-review-view.l.filter-columns, legal-review-column.add-first-columns~legal-review-view.l.sort-column -> legal-review-column.add-first-columns-from-the-request~legal-review-view.l.sort-column, legal-review-column.add-first-columns.t.added-for-what-you-asked -> legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked, legal-review-column.add-first-columns.t.adding-for-what-you-asked -> legal-review-column.add-first-columns-from-the-request.t.adding-for-what-you-asked]
---

# Add a new table's first columns when the request says what to find

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-first-columns-from-the-request.md](../../answers/legal-review-column-add-first-columns-from-the-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-add-first-columns, this page holds the half of legal-review-column.add-first-columns that the four table
starts run: legal-review-table.start-from-sent-documents, legal-review-table.start-from-found-documents,
legal-review-table.start-from-a-template and legal-review-table.start-from-a-question each start it once the table's rows
are made. After a question-first start (dec.2026-12-02.start-in-chat-is-question-first) the columns are those Clavia
proposed and the person kept, each card's × having taken one off (legal-review-table.start-from-a-question). **When the request says
what to find** (topics, or a question), Clavia adds those columns and reads them at once, with no card and no
preview, and answers a question from the new answers. Which columns a topic or question needs is
kinds-review-column-topic; a column the table already has is used, never added twice, and every column flow of
Clavia's cites that rule here. After a template, its columns come first
(legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first). Clavia makes these columns, so
each is kept as made by Clavia. **When the request does not say what to find**, the table opens with rows and no
columns and the question card asks; that half, and each pick on the card, is legal-review-column.add-first-columns-from-the-card.
Nothing of it is built (`ours: no-code-yet`). The removed page legal-review-column.add-first-columns keeps what the whole page said.

## 2. Rules

### When the request says what to find

#### legal-review-column.add-first-columns-from-the-request.r.request-words-sent-documents-names-find · What counts as saying what to find
**When** the request, or the words sent with the documents, names what to find, either as topics ("liability caps, renewal notice deadlines, termination rights and change of control") or as a question ("Which of these renew before June, and what notice do we need?"), **the system shall** have Clavia take the columns those topics or that question need, and read them at once.

```rule
id: legal-review-column.add-first-columns-from-the-request.r.request-words-sent-documents-names-find
ears: event
uses: [legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements, legal-review-column.add-first-columns-from-the-request.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- When the request (or the words sent with the documents) names what to find — topics ("
  - pm:request-2026-11-30-review-tables.md "— Clavia **adds those columns and reads them at once**."
```

#### legal-review-column.add-first-columns-from-the-request.r.a-request-that-says-what-to-find-adds-those-columns · No card and no preview for what the request asked
**While** the request gives direct details of what to find, **the system shall** add those columns without the question card and without a preview, read on every document at once.

```rule
id: legal-review-column.add-first-columns-from-the-request.r.a-request-that-says-what-to-find-adds-those-columns
ears: state
uses: [legal-review-column.preview.r.preview-only-from-add-column-and-add-columns, legal-review-reading.start]
cases: []
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "- G1 Request gives direct details of what to find → add those columns and read them at once."
```

#### legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia · Which columns a topic needs
**When** Clavia takes the columns a topic or a question needs, **the system shall** use the rows of kinds-review-column-topic, matched by meaning, and make a topic none of them covers into one new Free text column named from the topic, with the topic as its prompt.

```rule
id: legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia
ears: event
uses: [kind.review-column-topic.anything-else, kind.review-column-topic.renewal-notice-deadlines, legal-review-column.f.answer-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "A topic Clavia has no column for becomes **one** new column, named from the topic, with the topic as its prompt (B3.3, last row)."
```

A column a topic needs that depends on others (Notice deadline) is written with @mentions, and the
columns it mentions are added first (legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline).

#### legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used · A column the table already has is used
**When** any flow of Clavia's needs a column for a topic or a question, **the system shall** take the table's own column that answers it, whoever made that column and whether it is matched by name or by prompt, and never add a second one for it.

```rule
id: legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.from-template]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.after-a-template]
sources:
  - pm:request-2026-11-30-review-tables.md "Matched by meaning, not only by these words; and **a column already in the table that answers it is used, by its name or its prompt, whoever made it** (a template's, a renamed one, one Clavia made earlier)."
  - pm:request-2026-11-30-review-tables.md "(Fixes the prototype, which offered duplicates of the table's own columns.)"
```

This is the one rule every column flow of Clavia's cites (add-from-chat, offer-from-a-question, the
suggestions). Generate in Add columns is the one exception
(legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column).

#### legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat · What Thoughts and the chat say, and Undo
**When** Clavia adds the columns the request asked for, **the system shall** end Thoughts with "Added columns: <names> · N columns", say legal-review-column.add-first-columns-from-the-request.t.adding-for-what-you-asked with the reading row, and when the reading ends say legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked with Undo, which removes those columns and their answers.

```rule
id: legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat
ears: event
uses: [legal-review-reading.start.r.the-reading-row-with-stop, legal-review-table.r.undo-stays-10-seconds, legal-review-column.add-first-columns-from-the-request.t.adding-for-what-you-asked, legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "- Thoughts: "
  - pm:request-2026-11-30-review-tables.md "with the reading row (B6.12), then "
  - pm:request-2026-11-30-review-tables.md "+ Undo (removes them and their answers)."
```

Undo is a second call that takes back what was added (legal-review-table.r.undo-stays-10-seconds).

#### legal-review-column.add-first-columns-from-the-request.r.if-request-question-clavia-answers-new · A question is answered from the new answers
**When** the request was a question and its columns are read, **the system shall** have Clavia answer it from the new answers (legal-review-chat.answer-from-the-table) and offer up to 3 suggestions (legal-review-chat.offer-suggestions).

```rule
id: legal-review-column.add-first-columns-from-the-request.r.if-request-question-clavia-answers-new
ears: event
uses: [legal-review-chat.answer-from-the-table, legal-review-chat.offer-suggestions]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-request.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- If the request was a question, Clavia then answers it from the new answers (B7), and offers up to 3 suggestions (B11)."
```

## 3. Examples

```example
id: legal-review-column.add-first-columns-from-the-request.x.board-4-supplier-agreements
rules: [legal-review-column.add-first-columns-from-the-request.r.request-words-sent-documents-names-find, legal-review-column.add-first-columns-from-the-request.r.a-request-that-says-what-to-find-adds-those-columns, legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia, legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Grace asks on Home "Review our supplier master agreements before renewal season: liability caps, renewal notice deadlines, termination rights and change of control.", and Uses these documents for 27 agreements
when: the table is made
then:
  - Liability cap, Cap amount, Renewal date, Notice period, Notice deadline, Termination rights, Exit without cause and Change of control are added; Notice deadline's prompt is "The last day we can give notice to stop the agreement renewing: @Renewal date minus @Notice period", and Renewal date was added for it
  - no card and no Preview tag show; Thoughts end "Added columns: Liability cap, Cap amount, … · 8 columns"
  - the chat says "Adding the … columns for what you asked." with the reading row, then "I’ve added the … columns for what you asked, and read all 27 documents. You can edit or remove them from each column’s menu." with Undo
  - read back: Grace reopens the table from History; the 8 columns are there, each answered for all 27 rows
proof: none
```

This example is the request's board 4, as the request gives it; its words are an example, not a rule.

```example
id: legal-review-column.add-first-columns-from-the-request.x.which-renew-before-june
rules: [legal-review-column.add-first-columns-from-the-request.r.request-words-sent-documents-names-find, legal-review-column.add-first-columns-from-the-request.r.if-request-question-clavia-answers-new]
case: happy path
states: []
given:
  - Grace sends 14 supplier agreements with the words "Which of these renew before June, and what notice do we need?"
when: the table is made
then:
  - Renewal date, Notice period and Notice deadline are added and read at once
  - Clavia then answers which renew before June from the new answers, and offers up to 3 suggestions under its reply
  - read back: Grace reopens the table from History; Renewal date, Notice period and Notice deadline each have 14 answers
proof: none
```

```example
id: legal-review-column.add-first-columns-from-the-request.x.after-a-template
rules: [legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used]
case: happy path
states: []
given:
  - a table started from the template NDA renewals already has a column Term end with the prompt "When does the agreement end?"
when: the request's words also ask "and when do they end"
then:
  - Clavia uses Term end and adds no End date column
  - read back: Grace reopens the table from History; its columns hold Term end once and no End date
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add-first-columns-from-the-request~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns a first column mentions are added before it, or were already there, and are not changed | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-first-columns-from-the-request~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-first-columns-from-the-request.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.add-first-columns-from-the-request.k.copy | copy | n/a: the first columns are new; a template's are added by legal-review-column.add-from-templates |
| legal-review-column.add-first-columns-from-the-request.k.outside | outside | n/a: the columns save inside the app and nothing is sent to anyone; the request and the documents go only to Clavia's model, about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-first-columns-from-the-request.k.who-may | who-may | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-column.add-first-columns-from-the-request.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.add-first-columns-from-the-request.k.time | time | legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat |
| legal-review-column.add-first-columns-from-the-request.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.add-first-columns-from-the-request.k.read-cap | read-cap | n/a: Clavia reads the new table's rows to see what the documents are, at most 10,000 (legal-review-table.r.at-most-10000-documents), and adds at most a request's worth of columns |
| legal-review-column.add-first-columns-from-the-request.k.numeric-range | numeric-range | conv.review-table-chat.r.clavia-never-hangs-limit-100-columns |
| legal-review-column.add-first-columns-from-the-request.k.lands-where | lands-where | n/a: the first columns go in the new table, in the order Clavia takes them, after any template's (legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first) |
| legal-review-column.add-first-columns-from-the-request.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns-from-the-request.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns-from-the-request.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-first-columns-from-the-request.t.adding-for-what-you-asked | screen.bot-turn | Adding the <A>, <B> and <C> columns for what you asked. | the columns are added and their reading runs, shown in the reading row with Stop | legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat | yes |
| legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked | screen.bot-turn | I’ve added the <A>, <B> and <C> columns for what you asked, and read all N documents. You can edit or remove them from each column’s menu. + Undo | Undo takes the columns out with their answers; editing and removing are Edit question and Remove on each column's menu (screen.review-column-menu.edit-column, screen.review-column-menu.remove) | legal-review-column.add-first-columns-from-the-request.r.thoughts-added-columns-names-columns-chat | yes |

## 8. Open questions
None.

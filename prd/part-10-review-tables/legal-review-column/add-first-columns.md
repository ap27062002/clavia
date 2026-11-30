---
id: legal-review-column.add-first-columns
kind: action
thing: legal-review-column
verb: create
title: Add a new table's first columns, from the request or the question card
feature: feat.review-table-start.scope.first-columns
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.option]
started_by: [legal-review-table.start-from-sent-documents, legal-review-table.start-from-a-search, legal-review-table.start-from-a-template]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Add a new table's first columns, from the request or the question card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-first-columns.md](../../answers/legal-review-column-add-first-columns.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A new table's rows are made from the documents (legal-review-table.start-from-sent-documents,
legal-review-table.start-from-a-search, legal-review-table.start-from-a-template). Then Clavia gives it
its first columns. **When the request says what to find** (topics, or a question), Clavia adds those
columns and reads them at once, with no card and no preview. **When it does not**, the table opens with
rows and no columns, and Clavia always asks with the existing question card of part 1
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card): "What should I look for in these
documents?", with 1 to 3 suggested columns, Something else and Skip, again and again until Skip or 3
added in a row. Which columns a topic or question needs is kinds-review-column-topic; a column the table
already has is used, never added twice. After a template, its columns come first
(legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first). Clavia makes these
columns, so each is kept as made by Clavia. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

### When the request says what to find

#### legal-review-column.add-first-columns.r.request-words-sent-documents-names-find · What counts as saying what to find
**When** the request, or the words sent with the documents, names what to find, either as topics ("liability caps, renewal notice deadlines, termination rights and change of control") or as a question ("Which of these renew before June, and what notice do we need?"), **the system shall** have Clavia take the columns those topics or that question need, and read them at once.

```rule
id: legal-review-column.add-first-columns.r.request-words-sent-documents-names-find
ears: event
uses: [legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.board-4-supplier-agreements, legal-review-column.add-first-columns.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- When the request (or the words sent with the documents) names what to find — topics ("
  - pm:request-2026-11-30-review-tables.md "— Clavia **adds those columns and reads them at once**."
```

#### legal-review-column.add-first-columns.r.a-request-that-says-what-to-find-adds-those-columns · No card and no preview for what the request asked
**While** the request gives direct details of what to find, **the system shall** add those columns without the question card and without a preview, read on every document at once.

```rule
id: legal-review-column.add-first-columns.r.a-request-that-says-what-to-find-adds-those-columns
ears: state
uses: [legal-review-column.preview.r.preview-only-from-add-column-and-add-columns, legal-review-reading.start]
cases: []
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "- G1 Request gives direct details of what to find → add those columns and read them at once."
```

#### legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia · Which columns a topic needs
**When** Clavia takes the columns a topic or a question needs, **the system shall** use the rows of kinds-review-column-topic, matched by meaning, and make a topic none of them covers into one new Free text column named from the topic, with the topic as its prompt.

```rule
id: legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia
ears: event
uses: [kind.review-column-topic.anything-else, kind.review-column-topic.renewal-notice-deadlines, legal-review-column.f.answer-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "A topic Clavia has no column for becomes **one** new column, named from the topic, with the topic as its prompt (B3.3, last row)."
```

A column a topic needs that depends on others (Notice deadline) is written with @mentions, and the
columns it mentions are added first (legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline).

#### legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used · A column the table already has is used
**When** any flow of Clavia's needs a column for a topic or a question, **the system shall** take the table's own column that answers it, whoever made that column and whether it is matched by name or by prompt, and never add a second one for it.

```rule
id: legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.from-template]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.after-a-template]
sources:
  - pm:request-2026-11-30-review-tables.md "Matched by meaning, not only by these words; and **a column already in the table that answers it is used, by its name or its prompt, whoever made it** (a template's, a renamed one, one Clavia made earlier)."
  - pm:request-2026-11-30-review-tables.md "(Fixes the prototype, which offered duplicates of the table's own columns.)"
```

This is the one rule every column flow of Clavia's cites (add-from-chat, offer-from-a-question, the
suggestions). Generate in Add columns is the one exception
(legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column).

#### legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat · What Thoughts and the chat say, and Undo
**When** Clavia adds the columns the request asked for, **the system shall** end Thoughts with "Added columns: <names> · N columns", say legal-review-column.add-first-columns.t.adding-for-what-you-asked with the reading row, and when the reading ends say legal-review-column.add-first-columns.t.added-for-what-you-asked with Undo, which removes those columns and their answers.

```rule
id: legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat
ears: event
uses: [legal-review-reading.start.r.the-reading-row-with-stop, legal-review-table.r.undo-stays-10-seconds, legal-review-column.add-first-columns.t.adding-for-what-you-asked, legal-review-column.add-first-columns.t.added-for-what-you-asked]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.board-4-supplier-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "- Thoughts: "
  - pm:request-2026-11-30-review-tables.md "with the reading row (B6.12), then "
  - pm:request-2026-11-30-review-tables.md "+ Undo (removes them and their answers)."
```

Undo is a second call that takes back what was added (legal-review-table.r.undo-stays-10-seconds).

#### legal-review-column.add-first-columns.r.if-request-question-clavia-answers-new · A question is answered from the new answers
**When** the request was a question and its columns are read, **the system shall** have Clavia answer it from the new answers (legal-review-chat.answer-from-the-table) and offer up to 3 suggestions (legal-review-chat.offer-suggestions).

```rule
id: legal-review-column.add-first-columns.r.if-request-question-clavia-answers-new
ears: event
uses: [legal-review-chat.answer-from-the-table, legal-review-chat.offer-suggestions]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- If the request was a question, Clavia then answers it from the new answers (B7), and offers up to 3 suggestions (B11)."
```

### When it does not

#### legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia · Rows and no columns, then always the card
**While** the request does not say exactly what to find (Clavia is not sure, has only an idea of what would be useful, or has none), **the system shall** open the table with its rows and no columns, say legal-review-column.add-first-columns.t.first-columns-asked, and always ask with the question card.

```rule
id: legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia
ears: state
uses: [conv.review-table-chat.r.every-choice-uses-the-existing-question-card, legal-review-column.add-first-columns.t.first-columns-asked]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia isn't sure, has only an idea of what would be useful, or has none — the table opens with **rows and no columns**, and Clavia **always** asks with the **question card** (B4):"
  - pm:request-2026-11-30-review-tables.md "- R4 When the request doesn't say exactly what to find (G1), the table opens with rows and no columns and Clavia asks with the EXISTING question card"
```

#### legal-review-column.add-first-columns.r.the-card-offers-1-to-3-suggestions · The card: 1 to 3 suggested columns, Something else, Skip
**When** Clavia asks for the first columns, **the system shall** show the question card "What should I look for in these documents?" with 1 to 3 suggested columns, each a short question with its column names ("When do they end or renew? — Renewal date, Notice period"), one marked Recommended, then Something else for the person's own question, and Skip.

```rule
id: legal-review-column.add-first-columns.r.the-card-offers-1-to-3-suggestions
ears: event
uses: [kind.review-table-card.what-should-i-look-for, chat-turn.r.question-card-something-else]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "with **1 to 3 suggested columns**, each as a short question with its column name ("
  - pm:request-2026-11-30-review-tables.md "one marked **Recommended**; **Something else** (type your own question); **Skip**."
```

The card is part 1's, with its keys 1 to 4 and Enter; nothing new is drawn
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card).

#### legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3 · A pick adds and reads at once; the card asks again until Skip or 3
**When** the person picks a suggestion, **the system shall** add its column or columns and read them at once, with Undo; Something else adds a column for the typed question (legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia); the card then asks again with the next suggestions, until the person presses Skip, which closes it, or has added 3 in a row. Skip with no suggestion picked closes it with legal-review-column.add-first-columns.t.skipped; Skip after a pick is legal-review-column.add-first-columns.r.skip-after-a-pick.

```rule
id: legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3
ears: event
uses: [legal-review-reading.start, legal-review-table.r.undo-stays-10-seconds, legal-review-column.add-first-columns.t.skipped]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words, legal-review-column.add-first-columns.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- Picking a suggestion adds that column (or those columns) and reads them at once, with Undo. Something else adds a column for the typed question (B3.3). The card then asks again with the next suggestions, until the person presses **Skip** or adds 3 in a row. Skip closes it: "
```

#### legal-review-column.add-first-columns.r.skip-after-a-pick · Skip after a suggestion was picked
**When** the person presses Skip on the card after picking one or more suggestions, **the system shall** close the card with no message, as the table has columns.

```rule
id: legal-review-column.add-first-columns.r.skip-after-a-pick
ears: event
uses: [legal-review-column.add-first-columns.t.skipped]
cases: [empty-input]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-column-skip-after-a-pick]
examples: [legal-review-column.add-first-columns.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "until the person presses **Skip** or adds 3 in a row. Skip closes it: "
```

The rule's sentence is the recommended answer of q.legal-review-column-skip-after-a-pick: the request gives the
Skip line once, and it says "No columns yet", which is not true after a pick.

#### legal-review-column.add-first-columns.r.under-card-message-reminds-can-add · Under the card, a reminder of the two buttons
**While** the card for the first columns shows, **the system shall** have the message under it say legal-review-column.add-first-columns.t.you-can-also-add.

```rule
id: legal-review-column.add-first-columns.r.under-card-message-reminds-can-add
ears: state
uses: [legal-review-column.add-first-columns.t.you-can-also-add, legal-review-column.add, legal-review-column.add-several]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- Under the card the message reminds: "
  - pm:request-2026-11-30-review-tables.md "You can also add columns yourself: + Add column for one, or Add columns to describe several."
```

### Which suggestions

#### legal-review-column.add-first-columns.r.suggestions-come-documents-request-hints · Suggestions come from the documents and the request's hints
**When** Clavia picks the card's suggestions, **the system shall** pick them from what kind of documents the rows mostly are and from what the request hints at, by the lists below.

```rule
id: legal-review-column.add-first-columns.r.suggestions-come-documents-request-hints
ears: event
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-column-what-mostly-means]
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Suggestions** come from what the documents are and what the request hints at:"
```

How many of the rows make "mostly" is q.legal-review-column-what-mostly-means.

#### legal-review-column.add-first-columns.r.mostly-ndas-confidentiality-obligation-end-law · Mostly NDAs
**While** the rows are mostly NDAs, **the system shall** suggest "When does the confidentiality obligation end?", "Which law governs them?" and "Who are the parties?".

```rule
id: legal-review-column.add-first-columns.r.mostly-ndas-confidentiality-obligation-end-law
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- mostly NDAs: "
  - pm:request-2026-11-30-review-tables.md "When does the confidentiality obligation end?"
  - pm:request-2026-11-30-review-tables.md "Who are the parties?"
```

#### legal-review-column.add-first-columns.r.mostly-dpas-sub-processors-approved-fast · Mostly DPAs
**While** the rows are mostly DPAs, **the system shall** suggest "How are sub-processors approved?", "How fast must a breach be reported?" and "Where is the data hosted?".

```rule
id: legal-review-column.add-first-columns.r.mostly-dpas-sub-processors-approved-fast
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.eight-dpas]
sources:
  - pm:request-2026-11-30-review-tables.md "- mostly DPAs: "
  - pm:request-2026-11-30-review-tables.md "How are sub-processors approved?"
  - pm:request-2026-11-30-review-tables.md "Where is the data hosted?"
```

#### legal-review-column.add-first-columns.r.otherwise-end-renew-liability-cap-can · Any other mix of documents
**While** the rows are neither mostly NDAs nor mostly DPAs, **the system shall** suggest first "When do they end or renew?", "What is the liability cap?" and "Can they be assigned?", then "Which law governs them?", "Can we end them early?" and "What are the payment terms?".

```rule
id: legal-review-column.add-first-columns.r.otherwise-end-renew-liability-cap-can
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- otherwise: "
  - pm:request-2026-11-30-review-tables.md "What is the liability cap?"
  - pm:request-2026-11-30-review-tables.md "Can we end them early?"
```

#### legal-review-column.add-first-columns.r.hint-request-comes-first-before-renewal · A hint in the request comes first
**When** the request hints at a topic ("before renewal season"), **the system shall** put the suggestion for that topic first ("When do they end or renew?"), and mark it Recommended.

```rule
id: legal-review-column.add-first-columns.r.hint-request-comes-first-before-renewal
ears: event
uses: [kind.review-column-topic.renewal-notice-deadlines]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-column-which-suggestion-is-recommended]
examples: [legal-review-column.add-first-columns.x.before-renewal-season]
sources:
  - pm:request-2026-11-30-review-tables.md "- a hint in the request comes first ("
```

That the first suggestion is the one marked Recommended is q.legal-review-column-which-suggestion-is-recommended.

#### legal-review-column.add-first-columns.r.never-column-table-already-never-person · Never a column the table has, never the person's own words
**While** Clavia picks suggestions, **the system shall** never suggest a column the table already has (legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used), never give the person's own words back, and make one suggestion per column.

```rule
id: legal-review-column.add-first-columns.r.never-column-table-already-never-person
ears: state
uses: [legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used, conv.review-table-chat.r.never-person-own-words-back-suggestion]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- Never a column the table already has, never the person's own words back, one suggestion per column."
```

## 3. Examples

```example
id: legal-review-column.add-first-columns.x.board-4-supplier-agreements
rules: [legal-review-column.add-first-columns.r.request-words-sent-documents-names-find, legal-review-column.add-first-columns.r.a-request-that-says-what-to-find-adds-those-columns, legal-review-column.add-first-columns.r.columns-topic-question-needs-topic-clavia, legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat]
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
id: legal-review-column.add-first-columns.x.which-renew-before-june
rules: [legal-review-column.add-first-columns.r.request-words-sent-documents-names-find, legal-review-column.add-first-columns.r.if-request-question-clavia-answers-new]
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
id: legal-review-column.add-first-columns.x.twelve-ndas-and-no-words
rules: [legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia, legal-review-column.add-first-columns.r.the-card-offers-1-to-3-suggestions, legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3, legal-review-column.add-first-columns.r.under-card-message-reminds-can-add, legal-review-column.add-first-columns.r.suggestions-come-documents-request-hints, legal-review-column.add-first-columns.r.mostly-ndas-confidentiality-obligation-end-law]
case: happy path
states: []
given:
  - Grace sends 12 NDAs with the words "set up a review for these"
when: the table is made
then:
  - the table opens with 12 rows and no columns, and Clavia says "Your review table is ready, with one row per document. What should I look for first?"
  - the card asks "What should I look for in these documents?" with "When does the confidentiality obligation end?", "Which law governs them?" and "Who are the parties?", one marked Recommended, then Something else and Skip; the message under it reads "You can also add columns yourself: + Add column for one, or Add columns to describe several."
  - Grace picks Which law governs them?; Governing law is added and read for the 12 NDAs, with Undo, and the card asks again with the next suggestions
  - read back: Grace reloads the chat; the table has a Governing law column with 12 answers
proof: none
```

```example
id: legal-review-column.add-first-columns.x.eight-dpas
rules: [legal-review-column.add-first-columns.r.mostly-dpas-sub-processors-approved-fast]
case: happy path
states: []
given:
  - Matt sends 8 DPAs and 1 MSA with no words of what to find
when: the card shows
then:
  - it suggests "How are sub-processors approved?", "How fast must a breach be reported?" and "Where is the data hosted?"
  - read back: after Matt picks How are sub-processors approved?, he reloads the chat; the table has a Sub-processors column with 9 answers
proof: none
```

```example
id: legal-review-column.add-first-columns.x.before-renewal-season
rules: [legal-review-column.add-first-columns.r.hint-request-comes-first-before-renewal]
case: happy path
states: []
given:
  - Grace sends 20 supplier agreements with "have a look at these before renewal season"
when: the card shows
then:
  - "When do they end or renew? — Renewal date, Notice period" is the first suggestion, marked Recommended
  - read back: after Grace picks it, she reloads the chat; the table has Renewal date and Notice period, read for all 20
proof: none
```

```example
id: legal-review-column.add-first-columns.x.grace-skips
rules: [legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3, legal-review-column.add-first-columns.r.skip-after-a-pick, legal-review-column.add-first-columns.r.otherwise-end-renew-liability-cap-can, legal-review-column.add-first-columns.r.never-column-table-already-never-person]
case: empty-input
states: []
given:
  - a new table of 20 supplier agreements has only Renewal date and Notice period, which Grace picked on the card
when: the card asks again, and Grace presses Skip
then:
  - the second card offered "What is the liability cap?" and "Can they be assigned?", never "When do they end or renew?" again
  - Skip closed the card; what it says waits on q.legal-review-column-skip-after-a-pick, and with the recommended answer it says nothing
  - read back: Grace reloads the chat; the table has only Renewal date and Notice period, and no card waits
proof: none
```

Whether the Skip line is said after columns were picked is legal-review-column.add-first-columns.r.skip-after-a-pick
(q.legal-review-column-skip-after-a-pick).

```example
id: legal-review-column.add-first-columns.x.after-a-template
rules: [legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used]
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
| legal-review-column.add-first-columns~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns a first column mentions are added before it, or were already there, and are not changed | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-first-columns~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-first-columns.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.add-first-columns.k.copy | copy | n/a: the first columns are new; a template's are added by legal-review-column.add-from-templates |
| legal-review-column.add-first-columns.k.outside | outside | n/a: the columns save inside the app and nothing is sent to anyone; the request and the documents go only to Clavia's model, about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-first-columns.k.who-may | who-may | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-column.add-first-columns.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.add-first-columns.k.time | time | legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat |
| legal-review-column.add-first-columns.k.empty-input | empty-input | legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia |
| legal-review-column.add-first-columns.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.add-first-columns.k.read-cap | read-cap | n/a: Clavia reads the new table's rows to see what the documents are, at most 10,000 (legal-review-table.r.at-most-10000-documents), and adds at most a request's worth of columns |
| legal-review-column.add-first-columns.k.numeric-range | numeric-range | conv.review-table-chat.r.clavia-never-hangs-limit-100-columns |
| legal-review-column.add-first-columns.k.lands-where | lands-where | n/a: the first columns go in the new table, in the order Clavia takes them, after any template's (legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first) |
| legal-review-column.add-first-columns.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-first-columns.t.adding-for-what-you-asked | screen.bot-turn | Adding the <A>, <B> and <C> columns for what you asked. | the columns are added and their reading runs, shown in the reading row with Stop | legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat | yes |
| legal-review-column.add-first-columns.t.added-for-what-you-asked | screen.bot-turn | I’ve added the <A>, <B> and <C> columns for what you asked, and read all N documents. You can edit or remove them from each column’s menu. + Undo | Undo takes the columns out with their answers; editing and removing are Edit column and Remove on each column's menu (screen.review-column-menu.edit-column, screen.review-column-menu.remove) | legal-review-column.add-first-columns.r.thoughts-added-columns-names-columns-chat | yes |
| legal-review-column.add-first-columns.t.first-columns-asked | screen.bot-turn | Your review table is ready, with one row per document. What should I look for first? | the table has its rows and no columns; the question card follows | legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia | yes |
| legal-review-column.add-first-columns.t.skipped | screen.question-card.skip | No columns yet. Ask a question, or use + Add column or Add columns in the table. | the card closes; the ways it names are the chat's box, + Add column (screen.review-table.add-column) and Add columns (screen.review-table.add-columns) | legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3 | yes |
| legal-review-column.add-first-columns.t.you-can-also-add | screen.bot-turn | You can also add columns yourself: + Add column for one, or Add columns to describe several. | both buttons are on the table: + Add column after the last column, Add columns in the toolbar, for who may change columns | legal-review-column.add-first-columns.r.under-card-message-reminds-can-add | yes |
| legal-review-column.add-first-columns.t.the-card | screen.question-card.option | What should I look for in these documents? — <question> — <column names>, one Recommended; Something else; Skip | a pick adds and reads its columns at once with Undo, then the card asks again | legal-review-column.add-first-columns.r.the-card-offers-1-to-3-suggestions | yes |

## 8. Open questions

```question
id: q.legal-review-column-what-mostly-means
blocks: [legal-review-column.add-first-columns.r.suggestions-come-documents-request-hints]
ask: The card suggests by what the rows mostly are (mostly NDAs, mostly DPAs). How many of the rows make "mostly"?
options: [more than half of the rows, by their contract type in the Repository or as Clavia reads them (recommended) | every row but one or two]
recommended: more than half of the rows, by their contract type in the Repository or as Clavia reads them
default_if_no_answer: more than half of the rows, by their contract type in the Repository or as Clavia reads them
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-column-which-suggestion-is-recommended
blocks: [legal-review-column.add-first-columns.r.hint-request-comes-first-before-renewal]
ask: Which of the card's suggestions is marked Recommended?
options: [the first one: the request's hint when there is one, else the first of the list for the documents (recommended) | the one Clavia judges most useful, wherever it sits]
recommended: the first one: the request's hint when there is one, else the first of the list for the documents
default_if_no_answer: the first one: the request's hint when there is one, else the first of the list for the documents
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-column-skip-after-a-pick
blocks: [legal-review-column.add-first-columns.r.skip-after-a-pick]
ask: Skip after one or two suggestions were picked: does the message still say No columns yet?
options: [no: after a pick, Skip only closes the card with no message, since the table has columns (recommended) | yes: the same words every time]
recommended: no: after a pick, Skip only closes the card with no message, since the table has columns
default_if_no_answer: no: after a pick, Skip only closes the card with no message, since the table has columns
door: two-way
level: edge
who: [product]
status: open
answer: none
```

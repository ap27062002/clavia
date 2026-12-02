---
id: legal-review-column.add-first-columns-from-the-card
kind: action
title: Ask for a new table's first columns with the question card
feature: feat.review-table-start.scope.first-columns-card
started_from: [screen.question-card.option]
started_by: []
thing: legal-review-column
verb: create
who_may: [actor.legal-admin, actor.lawyer]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row]
ours: no-code-yet
status: draft
old_ids: [legal-review-column.add-first-columns.k.empty-input -> legal-review-column.add-first-columns-from-the-card.k.empty-input, legal-review-column.add-first-columns.r.hint-request-comes-first-before-renewal -> legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal, legal-review-column.add-first-columns.r.mostly-dpas-sub-processors-approved-fast -> legal-review-column.add-first-columns-from-the-card.r.mostly-dpas-sub-processors-approved-fast, legal-review-column.add-first-columns.r.mostly-ndas-confidentiality-obligation-end-law -> legal-review-column.add-first-columns-from-the-card.r.mostly-ndas-confidentiality-obligation-end-law, legal-review-column.add-first-columns.r.never-column-table-already-never-person -> legal-review-column.add-first-columns-from-the-card.r.never-column-table-already-never-person, legal-review-column.add-first-columns.r.otherwise-end-renew-liability-cap-can -> legal-review-column.add-first-columns-from-the-card.r.otherwise-end-renew-liability-cap-can, legal-review-column.add-first-columns.r.request-doesnt-say-exactly-find-clavia -> legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia, legal-review-column.add-first-columns.r.skip-after-a-pick -> legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick, legal-review-column.add-first-columns.r.suggestions-come-documents-request-hints -> legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints, legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3 -> legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3, legal-review-column.add-first-columns.r.the-card-offers-1-to-3-suggestions -> legal-review-column.add-first-columns-from-the-card.r.the-card-offers-1-to-3-suggestions, legal-review-column.add-first-columns.r.under-card-message-reminds-can-add -> legal-review-column.add-first-columns-from-the-card.r.under-card-message-reminds-can-add, legal-review-column.add-first-columns.x.before-renewal-season -> legal-review-column.add-first-columns-from-the-card.x.before-renewal-season, legal-review-column.add-first-columns.x.eight-dpas -> legal-review-column.add-first-columns-from-the-card.x.eight-dpas, legal-review-column.add-first-columns.x.grace-skips -> legal-review-column.add-first-columns-from-the-card.x.grace-skips, legal-review-column.add-first-columns.x.twelve-ndas-and-no-words -> legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words, legal-review-column.add-first-columns.t.first-columns-asked -> legal-review-column.add-first-columns-from-the-card.t.first-columns-asked, legal-review-column.add-first-columns.t.skipped -> legal-review-column.add-first-columns-from-the-card.t.skipped, legal-review-column.add-first-columns.t.the-card -> legal-review-column.add-first-columns-from-the-card.t.the-card, legal-review-column.add-first-columns.t.you-can-also-add -> legal-review-column.add-first-columns-from-the-card.t.you-can-also-add]
---

# Ask for a new table's first columns with the question card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-first-columns-from-the-card.md](../../answers/legal-review-column-add-first-columns-from-the-card.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The question card's part of the first columns, split out of legal-review-column.add-first-columns by
chg.2026-11-30.split-add-first-columns: each pick on "What should I look for in these documents?" (screen.question-card.option) starts it. Clavia shows the card
for a new table whose request leaves open what to look for, after opening that table with rows only, using
part 1's existing question card
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card), with 1 to 3 suggested columns, Something
else and Skip. A pick adds its columns and reads them at once, with Undo, and the card asks again until Skip or 3
added in a row. The suggestions come from what the documents mostly are and from the request's hints, and never
repeat a column the table has (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).
When the request does say what to find, there is no card: that half is legal-review-column.add-first-columns-from-the-request.
Nothing of it is built (`ours: no-code-yet`). The removed page legal-review-column.add-first-columns keeps what the whole page said.

## 2. Rules

### When it does not

#### legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia · Rows and no columns, then always the card
**While** the request does not say exactly what to find (Clavia is not sure, has only an idea of what would be useful, or has none), **the system shall** open the table with its rows and no columns, say legal-review-column.add-first-columns-from-the-card.t.first-columns-asked, and always ask with the question card.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia
ears: state
uses: [conv.review-table-chat.r.every-choice-uses-the-existing-question-card, legal-review-column.add-first-columns-from-the-card.t.first-columns-asked]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia isn't sure, has only an idea of what would be useful, or has none — the table opens with **rows and no columns**, and Clavia **always** asks with the **question card** (B4):"
  - pm:request-2026-11-30-review-tables.md "- R4 When the request doesn't say exactly what to find (G1), the table opens with rows and no columns and Clavia asks with the EXISTING question card"
```

#### legal-review-column.add-first-columns-from-the-card.r.the-card-offers-1-to-3-suggestions · The card: 1 to 3 suggested columns, Something else, Skip
**When** Clavia asks for the first columns, **the system shall** show the question card "What should I look for in these documents?" with 1 to 3 suggested columns, each a short question with its column names ("When do they end or renew? — Renewal date, Notice period"), one marked Recommended, then Something else for the person's own question, and Skip.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.the-card-offers-1-to-3-suggestions
ears: event
uses: [kind.review-table-card.what-should-i-look-for, chat-turn.r.question-card-something-else]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "with **1 to 3 suggested columns**, each as a short question with its column name ("
  - pm:request-2026-11-30-review-tables.md "one marked **Recommended**; **Something else** (type your own question); **Skip**."
```

The card is part 1's, with its keys 1 to 4 and Enter; nothing new is drawn
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card).

#### legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3 · A pick adds and reads at once; the card asks again until Skip or 3
**When** the person picks a suggestion, **the system shall** add its column or columns and read them at once, with Undo; Something else adds a column for the typed question (legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia); the card then asks again with the next suggestions, until the person presses Skip, which closes it, or has added 3 in a row. Skip with no suggestion picked closes it with legal-review-column.add-first-columns-from-the-card.t.skipped; Skip after a pick is legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3
ears: event
uses: [legal-review-reading.start, legal-review-table.r.undo-stays-10-seconds, legal-review-column.add-first-columns-from-the-card.t.skipped]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words, legal-review-column.add-first-columns-from-the-card.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- Picking a suggestion adds that column (or those columns) and reads them at once, with Undo. Something else adds a column for the typed question (B3.3). The card then asks again with the next suggestions, until the person presses **Skip** or adds 3 in a row. Skip closes it: "
```

#### legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick · Skip after a suggestion was picked
**When** the person presses Skip on the card after picking one or more suggestions, **the system shall** close the card with no message, as the table has columns.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick
ears: event
uses: [legal-review-column.add-first-columns-from-the-card.t.skipped]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "until the person presses **Skip** or adds 3 in a row. Skip closes it: "
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

The rule's sentence is the PM's answer to q.legal-review-column-skip-after-a-pick (group 1): the request gives the Skip line once, and it says "No columns yet", which is not true
after a pick, so Skip after a pick says nothing.

#### legal-review-column.add-first-columns-from-the-card.r.under-card-message-reminds-can-add · Under the card, a reminder of the two buttons
**While** the card for the first columns shows, **the system shall** have the message under it say legal-review-column.add-first-columns-from-the-card.t.you-can-also-add.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.under-card-message-reminds-can-add
ears: state
uses: [legal-review-column.add-first-columns-from-the-card.t.you-can-also-add, legal-review-column.add, legal-review-column.add-several]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- Under the card the message reminds: "
  - pm:request-2026-11-30-review-tables.md "You can also add columns yourself: + Add column for one, or Add columns to describe several."
```

### Which suggestions

#### legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints · Suggestions come from the documents and the request's hints
**When** Clavia picks the card's suggestions, **the system shall** pick them from what kind of documents the rows mostly are and from what the request hints at, by the lists below; the rows are mostly of a kind when more than half of them are of it, by their contract type in the Repository or as Clavia reads them.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints
ears: event
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Suggestions** come from what the documents are and what the request hints at:"
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

"Mostly" means more than half of the rows, the PM's answer to q.legal-review-column-what-mostly-means (group 4).

#### legal-review-column.add-first-columns-from-the-card.r.mostly-ndas-confidentiality-obligation-end-law · Mostly NDAs
**While** the rows are mostly NDAs, **the system shall** suggest "When does the confidentiality obligation end?", "Which law governs them?" and "Who are the parties?".

```rule
id: legal-review-column.add-first-columns-from-the-card.r.mostly-ndas-confidentiality-obligation-end-law
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words]
sources:
  - pm:request-2026-11-30-review-tables.md "- mostly NDAs: "
  - pm:request-2026-11-30-review-tables.md "When does the confidentiality obligation end?"
  - pm:request-2026-11-30-review-tables.md "Who are the parties?"
```

#### legal-review-column.add-first-columns-from-the-card.r.mostly-dpas-sub-processors-approved-fast · Mostly DPAs
**While** the rows are mostly DPAs, **the system shall** suggest "How are sub-processors approved?", "How fast must a breach be reported?" and "Where is the data hosted?".

```rule
id: legal-review-column.add-first-columns-from-the-card.r.mostly-dpas-sub-processors-approved-fast
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.eight-dpas]
sources:
  - pm:request-2026-11-30-review-tables.md "- mostly DPAs: "
  - pm:request-2026-11-30-review-tables.md "How are sub-processors approved?"
  - pm:request-2026-11-30-review-tables.md "Where is the data hosted?"
```

#### legal-review-column.add-first-columns-from-the-card.r.otherwise-end-renew-liability-cap-can · Any other mix of documents
**While** the rows are neither mostly NDAs nor mostly DPAs, **the system shall** suggest first "When do they end or renew?", "What is the liability cap?" and "Can they be assigned?", then "Which law governs them?", "Can we end them early?" and "What are the payment terms?".

```rule
id: legal-review-column.add-first-columns-from-the-card.r.otherwise-end-renew-liability-cap-can
ears: state
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- otherwise: "
  - pm:request-2026-11-30-review-tables.md "What is the liability cap?"
  - pm:request-2026-11-30-review-tables.md "Can we end them early?"
```

#### legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal · A hint in the request comes first
**When** the request hints at a topic ("before renewal season"), **the system shall** put the suggestion for that topic first ("When do they end or renew?"), and mark it Recommended; with no hint, the first suggestion of the list for the documents is the one marked Recommended.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal
ears: event
uses: [kind.review-column-topic.renewal-notice-deadlines]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.before-renewal-season]
sources:
  - pm:request-2026-11-30-review-tables.md "- a hint in the request comes first ("
  - pm:request-2026-11-30-review-tables.md "The first one (Rec.)"
```

The first suggestion is the one marked Recommended, the PM's answer to
q.legal-review-column-which-suggestion-is-recommended (Hitansh Chandra, 2026-11-30).

#### legal-review-column.add-first-columns-from-the-card.r.never-column-table-already-never-person · Never a column the table has, never the person's own words
**While** Clavia picks suggestions, **the system shall** never suggest a column the table already has (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used), never give the person's own words back, and make one suggestion per column.

```rule
id: legal-review-column.add-first-columns-from-the-card.r.never-column-table-already-never-person
ears: state
uses: [legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used, conv.review-table-chat.r.never-person-own-words-back-suggestion]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-first-columns-from-the-card.x.grace-skips]
sources:
  - pm:request-2026-11-30-review-tables.md "- Never a column the table already has, never the person's own words back, one suggestion per column."
```

## 3. Examples

```example
id: legal-review-column.add-first-columns-from-the-card.x.twelve-ndas-and-no-words
rules: [legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia, legal-review-column.add-first-columns-from-the-card.r.the-card-offers-1-to-3-suggestions, legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3, legal-review-column.add-first-columns-from-the-card.r.under-card-message-reminds-can-add, legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints, legal-review-column.add-first-columns-from-the-card.r.mostly-ndas-confidentiality-obligation-end-law]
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
id: legal-review-column.add-first-columns-from-the-card.x.eight-dpas
rules: [legal-review-column.add-first-columns-from-the-card.r.mostly-dpas-sub-processors-approved-fast]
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
id: legal-review-column.add-first-columns-from-the-card.x.before-renewal-season
rules: [legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal]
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
id: legal-review-column.add-first-columns-from-the-card.x.grace-skips
rules: [legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3, legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick, legal-review-column.add-first-columns-from-the-card.r.otherwise-end-renew-liability-cap-can, legal-review-column.add-first-columns-from-the-card.r.never-column-table-already-never-person]
case: empty-input
states: []
given:
  - a new table of 20 supplier agreements has only Renewal date and Notice period, which Grace picked on the card
when: the card asks again, and Grace presses Skip
then:
  - the second card offered "What is the liability cap?" and "Can they be assigned?", never "When do they end or renew?" again
  - Skip closed the card and said nothing, since the table has columns
  - read back: Grace reloads the chat; the table has only Renewal date and Notice period, and no card waits
proof: none
```

The Skip line is not said after columns were picked (legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick, the PM's
answer to q.legal-review-column-skip-after-a-pick).

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add-first-columns-from-the-card~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns a first column mentions are added before it, or were already there, and are not changed | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-first-columns-from-the-card~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-card~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-card~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-first-columns-from-the-card.k.empty-input | empty-input | legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia |
| legal-review-column.add-first-columns-from-the-card.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.add-first-columns-from-the-card.k.copy | copy | n/a: the first columns are new; a template's are added by legal-review-column.add-from-templates |
| legal-review-column.add-first-columns-from-the-card.k.outside | outside | n/a: the columns save inside the app and nothing is sent to anyone; the request and the documents go only to Clavia's model, about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-first-columns-from-the-card.k.who-may | who-may | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-column.add-first-columns-from-the-card.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.add-first-columns-from-the-card.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.add-first-columns-from-the-card.k.read-cap | read-cap | n/a: Clavia reads the new table's rows to see what the documents are, at most 10,000 (legal-review-table.r.at-most-10000-documents), and adds at most a request's worth of columns |
| legal-review-column.add-first-columns-from-the-card.k.numeric-range | numeric-range | conv.review-table-chat.r.clavia-never-hangs-limit-100-columns |
| legal-review-column.add-first-columns-from-the-card.k.lands-where | lands-where | n/a: the first columns go in the new table, in the order Clavia takes them, after any template's (legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first) |
| legal-review-column.add-first-columns-from-the-card.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns-from-the-card.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-first-columns-from-the-card.k.time | time | legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3 |
| legal-review-column.add-first-columns-from-the-card.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-first-columns-from-the-card.t.first-columns-asked | screen.bot-turn | Your review table is ready, with one row per document. What should I look for first? | the table has its rows and no columns; the question card follows | legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia | yes |
| legal-review-column.add-first-columns-from-the-card.t.skipped | screen.question-card.skip | No columns yet. Ask a question, or use + Add column or Add columns in the table. | the card closes; the ways it names are the chat's box, + Add column (screen.review-table.add-column) and Add columns (screen.review-table.add-columns) | legal-review-column.add-first-columns-from-the-card.r.the-card-asks-again-until-skip-or-3 | yes |
| legal-review-column.add-first-columns-from-the-card.t.you-can-also-add | screen.bot-turn | You can also add columns yourself: + Add column for one, or Add columns to describe several. | both buttons are on the table: + Add column after the last column, Add columns in the toolbar, for who may change columns | legal-review-column.add-first-columns-from-the-card.r.under-card-message-reminds-can-add | yes |
| legal-review-column.add-first-columns-from-the-card.t.the-card | screen.question-card.option | What should I look for in these documents? — <question> — <column names>, one Recommended; Something else; Skip | a pick adds and reads its columns at once with Undo, then the card asks again | legal-review-column.add-first-columns-from-the-card.r.the-card-offers-1-to-3-suggestions | yes |

## 8. Open questions

```question
id: q.legal-review-column-what-mostly-means
blocks: [legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints]
ask: The card suggests by what the rows mostly are (mostly NDAs, mostly DPAs). How many of the rows make "mostly"?
options: [more than half of the rows, by their contract type in the Repository or as Clavia reads them (recommended) | every row but one or two]
recommended: more than half of the rows, by their contract type in the Repository or as Clavia reads them
default_if_no_answer: more than half of the rows, by their contract type in the Repository or as Clavia reads them
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: more than half of the rows, by their contract type in the Repository or as Clavia reads them, carried into legal-review-column.add-first-columns-from-the-card.r.suggestions-come-documents-request-hints
```

```question
id: q.legal-review-column-which-suggestion-is-recommended
blocks: [legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal]
ask: Which of the card's suggestions is marked Recommended?
options: [the first one: the request's hint when there is one, else the first of the list for the documents (recommended) | the one Clavia judges most useful, wherever it sits]
recommended: the first one: the request's hint when there is one, else the first of the list for the documents
default_if_no_answer: the first one: the request's hint when there is one, else the first of the list for the documents
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "The first one (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: the first one: the request's hint when there is one, else the first of the list for the documents, carried into legal-review-column.add-first-columns-from-the-card.r.hint-request-comes-first-before-renewal
```

```question
id: q.legal-review-column-skip-after-a-pick
blocks: [legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick]
ask: Skip after one or two suggestions were picked: does the message still say No columns yet?
options: [no: after a pick, Skip only closes the card with no message, since the table has columns (recommended) | yes: the same words every time]
recommended: no: after a pick, Skip only closes the card with no message, since the table has columns
default_if_no_answer: no: after a pick, Skip only closes the card with no message, since the table has columns
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: no: after a pick, Skip only closes the card with no message, since the table has columns, carried into legal-review-column.add-first-columns-from-the-card.r.skip-after-a-pick
```

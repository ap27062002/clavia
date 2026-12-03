---
id: legal-review-row.add-from-the-repository
kind: action
thing: legal-review-row
verb: domain
title: Tick signed documents in Add from Repository to add to a review table
feature: feat.review-table-documents.scope.pickers
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-repository-picker.add]
started_by: [legal-review-table.start-from-found-documents, legal-review-row.add-from-chat]
touches: [legal-review-row.l.repository-document]
writes_fields: [legal-review-row.f.source, legal-review-row.f.repository-document]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.add.r.the-repository-picker -> legal-review-row.add-from-the-repository.r.the-repository-picker, legal-review-row.add.r.picker-search-matches-name-or-counterparty -> legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty, legal-review-row.add.r.the-header-tick-selects-every-match -> legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match, legal-review-row.add.r.picker-empty-no-documents-match -> legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match, legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open -> legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open, legal-review-row.add.r.a-document-gone-before-the-add-is-left-out -> legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out, legal-review-row.add.x.matt-adds-two-ndas -> legal-review-row.add-from-the-repository.x.matt-adds-two-ndas, legal-review-row.add.x.no-match-in-the-picker -> legal-review-row.add-from-the-repository.x.no-match-in-the-picker, legal-review-row.add.x.one-nda-was-deleted -> legal-review-row.add-from-the-repository.x.one-nda-was-deleted, legal-review-row.add~legal-review-row.l.repository-document -> legal-review-row.add-from-the-repository~legal-review-row.l.repository-document, legal-review-row.add.k.empty-input -> legal-review-row.add-from-the-repository.k.empty-input, legal-review-row.add.k.deleted-link -> legal-review-row.add-from-the-repository.k.deleted-link, legal-review-row.add.t.over-the-document-limit -> legal-review-row.add-from-the-repository.t.over-the-document-limit, legal-review-row.add.t.picker-lead -> legal-review-row.add-from-the-repository.t.picker-lead, legal-review-row.add.t.picker-empty -> legal-review-row.add-from-the-repository.t.picker-empty]
---

# Tick signed documents in Add from Repository to add to a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-from-the-repository.md](../../answers/legal-review-row-add-from-the-repository.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add for signed documents that
come from the Repository: Add files › Add from Repository opens the Add from Repository picker (the menu item's words since dec.2026-12-02.add-files-has-seven-ways), where the documents the person may open
are listed to filter, search and tick, and Add N rows adds them; a table started from a search
(legal-review-table.start-from-found-documents) and a confirmed chat add (legal-review-row.add-from-chat) add Repository
documents too. A document gone before the add is left out. The documents become rows at the end of the table and
are read for every column as legal-review-row.add-as-rows says. Nothing of it is built (`ours: no-code-yet`). The removed page
legal-review-row.add keeps what the whole page said.

## 2. Rules

#### legal-review-row.add-from-the-repository.r.the-repository-picker · Add from Repository lists signed documents to tick
**When** a person who may add documents picks Repository, **the system shall** open Add from Repository, "Tick the documents to add. Each one becomes a row, read for every column.", with the Type, Counterparty, Status and Created at filters, the list columns Document, Type, Counterparty, Status and Created at, and Add N rows; its filters combine as the Repository list's do (legal-repository-document.r.chips-or-within-and-and-across).

```rule
id: legal-review-row.add-from-the-repository.r.the-repository-picker
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-row.f.repository-document, legal-repository-document.r.chips-or-within-and-and-across, legal-repository-document.r.a-chip-offers-only-values-in-use]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.matt-adds-two-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column."
  - pm:request-2026-11-30-review-tables.md "Filters, each a menu with ticks and counts: **Type**, **Counterparty**"
  - pm:request-2026-11-30-review-tables.md "List columns: Document, Type, Counterparty, Status, Created at."
```

Its heading sorts and the whole-row tick are screen rows (screen.review-repository-picker); Add N rows
is off with nothing ticked or over the limit (legal-review-table.r.at-most-10000-documents).

#### legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty · The picker's search matches name or counterparty
**When** a person types in Search documents, **the system shall** list the documents whose name or counterparty holds the words, within the picker's filters.

```rule
id: legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty
ears: event
uses: [legal-repository-document.r.chips-or-within-and-and-across]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.matt-adds-two-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "matches the document's name or counterparty."
```

#### legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match · The picker's header tick selects every match
**When** the picker's header tick box is ticked, **the system shall** tick every document that matches the current filters and search, not only those on screen, and unticking it clears only those.

```rule
id: legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match
ears: event
uses: [legal-repository-document.r.chips-or-within-and-and-across]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.matt-adds-two-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "The header tick box selects **every match of the current filters**; unticking it clears only those."
```

#### legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match · The picker says when nothing matches
**While** no Repository document matches the picker's filters, **the system shall** show "No documents match these filters. Clear a filter to see more." with Add N rows off.

```rule
id: legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match
ears: state
uses: [legal-repository-document.r.chips-or-within-and-and-across]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.no-match-in-the-picker]
sources:
  - pm:request-2026-11-30-review-tables.md "No documents match these filters. Clear a filter to see more."
```

#### legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open · The picker lists only what the person may open
**The system shall** list in the Repository picker only the signed documents the person may open in the Repository (legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.access-by-source-and-share), and refuse on the server a Repository document they may not open.

```rule
id: legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open
ears: ubiquitous
uses: [legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.access-by-source-and-share]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.matt-adds-two-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "The Repository picker lists only what the person may open there. (Repository: signed documents, Legal only.)"
```

Once a row, the document is opened in the table by the people the table lets open it
(legal-review-table.c.may-open-the-document).

#### legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out · A document gone before the add is left out
**If** a ticked Repository document is deleted, or the person may no longer open it, by the time Add N rows is pressed, **then the system shall** refuse it on the server, add the others, and say how many were left out.

```rule
id: legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out
ears: unwanted
uses: [legal-review-row.f.repository-document, legal-repository-document.r.access-by-source-and-share]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-repository.x.one-nda-was-deleted]
sources:
  - pm:request-2026-11-30-review-tables.md "The Repository picker lists only what the person may open there."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

A table archived or deleted while the picker is open refuses the whole add
(legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents,
legal-review-table.r.losing-access-closes-the-table-with-its-message).

## 3. Examples

```example
id: legal-review-row.add-from-the-repository.x.matt-adds-two-ndas
rules: [legal-review-row.add-from-the-repository.r.the-repository-picker, legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty, legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match, legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open]
case: happy path
states: []
given:
  - the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena
when: Matt opens Add files › Add from Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows
then:
  - the list shows the 2 Brightline NDAs; Lena's NDA is never listed
  - both are ticked and become 2 rows at the end
  - read back: Grace opens the table and sees the 2 Brightline NDA rows
proof: none
```

```example
id: legal-review-row.add-from-the-repository.x.no-match-in-the-picker
rules: [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match]
case: empty-input
states: []
given:
  - Matt has Add from Repository open
when: he sets Type: Data Processing Agreement and Created at: Last 30 days, and no signed DPA is that new
then:
  - the list says "No documents match these filters. Clear a filter to see more."
  - Add N rows stays off
  - read back: the table has no new row when Matt closes the picker
proof: none
```

```example
id: legal-review-row.add-from-the-repository.x.one-nda-was-deleted
rules: [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out]
case: deleted-link
states: []
given:
  - Matt has ticked 3 NDAs in Add from Repository; a Legal Admin deletes one of them from the Repository a moment later
when: Matt presses Add 3 rows
then:
  - 2 rows are made and Matt is told 1 document was left out
  - read back: Grace opens the table and has the 2 new rows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-the-repository~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | the Repository document is not changed or copied; the row reads it where it is | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open | decided | see legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |

## 5. People part way through
None: people's assigned rows stay theirs, and the new rows are nobody's until assigned, as legal-review-row.add-as-rows says (its part-way row on legal-review-row.s.assigned).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-from-the-repository.k.empty-input | empty-input | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match |
| legal-review-row.add-from-the-repository.k.deleted-link | deleted-link | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out |
| legal-review-row.add-from-the-repository.k.same-time | same-time | legal-review-row.add-as-rows.r.two-adds-at-once-both-land |
| legal-review-row.add-from-the-repository.k.outside | outside | n/a: the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start) |
| legal-review-row.add-from-the-repository.k.server-check | server-check | legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents |
| legal-review-row.add-from-the-repository.k.time | time | n/a: the rows are made when the files are sent; no timer or date changes them |
| legal-review-row.add-from-the-repository.k.bad-input | bad-input | legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else |
| legal-review-row.add-from-the-repository.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-the-repository.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-the-repository.k.read-cap | read-cap | n/a: the add reads only the files and documents picked, at most 10,000 (legal-review-table.r.at-most-10000-documents); the picker lists the Repository as the Repository list loads it |
| legal-review-row.add-from-the-repository.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-the-repository.k.lost-answer | lost-answer | legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once |
| legal-review-row.add-from-the-repository.k.input-while-busy | input-while-busy | legal-review-row.add-as-rows.x.a-reading-is-running |
| legal-review-row.add-from-the-repository.k.copy | copy | n/a: a row is copied only by legal-review-table.duplicate, which adds its rows through legal-review-row.add-as-rows |
| legal-review-row.add-from-the-repository.k.who-may | who-may | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |
| legal-review-row.add-from-the-repository.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-from-the-repository.t.over-the-document-limit | screen.review-repository-picker.add | That would take the table over 10,000 documents. | none of the picked documents is added; the table keeps the rows it had | legal-review-table.r.at-most-10000-documents | n/a: no code yet |
| legal-review-row.add-from-the-repository.t.picker-lead | screen.review-repository-picker.add | Tick the documents to add. Each one becomes a row, read for every column. | each ticked signed document becomes a row at the end, and every column is read for it | legal-review-row.add-from-the-repository.r.the-repository-picker | n/a: no code yet |
| legal-review-row.add-from-the-repository.t.picker-empty | screen.review-repository-picker.add | No documents match these filters. Clear a filter to see more. | no Repository document the person may open matches; Clear (screen.review-repository-picker.clear) resets the filters | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-add-a-document-gone-before-the-add
blocks: [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out]
ask: A Repository document ticked in the picker is deleted, or unshared from the person, before Add N rows is pressed. What happens?
options: [the others are added and the person is told how many were left out | the whole add is refused and the picker reloads]
recommended: the others are added and the person is told how many were left out
default_if_no_answer: the others are added and the person is told how many were left out
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: the others are added and the person is told how many were left out, carried into legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out
```

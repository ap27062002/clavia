---
id: legal-review-table.start-from-a-template
kind: action
thing: legal-review-table
verb: create
title: Start a review table from one or more templates
feature: feat.review-table-start.scope.from-the-create-page
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-create-page.send]
started_by: [legal-review-chat.send-from-the-create-page]
touches: [legal-review-table.l.chat, legal-review-table.l.templates-used]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated, legal-review-table.f.sources]
writes_history: []
edits_kinds: []
reads: [legal-review-template]
ours: no-code-yet
status: draft
old_ids: [legal-review-table.start-from-a-template.r.each-chosen-template-becomes-a-chip -> legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip]
---

# Start a review table from one or more templates

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-a-template.md](../../answers/legal-review-table-start-from-a-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal person picks a review-table template's fields in "Review table templates" (New review table ›
Start from a template), field by field (dec.2026-12-02.templates-are-picked-field-by-field), or names a
template in their words ("use my NDA renewal template"). The picker shows the templates on the left and the
open template's fields on the right, each with its answer type and a tick box, with Select all and N of M fields
selected; its button says Add columns. The template, with the fields picked, is a chip on the Create page, titled
New review table; Send opens a new chat (legal-review-chat.send-from-the-create-page)
and Clavia makes the table: the picked fields first, as columns (a template holds no instructions, dec.2026-11-30.a-review-template-holds-only-its-columns), read for every document
(legal-review-column.add-from-templates), then the request's own topics without repeating a column
(legal-review-column.add-first-columns-from-the-request). With no documents yet, Clavia asks for them first. The table is
made, owned and opened as any start makes it
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip · The template's picked fields become a chip, and Send adds them as columns
**When** a person ticks fields of a template in "Review table templates" (each field with its answer type, Select all ticking every field of the open template, and N of M fields selected counting the ticks) and presses Add columns, **the system shall** open the Create page with the template as a chip holding the fields picked, and Send shall make the table with those fields as its first columns; Add columns is off while no field is ticked.

```rule
id: legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip
ears: event
uses: [legal-review-template.f.columns, legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen]
cases: []
states: []
status: decided
decision: dec.2026-12-02.templates-are-picked-field-by-field
questions: []
examples: [legal-review-table.start-from-a-template.x.nda-renewals-and-dpas]
sources:
  - pm:request-2026-11-30-review-tables.md "**At the start:** each chosen template becomes a chip on the Create page (9.1); Send makes the table with their columns."
  - pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template."
  - pm:request-2026-12-02-review-tables-new-design.md "The picker has its templates on the left. The right side shows the open template's fields, each with its answer type and a tick box, plus Select all and "
  - pm:request-2026-12-02-review-tables-new-design.md "The button says Add columns."
  - pm:request-2026-12-02-review-tables-new-design.md "Start from a template keeps the Create page ("
```

A chip's × takes its template off before Send (legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen);
only the fields still chipped at Send are used. Add columns off with no field ticked follows the PM's group 7 rule
(a control with nothing to act on is off), as the old Use N templates was.

#### legal-review-table.start-from-a-template.r.fields-of-several-templates · Fields picked from more than one template
**When** a person ticks fields of one template, opens another on the left and ticks fields there too, **the system shall** keep the ticks of each template, count N of M for the open template only, and on Add columns put every ticked field on the Create page, template by template, in the order the templates were ticked.

```rule
id: legal-review-table.start-from-a-template.r.fields-of-several-templates
ears: event
uses: [legal-review-template.f.columns]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-12-02.templates-are-picked-field-by-field
questions: []
examples: [legal-review-table.start-from-a-template.x.fields-of-two-templates]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The picker has its templates on the left. The right side shows the open template's fields, each with its answer type and a tick box, plus Select all and "
  - pm:request-2026-12-02-review-tables-new-design.md "yes. Ticks are kept per template; Add columns adds every ticked field, template by template; N of M counts the open template."
```

#### legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first · The templates' columns come first, then the request's own
**When** a table is made from a start that names templates, **the system shall** add the templates' picked fields first, as columns, and no instructions (a template holds none), and read them for every document (legal-review-column.add-from-templates), record the templates as used (legal-review-table.f.templates-used), then add the request's own topics after them without repeating a column that is already there (legal-review-column.add-first-columns-from-the-request); the table is owned, Active and restricted as any start makes it (legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens).

```rule
id: legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first
ears: event
uses: [legal-review-table.f.templates-used, legal-review-template.f.columns, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.chat]
cases: [lands-where]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.a-review-template-holds-only-its-columns
questions: []
examples: [legal-review-table.start-from-a-template.x.nda-renewals-and-dpas, legal-review-table.start-from-a-template.x.template-and-its-own-topic]
sources:
  - pm:request-2026-11-30-review-tables.md "**Start from a template:** the templates' columns are added first and read (A27.3); the request's own topics are added after them, without repeating a column."
  - pm:request-2026-11-30-review-tables.md "Template save only carries the question"
  - pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template."
```

The request said a template's instructions come with it; the PM took instructions out of templates
(dec.2026-11-30.a-review-template-holds-only-its-columns). Instructions the person's words ask for are saved on the new table as any instruction is
(legal-review-instruction.save).

Two chosen templates that hold a column of the same name add it once, as Add columns › From a template does
(legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice).

#### legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them · With no documents yet, Clavia asks for them
**When** a start from a template is sent with no documents, **the system shall** ask for them (legal-review-table.start-from-a-template.t.which-documents-should-i-use) and carry the chosen templates on to the next documents sent in the chat.

```rule
id: legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them
ears: event
uses: [legal-review-template.f.columns]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-template.x.no-documents-yet]
sources:
  - pm:request-2026-11-30-review-tables.md "With no documents yet, Clavia asks for them:"
  - pm:request-2026-11-30-review-tables.md "After documents (Rec.)"
```

The request says Send "makes the table with their columns" and also that Clavia asks for documents
first; the table is made only once the documents come (q.legal-review-table-template-start-with-no-documents, answered).

#### legal-review-table.start-from-a-template.r.template-named-words-use-my-nda · A template named in a new request is used as a chosen one
**When** the words of a new request on Home or the Create page name one of the person's templates, **the system shall** use it as if it had been chosen in the picker (legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first).

```rule
id: legal-review-table.start-from-a-template.r.template-named-words-use-my-nda
ears: event
uses: [legal-review-template.c.may-see, legal-review-template.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-template.x.named-on-home]
sources:
  - pm:request-2026-11-30-review-tables.md "is used the same way."
```

## 3. Examples

```example
id: legal-review-table.start-from-a-template.x.nda-renewals-and-dpas
rules: [legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip, legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace has the template "NDA renewals" with the fields Renewal date (Date), Notice period (Free text) and Governing law (Single select)
when: she opens NDA renewals in the picker, ticks Renewal date and Notice period, reads 2 of 3 fields selected, presses Add columns, adds 6 NDAs from the Repository on the Create page and presses Send
then:
  - the Create page showed the chip NDA renewals and "6 documents from the Repository"
  - the table has 6 rows and the columns Renewal date and Notice period, both being read; no Governing law
  - the table has no instruction: the template holds none
  - read back: Grace opens Add columns › From a template in the table; Renewal date and Notice period say Already in the table, and Governing law can still be ticked
proof: none
```

```example
id: legal-review-table.start-from-a-template.x.fields-of-two-templates
rules: [legal-review-table.start-from-a-template.r.fields-of-several-templates]
case: happy path
states: []
given:
  - Grace has "NDA renewals" (Renewal date, Notice period, Governing law) and "DPA basics" (Governing law, Sub-processors)
when: she ticks Renewal date in NDA renewals, opens DPA basics, ticks Sub-processors and presses Add columns
then:
  - the chips hold the ticked fields of both templates, template by template
  - read back: Grace sends the Create page with 3 NDAs; the new table's first columns are the fields the chips held
proof: none
```

```example
id: legal-review-table.start-from-a-template.x.template-and-its-own-topic
rules: [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace chooses "NDA renewals" and attaches 4 NDAs
when: she sends "and the liability cap and the notice period"
then:
  - the table's columns are Renewal date, Notice period and Governing law from the template, then Liability cap
  - no second Notice period column is added
  - read back: Grace reopens the table from the list; it has those 4 columns in that order
proof: none
```

```example
id: legal-review-table.start-from-a-template.x.no-documents-yet
rules: [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them]
case: empty-input
states: []
given:
  - Grace chooses "NDA renewals" and presses Send with no documents and no words
when: the new chat opens with "Set up a review table from the NDA renewals template."
then:
  - Clavia says "Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive."
  - she then uploads 3 NDAs and sends them: the table is made with the template's columns and 3 rows
  - read back: Grace opens Review Tables; the new table lists Documents 3
proof: none
```

```example
id: legal-review-table.start-from-a-template.x.named-on-home
rules: [legal-review-table.start-from-a-template.r.template-named-words-use-my-nda]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace owns the template "NDA renewals" and is on Home
when: she attaches 5 NDAs and sends "use my NDA renewal template on these"
then:
  - the table is made with the template's columns first, as if she had picked it
  - read back: Grace reopens the table from the list; its first columns are the template's
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-template~legal-review-table.l.chat | legal-review-table.l.chat | keep | the new chat Send opens holds the table and shows its card | legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first | decided | see legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first |
| legal-review-table.start-from-a-template~legal-review-table.l.templates-used | legal-review-table.l.templates-used | keep | each template used is unchanged; the table records it, so Add columns › From a template shows its fields as Already in the table here | legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first | decided | see legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-template~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a new table has no assigned rows, and a template carries no assignments | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-11-30-review-tables.md "No documents, no answers." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.start-from-a-template.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-a-template.k.copy | copy | n/a: a template's columns are copied into the table by legal-review-column.add-from-templates; the template itself is never copied |
| legal-review-table.start-from-a-template.k.outside | outside | n/a: nothing is sent out of the app |
| legal-review-table.start-from-a-template.k.who-may | who-may | legal-review-table.r.for-the-legal-team-only |
| legal-review-table.start-from-a-template.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.start-from-a-template.k.time | time | n/a: the table is made at once; no date or timer changes what it does |
| legal-review-table.start-from-a-template.k.empty-input | empty-input | legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them |
| legal-review-table.start-from-a-template.k.deleted-link | deleted-link | n/a: a review-table template can't be deleted in this version, so a chipped template is still there at Send |
| legal-review-table.start-from-a-template.k.part-done | part-done | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-a-template.k.call-fails | call-fails | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-a-template.k.lands-where | lands-where | legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first |
| legal-review-table.start-from-a-template.k.lost-answer | lost-answer | legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working |
| legal-review-table.start-from-a-template.k.read-cap | read-cap | n/a: it reads only the templates chipped or named, one by one; the picker lists the first 50 (legal-review-template.r.the-picker-lists-the-first-50-newest-first) |
| legal-review-table.start-from-a-template.k.too-many-columns | too-many-columns | legal-review-table.r.at-most-100-columns |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.start-from-a-template.t.which-documents-should-i-use | screen.composer.send | Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive. | the chosen templates wait in the chat; the next documents sent, from the ask box's + (screen.composer.add), make the table with the templates' columns | legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-template-start-with-no-documents
blocks: [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them]
ask: A start from a template is sent with no documents. Is the table made at once with the templates' columns and no rows, or only once documents are sent?
options: [only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns (recommended) | at once, with the templates' columns and no rows, beside the chat, and the documents sent next become its rows]
recommended: only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns
default_if_no_answer: only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "After documents (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the table is made only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns, carried into legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them
```



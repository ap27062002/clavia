---
id: legal-review-template.create
kind: action
thing: legal-review-template
verb: create
title: Save a review table as a template
feature: feat.review-table-templates.scope.save-as-template
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-save-template-dialog.save]
started_by: []
touches: [legal-review-template.l.owner]
writes_fields: [legal-review-template.f.name, legal-review-template.f.owner, legal-review-template.f.all-legal, legal-review-template.f.columns, legal-review-template.f.made-on]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Save a review table as a template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-template-create.md](../../answers/legal-review-template-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin picks Save › Save as template in the table's header. "Save as
template" asks for a Name ("e.g. NDA renewals"); a Legal Admin also sees Available to all Legal. On Save
template, what the table asks of its documents (its columns as they are set up, and never its instructions,
dec.2026-11-30.a-review-template-holds-only-its-columns) is saved as a template owned by that person, and nothing of its documents or answers
(legal-review-template.r.what-a-template-keeps), and "Saved template “<name>”" shows with Undo. The
template is then offered in the template picker to its owner, or to every Legal person when made
available to all Legal (legal-review-template.r.which-templates-a-person-sees). The Save menu holds Save as
template only: there is no save to the Repository, and Save to Vault waits until the Vault exists
(dec.2026-12-02.repository-is-import-only-and-the-vault-is-later). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-template.create.r.save-save-template-owner-edit-legal · Save as template is for the owner, Edit and Legal Admins
**The system shall** show Save › Save as template, and accept a save, only from the table's owner, an Edit person or a Legal Admin, and only while the table is Active.

```rule
id: legal-review-template.create.r.save-save-template-owner-edit-legal
ears: ubiquitous
uses: [legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-template.create.x.omar-has-no-save, legal-review-template.create.x.grace-saves-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "**Save › Save as template**, for the owner, Edit and Legal Admins."
```

The server refuses a save from anyone else (legal-review-table.r.the-server-checks-every-action). Clavia
never saves a template (conv.review-table-chat.r.share-change-roles-export-save-template).

#### legal-review-template.create.r.the-name-and-available-to-all-legal · The Name box, and Available to all Legal for a Legal Admin
**When** a person opens "Save as template", **the system shall** ask for a Name (with "e.g. NDA renewals" in the empty box), save on Enter or Save template, keep the focus in the box while it is empty, close on Cancel with nothing saved, and show a Legal Admin, and only a Legal Admin, the tick Available to all Legal, off by default; a name the person already sees in the picker (their own template, or one available to all Legal) is saved as typed, and the picker then shows both, each with its column count.

```rule
id: legal-review-template.create.r.the-name-and-available-to-all-legal
ears: event
uses: [legal-review-template.f.name, legal-review-template.f.all-legal, legal-review-table.c.is-legal-admin]
cases: [empty-input, who-may]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-template.create.x.grace-saves-nda-renewals, legal-review-template.create.x.an-empty-name, legal-review-template.create.x.matt-makes-it-available-to-all]
sources:
  - pm:request-2026-11-30-review-tables.md "Enter saves; an empty name keeps focus there). A Legal Admin also sees **Available to all Legal**."
  - pm:request-2026-11-30-review-tables.md "**Save template**. Then"
  - pm:request-2026-12-02-review-tables-new-design.md "Save as template keeps its dialog (Name, Available to all Legal)."
```

The new design saves a template at once with no dialog; the PM kept the dialog (dec.2026-12-02.review-tables-follow-the-new-design).

A template named as another one the person sees is saved as typed, and the picker tells them apart by their column
counts: the PM's answer to q.legal-review-template-a-name-taken-already (group 4).

#### legal-review-template.create.r.who-saves · Save template keeps the columns only, owned by the person who saved it
**When** a person presses Save template, **the system shall** save the table's columns, in the table's order, a preview column among them like any other, and never its instructions, as a new template (legal-review-template.r.what-a-template-keeps), owned by that person, available to all Legal only when a Legal Admin ticked it, and show legal-review-template.create.t.saved-template with Undo; the table itself does not change.

```rule
id: legal-review-template.create.r.who-saves
ears: event
uses: [legal-review-template.f.owner, legal-review-template.f.all-legal, legal-review-template.f.columns, legal-review-template.r.what-a-template-keeps]
cases: [lands-where]
states: []
status: decided
decision: dec.2026-11-30.a-review-template-holds-only-its-columns
questions: []
examples: [legal-review-template.create.x.grace-saves-nda-renewals, legal-review-template.create.x.matt-makes-it-available-to-all]
sources:
  - pm:request-2026-11-30-review-tables.md "F4 Save as template kept (design being updated): owner and Edit; saves column names, prompts, types, options, instructions;"
  - pm:request-2026-11-30-review-tables.md "Then"
  - pm:request-2026-11-30-review-tables.md "Template save only carries the question"
```

The decisions log's F4 names the owner and Edit; the description adds Legal Admins and is the later word
(legal-review-template.create.r.save-save-template-owner-edit-legal). F4 and the request put the table's instructions in
the template too; the PM took them out (Template save only carries the question, dec.2026-11-30.a-review-template-holds-only-its-columns). A preview column not
yet run on every document is saved like any other column of the table: the PM's answer to
q.legal-review-template-a-preview-column (group 10).

#### legal-review-template.create.r.one-press-makes-one-template · One press of Save template makes one template
**While** a Save template press waits for its answer, **the system shall** keep Save template off, so a second press makes nothing; **if** the answer is lost, **then** it shall look again for up to 10 seconds whether the template was saved, show legal-review-template.create.t.saved-template if it was, and else keep the box open with the name and say legal-review-template.create.t.couldnt-save, so a new press makes one template.

```rule
id: legal-review-template.create.r.one-press-makes-one-template
ears: state
uses: [legal-review-template.f.name, legal-review-template.create.t.saved-template, legal-review-template.create.t.couldnt-save]
cases: [same-time, lost-answer]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-template.create.x.the-save-answer-is-lost]
sources:
  - pm:request-2026-11-30-review-tables.md "**Save template**. Then"
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
```

It answers q.legal-review-template-saved-twice-or-lost (group 6): keep showing the work while it looks again briefly, never make a second copy on a retry. The
words of the failure line are ours (group 1).

#### legal-review-template.create.r.undo-takes-the-template-back · Undo takes the template back
**When** the person presses Undo on "Saved template “<name>”" within 10 seconds, **the system shall** take the template back, so it is offered in no picker (legal-review-table.r.undo-stays-10-seconds).

```rule
id: legal-review-template.create.r.undo-takes-the-template-back
ears: event
uses: [legal-review-table.r.undo-stays-10-seconds, legal-review-template.c.may-see]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-template.create.x.saved-then-undone]
sources:
  - pm:request-2026-11-30-review-tables.md "Then"
  - pm:request-2026-11-30-review-tables.md "with Undo."
```

## 3. Examples

```example
id: legal-review-template.create.x.the-save-answer-is-lost
rules: [legal-review-template.create.r.one-press-makes-one-template]
case: lost-answer
states: []
given:
  - Grace typed "NDA renewals" in Save as template
when: she presses Save template twice, and the answer of the first press is lost, though the save landed
then:
  - the second press does nothing, since Save template is off while the first waits
  - after looking again, "Saved template “NDA renewals”" shows with Undo
  - read back: the template picker lists one "NDA renewals", not two
proof: none
```

```example
id: legal-review-template.create.x.grace-saves-nda-renewals
rules: [legal-review-template.create.r.save-save-template-owner-edit-legal, legal-review-template.create.r.the-name-and-available-to-all-legal, legal-review-template.create.r.who-saves]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace has Edit on "NDA review": 31 rows, the columns Renewal date, Notice period (mentioning @Renewal date) and Governing law (a pick list with green England and blue New York), and 1 instruction
when: she picks Save › Save as template, types "NDA renewals" and presses Enter
then:
  - "Saved template “NDA renewals”" shows with Undo; she sees no Available to all Legal tick
  - "NDA review" still has its 31 rows and answers, and its instruction; the template holds no instruction
  - read back: Grace opens New review table › Start from a template; "NDA renewals" is listed with "3 columns", and opening it shows its 3 fields with their types on the right; Nina, another Legal person, does not see it
proof: none
```

```example
id: legal-review-template.create.x.omar-has-no-save
rules: [legal-review-template.create.r.save-save-template-owner-edit-legal]
case: who-may
states: [legal-review-table.s.active]
given:
  - Omar has Review on "NDA review"; Nina has View
when: each opens the table's header
then:
  - neither sees Save › Save as template
  - a save call sent for Omar straight to the server is refused, and no template is made
proof: none
```

```example
id: legal-review-template.create.x.an-empty-name
rules: [legal-review-template.create.r.the-name-and-available-to-all-legal]
case: empty-input
states: []
given:
  - Grace has "Save as template" open with nothing in the Name box
when: she presses Enter
then:
  - nothing is saved and the focus stays in the Name box
proof: none
```

```example
id: legal-review-template.create.x.matt-makes-it-available-to-all
rules: [legal-review-template.create.r.the-name-and-available-to-all-legal, legal-review-template.create.r.who-saves]
case: who-may
states: []
given:
  - Matt is a Legal Admin and has "DPA review" open
when: he opens "Save as template", types "DPA basics", ticks Available to all Legal and presses Save template
then:
  - "Saved template “DPA basics”" shows with Undo
  - read back: Nina, a Legal Junior, opens Add columns › From a template in her own table; "DPA basics" is listed for her
proof: none
```

```example
id: legal-review-template.create.x.saved-then-undone
rules: [legal-review-template.create.r.undo-takes-the-template-back]
case: time
states: []
given:
  - Grace has just saved "NDA renewals"
when: she presses Undo within 10 seconds
then:
  - the template is taken back
  - read back: Grace opens the template picker; "NDA renewals" is not listed
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-template.create~legal-review-template.l.owner | legal-review-template.l.owner | keep | the person who saved it is its owner, and they see it in the picker | legal-review-template.create.r.who-saves | decided | see legal-review-template.create.r.who-saves |

## 5. People part way through
None: a template has no part-way state and nothing part way reaches it; saving one changes nothing in the table.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-template.create.k.same-time | same-time | legal-review-template.create.r.one-press-makes-one-template |
| legal-review-template.create.k.copy | copy | n/a: a template is never copied; it is used, which copies its columns into a table (legal-review-column.add-from-templates) |
| legal-review-template.create.k.outside | outside | n/a: saving a template sends nothing out and tells nobody, even when it is made available to all Legal |
| legal-review-template.create.k.who-may | who-may | legal-review-template.create.r.save-save-template-owner-edit-legal |
| legal-review-template.create.k.server-check | server-check | legal-review-template.create.r.save-save-template-owner-edit-legal |
| legal-review-template.create.k.time | time | legal-review-template.create.r.undo-takes-the-template-back |
| legal-review-template.create.k.empty-input | empty-input | legal-review-template.create.x.an-empty-name |
| legal-review-template.create.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-template.create.k.lands-where | lands-where | legal-review-template.create.r.who-saves |
| legal-review-template.create.k.lost-answer | lost-answer | legal-review-template.create.r.one-press-makes-one-template |
| legal-review-template.create.k.read-cap | read-cap | n/a: it reads the one table's columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-template.create.k.name-taken | name-taken | legal-review-template.create.r.the-name-and-available-to-all-legal |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-template.create.t.saved-template | screen.review-save-template-dialog.save | Saved template “<name>” | the table's columns are saved as a template owned by this person, with no instructions, documents or answers (dec.2026-11-30.a-review-template-holds-only-its-columns); Undo, for 10 seconds, takes it back | legal-review-template.create.r.who-saves | n/a: no code yet |
| legal-review-template.create.t.couldnt-save | screen.review-save-template-dialog.save | Couldn’t save the template. Try again. | no template was saved; the box stays open with the name, and Save template is on again | legal-review-template.create.r.one-press-makes-one-template | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-template-saved-twice-or-lost
blocks: [legal-review-template.create.r.who-saves]
ask: Save template is pressed twice, or its answer is lost (a timeout) while the save may still land. What happens?
options: [the box turns Save template off until the answer comes; a lost answer looks again for up to 10 seconds and then says it couldn't save, and one press makes one template (recommended) | each press makes its own template]
recommended: the box turns Save template off until the answer comes; a lost answer looks again for up to 10 seconds and then says it couldn't save, and one press makes one template
default_if_no_answer: the box turns Save template off until the answer comes; a lost answer looks again for up to 10 seconds and then says it couldn't save, and one press makes one template
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the box turns Save template off until the answer comes; a lost answer looks again for up to 10 seconds and then says it couldn't save, and one press makes one template, carried into legal-review-template.create.r.one-press-makes-one-template (new), legal-review-template.create.k.same-time, legal-review-template.create.k.lost-answer
```

```question
id: q.legal-review-template-a-name-taken-already
blocks: [legal-review-template.create.r.the-name-and-available-to-all-legal]
ask: A person saves a template under a name they already see in the picker (their own, or one available to all Legal). What happens?
options: [it is saved as typed; the picker shows both, each with its column count (recommended) | a number is added, as Clavia does for table names | the save is refused with "You already have a template called <name>."]
recommended: it is saved as typed; the picker shows both, each with its column count
default_if_no_answer: it is saved as typed; the picker shows both, each with its column count
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: it is saved as typed; the picker shows both, each with its column count, carried into legal-review-template.create.r.the-name-and-available-to-all-legal
```

```question
id: q.legal-review-template-a-preview-column
blocks: [legal-review-template.create.r.who-saves]
ask: A table holds a preview column (read on 5 documents, not yet run on all) when it is saved as a template. Does the template keep it?
options: [yes: it is saved like any other column (recommended) | no: only columns read on every document are saved]
recommended: yes: it is saved like any other column
default_if_no_answer: yes: it is saved like any other column
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Template save only carries the question": Hitansh Chandra, 2026-11-30, his answer for group 10 of the open-question groups, given for every question of the group (owner rule: a template carries only the questions, the columns with their prompts, types and options; a duplicate keeps the old rule, the documents, columns and instructions read fresh, nothing of the review); for this question it means a template carries the questions, and a preview column is one: it is saved like any other column (the recommended option), carried into legal-review-template.create.r.who-saves
```

---
id: book.answer-legal-review-template-create
kind: generated
title: What happens when someone does this: Save a review table as a template
status: generated
---

# What happens when: Save a review table as a template

Action `legal-review-template.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-template/create.md](../part-10-review-tables/legal-review-template/create.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Save template, or Enter" on Save as template dialog (ours: the dialog's footer, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)).
- **Where the code starts it:** `screen.review-save-template-dialog.save`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-template.l.owner → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-10-review-tables/legal-review-template/create.md](../part-10-review-tables/legal-review-template/create.md))

## 2. Rules it follows

#### legal-review-template.create.r.save-save-template-owner-edit-legal · Save as template is for the owner, Edit and Legal Admins
**The system shall** show Save › Save as template, and accept a save, only from the table's owner, an Edit person or a Legal Admin, and only while the table is Active.
- Status: decided.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-template.create.x.omar-has-no-save: Given Omar has Review on "NDA review"; Nina has View. When each opens the table's header. Then neither sees Save › Save as template; a save call sent for Omar straight to the server is refused, and no template is made.
- Example legal-review-template.create.x.grace-saves-nda-renewals: Given Grace has Edit on "NDA review": 31 rows, the columns Renewal date, Notice period (mentioning @Renewal date) and Governing law (a pick list with green England and blue New York), and 1 instruction. When she picks Save › Save as template, types "NDA renewals" and presses Enter. Then "Saved template “NDA renewals”" shows with Undo; she sees no Available to all Legal tick; "NDA review" still has its 31 rows and answers, and its instruction; the template holds no instruction; read back: Grace opens New review table › Start from a template; "NDA renewals" is listed with "3 columns", and opening it shows its 3 fields with their types on the right; Nina, another Legal person, does not see it.

#### legal-review-template.create.r.the-name-and-available-to-all-legal · The Name box, and Available to all Legal for a Legal Admin
**When** a person opens "Save as template", **the system shall** ask for a Name (with "e.g. NDA renewals" in the empty box), save on Enter or Save template, keep the focus in the box while it is empty, close on Cancel with nothing saved, and show a Legal Admin, and only a Legal Admin, the tick Available to all Legal, off by default; a name the person already sees in the picker (their own template, or one available to all Legal) is saved as typed, and the picker then shows both, each with its column count.
- Status: decided.
- Uses the test [legal-review-table.c.is-legal-admin](../part-10-review-tables/legal-review-table/00-about.md) (is a Legal Admin): the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can
- Example legal-review-template.create.x.grace-saves-nda-renewals: Given Grace has Edit on "NDA review": 31 rows, the columns Renewal date, Notice period (mentioning @Renewal date) and Governing law (a pick list with green England and blue New York), and 1 instruction. When she picks Save › Save as template, types "NDA renewals" and presses Enter. Then "Saved template “NDA renewals”" shows with Undo; she sees no Available to all Legal tick; "NDA review" still has its 31 rows and answers, and its instruction; the template holds no instruction; read back: Grace opens New review table › Start from a template; "NDA renewals" is listed with "3 columns", and opening it shows its 3 fields with their types on the right; Nina, another Legal person, does not see it.
- Example legal-review-template.create.x.an-empty-name: Given Grace has "Save as template" open with nothing in the Name box. When she presses Enter. Then nothing is saved and the focus stays in the Name box.
- Example legal-review-template.create.x.matt-makes-it-available-to-all: Given Matt is a Legal Admin and has "DPA review" open. When he opens "Save as template", types "DPA basics", ticks Available to all Legal and presses Save template. Then "Saved template “DPA basics”" shows with Undo; read back: Nina, a Legal Junior, opens Add columns › From a template in her own table; "DPA basics" is listed for her.

#### legal-review-template.create.r.who-saves · Save template keeps the columns only, owned by the person who saved it
**When** a person presses Save template, **the system shall** save the table's columns, in the table's order, a preview column among them like any other, and never its instructions, as a new template (legal-review-template.r.what-a-template-keeps), owned by that person, available to all Legal only when a Legal Admin ticked it, and show legal-review-template.create.t.saved-template with Undo; the table itself does not change.
- Status: decided.
- Example legal-review-template.create.x.grace-saves-nda-renewals: Given Grace has Edit on "NDA review": 31 rows, the columns Renewal date, Notice period (mentioning @Renewal date) and Governing law (a pick list with green England and blue New York), and 1 instruction. When she picks Save › Save as template, types "NDA renewals" and presses Enter. Then "Saved template “NDA renewals”" shows with Undo; she sees no Available to all Legal tick; "NDA review" still has its 31 rows and answers, and its instruction; the template holds no instruction; read back: Grace opens New review table › Start from a template; "NDA renewals" is listed with "3 columns", and opening it shows its 3 fields with their types on the right; Nina, another Legal person, does not see it.
- Example legal-review-template.create.x.matt-makes-it-available-to-all: Given Matt is a Legal Admin and has "DPA review" open. When he opens "Save as template", types "DPA basics", ticks Available to all Legal and presses Save template. Then "Saved template “DPA basics”" shows with Undo; read back: Nina, a Legal Junior, opens Add columns › From a template in her own table; "DPA basics" is listed for her.

#### legal-review-template.create.r.one-press-makes-one-template · One press of Save template makes one template
**While** a Save template press waits for its answer, **the system shall** keep Save template off, so a second press makes nothing; **if** the answer is lost, **then** it shall look again for up to 10 seconds whether the template was saved, show legal-review-template.create.t.saved-template if it was, and else keep the box open with the name and say legal-review-template.create.t.couldnt-save, so a new press makes one template.
- Status: decided.
- Example legal-review-template.create.x.the-save-answer-is-lost: Given Grace typed "NDA renewals" in Save as template. When she presses Save template twice, and the answer of the first press is lost, though the save landed. Then the second press does nothing, since Save template is off while the first waits; after looking again, "Saved template “NDA renewals”" shows with Undo; read back: the template picker lists one "NDA renewals", not two.

#### legal-review-template.create.r.undo-takes-the-template-back · Undo takes the template back
**When** the person presses Undo on "Saved template “<name>”" within 10 seconds, **the system shall** take the template back, so it is offered in no picker (legal-review-table.r.undo-stays-10-seconds).
- Status: decided.
- Uses the test [legal-review-template.c.may-see](../part-10-review-tables/legal-review-template/00-about.md) (may see this template): the person is on the Legal side, and they own it (legal-review-template.f.owner) or it is available to all Legal (legal-review-template.f.all-legal)
- Example legal-review-template.create.x.saved-then-undone: Given Grace has just saved "NDA renewals". When she presses Undo within 10 seconds. Then the template is taken back; read back: Grace opens the template picker; "NDA renewals" is not listed.

## 3. What happens to linked things

### Links this action changes

- **legal-review-template.l.owner** (legal-review-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person who saved it is its owner, and they see it in the picker.
  - Rule [legal-review-template.create.r.who-saves](../part-10-review-tables/legal-review-template/create.md) · Save template keeps the columns only, owned by the person who saved it (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-template.history.none](../part-10-review-tables/legal-review-template/00-about.md): none: saving a template writes no history, audit, activity or log row; the request names no History for templates. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, a template is never copied; it is used, which copies its columns into a table (legal-review-column.add-from-templates).
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-template.create.x.an-empty-name](../part-10-review-tables/legal-review-template/create.md). Given Grace has "Save as template" open with nothing in the Name box. When she presses Enter. Then nothing is saved and the focus stays in the Name box.
- **lands-where**: [legal-review-template.create.r.who-saves](../part-10-review-tables/legal-review-template/create.md) · Save template keeps the columns only, owned by the person who saved it (decided).
- **lost-answer**: [legal-review-template.create.r.one-press-makes-one-template](../part-10-review-tables/legal-review-template/create.md) · One press of Save template makes one template (decided).
- **name-taken**: [legal-review-template.create.r.the-name-and-available-to-all-legal](../part-10-review-tables/legal-review-template/create.md) · The Name box, and Available to all Legal for a Legal Admin (decided).
- **outside**: n/a, saving a template sends nothing out and tells nobody, even when it is made available to all Legal.
- **read-cap**: n/a, it reads the one table's columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [legal-review-template.create.r.one-press-makes-one-template](../part-10-review-tables/legal-review-template/create.md) · One press of Save template makes one template (decided).
- **server-check**: [legal-review-template.create.r.save-save-template-owner-edit-legal](../part-10-review-tables/legal-review-template/create.md) · Save as template is for the owner, Edit and Legal Admins (decided).
- **time**: [legal-review-template.create.r.undo-takes-the-template-back](../part-10-review-tables/legal-review-template/create.md) · Undo takes the template back (decided).
- **who-may**: [legal-review-template.create.r.save-save-template-owner-edit-legal](../part-10-review-tables/legal-review-template/create.md) · Save as template is for the owner, Edit and Legal Admins (decided).

## 8. Where the screen says something else

- screen.review-save-template-dialog.save shows: Saved template “<name>”. What really happens: the table's columns are saved as a template owned by this person, with no instructions, documents or answers (dec.2026-11-30.a-review-template-holds-only-its-columns); Undo, for 10 seconds, takes it back (rule [legal-review-template.create.r.who-saves](../part-10-review-tables/legal-review-template/create.md)).
- screen.review-save-template-dialog.save shows: Couldn’t save the template. Try again.. What really happens: no template was saved; the box stays open with the name, and Save template is on again (rule [legal-review-template.create.r.one-press-makes-one-template](../part-10-review-tables/legal-review-template/create.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.legal-review-template-a-name-taken-already](../part-10-review-tables/legal-review-template/create.md) (two-way door, answered): A person saves a template under a name they already see in the picker (their own, or one available to all Legal). What happens? If no answer: it is saved as typed; the picker shows both, each with its column count.
- [q.legal-review-template-a-preview-column](../part-10-review-tables/legal-review-template/create.md) (two-way door, answered): A table holds a preview column (read on 5 documents, not yet run on all) when it is saved as a template. Does the template keep it? If no answer: yes: it is saved like any other column.
- [q.legal-review-template-saved-twice-or-lost](../part-10-review-tables/legal-review-template/create.md) (two-way door, answered): Save template is pressed twice, or its answer is lost (a timeout) while the save may still land. What happens? If no answer: the box turns Save template off until the answer comes; a lost answer looks again for up to 10 seconds and then says it couldn't save, and one press makes one template.

See also: [the legal-review-template page](../part-10-review-tables/legal-review-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

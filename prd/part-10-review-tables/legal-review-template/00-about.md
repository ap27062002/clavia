---
id: legal-review-template
kind: thing
title: Review table template
part: part-10-review-tables
features: [feat.review-table-templates]
stored_as: planned, legal_review_template, one row per review-table template (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Review table template

## 1. What it is
A saved set of a review table's columns, its questions, to start another table with or add to one:
the column names, prompts with their @mentions, answer types and options with their colours. It holds no
instructions, no documents and no answers (legal-review-template.r.what-a-template-keeps, dec.2026-11-30.a-review-template-holds-only-its-columns).
It is made with Save › Save as template in a table (legal-review-template.create), and picked field by
field in one picker from two places: Start from a template at New review table, and Add columns › From a
template in the table (legal-review-template.r.one-picker-in-two-places, dec.2026-12-02.templates-are-picked-field-by-field). A person sees their own templates and those a
Legal Admin made available to all Legal (legal-review-template.r.which-templates-a-person-sees).

**Not the same as** a template of the Templates part (legal-template, part-3), which is the company's
own contract paper with named blanks: a review-table template holds questions to ask of documents,
never wording to draft from. It never checks against a playbook in this version. There is no page to
rename, delete or share a review-table template, and no Templates view, in this version
(`later: section 31` on feat.review-table-templates). **Nothing of it is built**: its rules come from
the request, and its one action page is `ours: no-code-yet`.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-template.f.name | Name | planned `name` | text | yes | no | n/a: words, not an id | the template's name, shown in the picker with "N columns", and named in the chat ("use my NDA renewal template"). Set in Save as template (an empty name keeps focus there); no action renames it in this version, so it is fixed after the save (legal-review-template.r.the-picker-rows) | pm:request-2026-11-30-review-tables.md "Enter saves; an empty name keeps focus there" |
| legal-review-template.f.owner | Owner | planned `ownerId` | id | yes | yes | legal-review-template.l.owner | the person who saved the template. Written once by legal-review-template.create and never changed. Decides who sees it (legal-review-template.r.which-templates-a-person-sees). Marked personal: it names a person | pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal." |
| legal-review-template.f.all-legal | Available to all Legal | planned `allLegal` | bool | yes | no | n/a: a yes or no, not an id | true when a Legal Admin saved it as available to all Legal: then every Legal person sees it. Only a Legal Admin sees the tick box. Set once by legal-review-template.create, false by default; no action changes it in this version, so it is fixed after the save | pm:request-2026-11-30-review-tables.md "A Legal Admin also sees **Available to all Legal**." |
| legal-review-template.f.columns | Columns | planned `columns` | json | yes | no | n/a: keys are name, prompt, answer type, and options with each option's label and colour; a mention in a prompt names another column of the same template by its name, and no key holds an id of a record | the table's columns at the save, in the table's order: each column's name, prompt with its @mentions, answer type (kind.legal-review-answer-type) and options with their colours (kind.legal-review-option-colour), the same shape as a column (legal-review-column). No answers. Written once by legal-review-template.create; read by legal-review-column.add-from-templates and legal-review-table.start-from-a-template, which add these columns, and by the picker's chevron, which shows them with their types | pm:request-2026-11-30-review-tables.md "A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**. No documents, no answers." |
| legal-review-template.f.made-on | made on | planned `madeOn` | date | yes | no | n/a: a timestamp, not an id | when the template was saved. Written once by legal-review-template.create. The template picker lists the newest first (legal-review-template.r.the-picker-lists-the-first-50-newest-first); it is kept with the template until template management lands (legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides) | pm:request-2026-11-30-review-tables.md "Saved template “<name>”" |

## 3. States
None: a template has no status in this version. It is saved and then picked; nothing archives,
renames or deletes it.

## 4. Part-way states
None: a template holds nobody part way through anything; picking it copies its columns into a table
at once.

## 5. Part-way things that reach it
None: no part-way state is reached through a template. A table records the templates it used
(legal-review-table.l.templates-used), and no template action changes a table.

## 6. Links it stores
A mention inside a template's prompts names another column of the same template by its name, not a
record; the colours and answer types are fixed values, not records.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-template.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `ownerId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a template of a person who is gone is kept, its owner by id only, and a private one is seen by nobody (legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides) | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a review-table template is never copied in this version | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Save a review table as a template](../../answers/legal-review-template-create.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-column.l.from-template | [legal-review-column](../legal-review-column/00-about.md) | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged |
| legal-review-table.l.templates-used | [legal-review-table](../legal-review-table/00-about.md) | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-column.add-from-templates (Add the fields picked from a review-table template to a table) | legal-review-table.l.templates-used | keep | the template itself is not changed; the table now names it, and its fields added say Already in the table in the picker | legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so | [open](../../answers/legal-review-column-add-from-templates.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-table.l.templates-used | keep | each template the table used stays as it was and can still be used | n/a: a template is never changed by a table it was used in | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-column.l.from-template | copy | each copied column keeps the template it came from | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-table.l.templates-used | copy | the copy records the templates the original used, so Add columns › From a template shows their columns as Already in the table | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.start-from-a-template (Start a review table from one or more templates) | legal-review-table.l.templates-used | keep | each template used is unchanged; the table records it, so Add columns › From a template shows its fields as Already in the table here | legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first | [open](../../answers/legal-review-table-start-from-a-template.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-template.c.may-see | may see this template | the person is on the Legal side, and they own it (legal-review-template.f.owner) or it is available to all Legal (legal-review-template.f.all-legal) | pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal." |

## 9. Always-true rules

### What a template keeps

#### legal-review-template.r.what-a-template-keeps · A template keeps only the columns, never instructions, documents or answers
**The system shall** keep in a review-table template only the table's questions: its column names, prompts with their @mentions, answer types and options with their colours; and no instructions, no documents and no answers.

```rule
id: legal-review-template.r.what-a-template-keeps
ears: ubiquitous
uses: [legal-review-template.f.columns]
cases: []
states: []
status: decided
decision: dec.2026-11-30.a-review-template-holds-only-its-columns
questions: []
examples: [legal-review-template.x.nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**. No documents, no answers."
  - pm:request-2026-11-30-review-tables.md "Template save only carries the question"
```

The request put the table's instructions in a template too; the PM took them out on 2026-11-30
("Template save only carries the question"), in dec.2026-11-30.a-review-template-holds-only-its-columns. The instructions stay with the table they were
saved on.

```example
id: legal-review-template.x.nda-renewals
rules: [legal-review-template.r.what-a-template-keeps]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace's table has 40 NDAs, the columns Renewal date, Notice period and Notice deadline (whose prompt mentions @Renewal date and @Notice period), a Single select Auto-renews with Yes in Green and No in Grey, and one instruction
when: she saves it as the template "NDA renewals"
then:
  - the template holds the three columns with their prompts, the two mentions, the types and both options with their colours
  - it holds no instruction: the table's one instruction stays with the table
  - it holds none of the 40 NDAs and none of their answers
proof: none
```

#### legal-review-template.r.never-checks-against-a-playbook · A template never checks against a playbook
**The system shall** never check a review-table template, or a table made from one, against a playbook in this version.

```rule
id: legal-review-template.r.never-checks-against-a-playbook
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-template.x.no-playbook-offered]
sources:
  - pm:request-2026-11-30-review-tables.md "Templates never check against a playbook (31)."
```

```example
id: legal-review-template.x.no-playbook-offered
rules: [legal-review-template.r.never-checks-against-a-playbook]
case: n/a: an always-true rule, not a case
states: []
given:
  - the company has a published NDA playbook
when: Grace saves a table as a template and later starts a table from it
then:
  - nothing offers or runs the playbook on the template or the table
proof: none
```

### Who sees which templates

#### legal-review-template.r.which-templates-a-person-sees · A person sees their own templates and those made available to all Legal
**The system shall** offer a Legal person, in the template picker and by name in the chat, only their own review-table templates and those a Legal Admin made available to all Legal (legal-review-template.c.may-see), and shall offer no page to rename, delete or share a template and no Templates view in this version.

```rule
id: legal-review-template.r.which-templates-a-person-sees
ears: ubiquitous
uses: [legal-review-template.f.owner, legal-review-template.f.all-legal, legal-review-template.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-template.x.grace-and-roger]
sources:
  - pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal."
  - pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)."
  - pm:request-2026-11-30-review-tables.md "S11 No Templates view:"
```

```example
id: legal-review-template.x.grace-and-roger
rules: [legal-review-template.r.which-templates-a-person-sees]
case: who-may
states: []
given:
  - Grace saved "NDA renewals"; Roger, a Legal Admin, saved "DPA review" available to all Legal and "Roger draft" not
when: Matt opens Add columns › From a template in a table
then:
  - he sees "DPA review" only
  - Grace would see "NDA renewals" and "DPA review"
proof: none
```

#### legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides · A template is kept, and a private one of an owner who is gone is seen by nobody
**While** a template's owner has left the company or the Legal side, **the system shall** keep the template until template management lands, keep its owner by id only and show the deleted state wherever the owner is named, keep offering it if it is available to all Legal, and offer a private one to nobody until it can be deleted.

```rule
id: legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides
ears: state
uses: [legal-review-template.f.owner, legal-review-template.f.all-legal, legal-review-template.l.owner, legal-review-template.c.may-see]
cases: [erase, deleted-link]
states: []
status: decided
decision: dec.2026-11-30.review-table-templates-are-kept-and-a-gone-owners-private-one-hides
questions: []
examples: [legal-review-template.x.roger-leaves]
sources:
  - pm:request-2026-11-30-review-tables.md "Keep, hide private (Rec.)"
  - pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)."
```

Keeping every template, and hiding a gone owner's private one, is the PM's pick for q.legal-review-template-keep-and-erase. Nothing erases a
template in this version; template management (section 31, later) is where one will be deleted.

```example
id: legal-review-template.x.roger-leaves
rules: [legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides]
case: erase
states: []
given:
  - Roger, a Legal Admin, saved "DPA review" available to all Legal and "Roger draft" private
when: Roger leaves the company, and Matt opens Add columns › From a template in a table
then:
  - Matt still sees "DPA review" and can use it
  - nobody sees "Roger draft": not Matt, not a Legal Admin
  - read back: Grace opens the picker the next day; "DPA review" is there and "Roger draft" is not
proof: none
```

### The picker

#### legal-review-template.r.one-picker-in-two-places · One picker in two places, picked field by field
**The system shall** offer one template picker in two places: "Review table templates" from New review table › Start from a template, and from the table's Add columns › From a template; in both the person picks a template's fields, not the whole template, and the button reads **Add columns**, off while no field is ticked.

```rule
id: legal-review-template.r.one-picker-in-two-places
ears: ubiquitous
uses: [legal-review-template.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-12-02.templates-are-picked-field-by-field
questions: []
examples: [legal-review-template.x.two-ticked-at-the-start]
sources:
  - pm:request-2026-11-30-review-tables.md "Two places, the same picker:"
  - pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template."
  - pm:request-2026-12-02-review-tables-new-design.md "The button says Add columns."
```

At the start, Add columns takes the picked fields to the Create page as the template's chip
(legal-review-table.start-from-a-template); in a table it adds them (legal-review-column.add-from-templates).
Fields of several templates can be ticked before one Add columns: ticks are kept per template, and N of M counts the
open template (legal-review-table.start-from-a-template.r.fields-of-several-templates).

```example
id: legal-review-template.x.two-ticked-at-the-start
rules: [legal-review-template.r.one-picker-in-two-places]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt opens New review table › Start from a template
when: he opens "NDA renewals" and ticks two of its three fields
then:
  - the picker is titled "Review table templates"
  - its button reads Add columns, and is on
  - from the table's Add columns › From a template the same picker would show the same fields and the same Add columns
proof: none
```

#### legal-review-template.r.the-picker-rows · The picker: templates on the left, the open template's fields on the right
**The system shall** show in the template picker, on the left, a "Search templates" box and each template with its name and "N columns", and, on the right, the open template's fields, each with its answer type and a tick box, plus **Select all** and "N of M fields selected"; opening a template on the left ticks nothing, and a search that matches nothing reads "No template matches “<text>”."

```rule
id: legal-review-template.r.the-picker-rows
ears: ubiquitous
uses: [legal-review-template.f.name, legal-review-template.f.columns]
cases: []
states: []
status: decided
decision: dec.2026-12-02.templates-are-picked-field-by-field
questions: []
examples: [legal-review-template.x.show-columns]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The picker has its templates on the left. The right side shows the open template's fields, each with its answer type and a tick box, plus Select all and"
  - pm:request-2026-11-30-review-tables.md "each template with a tick box, its name and"
```

The whole-template tick and the chevron (Show columns / Hide columns) of the 30 Nov picker are gone: a template's
fields always show on the right once it is opened.

```example
id: legal-review-template.x.show-columns
rules: [legal-review-template.r.the-picker-rows]
case: n/a: an always-true rule, not a case
states: []
given:
  - "NDA renewals" has 3 fields
when: Matt opens it on the left, presses Select all, then searches "lease"
then:
  - the left reads "NDA renewals" and "3 columns"; the right shows Renewal date (Date), Notice period (Number) and Notice deadline (Date), each with a tick box
  - after Select all the right reads "3 of 3 fields selected"
  - the search shows "No template matches “lease”."
proof: none
```

#### legal-review-template.r.the-picker-lists-the-first-50-newest-first · The picker lists the first 50 templates, newest first; search reaches the rest
**The system shall** list in the template picker, before anything is searched, the first 50 templates the person may see, the newest saved first, and no more; a template past the 50th is reached only through Search templates, which looks through every template the person may see.

```rule
id: legal-review-template.r.the-picker-lists-the-first-50-newest-first
ears: ubiquitous
uses: [legal-review-template.f.made-on, legal-review-template.f.name, legal-review-template.c.may-see]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-template.x.seventy-templates]
sources:
  - pm:request-2026-11-30-review-tables.md "First 50 only"
```

It is the PM's answer to q.legal-review-column-how-many-templates-the-picker-lists: the first 50, with search to reach the
rest, not pages loaded as the person scrolls. It holds in both places the picker opens.

```example
id: legal-review-template.x.seventy-templates
rules: [legal-review-template.r.the-picker-lists-the-first-50-newest-first]
case: read-cap
states: []
given:
  - Matt may see 70 templates: his own and those made available to all Legal; "Lease renewals" is the 64th newest
when: Matt opens Add columns › From a template in a table and scrolls to the end of the list, then searches "lease"
then:
  - the list holds the 50 newest templates, the newest first, and nothing more loads when he reaches its end
  - the search shows "Lease renewals"
proof: none
```

## 10. Actions
Saving is the one action of a template, and it is not built (`ours: no-code-yet`). Picking a template
writes the table, not the template. An Undo after Save calls legal-review-template.create again to
take the template back (legal-review-table.r.undo-stays-10-seconds).

| verb | action | source |
|---|---|---|
| create | legal-review-template.create | pm:request-2026-11-30-review-tables.md "**Save › Save as template**, for the owner, Edit and Legal Admins." |
| update | n/a: a template is not renamed or changed in this version | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |
| delete | n/a: a template is not deleted in this version; Undo right after Save takes it back by a second call to legal-review-template.create | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |
| archive | n/a: a template has no archive | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |
| restore | n/a: nothing to restore, as nothing archives or deletes a template | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |
| move | n/a: a template belongs to no folder or table | pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal." |
| copy | n/a: a template is never copied; it is used, which copies its columns into a table | pm:request-2026-11-30-review-tables.md "**In the table:** their columns are added and read; a column already in the table is not added twice." |
| merge | n/a: templates are never merged; several may be used in one table | pm:request-2026-11-30-review-tables.md "Several can be ticked." |
| use in a table | legal-review-column.add-from-templates | pm:request-2026-11-30-review-tables.md "**In the table:** their columns are added and read; a column already in the table is not added twice." |
| use at the start | legal-review-table.start-from-a-template | pm:request-2026-11-30-review-tables.md "**At the start:** each chosen template becomes a chip on the Create page (9.1); Send makes the table with their columns." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-template.history.none | legal-review-template.create | none: saving a template writes no history, audit, activity or log row; the request names no History for templates | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-template.keep.no-delete-yet | A template stays once saved: nothing deletes one in this version, and only an Undo right after Save takes it back. Its one personal field is its owner. It is kept until template management (planned for later) lands; when its owner leaves the company or the Legal side, the owner is kept by id only and shows the deleted state, a template available to all Legal stays offered, and a private one is seen by nobody until it can be deleted (legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides) | n/a: no duty on the goals page names a review-table template | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |

## 13. Conflicts
None: the decisions log's F4 (templates offered in Add columns, and a Templates view on the list) is
older than the description, which offers them in the template picker only and has no Templates view
(S11); the description is the later word and wins.

## 14. Open questions

```question
id: q.legal-review-template-keep-and-erase
blocks: [legal-review-template.keep.no-delete-yet, legal-review-template.l.owner, legal-review-template.f.made-on, legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides]
ask: A review-table template can't be deleted in this version. How long is it kept, and what happens to it when its owner leaves the company or the Legal side?
options: [kept until template management lands; the owner is kept by id only and shows the deleted state; a template available to all Legal stays offered, and a private one is seen by nobody until it can be deleted | erased when its owner leaves the company | handed to a Legal Admin when its owner leaves]
recommended: kept until template management lands; the owner is kept by id only and shows the deleted state; a template available to all Legal stays offered, and a private one is seen by nobody until it can be deleted
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Keep, hide private (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; a template is kept until template management lands; its owner is kept by id only and shows the deleted state; a template available to all Legal stays offered, and a private one is seen by nobody until it can be deleted. Carried by dec.2026-11-30.review-table-templates-are-kept-and-a-gone-owners-private-one-hides
```

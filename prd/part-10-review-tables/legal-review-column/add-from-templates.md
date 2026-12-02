---
id: legal-review-column.add-from-templates
kind: action
thing: legal-review-column
verb: create
title: Add a review-table template's columns to a table
feature: feat.review-table-templates.scope.pick-in-the-table
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-template-picker.add, kind.review-table-message.column-change]
started_by: [legal-review-table.start-from-a-template]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-table.l.templates-used, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-column.f.from-template, legal-review-table.f.templates-used, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-template, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Add a review-table template's columns to a table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-from-templates.md](../../answers/legal-review-column-add-from-templates.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The toolbar's **Add template** opens the template picker in the table, the same picker that New Review
Table › Start from a template opens (legal-review-template.r.one-picker-in-two-places). The person ticks
one or more templates they may see (legal-review-template.r.which-templates-a-person-sees) and presses
**Add N templates**: each template's columns, with their prompts, @mentions, answer types and options
with their colours, are added at the end of the table and read for every document; a column already in
the table is not added twice. When a table is started from a template, the same action adds the
templates' columns first (legal-review-table.start-from-a-template), and a template named in the table's chat is
added the same way (legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.add-from-templates.r.who-adds-a-template · Who may add a template in the table
**The system shall** show **Add template** in the toolbar only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), and refuse on the server a template add from anyone else.

```rule
id: legal-review-column.add-from-templates.r.who-adds-a-template
ears: ubiquitous
uses: [legal-review-table.c.may-change-columns, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check, locked]
states: [legal-review-table.s.active, legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-templates.x.lena-has-no-add-template, legal-review-column.add-from-templates.x.grace-adds-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "Opens the template picker in the table (27.3)"
  - pm:request-2026-11-30-review-tables.md "Two places, the same picker: "
```

#### legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice · A template's columns are added and read, never twice
**When** a person presses **Add N templates**, **the system shall** add each ticked template's columns after the table's last column, in the template's order and with its prompts, mentions, answer types and options with their colours, leave out a column whose name the table already has, and one the table already holds from that template under any name (legal-review-column.f.from-template), add no instruction (a template holds none), start one reading of the added columns for every row, record each template in the table's templates used, and show legal-review-column.add-from-templates.t.added.

```rule
id: legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice
ears: event
uses: [legal-review-template.f.columns, legal-review-column.f.from-template, legal-review-table.f.templates-used, legal-review-column.f.position, legal-review-reading.start, legal-review-column.add-from-templates.t.added]
cases: [lands-where]
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-11-30.a-review-template-holds-only-its-columns
questions: []
examples: [legal-review-column.add-from-templates.x.grace-adds-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "- **In the table:** their columns are added and read; a column already in the table is not added twice. "
  - pm:request-2026-11-30-review-tables.md "A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**."
  - pm:request-2026-11-30-review-tables.md "Template save only carries the question"
  - pm:request-2026-11-30-review-tables.md "Keep both, hidden (Rec.)"
```

A template's @mentions name its own columns; added to a table they mention the table's columns of those
names, whether just added or already there. The added columns count as made by a person and remember their
template (legal-review-column.f.from-template), which no screen shows; it keeps a renamed column from being added
again from its template (the PM's answer to q.legal-review-column-who-reads-made-by-and-from-template). A template holds no instructions, so none joins the table
(dec.2026-11-30.a-review-template-holds-only-its-columns, the PM's answer to
q.legal-review-column-a-templates-instructions-in-the-table). Templates that would take the table past 100
columns add the columns that fit, in the order of the templates and their columns, and say how many were left out
(legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added).

#### legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first · At the start, the templates' columns come first
**When** a table is started from a template, or a template is named in the words ("use my NDA renewal template"), **the system shall** add the templates' columns first and read them, and add the request's own columns after them without repeating a column (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).

```rule
id: legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first
ears: event
uses: [legal-review-table.start-from-a-template, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-templates.x.started-from-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "the templates' columns are added first and read (A27.3); the request's own topics are added after them, without repeating a column."
  - pm:request-2026-11-30-review-tables.md "A template named in the words ("
```

#### legal-review-column.add-from-templates.r.a-template-already-used-shows-added · A template already used in the table shows Added
**While** a template is in the table's templates used, **the system shall** show it in the table's picker as "Added", with no tick box and the hover "Already added to this table"; **Add N templates** stays off while nothing is ticked.

```rule
id: legal-review-column.add-from-templates.r.a-template-already-used-shows-added
ears: state
uses: [legal-review-table.f.templates-used]
cases: [bad-input, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-templates.x.nda-renewals-is-added, legal-review-column.add-from-templates.x.grace-adds-nda-renewals, legal-review-column.add-from-templates.x.the-template-is-already-added]
sources:
  - pm:request-2026-11-30-review-tables.md "A template already used in this table shows "
  - pm:request-2026-11-30-review-tables.md "Already added to this table"
  - pm:request-2026-11-30-review-tables.md "Footer: **Cancel** and **Use N templates** (start) / **Add N templates** (table), off with none ticked."
```

#### legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added · Naming a template in the table's chat works as picking it
**When** a person names one of their templates in the table's chat ("use my NDA renewal template"), **the system shall** read the message as a column change (kind.review-table-message.column-change, the column-changes row of the order in conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins), add that template's columns as Add template does (legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice), and use only a template the person may see (legal-review-template.c.may-see); for a Review person it adds nothing and says legal-review-column.add-from-chat.t.not-allowed, as for any column asked for (legal-review-column.add-from-chat.r.only-who-may-change-columns), and on an archived table it changes nothing and answers as conv.review-table-chat.r.archived-owner-legal-admins-clavia-still says; a name that matches no template the person may see adds nothing and says legal-review-column.add-from-templates.t.template-not-found, and a template already added says legal-review-column.add-from-templates.t.already-added-in-the-chat, and Clavia goes on with the rest of the message.

```rule
id: legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added
ears: event
uses: [legal-review-template.c.may-see, legal-review-template.f.name, legal-review-column.add-from-templates.t.template-not-found, legal-review-column.add-from-templates.t.already-added-in-the-chat, legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice, legal-review-table.c.may-change-columns, legal-review-column.add-from-chat.r.only-who-may-change-columns, conv.review-table-chat.r.archived-owner-legal-admins-clavia-still]
cases: [who-may, locked, bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat, legal-review-column.add-from-templates.x.someone-elses-template, legal-review-column.add-from-templates.x.lena-names-a-template, legal-review-column.add-from-templates.x.the-template-is-already-added]
sources:
  - pm:request-2026-11-30-review-tables.md "use my NDA renewal template"
  - pm:request-2026-11-30-review-tables.md "works the same (B9)."
  - pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal."
  - pm:request-2026-11-30-review-tables.md "Column changes: add, rename, remove, move, re-run"
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can change its columns. <Owner> or someone with Edit can."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

Using a template adds columns, so the message is read in the column-changes row of the order, as the
request's rows hold it; the request names no row of its own for it. Its who-may and archived replies are
those of every column change, since the request says it "works the same" as Add template, which only the owner,
Edit people and Legal Admins have (legal-review-column.add-from-templates.r.who-adds-a-template).

When the named template is not one the person may see, or matches none, Clavia says it couldn't find a template of that
name among theirs and offers Add template; when it is already added, it says so; either way it goes on with the rest
of the request: the PM's answer to q.legal-review-table-template-named-not-found (group 1).

## 3. Examples

```example
id: legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat
rules: [legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added]
case: happy path
states: []
given:
  - "Supplier renewals" is open beside its chat; Grace has Edit and owns the template "NDA renewals"
when: she sends "use my NDA renewal template"
then:
  - the template's columns are added and read, as Add template adds them, with "Added “NDA renewals”"
  - read back: Grace reopens the table; the template's columns are there and Add template shows it as Added
proof: none
```

```example
id: legal-review-column.add-from-templates.x.someone-elses-template
rules: [legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added]
case: who-may
states: []
given:
  - Matt saved "MSA deep dive" for himself only; it is not available to all Legal
when: Grace sends "use Matt's MSA deep dive template" in her table's chat
then:
  - no column is added from it, because Grace may not see it
  - Clavia says I couldn’t find a template called “MSA deep dive” among yours. Use Add template to pick one.
proof: none
```

```example
id: legal-review-column.add-from-templates.x.lena-names-a-template
rules: [legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added]
case: who-may
states: []
given:
  - Lena has Review on "Supplier renewals"; Grace owns the table and the template "NDA renewals" is available to all Legal
when: Lena sends "use the NDA renewal template" in the table's chat
then:
  - no column is added
  - Clavia says "Only people who can edit this table can change its columns. Grace or someone with Edit can."
proof: none
```

```example
id: legal-review-column.add-from-templates.x.the-template-is-already-added
rules: [legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added, legal-review-column.add-from-templates.r.a-template-already-used-shows-added]
case: bad input
states: []
given:
  - Grace added "NDA renewals" to "Supplier renewals" yesterday; Add template shows it as Added, with the hover "Already added to this table"
when: she sends "use my NDA renewal template" in the table's chat
then:
  - no column is added again
  - Clavia says “NDA renewals” is already added to this table.
proof: none
```

```example
id: legal-review-column.add-from-templates.x.grace-adds-nda-renewals
rules: [legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice, legal-review-column.add-from-templates.r.who-adds-a-template, legal-review-column.add-from-templates.r.a-template-already-used-shows-added]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date, Notice period and Notice deadline (prompt mentions @Renewal date and @Notice period)
when: Grace presses Add template, ticks NDA renewals and presses Add 1 templates
then:
  - Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice
  - Notice deadline's prompt mentions the table's Renewal date and the new Notice period
  - the message reads "Added “NDA renewals”"
  - read back: Grace opens Add template again; NDA renewals shows Added and cannot be ticked
proof: none
```

```example
id: legal-review-column.add-from-templates.x.lena-has-no-add-template
rules: [legal-review-column.add-from-templates.r.who-adds-a-template]
case: who-may
states: [legal-review-table.s.active]
given:
  - Lena has Review on Supplier renewals
when: Lena looks at the toolbar, and sends a template add straight to the server
then:
  - she sees no Add template
  - the add is refused, and no column is added
proof: none
```

```example
id: legal-review-column.add-from-templates.x.nda-renewals-is-added
rules: [legal-review-column.add-from-templates.r.a-template-already-used-shows-added]
case: bad-input
states: []
given:
  - NDA renewals was added to Supplier renewals last week
when: Matt opens Add template and tries to tick NDA renewals
then:
  - it shows Added with no tick box, and its hover reads "Already added to this table"
  - with nothing ticked, Add N templates is off
proof: none
```

```example
id: legal-review-column.add-from-templates.x.started-from-nda-renewals
rules: [legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first]
case: happy path
states: []
given:
  - Grace starts from the template NDA renewals (Renewal date, Notice period, Notice deadline) with 12 NDAs and the words "and which law governs them"
when: she sends from the Create page
then:
  - Renewal date, Notice period and Notice deadline are added first and read, then Governing law after them
  - read back: Grace reopens the table; its columns read Renewal date, Notice period, Notice deadline, Governing law, with no column twice
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add-from-templates~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the table's columns that the template's prompts mention are not changed; the new columns hold their ids and are read after them | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-from-templates~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates~legal-review-table.l.templates-used | legal-review-table.l.templates-used | keep | the template itself is not changed; the table now names it, so its picker shows it as Added | legal-review-column.add-from-templates.r.a-template-already-used-shows-added | decided | see legal-review-column.add-from-templates.r.a-template-already-used-shows-added |
| legal-review-column.add-from-templates~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-from-templates.k.same-time | same-time | q.legal-review-column-one-template-added-twice-at-once |
| legal-review-column.add-from-templates.k.copy | copy | n/a: the action copies a template's columns into the table, and the template is not changed; a column is not copied on its own |
| legal-review-column.add-from-templates.k.outside | outside | n/a: the add saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-from-templates.k.who-may | who-may | legal-review-column.add-from-templates.r.who-adds-a-template |
| legal-review-column.add-from-templates.k.server-check | server-check | legal-review-column.add-from-templates.r.who-adds-a-template |
| legal-review-column.add-from-templates.k.locked | locked | legal-review-column.add-from-templates.r.who-adds-a-template |
| legal-review-column.add-from-templates.k.time | time | n/a: the columns are added when Add N templates is pressed; nothing waits on a clock |
| legal-review-column.add-from-templates.k.empty-input | empty-input | legal-review-column.add-from-templates.r.a-template-already-used-shows-added |
| legal-review-column.add-from-templates.k.bad-input | bad-input | legal-review-column.add-from-templates.r.a-template-already-used-shows-added |
| legal-review-column.add-from-templates.k.deleted-link | deleted-link | legal-review-template.r.which-templates-a-person-sees |
| legal-review-column.add-from-templates.k.read-cap | read-cap | legal-review-template.r.the-picker-lists-the-first-50-newest-first |
| legal-review-column.add-from-templates.k.numeric-range | numeric-range | legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added |
| legal-review-column.add-from-templates.k.lands-where | lands-where | legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice |
| legal-review-column.add-from-templates.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add-from-templates.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add-from-templates.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-from-templates.t.added | screen.review-template-picker.add | Added “<name>” / Added N templates | the templates' columns not already in the table are added and read; a column the table already has is left out, and the message does not say so | legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice | yes |
| legal-review-column.add-from-templates.t.template-not-found | screen.bot-turn | I couldn’t find a template called “<words>” among yours. Use Add template to pick one. | nothing is added from that name; the rest of the message is still done | legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added | yes |
| legal-review-column.add-from-templates.t.already-added-in-the-chat | screen.bot-turn | “<name>” is already added to this table. | nothing is added again; the rest of the message is still done | legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added | yes |
| legal-review-column.add-from-templates.t.already-added | screen.review-template-picker.tick | Added (hover: Already added to this table) | the template cannot be ticked in this table again | legal-review-column.add-from-templates.r.a-template-already-used-shows-added | yes |

## 8. Open questions

```question
id: q.legal-review-table-template-named-not-found
blocks: [legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added]
ask: A person names a template in the table's chat that matches none of the templates they may see, one they may not see, or one already added to this table. What does Clavia say?
options: [it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request (recommended) | it lists the templates they may see | it says nothing about it]
recommended: it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request
default_if_no_answer: it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request, carried into legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added
```

```question
id: q.legal-review-column-a-templates-instructions-in-the-table
blocks: [legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice]
ask: A template keeps instructions as well as columns. When it is added in a table (Add template), do its instructions join the table's?
options: [yes: each instruction the table does not already have is added after the table's own, and the chat says so (recommended) | no: only its columns are added in a table; its instructions join only a table started from it]
recommended: yes: each instruction the table does not already have is added after the table's own, and the chat says so
default_if_no_answer: yes: each instruction the table does not already have is added after the table's own, and the chat says so
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Template save only carries the question": Hitansh Chandra, 2026-11-30, his answer for group 10 of the open-question groups, given for every question of the group (owner rule: a template carries only the questions, the columns with their prompts, types and options; a duplicate keeps the old rule, the documents, columns and instructions read fresh, nothing of the review); for this question it means a template carries only its questions, the columns with their prompts, types and options, and no instructions, so Add template adds only columns and no instruction joins the table (neither option whole: a template has no instructions to add); see dec.2026-11-30.a-review-template-holds-only-its-columns, carried into legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice
```

```question
id: q.legal-review-column-one-template-added-twice-at-once
blocks: [legal-review-column.add-from-templates.k.same-time]
ask: Grace and Matt add the same template to one table at the same moment. What happens?
options: [the first add lands; the second adds nothing, since every column is already in the table, and the template is recorded once (recommended) | both land and the second's columns are left out one by one]
recommended: the first add lands; the second adds nothing, since every column is already in the table, and the template is recorded once
default_if_no_answer: the first add lands; the second adds nothing, since every column is already in the table, and the template is recorded once
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-review-column-how-many-templates-the-picker-lists
blocks: [legal-review-column.add-from-templates.k.read-cap]
ask: How many templates does the picker list before the person searches?
options: [all the person may see, newest first, loaded in pages of 50 as they scroll (recommended) | the first 50, with search to reach the rest]
recommended: all the person may see, newest first, loaded in pages of 50 as they scroll
default_if_no_answer: all the person may see, newest first, loaded in pages of 50 as they scroll
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "First 50 only": Hitansh Chandra, 2026-11-30, answering this question in chat; the second option: the first 50, newest first, with search to reach the rest, carried into legal-review-template.r.the-picker-lists-the-first-50-newest-first (new), legal-review-column.add-from-templates.k.read-cap, legal-review-table.start-from-a-template.k.read-cap
```

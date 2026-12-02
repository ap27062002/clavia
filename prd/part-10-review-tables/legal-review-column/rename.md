---
id: legal-review-column.rename
kind: action
thing: legal-review-column
verb: update
title: Rename a column, and every mention of it
feature: feat.review-table-columns.scope.edit-column
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.name]
started_by: [legal-review-column.edit, legal-review-column.change-from-chat]
touches: [legal-review-column.l.mentions, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.name, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Rename a column, and every mention of it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-rename.md](../../answers/legal-review-column-rename.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A column is renamed by changing its name in Edit question and pressing Save (Save and re-run when the
prompt, type or options changed too, legal-review-column.edit), or by asking Clavia in the chat
("rename Notice deadline to Exit date", legal-review-column.change-from-chat). The new name shows in the
header, and every prompt that mentions the column shows the new name, since a mention holds the column
and not its words (legal-review-column.r.a-mention-uses-the-same-rows-answer). Answers are not read again
for a rename. Who may: legal-review-table.c.may-change-columns.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.rename.r.renaming-renames-the-mention · A rename renames every mention
**When** a column is renamed, **the system shall** show the new name in its header and in every prompt of the table that mentions it, at once, read no answer again, and keep each mention on the same column.

```rule
id: legal-review-column.rename.r.renaming-renames-the-mention
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.mentions, legal-review-column.l.mentions, legal-review-table.c.may-change-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.rename.x.renewal-date-becomes-end-date, legal-review-column.rename.x.nina-cannot-rename]
sources:
  - pm:request-2026-11-30-review-tables.md "- Renaming a mentioned column renames the mention."
  - pm:request-2026-11-30-review-tables.md "Mentions follow (A15.7)."
```

The server refuses a rename from anyone who may not change columns
(legal-review-table.r.the-server-checks-every-action). A template saved earlier keeps the old name in its
own copy of the columns (legal-review-template.r.what-a-template-keeps).

#### legal-review-column.rename.r.a-taken-or-empty-name · A name the table has, or no name
**If** the new name is already another column's name in the table (legal-review-column.add.r.a-name-already-in-the-table-is-refused), **then the system shall** save no rename, keep the old name and show legal-review-column.add.t.name-taken; a name left empty keeps the old one (the PM's answer to q.legal-review-column-rename-to-nothing).

```rule
id: legal-review-column.rename.r.a-taken-or-empty-name
ears: unwanted
uses: [legal-review-column.f.name, legal-review-column.add.t.name-taken, legal-review-column.add.r.a-name-already-in-the-table-is-refused]
cases: [bad-input, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.rename.x.two-governing-laws, legal-review-column.rename.x.renewal-date-becomes-end-date]
sources:
  - pm:request-2026-11-30-review-tables.md "is already a column in this table. Give this one another name."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

## 3. Examples

```example
id: legal-review-column.rename.x.renewal-date-becomes-end-date
rules: [legal-review-column.rename.r.renaming-renames-the-mention, legal-review-column.rename.r.a-taken-or-empty-name]
case: happy path
states: []
given:
  - Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period."
when: Grace opens Edit question on Renewal date, changes the name to End date and presses Save
then:
  - the header reads End date, and Notice deadline's prompt reads @End date minus @Notice period
  - no answer is read again; the message reads "Column saved"
  - read back: Matt opens Edit question on Notice deadline later; its prompt mentions @End date
proof: none
```

```example
id: legal-review-column.rename.x.nina-cannot-rename
rules: [legal-review-column.rename.r.renaming-renames-the-mention]
case: who-may
states: []
given:
  - Nina has View on Supplier renewals
when: Nina sends a rename of Renewal date straight to the server
then:
  - the rename is refused, and the header still reads Renewal date
proof: none
```

```example
id: legal-review-column.rename.x.two-governing-laws
rules: [legal-review-column.rename.r.a-taken-or-empty-name]
case: bad-input
states: []
given:
  - the table has Governing law and Law
when: Grace renames Law to Governing law, then clears the name of Law and presses Save
then:
  - the first is refused with "Governing law is already a column in this table. Give this one another name."
  - after the second the header still reads Law
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.rename~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | each column that mentions the renamed one keeps the mention, which now reads the new name; its answers are not read again | legal-review-column.rename.r.renaming-renames-the-mention | decided | see legal-review-column.rename.r.renaming-renames-the-mention |
| legal-review-column.rename~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end; the rename changes only the header | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | decided | see legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.rename.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.rename.k.copy | copy | n/a: a rename copies nothing |
| legal-review-column.rename.k.outside | outside | n/a: a rename saves inside the app and sends nothing out |
| legal-review-column.rename.k.who-may | who-may | legal-review-column.rename.r.renaming-renames-the-mention |
| legal-review-column.rename.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.rename.k.time | time | n/a: the rename takes effect when saved |
| legal-review-column.rename.k.empty-input | empty-input | legal-review-column.rename.r.a-taken-or-empty-name |
| legal-review-column.rename.k.bad-input | bad-input | legal-review-column.rename.r.a-taken-or-empty-name |
| legal-review-column.rename.k.deleted-link | deleted-link | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.rename.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.rename.k.read-cap | read-cap | n/a: a rename reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.rename.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.rename.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
None: a rename in the card says legal-review-column.edit.t.column-saved, and a rename in the
chat says legal-review-column.change-from-chat.t.renamed.

## 8. Open questions

```question
id: q.legal-review-column-rename-to-nothing
blocks: [legal-review-column.rename.r.a-taken-or-empty-name]
ask: In Edit question, the person clears a column's name and saves. What happens?
options: [the old name stays, as an empty table name keeps the old one (recommended) | a name is made from the prompt, as for a new column]
recommended: the old name stays, as an empty table name keeps the old one
default_if_no_answer: the old name stays, as an empty table name keeps the old one
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: the old name stays, as an empty table name keeps the old one, carried into legal-review-column.rename.r.a-taken-or-empty-name
```

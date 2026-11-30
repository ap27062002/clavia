---
id: legal-review-table.email-export
kind: action
thing: legal-review-table
verb: domain
title: Email a large export when it is ready
feature: feat.review-table-share-and-export.scope.email-export
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-review-table.export]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-row, legal-review-column, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Email a large export when it is ready

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-email-export.md](../../answers/legal-review-table-email-export.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When an export holds more than 10,000 cells (rows × columns), the file is not handed over at once. The
person is told "Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You
can keep working.", and the file, made from the same rows and columns Export chose
(legal-review-table.export), is emailed to that person alone when it is ready. The email holds a link that
opens the file for that person alone, signed in, kept 7 days; a file that can't be made is told by email, with Try
again in the app. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed · Over 10,000 cells, the file is emailed to the person who exported
**When** an export holds more than 10,000 cells, **the system shall** say legal-review-table.email-export.t.well-email-you, let the person keep working, make the file from the rows and columns Export chose at the moment it was pressed, and email it, when ready, to the person who exported and to nobody else.

```rule
id: legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed
ears: event
uses: [legal-review-table.r.an-export-over-10000-cells-is-emailed, legal-review-table.export.r.rows-ticked-rows-exports-selected-rows, legal-review-table.export.r.columns-shown-columns-shown-order]
cases: [outside, who-receives, time]
states: []
status: decided
decision: dec.2026-11-30.review-table-notices
questions: []
examples: [legal-review-table.email-export.x.matt-exports-12000-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "Over 10,000 cells:"
  - pm:request-2026-11-30-review-tables.md "We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."
```

"Usually within 10 minutes" is the words the person reads, not a limit the file is held to; the target
for it is the feature's load and cost question (feat.review-table-share-and-export).

#### legal-review-table.email-export.r.how-the-file-reaches-the-person · The email holds a private link that lasts 7 days
**When** the emailed export is ready, **the system shall** send the person a link that opens the file for that person alone, signed in, kept for 7 days, rather than the file itself, and the email shall hold no answer of the table; if the file can't be made, it shall send the person an email saying so, and offer Try again in the app.

```rule
id: legal-review-table.email-export.r.how-the-file-reaches-the-person
ears: event
uses: [legal-review-table.c.may-export]
cases: [outside-value, outside-must-not-hold, fails]
states: []
status: decided
decision: dec.2026-11-30.an-emailed-export-is-a-private-link-for-7-days
questions: []
examples: [legal-review-table.email-export.x.matt-exports-12000-cells, legal-review-table.email-export.x.the-file-cannot-be-made]
sources:
  - pm:request-2026-11-30-review-tables.md "Private link, 7 days (Rec.)"
  - pm:request-2026-11-30-review-tables.md "We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."
```

A private link kept 7 days is the PM's pick for q.legal-review-table-export-file, where
the request says only "email you the file". The words of the failure email are ours: they say the export of the table
couldn't be made, and hold no answer. The file holds what Export puts in any file
(legal-review-table.export.r.what-the-file-never-holds).

#### legal-review-table.email-export.r.access-is-checked-when-the-file-is-made · Who may export is asked again when the file is made
**If** the person loses the right to export the rows before the file is ready (removed from the table, the table deleted, or their role changed), **then the system shall** send no file.

```rule
id: legal-review-table.email-export.r.access-is-checked-when-the-file-is-made
ears: unwanted
uses: [legal-review-table.c.may-export]
cases: [deleted-link, changed-while-open]
states: []
status: decided
decision: dec.2026-11-30.an-emailed-export-checks-access-again
questions: []
examples: [legal-review-table.email-export.x.matt-removed-before-it-is-ready, legal-review-table.email-export.x.matt-exports-12000-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "Not sent (Rec.)"
  - pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins export the whole table; a Review person exports their own rows; View has no export."
```

## 3. Examples

```example
id: legal-review-table.email-export.x.matt-exports-12000-cells
rules: [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed, legal-review-table.email-export.r.how-the-file-reaches-the-person, legal-review-table.email-export.r.access-is-checked-when-the-file-is-made]
case: outside
states: []
given:
  - "All contracts 2027" shows Matt 1,200 rows and 10 columns, 12,000 cells
when: Matt exports it to Excel
then:
  - "Exporting 1,200 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." shows, and the table stays usable
  - a few minutes later one email reaches Matt alone, with a link that opens the file for him
  - read back: Matt opens the link; the file has the 1,200 rows and the columns he had shown when he pressed Export
proof: none
```

```example
id: legal-review-table.email-export.x.matt-removed-before-it-is-ready
rules: [legal-review-table.email-export.r.access-is-checked-when-the-file-is-made]
case: changed-while-open
states: []
given:
  - Grace (Edit) exports 12,000 cells of Matt's table
when: Matt removes Grace's access before the file is ready
then:
  - no email with the file reaches Grace
proof: none
```

```example
id: legal-review-table.email-export.x.the-file-cannot-be-made
rules: [legal-review-table.email-export.r.how-the-file-reaches-the-person]
case: fails
states: []
given:
  - Matt exports 12,000 cells of "All contracts 2027" and the file can't be made
when: the background export fails
then:
  - one email reaches Matt alone, saying the export couldn't be made, with no answer of the table in it
  - read back: Matt opens the table; Try again is offered for the export, and pressing it shows the Exporting message again
proof: none
```

## 4. Ripple
None: emailing the file writes no link of any thing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.email-export~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person exporting their own rows gets those rows only, emailed; nothing of their work changes | n/a: emailing a file changes no row or assignee | decided | pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins export the whole table; a Review person exports their own rows; View has no export." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.email-export.k.same-time | same-time | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.email-export.k.copy | copy | n/a: the file is made and sent; the table is not copied |
| legal-review-table.email-export.k.outside | outside | legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed |
| legal-review-table.email-export.k.who-receives | who-receives | legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed |
| legal-review-table.email-export.k.outside-value | outside-value | legal-review-table.email-export.r.how-the-file-reaches-the-person |
| legal-review-table.email-export.k.outside-must-not-hold | outside-must-not-hold | legal-review-table.email-export.r.how-the-file-reaches-the-person |
| legal-review-table.email-export.k.who-may | who-may | legal-review-table.export.r.who-exports-what |
| legal-review-table.email-export.k.server-check | server-check | legal-review-table.email-export.r.access-is-checked-when-the-file-is-made |
| legal-review-table.email-export.k.time | time | legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed |
| legal-review-table.email-export.k.empty-input | empty-input | legal-review-table.export.r.rows-ticked-rows-exports-selected-rows |
| legal-review-table.email-export.k.deleted-link | deleted-link | legal-review-table.email-export.r.access-is-checked-when-the-file-is-made |
| legal-review-table.email-export.k.read-cap | read-cap | n/a: the file holds every row and column Export chose; a table holds at most 10,000 documents and 100 columns (legal-review-table.r.the-limits), so the read is bounded and never cut short |
| legal-review-table.email-export.k.fails | fails | legal-review-table.email-export.r.how-the-file-reaches-the-person |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.email-export.t.well-email-you | screen.review-share-box.export | Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working. | the file of N rows is made in the background from what Export chose, and emailed to this person alone, as a link that opens it for them only, signed in, for 7 days (legal-review-table.email-export.r.how-the-file-reaches-the-person) | legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-export-file
blocks: [legal-review-table.email-export.r.how-the-file-reaches-the-person]
ask: The emailed export of a large review table: is the file attached, or sent as a link, and how long does it last? What does the person get if it fails?
options: [a link that opens the file for that person only, signed in, kept 7 days; a failure sends an email saying it couldn't be made, with Try again in the app (recommended) | the file attached to the email | a link anyone with it can open, kept 24 hours]
recommended: a link that opens the file for that person only, signed in, kept 7 days; a failure sends an email saying it couldn't be made, with Try again in the app
default_if_no_answer: wait
door: one-way
level: main
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Private link, 7 days (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the email holds a link that opens the file for that person only, signed in, kept 7 days; a failure sends an email saying it couldn't be made, with Try again in the app. Carried by dec.2026-11-30.an-emailed-export-is-a-private-link-for-7-days
```

```question
id: q.legal-review-table-email-export-access-lost
blocks: [legal-review-table.email-export.r.access-is-checked-when-the-file-is-made]
ask: A person's export is being made for email, and before it is ready they are removed from the table, their role changes, or the table is deleted. Is the file still sent?
options: [no: who may export is checked again when the file is made, and no file is sent (recommended) | yes: the file of the rows they could export when they pressed Export is still sent]
recommended: no: who may export is checked again when the file is made, and no file is sent
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Not sent (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; who may export is checked again when the file is made, and no file is sent to a person who lost it. Carried by dec.2026-11-30.an-emailed-export-checks-access-again
```

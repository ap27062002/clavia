---
id: legal-review-row.remove-from-chat
kind: action
thing: legal-review-row
verb: delete
title: Remove documents from a review table by asking Clavia in its chat
feature: feat.review-table-chat-changes.scope.remove-documents
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
started_by: []
touches: [legal-review-answer.l.row, legal-review-reading.l.rows, legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-row.l.watched-folder, legal-review-row.l.assignee]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-chat, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Remove documents from a review table by asking Clavia in its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-remove-from-chat.md](../../answers/legal-review-row-remove-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Someone who may change a table's documents (its owner, an Edit person, a Legal Admin) asks Clavia,
in the table's chat, to take documents out ("remove the Kestrel documents", "take out the expired ones"). Clavia finds the rows meant, by
their names or by their answers, and asks first with the confirm card "Remove N documents from the
table?", listing them. On **Remove** the rows go as legal-review-row.remove takes them, and "Removed N
documents." follows with Undo. Since dec.2026-12-02.rows-and-columns-go-at-once-with-undo, Remove from table on the
row ⋯ and the selection bar acts at once with no dialog; a remove asked for in the chat still shows the confirm card
first, as every chat change that removes does (conv.review-table-chat.r.every-choice-uses-the-existing-question-card). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.remove-from-chat.r.the-confirm-card-lists-them · Clavia lists the rows on a confirm card before it removes them
**When** a person who may remove documents asks in the table's chat to remove documents, **the system shall** find the rows of the open table that the words name, by document name or counterparty or by their answers, and ask with the confirm card legal-review-row.remove-from-chat.t.remove-n-documents-card, listing them, with Remove and Cancel, removing nothing before the answer.

```rule
id: legal-review-row.remove-from-chat.r.the-confirm-card-lists-them
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-chat.f.open-table, legal-review-answer.f.value, conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-12-02.removing-by-chat-still-asks-first
questions: []
examples: [legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "**Removing documents:**"
  - pm:request-2026-11-30-review-tables.md "Remove N documents from the table?"
  - pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Removes · A column, rows · **Confirm card first**, then Undo"
  - pm:request-2026-12-02-review-tables-new-design.md "asking Clavia in chat to remove rows or delete a column still shows a confirm card first. Only the on-screen Remove from table and Delete column act at once with Undo."
```

Rows found by their answers ("the expired ones") are found from the answers already in the table, as
every chat answer is (conv.review-table-chat.r.every-answer-cell-chat-comes-table).

#### legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo · Remove on the card takes the rows out, with Undo
**When** the person picks Remove on the card, **the system shall** take the listed rows and their answers out of the table, leaving the documents where they came from (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from), and say legal-review-row.remove-from-chat.t.removed-n-documents with Undo, which puts them back (legal-review-row.remove.r.undo-puts-the-rows-back).

```rule
id: legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo
ears: event
uses: [legal-review-answer.f.row, legal-review-row.f.assignee, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "Their answers leave this table. The documents stay where they came from."
  - pm:request-2026-11-30-review-tables.md "Removed N documents."
```

Cancel removes nothing.

#### legal-review-row.remove-from-chat.r.only-who-may-remove-asks · Only the owner, Edit and Legal Admins remove documents by chat
**If** a Review person asks Clavia to remove documents, or the table is archived, **then the system shall** remove nothing and show no card, say conv.review-table-chat.x.not-allowed-by-role or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such a remove on the server.

```rule
id: legal-review-row.remove-from-chat.r.only-who-may-remove-asks
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.may-use-the-chat, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.restore]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.remove-from-chat.x.nina-asks-to-remove, legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "Can't add columns, documents or instructions, rename, share or assign (B1.1)."
  - pm:request-2026-11-30-review-tables.md "This table is archived. Restore it to change it."
```

#### legal-review-row.remove-from-chat.r.no-row-matches-is-said · No row matching the words is said
**If** no row of the table matches the words, **then the system shall** remove nothing, show no card, and say There’s no <words> in this table., as for a name not in the table.

```rule
id: legal-review-row.remove-from-chat.r.no-row-matches-is-said
ears: unwanted
uses: [legal-review-chat.f.open-table]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove-from-chat.x.no-acme-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "There’s no <name> in this table."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

## 3. Examples

```example
id: legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones
rules: [legal-review-row.remove-from-chat.r.the-confirm-card-lists-them, legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo, legal-review-row.remove-from-chat.r.only-who-may-remove-asks]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - "Supplier renewals" has 54 rows; the End date column reads a date already past for 3 of them, one assigned to Nina
when: Grace types "take out the expired ones" and picks Remove on the card
then:
  - the card asked "Remove 3 documents from the table?", listed the 3, and said "Their answers leave this table. The documents stay where they came from."
  - Clavia says "Removed 3 documents." with Undo; Nina's row leaves her grid live
  - read back: Matt reopens the table and has 51 rows; the 3 documents are still in the Repository
proof: none
```

```example
id: legal-review-row.remove-from-chat.x.nina-asks-to-remove
rules: [legal-review-row.remove-from-chat.r.only-who-may-remove-asks]
case: who-may
states: []
given:
  - Nina has Review on "Supplier renewals"; Grace owns it
when: Nina types "remove the Kestrel documents"
then:
  - Clavia shows no card, removes nothing and says Grace or someone with Edit can do it
  - read back: Grace reopens the table and the Kestrel rows are there
proof: none
```

```example
id: legal-review-row.remove-from-chat.x.no-acme-rows
rules: [legal-review-row.remove-from-chat.r.no-row-matches-is-said]
case: empty-input
states: []
given:
  - "Supplier renewals" has no Acme row
when: Grace types "remove the Acme documents"
then:
  - Clavia says there is no Acme in this table and shows no card
  - read back: the table has the rows it had when Matt reopens it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.remove-from-chat~legal-review-answer.l.row | legal-review-answer.l.row | cascade | every answer of each removed row goes with it, with its comments and history; Undo puts them back | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove-from-chat~legal-review-reading.l.rows | legal-review-reading.l.rows | clear | a reading running or waiting over the removed rows leaves their cells out, its total drops, and it goes on with the rest | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | decided | pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)" |
| legal-review-row.remove-from-chat~legal-review-row.l.table | legal-review-row.l.table | keep | the table stays, with its other rows and columns | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | decided | see legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | the Repository documents stay in the Repository, untouched | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | decided | see legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | keep | the watched folders and their files stay; the folders are still watched | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | decided | see legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the assignees' user records are not touched; they no longer have those rows | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | decided | see legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.remove-from-chat~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | each removed row leaves its assignee's grid and counts live; Undo gives it back | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | decided | see legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.remove-from-chat.k.same-time | same-time | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove-from-chat.k.copy | copy | n/a: a removed row is gone and cannot be copied |
| legal-review-row.remove-from-chat.k.outside | outside | n/a: Clavia reads the ask (the model); nothing about the removal is sent anywhere, and the documents are not touched |
| legal-review-row.remove-from-chat.k.who-may | who-may | legal-review-row.remove-from-chat.r.only-who-may-remove-asks |
| legal-review-row.remove-from-chat.k.server-check | server-check | legal-review-row.remove-from-chat.r.only-who-may-remove-asks |
| legal-review-row.remove-from-chat.k.time | time | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat.k.changed-while-open | changed-while-open | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-row.remove-from-chat.k.empty-input | empty-input | legal-review-row.remove-from-chat.r.no-row-matches-is-said |
| legal-review-row.remove-from-chat.k.deleted-link | deleted-link | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove-from-chat.k.read-cap | read-cap | n/a: Clavia looks at every row of the open table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the card lists every row it will remove |
| legal-review-row.remove-from-chat.k.confirm-first | confirm-first | legal-review-row.remove-from-chat.r.the-confirm-card-lists-them |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.remove-from-chat.t.remove-n-documents-card | screen.question-card.option | Remove N documents from the table? listing them, Their answers leave this table. The documents stay where they came from. Remove · Cancel | nothing is removed until Remove is picked; only the rows listed go | legal-review-row.remove-from-chat.r.the-confirm-card-lists-them | n/a: no code yet |
| legal-review-row.remove-from-chat.t.removed-n-documents | screen.question-card.option | Removed N documents. Undo | the listed rows and their answers are out of the table; Undo within 10 seconds puts them back | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-remove-from-chat-none-match
blocks: [legal-review-row.remove-from-chat.r.no-row-matches-is-said]
ask: A person asks Clavia to remove documents, and no row of the table matches the words. What does Clavia say?
options: [There’s no <words> in this table., as for a name not in the table | No documents in this table match <words>.]
recommended: There’s no <words> in this table., as for a name not in the table
default_if_no_answer: There’s no <words> in this table., as for a name not in the table
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: There’s no <words> in this table., as for a name not in the table, carried into legal-review-row.remove-from-chat.r.no-row-matches-is-said
```

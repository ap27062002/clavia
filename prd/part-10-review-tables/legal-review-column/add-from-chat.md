---
id: legal-review-column.add-from-chat
kind: action
thing: legal-review-column
verb: create
title: Add columns asked for by name in the table's chat
feature: feat.review-table-chat-changes.scope.column-changes
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-turn.press-a-suggestion]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Add columns asked for by name in the table's chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-from-chat.md](../../answers/legal-review-column-add-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat, "add / create / include a <name> column [for <topic>]" or "add columns for liability
cap and termination for convenience" adds those columns at once and reads every document for them, with
no card and no preview, since they were asked for by name; a suggestion under a reply that would add a
column does the same (chat-turn.press-a-suggestion, legal-review-chat.offer-suggestions). Names map to
the columns of kinds-review-column-topic; anything else becomes one Free text column named as typed. A
column the table already has is used, not added again (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).
What Clavia may do here follows the asker's role
(conv.review-table-chat.r.beside-table-clavia-acts-asker-role). A typed question that needs a column the
table lacks goes through the offer card instead (legal-review-column.offer-from-a-question). Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.add-from-chat.r.only-who-may-change-columns · Only the owner, Edit and Legal Admins add columns by chat
**If** a Review person asks the chat to add a column, **then the system shall** add none and say legal-review-column.add-from-chat.t.not-allowed, naming the owner; the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) have their columns added.

```rule
id: legal-review-column.add-from-chat.r.only-who-may-change-columns
ears: unwanted
uses: [legal-review-table.c.may-change-columns, conv.review-table-chat.r.someone-asks-something-role-doesnt-allow, legal-review-column.add-from-chat.t.not-allowed]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.lena-asks-for-a-column, legal-review-column.add-from-chat.x.grace-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can change its columns. <Owner> or someone with Edit can."
```

View has no chat (conv.review-table-chat.r.view-no-chat); on an archived table Clavia says it must be
restored first (conv.review-table-chat.x.archived-restore-it-to-change-it).

#### legal-review-column.add-from-chat.r.added-and-read-at-once · A column asked for by name is added and read at once
**When** the owner, an Edit person or a Legal Admin asks the chat to add one or more columns by name, **the system shall** say legal-review-column.add-from-chat.t.adding, add each at the end of the table, read every document for it with the reading row, and when the reading ends say legal-review-column.add-from-chat.t.added with Undo, which removes it and its answers.

```rule
id: legal-review-column.add-from-chat.r.added-and-read-at-once
ears: event
uses: [kind.review-chat-change.adds, legal-review-reading.start, legal-review-reading.start.r.the-reading-row-with-stop, legal-review-table.r.undo-stays-10-seconds, legal-review-column.add-from-chat.t.adding, legal-review-column.add-from-chat.t.added]
cases: [time, lands-where]
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.grace-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "added and read at once (they were asked for by name), as B3.1: "
  - pm:request-2026-11-30-review-tables.md "+ Undo (removes it and its answers). Names map to B3.3; "
```

#### legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column · A name with no topic becomes a Free text column
**When** the name asked for matches no topic of kinds-review-column-topic, **the system shall** add one Free text column named as typed, with the prompt "Does the document include a <name> clause? If it does, what does it say?".

```rule
id: legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column
ears: event
uses: [kind.review-column-topic.anything-else, legal-review-column.f.answer-type, legal-review-column.f.prompt]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.a-most-favoured-nation-column]
sources:
  - pm:request-2026-11-30-review-tables.md "anything else becomes a Free text column named as typed, with the prompt "
  - pm:request-2026-11-30-review-tables.md "Does the document include a <name> clause? If it does, what does it say?"
```

#### legal-review-column.add-from-chat.r.already-there-goes-to-the-column · A column already there is not added again
**If** the column asked for is already in the table, by its name or its prompt (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used), **then the system shall** add nothing and say legal-review-column.add-from-chat.t.already-in-the-table, with **Go to the column**, which moves the table to it.

```rule
id: legal-review-column.add-from-chat.r.already-there-goes-to-the-column
ears: unwanted
uses: [legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used, legal-review-column.add-from-chat.t.already-in-the-table]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.governing-law-is-there, legal-review-column.add-from-chat.x.grace-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Already there: "
  - pm:request-2026-11-30-review-tables.md "is already in the table."
```

#### legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline · A column that depends on others is written with @mentions
**When** a column Clavia makes depends on other columns (a deadline, a total, a comparison), **the system shall** write its prompt with @mentions of them, and add any mentioned column that is missing first.

```rule
id: legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline
ears: event
uses: [legal-review-column.f.mentions, legal-review-column.r.typing-prompt-5-clavia-writes-lists, legal-review-column.r.column-read-after-columns-mentions-column]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.a-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "- When a column Clavia makes depends on others (a deadline, a total, a comparison), it writes the prompt with @mentions and adds the mentioned columns first if they are missing (B3.1)."
```

This holds wherever Clavia makes a column: the first columns, the chat, a suggestion and the offer card.

#### legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens · At 100 columns, the chat says so and does nothing else
**If** the table already has 100 columns when a column is asked for, **then the system shall** add none, say legal-review-column.add-from-chat.t.column-limit, and do nothing else with the request.

```rule
id: legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens
ears: unwanted
uses: [legal-review-table.r.at-most-100-columns, conv.review-table-chat.r.clavia-never-hangs-limit-100-columns, legal-review-column.add-from-chat.t.column-limit]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-from-chat.x.a-full-table, legal-review-column.add-from-chat.x.grace-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "This table already has 100 columns, the most it can have. Remove one first, then ask again."
  - pm:request-2026-11-30-review-tables.md "— and nothing else happens."
```

## 3. Examples

```example
id: legal-review-column.add-from-chat.x.grace-adds-governing-law
rules: [legal-review-column.add-from-chat.r.added-and-read-at-once, legal-review-column.add-from-chat.r.only-who-may-change-columns, legal-review-column.add-from-chat.r.already-there-goes-to-the-column, legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals (54 rows) has no Governing law column
when: Grace writes in its chat "add a governing law column"
then:
  - Clavia says "Adding the Governing law column." with the reading row and Stop
  - when the 54 are read it says "Added the Governing law column to the table." with Undo
  - read back: Matt opens the table later; Governing law is the last column, with 54 answers, and was never tagged Preview
proof: none
```

```example
id: legal-review-column.add-from-chat.x.lena-asks-for-a-column
rules: [legal-review-column.add-from-chat.r.only-who-may-change-columns]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, owned by Grace Lee
when: Lena writes in the chat "add a column for audit rights"
then:
  - no column is added
  - Clavia says "Only people who can edit this table can change its columns. Grace Lee or someone with Edit can."
proof: none
```

```example
id: legal-review-column.add-from-chat.x.a-most-favoured-nation-column
rules: [legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column]
case: bad-input
states: []
given:
  - no topic of kinds-review-column-topic is about most favoured nation terms
when: Matt writes "add a most favoured nation column"
then:
  - a Free text column Most favoured nation is added with the prompt "Does the document include a Most favoured nation clause? If it does, what does it say?"
  - read back: Grace opens Edit question on Most favoured nation; the type is Free text and the prompt is the one above
proof: none
```

```example
id: legal-review-column.add-from-chat.x.governing-law-is-there
rules: [legal-review-column.add-from-chat.r.already-there-goes-to-the-column]
case: bad-input
states: []
given:
  - the table has a column Law, made from a template, with the prompt "Which law governs the agreement?"
when: Grace writes "include a governing law column", then presses Go to the column
then:
  - no column is added; Clavia says "Law is already in the table." with Go to the column
  - the table moves to Law
proof: none
```

```example
id: legal-review-column.add-from-chat.x.a-notice-deadline
rules: [legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline]
case: happy path
states: []
given:
  - the table has Notice period but no Renewal date
when: Grace writes "add a notice deadline column"
then:
  - Renewal date is added first, then Notice deadline with the prompt "The last day we can give notice to stop it renewing: @Renewal date minus @Notice period"
  - Notice deadline is read after Renewal date for every row
  - read back: Matt opens Edit question on Notice deadline later; its prompt mentions @Renewal date and @Notice period
proof: none
```

```example
id: legal-review-column.add-from-chat.x.a-full-table
rules: [legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens]
case: numeric-range
states: []
given:
  - the table has 100 columns
when: Grace writes "add a payment terms column and filter to the ones with 60 days"
then:
  - no column is added and no filter is set
  - Clavia says "This table already has 100 columns, the most it can have. Remove one first, then ask again."
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add-from-chat~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns a new prompt mentions are added first or were there, and are not changed | legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline | decided | see legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline |
| legal-review-column.add-from-chat~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-from-chat.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.add-from-chat.k.copy | copy | n/a: a column asked for is new; nothing is copied |
| legal-review-column.add-from-chat.k.outside | outside | n/a: the column saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-from-chat.k.who-may | who-may | legal-review-column.add-from-chat.r.only-who-may-change-columns |
| legal-review-column.add-from-chat.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.add-from-chat.k.locked | locked | conv.review-table-chat.r.archived-owner-legal-admins-clavia-still |
| legal-review-column.add-from-chat.k.time | time | legal-review-column.add-from-chat.r.added-and-read-at-once |
| legal-review-column.add-from-chat.k.empty-input | empty-input | n/a: a message with no column name is not an add; Clavia reads it as another kind of message (kinds-review-table-message) |
| legal-review-column.add-from-chat.k.bad-input | bad-input | legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column |
| legal-review-column.add-from-chat.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-column.add-from-chat.k.read-cap | read-cap | n/a: the add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.add-from-chat.k.numeric-range | numeric-range | legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens |
| legal-review-column.add-from-chat.k.lands-where | lands-where | legal-review-column.add-from-chat.r.added-and-read-at-once |
| legal-review-column.add-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.add-from-chat.k.part-done | part-done | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-from-chat.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-review-column.add-from-chat.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-from-chat.t.adding | screen.bot-turn | Adding the <A> column. | the column is added and its reading runs in the reading row, with Stop | legal-review-column.add-from-chat.r.added-and-read-at-once | yes |
| legal-review-column.add-from-chat.t.added | screen.bot-turn | Added the <A> column to the table. + Undo | every document is read for it; Undo within 10 seconds takes it out with its answers | legal-review-column.add-from-chat.r.added-and-read-at-once | yes |
| legal-review-column.add-from-chat.t.already-in-the-table | screen.bot-turn | <A> is already in the table. + Go to the column | nothing is added; Go to the column moves the table to the column the table already has | legal-review-column.add-from-chat.r.already-there-goes-to-the-column | yes |
| legal-review-column.add-from-chat.t.column-limit | screen.bot-turn | This table already has 100 columns, the most it can have. Remove one first, then ask again. | nothing is added and nothing else of the message is done; the way out is Remove on a column's menu (screen.review-column-menu.remove) or asking the chat to remove one | legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens | yes |
| legal-review-column.add-from-chat.t.not-allowed | screen.bot-turn | Only people who can edit this table can change its columns. <Owner> or someone with Edit can. | nothing is added; the owner's name is the table's owner | legal-review-column.add-from-chat.r.only-who-may-change-columns | yes |

## 8. Open questions
None: the request settles a column asked for by name. Several columns asked for that would take the table
past 100 add the ones that fit and name the rest (legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added,
the PM's answer to q.legal-review-column-several-past-100).

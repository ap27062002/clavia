---
id: legal-review-row.assign-from-chat
kind: action
thing: legal-review-row
verb: update
title: Assign or unassign review table rows by asking Clavia in its chat
feature: feat.review-table-chat-changes.scope.assign
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
started_by: []
touches: [legal-review-row.l.assignee, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.assignee]
writes_history: [kind.legal-review-answer-event.assigned]
edits_kinds: []
reads: [legal-review-table, legal-review-chat, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Assign or unassign review table rows by asking Clavia in its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-assign-from-chat.md](../../answers/legal-review-row-assign-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin asks Clavia, in the table's chat, to give rows to a person
("Assign the Brightline rows to Grace", "give Priya the ones renewing in December") or to take a
person's rows back ("Unassign Grace's rows"). Clavia finds the rows meant and asks first with a
confirm card. On **Assign** the rows are assigned as the assign menu assigns them
(legal-review-row.assign), with Review given when the person lacks it and the person told
(legal-review-row.tell-the-assignee); an unassign card's answer starts legal-review-row.unassign.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya · Clavia lists the rows on a confirm card before it assigns them
**When** a person who may assign asks in the table's chat to give rows to a Legal person, **the system shall** find the rows of the open table that the words name, by document name or counterparty or by their answers, and ask with the confirm card legal-review-row.assign-from-chat.t.assign-n-rows-card listing them, with Assign and Cancel, adding "<name> gets Review." when the person has less than Review, and assign nothing before the answer.

```rule
id: legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya
ears: event
uses: [legal-review-table.c.may-assign, legal-review-chat.f.open-table, legal-review-table.f.people, legal-review-answer.f.value, conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "Assign N rows to <name>?"
  - pm:request-2026-11-30-review-tables.md "Someone without Review or more: the card says"
  - pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Gives work or access · Assign rows (and the Review it may give) · **Confirm card first**, then Undo"
```

#### legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does · Assign on the card assigns as the assign menu does
**When** the person picks Assign on the card, **the system shall** give the person Review if they lack it (legal-review-table.share), assign the listed rows to them as legal-review-row.assign.r.row-assignee-time-can-anyone-table says, record it in each answer's History, start legal-review-row.tell-the-assignee, and say legal-review-row.assign.t.n-rows-assigned (or legal-review-row.assign.t.who-now-has-review) with Undo.

```rule
id: legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-row.f.name, legal-review-table.share, legal-review-row.tell-the-assignee, legal-review-answer.history.events, kind.legal-review-answer-event.assigned]
cases: [time]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones, legal-review-row.assign-from-chat.x.while-a-reading-runs]
sources:
  - pm:request-2026-11-30-review-tables.md "Done as A24.4, with Undo."
```

Rows listed on the card take the person named, whoever had them before
(legal-review-row.assign.r.one-assignee-per-row). Cancel assigns nothing.

#### legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows · Unassigning by chat asks first, then unassigns
**When** a person who may assign asks Clavia to take a person's rows back, **the system shall** ask with the card legal-review-row.assign-from-chat.t.unassign-n-rows-card, and on its yes unassign those rows (legal-review-row.unassign).

```rule
id: legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows
ears: event
uses: [legal-review-table.c.may-assign, legal-review-row.f.assignee, legal-review-row.unassign]
cases: [confirm-first]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign-from-chat.x.matt-takes-back-grace-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Unassign N rows from <name>?"
```

#### legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal · A Non-legal person cannot be given rows
**If** the person named is not on the Legal side, **then the system shall** show no card, assign nothing, and say legal-review-row.assign-from-chat.t.isnt-on-the-legal-team.

```rule
id: legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal
ears: unwanted
uses: [legal-review-table.r.only-legal-people-can-be-added, legal-review-row.f.assignee]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign-from-chat.x.not-to-sam, legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "isn't on the Legal team, so they can't be given rows."
```

#### legal-review-row.assign-from-chat.r.owner-edit-legal-admin · Only the owner, Edit and Legal Admins assign by chat
**If** a Review person asks Clavia to assign or unassign rows, their own included, or the table is archived, **then the system shall** show no card, change nothing, say conv.review-table-chat.x.review-beyond-own-rows or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such an assign on the server.

```rule
id: legal-review-row.assign-from-chat.r.owner-edit-legal-admin
ears: unwanted
uses: [legal-review-table.c.may-assign, legal-review-table.c.may-use-the-chat, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.restore]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.assign-from-chat.x.nina-asks-to-pass-rows-on, legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "### B6.5 Assigning rows by chat"
  - pm:request-2026-11-30-review-tables.md "Can't add columns, documents or instructions, rename, share or assign (B1.1)."
```

#### legal-review-row.assign-from-chat.r.a-name-that-fits-several · A name that fits several people, or no one, is asked about
**If** the name fits several Legal people, or none, **then the system shall** assign nothing yet and ask with the question card which person is meant, listing those it fits with Something else to type another, or, when it fits none, say it couldn’t find a Legal person called <name>.

```rule
id: legal-review-row.assign-from-chat.r.a-name-that-fits-several
ears: unwanted
uses: [legal-review-table.f.people, conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign-from-chat.x.two-graces]
sources:
  - pm:request-2026-11-30-review-tables.md "Assign the Brightline rows to Grace"
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

## 3. Examples

```example
id: legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones
rules: [legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya, legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does, legal-review-row.assign-from-chat.r.owner-edit-legal-admin, legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - Grace owns "Supplier renewals"; 6 rows have a Renewal date in December 2026, one of them Nina's; Priya Rao, a Legal Junior, is not on the table
when: Grace types "give Priya the ones renewing in December" and picks Assign on the card
then:
  - the card asked "Assign 6 rows to Priya Rao?", listed the 6, and said "Priya Rao gets Review."
  - Priya has Review and the 6 rows; Nina's row is no longer hers
  - "6 rows assigned to Priya Rao, who now has Review." shows with Undo; Priya is told in the app and by email
  - read back: Priya opens the table from her notice and sees the 6 rows as hers
proof: none
```

```example
id: legal-review-row.assign-from-chat.x.matt-takes-back-grace-rows
rules: [legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - Grace has 4 rows assigned to her on a table Matt has Edit on
when: Matt types "Unassign Grace's rows" and says yes on the card
then:
  - the card asked "Unassign 4 rows from Grace Lee?"
  - the 4 rows have no assignee and "Assignment removed." shows with Undo
  - read back: Grace reopens the table and has no rows assigned to her
proof: none
```

```example
id: legal-review-row.assign-from-chat.x.not-to-sam
rules: [legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal]
case: bad-input
states: []
given:
  - Sam Ortiz is in Finance, Non-legal
when: Grace types "assign the Kestrel rows to Sam"
then:
  - Clavia says "Sam Ortiz isn't on the Legal team, so they can't be given rows." and shows no card
  - read back: the Kestrel rows keep their assignees when Grace reopens the table
proof: none
```

```example
id: legal-review-row.assign-from-chat.x.nina-asks-to-pass-rows-on
rules: [legal-review-row.assign-from-chat.r.owner-edit-legal-admin]
case: who-may
states: [legal-review-row.s.assigned]
given:
  - Nina has Review with rows 2 and 5
when: she types "give my rows to Priya"
then:
  - Clavia shows no card, changes nothing and says she can change only her rows and Grace or someone with Edit can change the rest
  - read back: Grace reopens the table and rows 2 and 5 are still Nina's
proof: none
```

```example
id: legal-review-row.assign-from-chat.x.two-graces
rules: [legal-review-row.assign-from-chat.r.a-name-that-fits-several]
case: empty-input
states: []
given:
  - two Legal people are called Grace: Grace Lee and Grace Park
when: Matt types "assign the Brightline rows to Grace"
then:
  - Clavia asks on the question card which Grace is meant, listing both
  - read back: until he answers, the Brightline rows keep their assignees
proof: none
```

```example
id: legal-review-row.assign-from-chat.x.while-a-reading-runs
rules: [legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - a re-run of Renewal date is reading and a preview waits behind it
when: Grace confirms "Assign 6 rows to Priya Rao?"
then:
  - the rows are Priya's at once; the re-run goes on and the preview still waits
  - read back: when the re-run ends, Priya reopens the table and the 6 rows are hers with their new answers
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.assign-from-chat~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the person's user record is not touched; the rows store their id, and they may be given Review on the table | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | decided | see legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign-from-chat~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | decided | see legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.assign-from-chat~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | a listed row's earlier assignee loses it, keeping their work on it | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | decided | see legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.assign-from-chat.k.same-time | same-time | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.assign-from-chat.k.copy | copy | n/a: a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-row.assign-from-chat.k.outside | outside | n/a: the assign sends nothing itself; telling the person is legal-review-row.tell-the-assignee, and Clavia reads the ask as every chat turn does |
| legal-review-row.assign-from-chat.k.who-may | who-may | legal-review-row.assign-from-chat.r.owner-edit-legal-admin |
| legal-review-row.assign-from-chat.k.server-check | server-check | legal-review-row.assign-from-chat.r.owner-edit-legal-admin |
| legal-review-row.assign-from-chat.k.time | time | legal-review-row.assign.r.undo-gives-the-rows-back |
| legal-review-row.assign-from-chat.k.changed-while-open | changed-while-open | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.assign-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-row.assign-from-chat.k.empty-input | empty-input | legal-review-row.assign-from-chat.r.a-name-that-fits-several |
| legal-review-row.assign-from-chat.k.bad-input | bad-input | legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal |
| legal-review-row.assign-from-chat.k.deleted-link | deleted-link | legal-review-row.assign.r.an-assignee-who-loses-the-table |
| legal-review-row.assign-from-chat.k.read-cap | read-cap | n/a: Clavia looks at every row of the open table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the card lists every row it will assign |
| legal-review-row.assign-from-chat.k.confirm-first | confirm-first | legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.assign-from-chat.t.assign-n-rows-card | screen.question-card.option | Assign N rows to <name>? listing them, with <name> gets Review. when they lack it, Assign · Cancel | nothing changes until Assign; Assign gives Review when the card says so, assigns the rows and tells the person | legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya | n/a: no code yet |
| legal-review-row.assign-from-chat.t.unassign-n-rows-card | screen.question-card.option | Unassign N rows from <name>? | a yes takes the rows from the person, keeping their work on them | legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows | n/a: no code yet |
| legal-review-row.assign-from-chat.t.isnt-on-the-legal-team | screen.composer.send | <Name> isn't on the Legal team, so they can't be given rows. | nothing is assigned; only Legal people can be on a review table | legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-assign-from-chat-which-person
blocks: [legal-review-row.assign-from-chat.r.a-name-that-fits-several]
ask: A person asks Clavia to assign rows to a name that fits several Legal people, or none. What does Clavia do?
options: [asks on the question card which person is meant, listing them (Something else to type another); with none, says it couldn't find a Legal person called <name> | picks the one on the table, else asks]
recommended: asks on the question card which person is meant, listing them (Something else to type another); with none, says it couldn't find a Legal person called <name>
default_if_no_answer: asks on the question card which person is meant, listing them (Something else to type another); with none, says it couldn't find a Legal person called <name>
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: asks on the question card which person is meant, listing them (Something else to type another); with none, says it couldn't find a Legal person called <name>, carried into legal-review-row.assign-from-chat.r.a-name-that-fits-several
```

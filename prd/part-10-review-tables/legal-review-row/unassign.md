---
id: legal-review-row.unassign
kind: action
thing: legal-review-row
verb: update
title: Take review table rows back from the person they are assigned to
feature: feat.review-table-assign.scope.unassign
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-assign-menu.unassign]
started_by: [legal-review-table.share, legal-review-row.assign-from-chat]
touches: [legal-review-row.l.assignee, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.assignee]
writes_history: [kind.legal-review-answer-event.removed-the-assignment]
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.unassign.r.the-person-is-not-told -> legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email]
---

# Take review table rows back from the person they are assigned to

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-unassign.md](../../answers/legal-review-row-unassign.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the assign menu, **Unassign** takes the rows from the person they are assigned to, one row or many.
The owner, an Edit person or a Legal Admin does it; so does removing a Review person from the table
(legal-review-table.share) and a confirmed chat ask (legal-review-row.assign-from-chat). The person's
edits, verifications and comments on those rows stay, and they are told in the app and by email.
"Assignment removed." follows with Undo.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned · Unassign is offered for rows that are assigned, and clears them
**When** a person who may assign picks Unassign in the assign menu, **the system shall** offer it only when at least one of the rows is assigned, clear the assignee of each assigned row, write "removed the assignment" in the History of each of their answers, and say legal-review-row.unassign.t.assignment-removed with Undo.

```rule
id: legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-row.f.name, legal-review-answer.history.events, kind.legal-review-answer-event.removed-the-assignment]
cases: [activity]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.unassign.x.matt-takes-back-nina-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "**Unassign**: for the rows that are assigned (one or many)."
  - pm:request-2026-11-30-review-tables.md "Assignment removed."
```

An Unreadable row is unassigned like any other; nothing else of a row changes.

#### legal-review-row.unassign.r.their-edits-verifications-and-comments-stay · The person's edits, verifications and comments stay
**When** rows are unassigned, **the system shall** keep every edit, verification, flag and comment the person made on their answers, and take from them only the right to review those rows.

```rule
id: legal-review-row.unassign.r.their-edits-verifications-and-comments-stay
ears: event
uses: [legal-review-row.f.assignee, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by, legal-review-row.c.is-assigned-to-them]
cases: [in-progress]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.unassign.x.matt-takes-back-nina-rows, legal-review-row.unassign.x.while-a-rerun-reads]
sources:
  - pm:request-2026-11-30-review-tables.md "**Unassigning** takes the rows from that person; their edits, verifications and comments stay."
```

A Review person with no rows left sees the grid and legal-review-row.r.no-rows-assigned-to-you-yet.

#### legal-review-row.unassign.r.only-who-may-assign-unassigns · Only the owner, Edit and Legal Admins unassign
**If** a Review or View person tries to unassign rows, their own included, or the table is archived, **then the system shall** show them no Unassign and refuse the call on the server.

```rule
id: legal-review-row.unassign.r.only-who-may-assign-unassigns
ears: unwanted
uses: [legal-review-table.c.may-assign, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-row.f.assignee]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.unassign.x.nina-cannot-give-rows-back, legal-review-row.unassign.x.matt-takes-back-nina-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins assign. Review and View can't assign or pass rows on."
```

A Review person's rows are unassigned when Share removes them from the table
(legal-review-table.share.r.removing-a-review-person-unassigns-their-rows).

#### legal-review-row.unassign.r.undo-gives-the-rows-back-to-them · Undo gives the rows back to the person
**When** the person presses Undo on Assignment removed within its 10 seconds, **the system shall** assign each row back to the person who had it, and write that in each answer's History.

```rule
id: legal-review-row.unassign.r.undo-gives-the-rows-back-to-them
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.unassign.x.matt-takes-back-nina-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Assignment removed."
  - pm:request-2026-11-30-review-tables.md "All with Undo."
```

#### legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email · The person whose rows are taken back is told in the app and by email
**When** rows are unassigned, **the system shall** tell the person who had them, in the app at once and by email straight away, with legal-review-row.unassign.t.unassigned-n-of-your-rows and a link that opens the table, holding nothing more: never a document's name or words, an answer or a comment; their rows leave their progress line and review mode's queue live.

```rule
id: legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.f.name, legal-review-table.r.changes-by-others-show-live, legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email]
cases: [outside, outside-value, outside-must-not-hold]
states: [legal-review-row.s.assigned]
level: edge
status: decided
decision: dec.2026-11-30.unassigning-tells-the-person-in-the-app-and-by-email
questions: []
examples: [legal-review-row.unassign.x.matt-takes-back-nina-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "App and email"
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
```

Hitansh Chandra chose this over the recommended option (no notice or email). The request gives no words for
the notice; legal-review-row.unassign.t.unassigned-n-of-your-rows follows the assignment notice's words
(legal-review-row.tell-the-assignee.t.assigned-you-n-rows) and holds as little. It goes to the person in the bell
as the assignment notice does; an unassign is not a digest line. It holds whatever starts the unassign: a Review
person removed from the table (legal-review-table.share.r.removing-a-review-person-unassigns-their-rows) is told
of the rows taken back, though the removal itself tells them nothing; the link then shows the table's own message
(legal-review-table.r.losing-access-closes-the-table-with-its-message). An Undo of the unassign leaves the notice already
sent, as an assign's Undo does (legal-review-row.assign.r.undo-gives-the-rows-back, q.legal-review-row-assign-undo).

## 3. Examples

```example
id: legal-review-row.unassign.x.matt-takes-back-nina-rows
rules: [legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned, legal-review-row.unassign.r.their-edits-verifications-and-comments-stay, legal-review-row.unassign.r.only-who-may-assign-unassigns, legal-review-row.unassign.r.undo-gives-the-rows-back-to-them, legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5
when: Matt, who has Edit, ticks both rows, opens Assign and picks Unassign
then:
  - neither row has an assignee; "Assignment removed." shows with Undo
  - the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment
  - Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer
  - her grid now says "No rows are assigned to you yet."
  - read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina
proof: none
```

```example
id: legal-review-row.unassign.x.nina-cannot-give-rows-back
rules: [legal-review-row.unassign.r.only-who-may-assign-unassigns]
case: who-may
states: [legal-review-row.s.assigned]
given:
  - rows 2 and 5 are Nina's; she has Review
when: she looks for Unassign, and an unassign of row 2 is sent in her name
then:
  - she has no assign menu and no Unassign
  - the server refuses the call; row 2 is still hers
  - read back: Grace reopens the table and row 2's face is Nina's
proof: none
```

```example
id: legal-review-row.unassign.x.while-a-rerun-reads
rules: [legal-review-row.unassign.r.their-edits-verifications-and-comments-stay]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - a re-run of Notice period is reading every row, a preview waits, and rows 2 and 5 are Nina's
when: Grace unassigns rows 2 and 5
then:
  - the re-run goes on and the preview still waits; only the rows' assignee changes
  - read back: when the re-run ends, Grace reopens the table: rows 2 and 5 have new readings and no assignee
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.unassign~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the person's user record and their role on the table are not touched; only the rows' link to them is cleared, and they are told in the app and by email (legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email) | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | decided | see legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.unassign~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | decided | see legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.unassign~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | the person no longer has those rows to review; what they did on them stays | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | decided | see legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.unassign.k.same-time | same-time | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.unassign.k.copy | copy | n/a: a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-row.unassign.k.outside | outside | legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email |
| legal-review-row.unassign.k.outside-value | outside-value | legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email |
| legal-review-row.unassign.k.outside-must-not-hold | outside-must-not-hold | legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email |
| legal-review-row.unassign.k.who-may | who-may | legal-review-row.unassign.r.only-who-may-assign-unassigns |
| legal-review-row.unassign.k.server-check | server-check | legal-review-row.unassign.r.only-who-may-assign-unassigns |
| legal-review-row.unassign.k.time | time | legal-review-row.unassign.r.undo-gives-the-rows-back-to-them |
| legal-review-row.unassign.k.changed-while-open | changed-while-open | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.unassign.k.input-while-busy | input-while-busy | n/a: nothing is sent out, and the menu closes on Unassign; a second press finds no row assigned |
| legal-review-row.unassign.k.empty-input | empty-input | legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned |
| legal-review-row.unassign.k.deleted-link | deleted-link | legal-review-row.assign.r.an-assignee-who-loses-the-table |
| legal-review-row.unassign.k.read-cap | read-cap | n/a: it reads only the table, to check who may unassign; it acts on the rows picked |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.unassign.t.unassigned-n-of-your-rows | screen.review-assign-menu.unassign | <name> unassigned N of your rows in <table>. with a link | the rows are no longer the person's to review; the link opens the table; the same words come in the app and in the email | legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email | n/a: no code yet |
| legal-review-row.unassign.t.assignment-removed | screen.review-assign-menu.unassign | Assignment removed. Undo | the rows have no assignee; the person's work on them stays; Undo (screen.review-toast.undo) within 10 seconds gives them back | legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-unassign-tells-the-person
blocks: [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email]
ask: Rows are taken back from the person they were assigned to. Is that person told?
options: [no: their rows leave their grid and counts live, with no notice or email | yes: in the app only | yes: in the app and by email]
recommended: no: their rows leave their grid and counts live, with no notice or email
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "App and email": Hitansh Chandra, 2026-11-30, the third option, not the recommended one; the person whose rows are taken back is told in the app and by email. Carried by dec.2026-11-30.unassigning-tells-the-person-in-the-app-and-by-email
```

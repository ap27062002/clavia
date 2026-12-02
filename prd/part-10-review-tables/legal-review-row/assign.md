---
id: legal-review-row.assign
kind: action
thing: legal-review-row
verb: update
title: Assign review table rows to a person to review
feature: feat.review-table-assign.scope.assign-menu
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-assign-menu.person, screen.review-assign-menu.give-review-confirm]
started_by: []
touches: [legal-review-row.l.assignee, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.assignee]
writes_history: [kind.legal-review-answer-event.assigned]
edits_kinds: []
reads: [legal-review-table, legal-review-view]
ours: no-code-yet
status: draft
old_ids: []
---

# Assign review table rows to a person to review

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-assign.md](../../answers/legal-review-row-assign.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin opens **Assign** from the toolbar, a row's ⋯, the
selection bar or the head of the document view's answers panel, and picks a person in the assign
menu. The rows become that person's to review: one assignee per row. Picking a Legal person who has
no access, or only View, first asks to give them Review (legal-review-table.share). The rows'
answers each record the assignment in their History, and the person is told
(legal-review-row.tell-the-assignee). A message with Undo follows. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.assign.r.owner-edit-legal-admins-assign-review · Only the owner, Edit and Legal Admins assign
**If** a Review or View person tries to assign rows, or pass their rows on, or the table is archived, **then the system shall** show them no Assign anywhere and refuse the call on the server.

```rule
id: legal-review-row.assign.r.owner-edit-legal-admins-assign-review
ears: unwanted
uses: [legal-review-table.c.may-assign, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-row.f.assignee]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.assign.x.nina-cannot-pass-rows-on, legal-review-row.assign.x.grace-assigns-the-brightline-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins assign. Review and View can't assign or pass rows on."
  - pm:request-2026-11-30-review-tables.md "P4 Owner, Edit and Legal Admins assign; Review can't assign or pass on."
```

#### legal-review-row.assign.r.row-assignee-time-can-anyone-table · A row has one assignee, anyone on the table but View
**When** a person who may assign picks someone in the assign menu, **the system shall** make that one person the assignee of each row assigned, whoever had it before, where the assignee may be the owner, an Edit person, a Legal Admin or a Review person on the table, never a View person, and an Unreadable row may be assigned like any other, its name and file left as they are.

```rule
id: legal-review-row.assign.r.row-assignee-time-can-anyone-table
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-row.f.name, legal-review-table.f.people, legal-review-row.c.is-assigned-to-them]
cases: []
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-assigns-the-brightline-rows, legal-review-row.assign.x.while-a-reading-runs]
sources:
  - pm:request-2026-11-30-review-tables.md "It can be anyone on the table except View: the owner, an Edit person, a Legal Admin, or a Review person."
  - pm:request-2026-11-30-review-tables.md "**A row has one assignee at a time.**"
```

#### legal-review-row.assign.r.one-assignee-per-row · Assigning a row to someone else takes it from its earlier assignee
**When** a row that has an assignee is assigned to another person from its ⋯, the selection bar or the answers panel, **the system shall** take it from the earlier assignee, keeping their edits, verifications and comments on its answers.

```rule
id: legal-review-row.assign.r.one-assignee-per-row
ears: event
uses: [legal-review-row.f.assignee]
cases: [in-progress]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.row-2-goes-to-priya]
sources:
  - pm:request-2026-11-30-review-tables.md "One Review person per row."
```

The toolbar's Assign with nothing ticked leaves rows of others alone
(legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned).

#### legal-review-row.assign.r.toolbar-assign-ticked-rows-none-ticked · The toolbar's Assign takes the ticked rows, or every row in view
**When** the toolbar's Assign is used, **the system shall** assign the ticked rows, or, with none ticked, every row in the person's view after their filters (legal-review-view.f.filters).

```rule
id: legal-review-row.assign.r.toolbar-assign-ticked-rows-none-ticked
ears: event
uses: [legal-review-row.f.assignee, legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-assigns-the-brightline-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The toolbar **Assign**: the ticked rows, or with none ticked every row in view."
```

#### legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned · With nothing ticked, rows already assigned to others are left as they are
**While** the toolbar's Assign acts with nothing ticked, **the system shall** leave every row in view that is already assigned to someone other than the person picked as it is, and say how many with legal-review-row.assign.t.left-as-they-were.

```rule
id: legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned
ears: state
uses: [legal-review-row.f.assignee]
cases: [in-progress]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-assigns-the-brightline-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "From the toolbar with nothing ticked, rows already assigned to someone else are left as they are."
```

#### legal-review-row.assign.r.the-menu-heading · The assign menu searches people, and names how many rows
**The system shall** head the assign menu with a Search people box, and with "Assign N rows to" when more than one row is assigned.

```rule
id: legal-review-row.assign.r.the-menu-heading
ears: ubiquitous
uses: [legal-review-row.f.assignee]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-assigns-the-brightline-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "when more than one row."
  - pm:request-2026-11-30-review-tables.md "Assign N rows to"
```

#### legal-review-row.assign.r.who-the-menu-lists · The menu lists who can review, then who will get Review
**The system shall** list in the assign menu first the people who can review every row or are on the table as Review (the owner, Edit people, Legal Admins and Review people), the person themselves with "(you)" and, for one row, its current assignee ticked; then, under Will get Review, every other Legal person, View people included; and never a Non-legal person.

```rule
id: legal-review-row.assign.r.who-the-menu-lists
ears: ubiquitous
uses: [legal-review-table.f.people, legal-review-row.f.assignee, legal-review-table.r.only-legal-people-can-be-added]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.the-menu-for-row-2]
sources:
  - pm:request-2026-11-30-review-tables.md "The people who can review every row or are on the table as Review (owner, Edit, Legal Admins, Review), with"
  - pm:request-2026-11-30-review-tables.md ": every other Legal person (View included)."
```

#### legal-review-row.assign.r.no-one-matches · The menu says when no one matches the search
**While** no person matches the Search people words, **the system shall** show "No one matches." in the menu and assign nothing.

```rule
id: legal-review-row.assign.r.no-one-matches
ears: state
uses: [legal-review-row.f.assignee]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.no-one-called-zed]
sources:
  - pm:request-2026-11-30-review-tables.md "No one matches."
```

#### legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it · A Legal person without Review is given it, after asking
**When** a person who may assign picks a Legal person who has no access to the table, or only View, **the system shall** ask legal-review-row.assign.t.give-review with Cancel and Give Review and assign, and on Give Review and assign give them Review through legal-review-table.share, assign the rows, and say legal-review-row.assign.t.who-now-has-review.

```rule
id: legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it
ears: event
uses: [legal-review-table.f.people, legal-review-row.f.assignee, legal-review-table.share, kind.legal-review-share-role.review]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.assign.x.row-2-goes-to-priya]
sources:
  - pm:request-2026-11-30-review-tables.md "Picking a Legal person without access, or with View, asks:"
  - pm:request-2026-11-30-review-tables.md "Assigning a Legal person with no access gives them Review."
```

Cancel assigns nothing and gives no role. A View person given Review keeps the rest of the table as
Review does (legal-review-row.r.a-review-person-works-only-on-their-rows).

#### legal-review-row.assign.r.ticks-cleared-answer-row-records-history · The ticks clear, every answer records it, and the person is told
**When** rows are assigned, **the system shall** clear the ticks, write in the History of each answer of each row "assigned the row to <name>" with who and when, start legal-review-row.tell-the-assignee, and say legal-review-row.assign.t.n-rows-assigned with Undo.

```rule
id: legal-review-row.assign.r.ticks-cleared-answer-row-records-history
ears: event
uses: [legal-review-row.f.assignee, legal-review-answer.history.events, kind.legal-review-answer-event.assigned, legal-review-row.tell-the-assignee]
cases: [activity]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-assigns-the-brightline-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Ticks are cleared. Each answer in the row records it in its History ("
  - pm:request-2026-11-30-review-tables.md "assignment in every answer's History"
```

The History line keeps the person by id, for as long as the answer (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).

#### legal-review-row.assign.r.undo-gives-the-rows-back · Undo gives the rows back to who had them
**When** the person presses Undo on an assign's message within its 10 seconds, **the system shall** give each row back to the assignee it had before, or none, take back the Review the assign gave, and write that in each answer's History; the notice and the email already sent stay sent.

```rule
id: legal-review-row.assign.r.undo-gives-the-rows-back
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.f.people, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-row.s.assigned]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.grace-undoes]
sources:
  - pm:request-2026-11-30-review-tables.md "All with Undo."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

#### legal-review-row.assign.r.two-assigns-at-once · Two assigns of one row at once: the later wins
**When** two people assign the same row at once, **the system shall** keep the later assignment, show it to both live, and tell only the person who has the row at the end.

```rule
id: legal-review-row.assign.r.two-assigns-at-once
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.r.changes-by-others-show-live]
cases: [same-time, changed-while-open]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-row-two-assigns-at-once]
examples: [legal-review-row.assign.x.grace-and-matt-assign-row-7]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
```

#### legal-review-row.assign.r.an-assignee-who-loses-the-table · An assignee who can no longer open the table loses their rows
**If** an assignee can no longer open the table other than as a removed Review person (an Edit person or a Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal), **then the system shall** unassign their rows (legal-review-row.unassign), as legal-review-table.share.r.removing-a-review-person-unassigns-their-rows does for a Review person, leaving their edits, verifications and comments, and take them off the table.

```rule
id: legal-review-row.assign.r.an-assignee-who-loses-the-table
ears: unwanted
uses: [legal-review-row.f.assignee, legal-review-table.r.non-legal-people-never-see-a-table, legal-review-row.unassign, legal-review-table.c.may-see]
cases: [deleted-link, role-changed]
states: [legal-review-row.s.assigned]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.assign.x.lena-moves-to-finance, legal-review-row.assign.x.omar-loses-edit]
sources:
  - pm:request-2026-11-30-review-tables.md "Non-legal people never see the nav item or any table."
  - pm:request-2026-11-30-review-tables.md "It can be anyone on the table except View: the owner, an Edit person, a Legal Admin, or a Review person."
  - pm:request-2026-11-30-review-tables.md "Removing a Review person from the table (25.3) unassigns their rows."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

Group 8's answer settles it (q.legal-review-row-assignee-loses-access):
a person keeps only what their role allows. The request unassigns rows only when a Review person is removed, though
any person on the table but View may hold rows; the same follows for an Edit person or a Legal Admin who loses the table.

## 3. Examples

```example
id: legal-review-row.assign.x.grace-assigns-the-brightline-rows
rules: [legal-review-row.assign.r.row-assignee-time-can-anyone-table, legal-review-row.assign.r.toolbar-assign-ticked-rows-none-ticked, legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned, legal-review-row.assign.r.the-menu-heading, legal-review-row.assign.r.ticks-cleared-answer-row-records-history, legal-review-row.assign.r.owner-edit-legal-admins-assign-review]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review
when: with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina
then:
  - 4 rows become Nina's; Matt's row stays his
  - "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo
  - every answer of the 4 rows has a History line "assigned the row to Nina Shah"
  - read back: Nina opens the table, filters on Assigned to: Nina Shah, and has those 4 rows
proof: none
```

```example
id: legal-review-row.assign.x.nina-cannot-pass-rows-on
rules: [legal-review-row.assign.r.owner-edit-legal-admins-assign-review]
case: who-may
states: [legal-review-row.s.assigned]
given:
  - rows 2 and 5 are Nina's; she has Review; Tom has View
when: Nina opens row 2's ⋯, and an assign of row 2 to Tom is sent in her name
then:
  - neither Nina nor Tom sees Assign on the toolbar, a row's ⋯ or the selection bar
  - the server refuses the call; row 2 is still Nina's
  - read back: Grace reopens the table and row 2's face is Nina's
proof: none
```

```example
id: legal-review-row.assign.x.row-2-goes-to-priya
rules: [legal-review-row.assign.r.one-assignee-per-row, legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - row 2 is Nina's and she verified 3 of its answers; Priya Rao is a Legal Junior with View on the table
when: Matt opens row 2's ⋯ › Assign, picks Priya under Will get Review, reads "Give Priya Rao Review?" and picks Give Review and assign
then:
  - Priya now has Review and row 2 is hers; "1 rows assigned to Priya Rao, who now has Review." shows with Undo
  - Nina no longer has row 2; her 3 verifications stay on its answers
  - read back: Priya reopens the table and may verify row 2's answers; a filter on Assigned to: Nina Shah no longer shows it
proof: none
```

```example
id: legal-review-row.assign.x.the-menu-for-row-2
rules: [legal-review-row.assign.r.who-the-menu-lists]
case: who-may
states: [legal-review-row.s.assigned]
given:
  - "Supplier renewals" has owner Grace, Matt with Edit, Nina with Review (row 2 is hers), Tom with View; Priya Rao is a Legal Junior not on it; Sam is Non-legal
when: Matt opens row 2's ⋯ › Assign
then:
  - the first list shows Grace, Matt (you), the Legal Admins and Nina, ticked
  - under Will get Review are Tom, Priya and every other Legal person; Sam is in neither list
proof: none
```

```example
id: legal-review-row.assign.x.no-one-called-zed
rules: [legal-review-row.assign.r.no-one-matches]
case: empty-input
states: []
given:
  - no Legal person's name holds "Zed"
when: Grace types Zed in Search people
then:
  - the menu says "No one matches." and nothing is assigned
  - read back: the rows keep their assignees when Grace reopens the table
proof: none
```

```example
id: legal-review-row.assign.x.grace-undoes
rules: [legal-review-row.assign.r.undo-gives-the-rows-back]
case: time
states: [legal-review-row.s.assigned]
given:
  - Grace assigned rows 3 and 4, which were Matt's, to Priya, which gave Priya Review
when: she presses Undo within 10 seconds
then:
  - rows 3 and 4 are Matt's again and Priya no longer has Review
  - read back: Priya reopens the table and has no rows to review
proof: none
```

```example
id: legal-review-row.assign.x.grace-and-matt-assign-row-7
rules: [legal-review-row.assign.r.two-assigns-at-once]
case: same-time
states: []
given:
  - Grace and Matt both have row 7's assign menu open
when: Grace picks Nina and, a moment later, Matt picks Priya
then:
  - row 7 is Priya's; both see her face on it live; only Priya is told
  - read back: Nina reopens the table and row 7 is not hers
proof: none
```

```example
id: legal-review-row.assign.x.lena-moves-to-finance
rules: [legal-review-row.assign.r.an-assignee-who-loses-the-table]
case: deleted-link
states: [legal-review-row.s.assigned]
given:
  - Lena has Review with rows 8 and 9; her side changes from Legal to Finance
when: Grace next opens the table
then:
  - Lena's list has no Review Tables item (legal-review-table.r.non-legal-people-never-see-a-table)
  - rows 8 and 9 have no assignee and Lena is no longer on the table
proof: none
```

```example
id: legal-review-row.assign.x.omar-loses-edit
rules: [legal-review-row.assign.r.an-assignee-who-loses-the-table]
case: role-changed
states: [legal-review-row.s.assigned]
given:
  - Omar has Edit on "Supplier renewals" and 6 rows assigned to him
when: Grace removes his access in Share and presses Done
then:
  - the table leaves Omar's list at once (legal-review-table.share.r.removing-person-takes-table-off-list)
  - his 6 rows have no assignee, Assign's menu ticks nobody for them, and his edits and comments stay
proof: none
```

```example
id: legal-review-row.assign.x.while-a-reading-runs
rules: [legal-review-row.assign.r.row-assignee-time-can-anyone-table]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - a re-run of Notice period is reading rows 1 to 54 and a column preview waits behind it
when: Grace assigns rows 10 to 20 to Nina
then:
  - the rows are Nina's at once; the re-run goes on and the preview still waits
  - read back: when the re-run ends, Nina reopens the table and rows 10 to 20 are hers with their new answers
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.assign~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the person's user record is not touched; the row stores their id as its assignee, and they may be given Review on the table | legal-review-row.assign.r.row-assignee-time-can-anyone-table | decided | see legal-review-row.assign.r.row-assignee-time-can-anyone-table |
| legal-review-row.assign~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on; its answers land on rows that now have their new assignee | legal-review-row.assign.r.row-assignee-time-can-anyone-table | decided | see legal-review-row.assign.r.row-assignee-time-can-anyone-table |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.assign~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | the earlier assignee of a row assigned from its ⋯, the selection bar or the answers panel loses it, keeping their work on it; from the toolbar with nothing ticked their rows stay theirs | legal-review-row.assign.r.one-assignee-per-row | decided | see legal-review-row.assign.r.one-assignee-per-row |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.assign.k.same-time | same-time | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.assign.k.copy | copy | n/a: a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-row.assign.k.outside | outside | n/a: the assign sends nothing itself; the in-app notice, the digest and the email are legal-review-row.tell-the-assignee |
| legal-review-row.assign.k.who-may | who-may | legal-review-row.assign.r.owner-edit-legal-admins-assign-review |
| legal-review-row.assign.k.server-check | server-check | legal-review-row.assign.r.owner-edit-legal-admins-assign-review |
| legal-review-row.assign.k.time | time | legal-review-row.assign.r.undo-gives-the-rows-back |
| legal-review-row.assign.k.part-done | part-done | n/a: the assign writes only its rows' assignee; the Review it gives is given first by legal-review-table.share, which, if refused, stops the assign |
| legal-review-row.assign.k.call-fails | call-fails | n/a: the assign writes only its rows' assignee, in one save; a Review that legal-review-table.share fails to give stops it before any row changes |
| legal-review-row.assign.k.changed-while-open | changed-while-open | legal-review-row.assign.r.two-assigns-at-once |
| legal-review-row.assign.k.input-while-busy | input-while-busy | n/a: the assign sends nothing out (its outside case is n/a); the menu closes on a pick |
| legal-review-row.assign.k.empty-input | empty-input | legal-review-row.assign.r.no-one-matches |
| legal-review-row.assign.k.deleted-link | deleted-link | legal-review-row.assign.r.an-assignee-who-loses-the-table |
| legal-review-row.assign.k.read-cap | read-cap | n/a: with nothing ticked the toolbar's Assign takes every row in the person's view, at most 10,000 (legal-review-table.r.at-most-10000-documents), not only the rows drawn on screen |
| legal-review-row.assign.k.confirm-first | confirm-first | legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.assign.t.n-rows-assigned | screen.review-assign-menu.person | N rows assigned to <name>. Undo | the rows are that person's to review; each of their answers records it in History; the person is told in the app, in their digest and by email; Undo (screen.review-toast.undo) within 10 seconds gives the rows back | legal-review-row.assign.r.ticks-cleared-answer-row-records-history | n/a: no code yet |
| legal-review-row.assign.t.who-now-has-review | screen.review-assign-menu.give-review-confirm | N rows assigned to <name>, who now has Review. Undo | the person was given Review on the table, may verify and edit their own rows, and sees the rest of the table read only | legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it | n/a: no code yet |
| legal-review-row.assign.t.left-as-they-were | screen.review-assign-menu.person | One row already assigned to someone else was left as it was. / N rows already assigned to others were left as they were. | the toolbar's Assign with nothing ticked did not take those rows from their assignees | legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned | n/a: no code yet |
| legal-review-row.assign.t.give-review | screen.review-assign-menu.give-review-confirm | Give <name> Review? <name> can’t review answers in this table yet. Assigning this row (these rows) gives <First> Review, so they can verify and edit the rows assigned to them. Cancel · Give Review and assign | Give Review and assign adds the person to the table with Review through Share, then assigns the rows; Cancel changes nothing | legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it | n/a: no code yet |
| legal-review-row.assign.t.no-one-matches | screen.review-assign-menu.search | No one matches. | no Legal person's name matches the search; nothing is assigned | legal-review-row.assign.r.no-one-matches | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-assignee-loses-access
blocks: [legal-review-row.assign.r.an-assignee-who-loses-the-table]
ask: The request unassigns rows only when a Review person is removed, but the owner, an Edit person or a Legal Admin may hold rows too. A person with assigned rows can no longer open the table some other way (an Edit person or Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal). What happens to their rows?
options: [their rows are unassigned, as a removed Review person's are, and they leave the table | their rows stay assigned to them until someone reassigns them]
recommended: their rows are unassigned and they leave the table
default_if_no_answer: their rows are unassigned and they leave the table
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: their rows are unassigned and they leave the table, carried into legal-review-row.assign.r.an-assignee-who-loses-the-table
```

```question
id: q.legal-review-row-assign-undo
blocks: [legal-review-row.assign.r.undo-gives-the-rows-back]
ask: An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent?
options: [the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent | the rows go back, but the Review given stays]
recommended: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent
default_if_no_answer: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent, carried into legal-review-row.assign.r.undo-gives-the-rows-back
```

```question
id: q.legal-review-row-two-assigns-at-once
blocks: [legal-review-row.assign.r.two-assigns-at-once]
ask: Two people assign the same row to different people at the same moment. Who has it?
options: [the later save wins, both see it live, and only the final assignee is told | the first save wins and the second is refused]
recommended: the later save wins, both see it live, and only the final assignee is told
default_if_no_answer: the later save wins, both see it live, and only the final assignee is told
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

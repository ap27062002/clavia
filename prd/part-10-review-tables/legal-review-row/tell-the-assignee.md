---
id: legal-review-row.tell-the-assignee
kind: action
thing: legal-review-row
verb: domain
title: Tell a person they have been given review table rows
feature: feat.review-table-assign.scope.notices
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-review-row.assign, legal-review-row.assign-from-chat]
touches: [legal-review-row.l.assignee, legal-review-reading.l.rows]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.tell-the-assignee.r.assigning-yourself-tells-no-one -> legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone]
---

# Tell a person they have been given review table rows

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-tell-the-assignee.md](../../answers/legal-review-row-tell-the-assignee.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When rows are assigned to a person (legal-review-row.assign, legal-review-row.assign-from-chat), that
person is told three ways: in the app at once, in their daily digest, and by email straight away:
"<name> assigned you N rows in <table>.", with a link that opens the table filtered to their rows. The
digest's review-table section is part-4's (legal-request.send-daily-digest.r.a-section-for-review-table-rows).
Whether a person's notification switches cover these notices is open
(q.legal-review-notices-and-the-switches); the PM will cover it later, and nothing about it is decided here. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email · The assignee is told in the app at once, in the digest, and by email
**When** rows are assigned to a person, **the system shall** tell that person, and only that person, in the app at once, by email straight away, and in their next daily digest's section for review-table rows, with legal-review-row.tell-the-assignee.t.assigned-you-n-rows.

```rule
id: legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email
ears: event
uses: [legal-review-row.f.assignee, legal-request.send-daily-digest.r.a-section-for-review-table-rows, legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email]
cases: [outside, who-receives]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-11-30.the-daily-digest-has-a-review-table-section
questions: []
examples: [legal-review-row.tell-the-assignee.x.nina-is-told-three-ways, legal-review-row.tell-the-assignee.x.while-a-reading-runs]
sources:
  - pm:request-2026-11-30-review-tables.md "The person is told **in the app at once, in their daily digest, and by email straight away**:"
  - pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests"
  - pm:request-2026-11-30-review-tables.md "E8 Assigned rows: told in the app at once, in the daily digest, and by email straight away."
```

No one else on the table is told; the person who assigned sees the message on screen
(legal-review-row.assign.t.n-rows-assigned). The in-app notice uses the bell as Intake's signing
notices do (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email).

#### legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows · The notice's link opens the table filtered to their rows
**When** the person opens the notice's link, from the app, the digest or the email, **the system shall** open the table showing only the rows assigned to them, as the filter Assigned to: Me does (legal-review-view.filter.r.assigned-to-me-is-a-filter), for as long as they may see the table.

```rule
id: legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows
ears: event
uses: [legal-review-row.f.assignee, legal-review-table.c.may-see, legal-review-view.f.filters]
cases: [deleted-link]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.tell-the-assignee.x.nina-is-told-three-ways, legal-review-row.tell-the-assignee.x.the-table-was-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "with a link that opens the table filtered to their rows."
```

A link to a table the person may no longer see shows the table's own message
(legal-review-table.r.losing-access-closes-the-table-with-its-message).

#### legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table · The notice holds who assigned, how many rows, the table and a link
**The system shall** put in the notice, the digest line and the email only the name of who assigned, the number of rows, the table's name and the link, never a document's words, an answer or a comment.

```rule
id: legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table
ears: ubiquitous
uses: [legal-review-row.f.assignee, legal-review-table.f.name]
cases: [outside-value, outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.tell-the-assignee.x.nina-is-told-three-ways]
sources:
  - pm:request-2026-11-30-review-tables.md "assigned you N rows in <table>."
```

The words are the request's; the link's address is the app's own, set for each company, never a fixed
host.

#### legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off · A person's notification switches may turn these notices off
**While** a person has turned off the assignment message or the daily digest in their notification settings (ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets), **the system shall** leave out that way of telling them: the digest switch covers the digest section, the assignment switch covers review-table assignments.

```rule
id: legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off
ears: state
uses: [ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off]
cases: [who-receives]
states: []
status: unknown
decision: none
questions: [q.legal-review-notices-and-the-switches]
examples: [legal-review-row.tell-the-assignee.x.matt-turned-the-digest-off]
sources:
  - pm:request-2026-11-30-review-tables.md "The person is told **in the app at once, in their daily digest, and by email straight away**:"
```

#### legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone · Assigning rows to yourself tells you as it tells anyone
**When** a person assigns rows to themselves, **the system shall** send them the notice in the app, the email and the digest line, as for anyone given rows.

```rule
id: legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone
ears: event
uses: [legal-review-row.f.assignee]
cases: [who-receives]
states: []
level: edge
status: decided
decision: dec.2026-11-30.assigning-yourself-tells-you-as-anyone
questions: []
examples: [legal-review-row.tell-the-assignee.x.grace-takes-rows-herself]
sources:
  - pm:request-2026-11-30-review-tables.md "Yes, as anyone"
```

Hitansh Chandra chose this over the recommended option (nothing sent to the person who assigned themselves).

#### legal-review-row.tell-the-assignee.r.each-assign-tells-once · Each assign tells the person once
**When** two assigns give one person rows close together, or one assign is sent twice, **the system shall** tell the person once for each assign that landed, each naming its own rows, and never twice for one assign.

```rule
id: legal-review-row.tell-the-assignee.r.each-assign-tells-once
ears: event
uses: [legal-review-row.f.assignee]
cases: [same-time]
states: []
level: edge
status: decided
decision: dec.2026-11-30.each-assign-tells-once
questions: []
examples: [legal-review-row.tell-the-assignee.x.two-assigns-a-minute-apart]
sources:
  - pm:request-2026-11-30-review-tables.md "One per assign (Rec.)"
  - pm:request-2026-11-30-review-tables.md "The person is told **in the app at once, in their daily digest, and by email straight away**:"
```

## 3. Examples

```example
id: legal-review-row.tell-the-assignee.x.nina-is-told-three-ways
rules: [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email, legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows, legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table]
case: outside
states: [legal-review-row.s.assigned]
given:
  - Nina has Review on "Supplier renewals"; her notification switches are on
when: Grace assigns 4 rows to her at 14:05
then:
  - Nina's bell shows "Grace Lee assigned you 4 rows in Supplier renewals." at once, and the same email reaches her straight away
  - her next daily digest lists them in its review-table section, after her requests
  - neither holds a document's words or an answer; Matt, also on the table, is told nothing
  - read back: Nina clicks the email's link and the table opens showing only her 4 rows
proof: none
```

```example
id: legal-review-row.tell-the-assignee.x.the-table-was-archived
rules: [legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows]
case: deleted-link
states: [legal-review-row.s.assigned]
given:
  - Nina was told of 4 rows on Monday; on Tuesday Grace archives the table
when: Nina opens Monday's email link
then:
  - she sees "This review table is archived." and not the table
  - read back: Grace, the owner, opens the same link and sees the table read only
proof: none
```

```example
id: legal-review-row.tell-the-assignee.x.matt-turned-the-digest-off
rules: [legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off]
case: who-receives
states: []
given:
  - Matt turned his daily digest off and left the assignment message on
when: Grace assigns him 3 rows
then:
  - Matt is told in the app and by email; no digest goes to him
  - read back: the next morning Matt has no digest email
proof: none
```

```example
id: legal-review-row.tell-the-assignee.x.grace-takes-rows-herself
rules: [legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone]
case: who-receives
states: []
given:
  - Grace owns "Supplier renewals"; her notification switches are on
when: she assigns rows 1 to 3 to herself
then:
  - her bell shows "Grace Lee assigned you 3 rows in Supplier renewals." and the same email reaches her straight away
  - her next daily digest lists them in its review-table section
  - read back: Grace clicks the notice and the table opens showing only rows 1 to 3
proof: none
```

```example
id: legal-review-row.tell-the-assignee.x.two-assigns-a-minute-apart
rules: [legal-review-row.tell-the-assignee.r.each-assign-tells-once]
case: same-time
states: []
given:
  - Grace and Matt each assign rows of "Supplier renewals" to Nina a minute apart, 2 rows and 3 rows
when: both assigns land
then:
  - Nina gets two notices and two emails, one for 2 rows by Grace and one for 3 rows by Matt
  - read back: her bell holds exactly those two notices
proof: none
```

```example
id: legal-review-row.tell-the-assignee.x.while-a-reading-runs
rules: [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - a re-run of Notice period is reading, and a preview waits, when Grace assigns Nina 4 rows
when: the assign lands
then:
  - Nina is told at once; the notice does not wait for the reading
  - read back: Nina's bell shows the notice while the reading still runs
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.tell-the-assignee~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the person's user record is not touched; they get a notice, an email and a digest line | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | decided | see legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.tell-the-assignee~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading over the rows goes on; the notice does not wait for it | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | decided | see legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.tell-the-assignee~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | the person who now has the rows is told; rows they already had are not told again | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | decided | see legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.tell-the-assignee.k.same-time | same-time | legal-review-row.tell-the-assignee.r.each-assign-tells-once |
| legal-review-row.tell-the-assignee.k.copy | copy | n/a: a notice is never copied; a duplicate copies no assignment, so it tells no one |
| legal-review-row.tell-the-assignee.k.outside | outside | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.tell-the-assignee.k.outside-value | outside-value | legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table |
| legal-review-row.tell-the-assignee.k.outside-must-not-hold | outside-must-not-hold | legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table |
| legal-review-row.tell-the-assignee.k.who-receives | who-receives | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.tell-the-assignee.k.who-may | who-may | n/a: no person starts it; it runs after an assign, which checks who may assign (legal-review-row.assign.r.owner-edit-legal-admins-assign-review) |
| legal-review-row.tell-the-assignee.k.server-check | server-check | legal-review-row.assign.r.owner-edit-legal-admins-assign-review |
| legal-review-row.tell-the-assignee.k.time | time | legal-review-row.assign.r.undo-gives-the-rows-back |
| legal-review-row.tell-the-assignee.k.empty-input | empty-input | n/a: it runs only when an assign gave a person at least one row |
| legal-review-row.tell-the-assignee.k.deleted-link | deleted-link | legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows |
| legal-review-row.tell-the-assignee.k.read-cap | read-cap | n/a: it reads only the one table, for its name and link |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.tell-the-assignee.t.assigned-you-n-rows | screen.review-assign-menu.person | <name> assigned you N rows in <table>. with a link | the rows are the person's to review; the link opens the table showing only their rows; the same words come in the app, the email and the digest's review-table section | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-notices-and-the-switches
blocks: [legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off, legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it]
ask: Do a person's notification switches cover review-table notices (assignment, mention, share)?
options: [yes: the digest switch covers the digest section, the assignment switch covers review-table assignments; mentions and shares are always sent | no: review-table notices are always sent, whatever the switches say | a new switch for review-table notices]
recommended: yes: the digest switch covers the digest section, the assignment switch covers review-table assignments; mentions and shares are always sent
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: open
seen: pm:request-2026-11-30-review-tables.md "Keep parked" (Hitansh Chandra, 2026-11-30, shown the recommendation again in the last answers in chat, kept it parked again); earlier: pm:request-2026-11-30-review-tables.md "This part we would cover later"
answer: none
```

```question
id: q.legal-review-row-assigning-yourself
blocks: [legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone]
ask: A person assigns rows to themselves. Are they sent the notice, the email and the digest line?
options: [no: nothing is sent to the person who assigned themselves | yes: as for anyone]
recommended: no: nothing is sent to the person who assigned themselves
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, as anyone": Hitansh Chandra, 2026-11-30, the second option, not the recommended one; the person who assigned themselves is sent the notice, the email and the digest line as anyone is. Carried by dec.2026-11-30.assigning-yourself-tells-you-as-anyone
```

```question
id: q.legal-review-row-assign-notices-at-once
blocks: [legal-review-row.tell-the-assignee.r.each-assign-tells-once]
ask: A person is given rows by two assigns close together, or one assign's call is sent twice. How many notices and emails do they get?
options: [one for each assign that landed, never two for one assign | one, gathering the rows of assigns made within a few minutes]
recommended: one for each assign that landed, never two for one assign
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "One per assign (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; one notice and one email for each assign that landed, never two for one assign. Carried by dec.2026-11-30.each-assign-tells-once
```

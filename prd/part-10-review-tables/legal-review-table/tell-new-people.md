---
id: legal-review-table.tell-new-people
kind: action
thing: legal-review-table
verb: domain
title: Tell the people newly added to a review table
feature: feat.review-table-share-and-export.scope.after-done
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-review-table.share]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Tell the people newly added to a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-tell-new-people.md](../../answers/legal-review-table-tell-new-people.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
After Done in Share saves the table's people (legal-review-table.share), each person newly added is told
in the app and by email: "<name> shared <table> with you.", with a link that opens the table. People
already on the table are not told again, a role change tells nobody, and a person removed is not told of the removal (a Review person
whose rows it unassigns is told of those rows, legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email).
The prototype told everyone again; that fault is not copied. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.tell-new-people.r.only-people-newly-added-are-told · Only the people newly added are told, in the app and by email
**When** Done saves people who were not on the table before, **the system shall** tell each of them once, in the app's notices and by email, with legal-review-table.tell-new-people.t.shared-with-you, and tell nobody who was already on the table, whose role changed, or who was removed.

```rule
id: legal-review-table.tell-new-people.r.only-people-newly-added-are-told
ears: event
uses: [legal-review-table.f.people, legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email]
cases: [outside, who-receives]
states: []
status: decided
decision: dec.2026-11-30.review-table-notices
questions: []
remembers: the saved legal-review-table.f.people at the moment Done saves, until that save replaces it
examples: [legal-review-table.tell-new-people.x.nina-and-omar-are-told, legal-review-table.tell-new-people.x.grace-is-not-told-again]
sources:
  - pm:request-2026-11-30-review-tables.md "**Only people newly added** are told: in the app and by email,"
  - pm:request-2026-11-30-review-tables.md "People already on the table are not told again. (Fixes the prototype.)"
```

Who was on the table before is read from the people Done replaces; a person removed and added again
later is newly added and told again. Whether a
person's notification switches turn these off is q.legal-review-notices-and-the-switches.

#### legal-review-table.tell-new-people.r.a-team-added-tells-each-member · A team added tells each of its people
**When** Done saves a Legal team that was not on the table, **the system shall** tell each person of the team who was not already on the table, once.

```rule
id: legal-review-table.tell-new-people.r.a-team-added-tells-each-member
ears: event
uses: [legal-review-table.f.people]
cases: [who-receives]
states: []
status: decided
decision: dec.2026-11-30.a-team-added-tells-each-new-member
questions: []
examples: [legal-review-table.tell-new-people.x.commercial-legal-added]
sources:
  - pm:request-2026-11-30-review-tables.md "Each new member (Rec.)"
  - pm:request-2026-11-30-review-tables.md "**Only people newly added** are told: in the app and by email,"
```

#### legal-review-table.tell-new-people.r.what-the-notice-holds · What the notice and the email hold
**When** a notice of a share is sent, **the system shall** put in it only the sharer's name, the table's name and a link to the table, which opens it for that person with their role, and never an answer, a document's name or contents, a comment or the table's other people.

```rule
id: legal-review-table.tell-new-people.r.what-the-notice-holds
ears: event
uses: [legal-review-table.f.name, legal-review-table.c.may-see]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-30.the-share-notice-holds-just-a-link
questions: []
examples: [legal-review-table.tell-new-people.x.nina-and-omar-are-told]
sources:
  - pm:request-2026-11-30-review-tables.md "Just a link (Rec.)"
  - pm:request-2026-11-30-review-tables.md "shared <table> with you."
```

The request gives the words; that the email holds nothing more than a link is the PM's answer to
q.legal-review-table-share-notice-holds.

## 3. Examples

```example
id: legal-review-table.tell-new-people.x.nina-and-omar-are-told
rules: [legal-review-table.tell-new-people.r.only-people-newly-added-are-told, legal-review-table.tell-new-people.r.what-the-notice-holds]
case: outside
states: []
given:
  - Grace (Edit) adds Nina and Omar to "Supplier renewals" and presses Done
when: the share is saved
then:
  - Nina and Omar each get one notice in the app and one email: "Grace Lee shared Supplier renewals with you."
  - the email holds that line and a link, and no answer or document name
  - read back: Nina opens the link from her email; "Supplier renewals" opens for her with View
proof: none
```

```example
id: legal-review-table.tell-new-people.x.grace-is-not-told-again
rules: [legal-review-table.tell-new-people.r.only-people-newly-added-are-told]
case: who-receives
states: []
given:
  - Grace already has Edit; Matt changes Nina from View to Review and adds nobody
when: Matt presses Done
then:
  - nobody is told: no notice or email goes to Grace or to Nina
  - read back: Nina's notices list no new line for "Supplier renewals"
proof: none
```

```example
id: legal-review-table.tell-new-people.x.commercial-legal-added
rules: [legal-review-table.tell-new-people.r.a-team-added-tells-each-member]
case: who-receives
states: []
given:
  - the Legal team Commercial Legal has 6 people; Nina, one of them, already has View on the table
when: Grace adds Commercial Legal and presses Done
then:
  - the 5 people not already on the table are each told once; Nina is not told again
  - read back: each of the 5 has one new notice for the table
proof: none
```

## 4. Ripple
None: telling people writes no link of any thing; the people it tells are read from legal-review-table.f.people as Share saved them.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.tell-new-people~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a person given Review with rows to review is told by the assignment's own notice (legal-review-row.tell-the-assignee), not twice | n/a: telling people changes no row or assignee | decided | pm:request-2026-11-30-review-tables.md "People already on the table are not told again. (Fixes the prototype.)" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.tell-new-people.k.same-time | same-time | q.legal-review-table-two-saves-at-once |
| legal-review-table.tell-new-people.k.copy | copy | n/a: a notice is not copied; a duplicate tells nobody |
| legal-review-table.tell-new-people.k.outside | outside | legal-review-table.tell-new-people.r.only-people-newly-added-are-told |
| legal-review-table.tell-new-people.k.outside-value | outside-value | legal-review-table.tell-new-people.r.what-the-notice-holds |
| legal-review-table.tell-new-people.k.outside-must-not-hold | outside-must-not-hold | legal-review-table.tell-new-people.r.what-the-notice-holds |
| legal-review-table.tell-new-people.k.who-receives | who-receives | legal-review-table.tell-new-people.r.only-people-newly-added-are-told |
| legal-review-table.tell-new-people.k.who-may | who-may | legal-review-table.share.r.who-shares |
| legal-review-table.tell-new-people.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.tell-new-people.k.time | time | n/a: the notice and the email go straight away when Done saves; no digest or timer holds them |
| legal-review-table.tell-new-people.k.empty-input | empty-input | legal-review-table.tell-new-people.x.grace-is-not-told-again |
| legal-review-table.tell-new-people.k.deleted-link | deleted-link | legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.tell-new-people.k.switches | switches | q.legal-review-notices-and-the-switches |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.tell-new-people.t.shared-with-you | screen.review-share-box.done | <name> shared <table> with you. | sent once to each person newly added, in the app and by email; <name> is the person who pressed Done, <table> the table's name; its link opens the table with that person's role, or the deleted or no-access words when that is how it stands | legal-review-table.tell-new-people.r.only-people-newly-added-are-told | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-team-members-told
blocks: [legal-review-table.tell-new-people.r.a-team-added-tells-each-member]
ask: A Legal team is added to a review table. Who is told?
options: [each person of the team who was not already on the table, once (recommended) | nobody: a team share is silent | only the team's own channel, if it has one]
recommended: each person of the team who was not already on the table, once
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Each new member (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; each person of the team who was not already on the table is told once. Carried by dec.2026-11-30.a-team-added-tells-each-new-member
```

```question
id: q.legal-review-table-share-notice-holds
blocks: [legal-review-table.tell-new-people.r.what-the-notice-holds]
ask: What may the share notice and its email hold beyond the words "<name> shared <table> with you."?
options: [nothing more than a link that opens the table for that person; never an answer, a document's name, a comment or the table's other people (recommended) | also the person's role and the number of documents]
recommended: nothing more than a link that opens the table for that person; never an answer, a document's name, a comment or the table's other people
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Just a link (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the notice and its email hold the words and a link that opens the table for that person, never an answer, a document's name, a comment or the table's other people. Carried by dec.2026-11-30.the-share-notice-holds-just-a-link
```

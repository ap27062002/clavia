---
id: legal-repository-document.set-terminated
kind: action
thing: legal-repository-document
verb: update
title: Set a document's Status by hand, to Active, Expired or Terminated
feature: feat.repository-details.scope.status
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.status-option]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.terminated-on, legal-repository-document.f.status-by-hand, legal-repository-document.f.status-set-on, legal-repository-document.f.status-set-by, legal-repository-document.f.last-updated, legal-repository-document.f.erase-not-before, legal-repository-document.f.terminated-while-in-force]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-repository-document.set-terminated.r.termination-after-expiry-keeps-the-clock -> legal-repository-document.r.the-seven-years-start-at-the-documents-end]
---

# Set a document's Status by hand, to Active, Expired or Terminated

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-terminated.md](../../answers/legal-repository-document-set-terminated.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Only an Editor of a document, its owner or a Legal Admin, may set its Status by hand
(legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it). Since Atlas
LB-871 the Status field's dropdown offers all three statuses, Active, Expired and Terminated, and any
of them may be picked by hand; there is no inline Undo next to the field, since picking a different
value in the dropdown again does the same job
(legal-repository-document.set-terminated.r.the-dropdown-has-three-choices). Picking Terminated ends
the document early, on that day. Picking Active or Expired, when the document does not already work
out to it, stores the pick, and the pick wins over the worked-out status until a person picks again
or edits the End date (legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage,
legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status). Every pick moves
Last updated. Nothing of this is in the main code yet (`ours: no-code-yet`): backend PR #764
(Update v25, Get v20, List v28, Timer v17 and Delete v18, on QA) and frontend PR #700 build it, not
merged; Download, Check and Import still show the worked-out status (finding F-2026-11-17-857240).

Before LB-871 only the termination date was stored, and Active and Expired were only ever worked out
(legal-repository-document.r.status-is-worked-out-when-read, which now names the hand-set status too).
A hand-set Expired does not start the 7 years of keeping
(legal-repository-document.r.a-hand-set-expired-starts-no-clock); a hand-set Active stops them while it
is stored (legal-repository-document.r.a-hand-set-active-and-the-seven-years), and one terminated after
its End date counts from the day after that End date
(legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). The request's details-page table
says picking Terminated ends the document "today" and a terminated document shows
the date after it; since Atlas LB-871 the details page shows only "Terminated" and keeps the date stored (legal-repository-document.r.nine-document-fields-in-order). What every
Document Field edit shares is on the thing page: legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. Terminating from the row menu is planned
for later (feat.repository-list.scope.terminate-from-row-menu). The change writes no history row
(legal-repository-document.history.none), so an earlier termination date is not kept once undone;
change history is planned for later (feat.repository-details.scope.change-history).
An undo that makes the document past its 7 years sets legal-repository-document.f.erase-not-before, as legal-repository-document.r.a-newly-due-document-waits-a-day says.
When undoing Terminated would put the document more than 7 years past its end, the save first
warns that it will be erased in 24 hours, as legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first.

## 2. Rules

#### legal-repository-document.set-terminated.r.the-dropdown-has-three-choices · The Status dropdown offers Active, Expired and Terminated, with no Undo
**The system shall** show, in the Status dropdown, all three statuses, Active, Expired and Terminated, and let a Legal user who may edit the document pick any one of them by hand, and **shall not** show an Undo link next to the field: picking a different value in the same dropdown is the only way to change Status again.

```rule
id: legal-repository-document.set-terminated.r.the-dropdown-has-three-choices
ears: ubiquitous
uses: []
cases: [who-may]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-16.status-dropdown-has-three-choices-no-undo
questions: []
examples: [legal-repository-document.set-terminated.x.the-dropdown-shows-three-choices]
proofs: []
sources:
  - pm:request-2026-11-16-repository-qa.md "the dropdown offers only Active and Terminated. Expired can't be chosen by hand."
  - pm:request-2026-11-16-repository-qa.md "Expected: the dropdown has all three statuses (Active, Expired, Terminated), and any of them can be set by hand. No Undo link next to the status."
  - pm:request-2026-11-16-repository-qa.md "It's not needed: the legal admin or assignee can change the status again from the dropdown."
```

This answers the first half of Atlas LB-871. What picking Active or Expired by hand stores is
legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage.

#### legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage · A status picked by hand is stored and wins over the worked-out one
**When** an Editor picks Active or Expired in a document's Status dropdown and its End date does not already work out to that status, **the system shall** store the pick as the document's hand-set status (legal-repository-document.f.status-by-hand), clear its termination date if it was Terminated, and show the picked status wherever the document shows, whatever its End date says, until a person picks a status again or an End date edit drops it; **when** the Editor picks the status its End date works out to, **the system shall** store nothing extra: on a document with a hand-set status the page sends an empty value and the hand-set status is cleared, and on a terminated document only the termination date is cleared; **when** the Editor picks Terminated, **the system shall** clear any hand-set status.

```rule
id: legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage
ears: event
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.terminated-on, legal-repository-document.f.last-updated, legal-repository-document.c.is-expired]
cases: [empty-input]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.set-terminated.x.ana-sets-the-birch-nda-expired, legal-repository-document.set-terminated.x.an-expired-msa-is-set-active, legal-repository-document.set-terminated.x.a-terminated-nda-is-set-expired, legal-repository-document.set-terminated.x.a-terminated-nda-is-set-active]
proofs: []
sources:
  - pm:answers.md "Yes manual update always wins"
  - pm:request-2026-11-16-repository-qa.md "the dropdown has all three statuses (Active, Expired, Terminated), and any of them can be set by hand."
  - pm:answers.md "Marking a document as ended early wins and clears a status set by hand. Picking Active or Expired on a document ended early undoes the termination."
  - pm:answers.md "Q2: Agreed, Active, and nothing extra is stored."
```

The hand-set status is one stored value, Active or Expired, or blank. The last pick of the three
wins, as the PM answered: picking Terminated over a hand-set status clears it, and picking Active or
Expired on a terminated document clears the termination date
(legal-repository-document.set-terminated.r.undo-clears-the-date) and stores the pick when it differs
from the worked-out status. A pick that matches the worked-out status stores nothing, so the status is
worked out from then on: the page sends an empty value, which clears a hand-set status, and on a
terminated document the pick only clears the termination date; this is how a hand-set Active made before the End date still expires
(legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it).
Picking the value the dropdown already shows changes nothing
(legal-repository-document.r.a-field-dropdown-saves-at-once).

#### legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it · Only the document's owner or a Legal Admin sets its Status by hand
**If** a Status pick reaches the server from anyone but the document's owner (legal-repository-document.f.owner) or a Legal Admin, **then the system shall** refuse it, save nothing and show the refusal's reason on the page; anyone but those two who sees the document sees Status as plain words with no dropdown.

```rule
id: legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it
ears: unwanted
uses: [legal-repository-document.f.owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.set-terminated.x.a-viewer-sees-status-as-words]
proofs: []
sources:
  - pm:answers.md "can be done only by legal admin / owner of the file"
  - pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only"
```

The owner and Legal Admins are exactly the document's Editors
(legal-repository-document.r.viewer-and-editor), so this is the same set of people who could already
pick Terminated; the server check is legal-repository-document.r.every-call-is-checked-at-the-server.

#### legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it · A hand-set Active made by the End date still expires the day after; one made after it stays Active
**When** an Editor picks Active on a document, **the system shall**, if its End date has not passed, store no hand-set status, so it reads Active until its End date and Expired from the day after; and, if its End date has passed, store Active by hand, so it stays Active and is never turned back to Expired by a passing day.

```rule
id: legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it
ears: event
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.end-date, legal-repository-document.c.is-expired]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.set-terminated.x.a-hand-set-active-before-the-end-date, legal-repository-document.set-terminated.x.an-expired-msa-is-set-active]
proofs: []
sources:
  - pm:answers.md "Becomes Expired on the date after End Date"
  - pm:answers.md "if again set to active manually, it stays Active (not automatically changed back to expire)"
```

A document with no End date never expires (legal-repository-document.c.has-no-end-date), so picking
Active on one stores nothing either. Renewal plays no part
(dec.2026-11-18.renewal-is-only-a-custom-field), so the same rule covers a document that says it renews by itself.

#### legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document · Active picked on an auto-renewing document past its End date is stored and stays Active
**Removed** (dec.2026-11-18.renewal-is-only-a-custom-field): Renewal is no longer a field of its own, so no document is told apart by it; legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it covers every document. Before: **When** an Editor picks Active on a document with Renewal Auto, **the system shall** handle the pick as legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it does for any document: Renewal no longer keeps it in force past its End date (dec.2026-11-17.expired-goes-by-the-end-date-alone), so a pick made once that date has passed is kept as the hand-set status and wins.

```rule
id: legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document
ears: event
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.end-date, legal-repository-document.f.renewal]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
status: removed
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-document.set-terminated.x.a-hand-set-active-on-an-auto-renewing-dpa]
proofs: []
sources:
  - pm:answers.md "yes: store it, like any other document past its End date."
  - pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)"
```

#### legal-repository-document.set-terminated.r.terminated-ends-it-that-day · Picking Terminated ends the document on that day
**When** a Legal user picks Terminated in a document's Status field, **the system shall** store that day as its termination date and clear any hand-set status, so the document reads Terminated wherever it shows, whatever its End date or an earlier hand-set status say.

```rule
id: legal-repository-document.set-terminated.r.terminated-ends-it-that-day
ears: event
uses: [legal-repository-document.f.terminated-on, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-12.terminated-can-be-undone
questions: []
examples: [legal-repository-document.set-terminated.x.ana-ends-the-birch-nda, legal-repository-document.set-terminated.x.an-expired-msa-is-terminated, legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated, legal-repository-document.set-terminated.x.a-hand-set-expired-nda-is-terminated]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the document was ended early."
  - pm:request-2026-11-12-repository.md "Any Legal role can set this"
  - pm:request-2026-11-12-repository.md "from the Status field on the details page."
  - pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."
  - pm:answers.md "Marking a document as ended early wins and clears a status set by hand."
```



What it does to the 7 years of keeping: see
legal-repository-document.r.the-seven-years-start-at-the-documents-end. A document still in force when
terminated, its End date not yet passed, counts them from the termination date;
only a document that was already Expired keeps counting from the day it expired, the day after its
End date.

#### legal-repository-document.set-terminated.r.undo-clears-the-date · Undoing Terminated clears the date and the status is worked out again
**When** a Legal user picks Active or Expired in a terminated document's Status field, **the system shall** clear its termination date, which undoes the termination, and move Last updated to the latest timestamp; the document then reads the picked status, worked out from its End date when it gives it, with nothing extra stored, or stored as its hand-set status when it does not (legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage).

```rule
id: legal-repository-document.set-terminated.r.undo-clears-the-date
ears: event
uses: [legal-repository-document.f.terminated-on, legal-repository-document.f.last-updated, legal-repository-document.c.is-expired, legal-repository-document.f.erase-not-before, legal-repository-document.f.terminated-while-in-force]
cases: []
states: [legal-repository-document.s.terminated, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-12.terminated-can-be-undone
questions: []
examples: [legal-repository-document.set-terminated.x.ana-undoes-it-next-day, legal-repository-document.set-terminated.x.a-terminated-nda-is-set-active]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "be undone, and what does that do to Last updated?"
  - pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp"
  - pm:answers.md "Picking Active or Expired on a document ended early undoes the termination."
```

This answers q.legal-repository-document-terminated-can-be-undone. The decision page
dec.2026-11-12.terminated-can-be-undone records it as a door the person decided.

## 3. Examples

```example
id: legal-repository-document.set-terminated.x.the-dropdown-shows-three-choices
rules: [legal-repository-document.set-terminated.r.the-dropdown-has-three-choices]
case: who-may
states: [legal-repository-document.s.active]
given:
  - "Birch Labs NDA" is Active; Ana, a Legal Senior, uploaded it, so she is its owner
when: Ana opens its Status field, then picks Terminated
then:
  - the dropdown lists Active, Expired and Terminated, in that order
  - after the pick the field reads "Terminated" and no Undo control shows anywhere next to it
  - read back: Ana reloads the page; Status still reads Terminated, and no Undo shows
proof: none
```

```example
id: legal-repository-document.set-terminated.x.ana-sets-the-birch-nda-expired
rules: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage]
case: happy path
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - "Birch Labs NDA" works out to Active: End date 30 Jun 2028; Ana is its owner
when: on 17 Nov 2026 Ana opens its Status field and picks Expired
then:
  - Expired is stored as its hand-set status, and Last updated moves to now
  - the message reads "Status set to Expired."
  - its Status reads Expired, though its End date has not passed
  - read back: Raj, a Legal Junior and a Viewer of it, opens the list with the Status chip on Expired and sees "Birch Labs NDA"; on 18 Nov 2026 it still reads Expired
proof: none
```

```example
id: legal-repository-document.set-terminated.x.an-expired-msa-is-set-active
rules: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Orbit MSA" has End date 31 Mar 2020, so it works out to Expired; Meera is a Legal Admin
when: on 17 Nov 2026 Meera picks Active in its Status field
then:
  - Active is stored as its hand-set status, and the message reads "Status set to Active."
  - it reads Active, and no passing day turns it back to Expired
  - read back: on 18 Nov 2026 Raj opens the list with the Status chip on Active and sees "Orbit MSA"
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-hand-set-active-before-the-end-date
rules: [legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Pine Ltd NDA" has End date 30 Nov 2026; on 10 Nov 2026 Meera set it to Expired by hand
when: on 17 Nov 2026 Ana, its owner, picks Active in its Status field
then:
  - its hand-set status is cleared and nothing new is stored, since its End date has not passed
  - it reads Active on 17 Nov and on 30 Nov 2026
  - read back: on 1 Dec 2026 it reads Expired in the list and on its details page, and Last updated still shows 17 Nov 2026
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-terminated-nda-is-set-expired
rules: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage]
case: state
states: [legal-repository-document.s.terminated, legal-repository-document.s.expired]
given:
  - "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028, so without the termination it works out to Active
when: on 17 Nov 2026 Ana picks Expired in its Status field
then:
  - its termination date is cleared, Expired is stored as its hand-set status, and Last updated moves
  - it reads Expired
  - read back: Ana reloads the page; Status reads Expired, with no date after it
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-terminated-nda-is-set-active
rules: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.undo-clears-the-date]
case: state
states: [legal-repository-document.s.terminated, legal-repository-document.s.active]
given:
  - "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028, so without the termination it works out to Active
when: on 17 Nov 2026 Ana picks Active in its Status field
then:
  - its termination date is cleared and no hand-set status is stored, since its dates already give Active
  - the message reads "Status set to Active."
  - read back: on 1 Jul 2028 it reads Expired, worked out from its End date
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-hand-set-expired-nda-is-terminated
rules: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
case: state
states: [legal-repository-document.s.expired, legal-repository-document.s.terminated]
given:
  - "Birch Labs NDA" has End date 30 Jun 2028; Ana set it to Expired by hand on 17 Nov 2026
when: on 20 Nov 2026 Ana picks Terminated in its Status field
then:
  - it reads "Terminated", and its hand-set Expired is cleared
  - the message reads "Status set to Terminated."
  - read back: on 21 Nov 2026 Ana picks Active; it reads Active, worked out from its End date, and no hand-set status shows
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-viewer-sees-status-as-words
rules: [legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it]
case: who-may
states: [legal-repository-document.s.active]
given:
  - Ana owns "Birch Labs NDA" and added Raj, a Legal Junior, as a Viewer; it reads Active
when: Raj opens it, and then a Status save for Expired is sent as Raj, not from the page
then:
  - Raj sees Status as the plain word Active, with no chevron and no dropdown
  - the server refuses the save, and nothing is stored
  - read back: Ana opens it; Status reads Active and Last updated has not moved
proof: none
```

```example
id: legal-repository-document.set-terminated.x.a-hand-set-active-on-an-auto-renewing-dpa
rules: [legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Kestrel DPA" has End date 31 Oct 2026 and Renewal Auto, so since 1 Nov 2026 it reads Expired
when: on 17 Nov 2026 Meera, a Legal Admin, picks Active, and then 1 Jan 2027 comes
then:
  - on 17 Nov 2026 Active is stored by hand, and the message reads "Status set to Active."
  - on 1 Jan 2027 it still reads Active
  - read back: on 2 Jan 2027 Raj opens the list with the Status chip on Active and sees "Kestrel DPA"
proof: none
```

```example
id: legal-repository-document.set-terminated.x.ana-ends-the-birch-nda
rules: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
case: happy path
states: [legal-repository-document.s.active, legal-repository-document.s.terminated]
given:
  - "Birch Labs NDA" is Active, End date 30 Jun 2028
when: on 12 Nov 2026, Ana, a Legal Senior, opens its Status field (Active, Expired, Terminated) and picks Terminated
then:
  - its Status reads "Terminated" and the subtitle "Birch Labs · Terminated"
  - Last updated moves to now
  - it had not expired, so its 7 years count from 12 Nov 2026
  - read back: Raj, a Legal Junior, opens the list with the Status chip on Terminated and sees "Birch Labs NDA"; its End date still reads 30 Jun 2028
proof: none
```

```example
id: legal-repository-document.set-terminated.x.an-expired-msa-is-terminated
rules: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.terminated, legal-repository-document.s.past-retention]
given:
  - "Orbit MSA" has End date 31 Mar 2020, so it expired on 1 Apr 2020
when: on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it
then:
  - it reads "Terminated"
  - it was already Expired, so its 7 years still count from the day it expired, 1 Apr 2020, not from 12 Nov 2026: it is past them from 1 Apr 2027
  - read back: on 2 Apr 2027, after the retention run on the night of 1 Apr 2027, the list no longer shows "Orbit MSA"
proof: none
```

```example
id: legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated
rules: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
case: time
states: [legal-repository-document.s.active, legal-repository-document.s.terminated]
given:
  - "Kestrel DPA 2021" has End date 30 Jun 2022 and says it renews by itself each year (its Renewal custom field); it has read Expired since 1 Jul 2022 (dec.2026-11-18.seven-years-from-the-end-date-for-every-document)
when: on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it
then:
  - it reads "Terminated"
  - it was already Expired, so its 7 years still count from 1 Jul 2022, not from 12 Nov 2026: it is past them from 1 Jul 2029
  - read back: on 14 Nov 2026 the list still shows "Kestrel DPA 2021", Terminated
proof: none
```

```example
id: legal-repository-document.set-terminated.x.ana-undoes-it-next-day
rules: [legal-repository-document.set-terminated.r.undo-clears-the-date]
case: happy path
states: [legal-repository-document.s.terminated, legal-repository-document.s.active, legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028
when: on 13 Nov 2026, Ana opens its Status field (Active, Expired, Terminated) and picks Active
then:
  - its termination date is cleared and it reads Active
  - Last updated moves to the time of the undo, 13 Nov 2026
  - nothing on the page shows that it was ever terminated, and no Undo link ever showed
  - read back: Ana reopens the document; Status reads Active and Last updated 13 Nov 2026; the list's Status chip counts it under Active
proof: none
```

## 4. Ripple
None: the termination date and the hand-set status are held on the document itself and link to nothing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.set-terminated~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase whose termination is undone so it reads Active stops waiting: the next run reads the condition again and keeps it; one terminated now keeps its clock and still waits (legal-repository-document.r.the-seven-years-start-at-the-documents-end); one set to Expired by hand keeps waiting, since a hand-set Expired moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock, under dec.2026-11-17.a-hand-set-status-wins) | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | decided | see legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-terminated.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-terminated.k.copy | copy | n/a: setting a status copies nothing; the termination date and the hand-set status are held on the one document |
| legal-repository-document.set-terminated.k.outside | outside | n/a: nothing is sent out of the app; the counterparty is not told by Clavia |
| legal-repository-document.set-terminated.k.who-may | who-may | legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it |
| legal-repository-document.set-terminated.k.server-check | server-check | legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it |
| legal-repository-document.set-terminated.k.time | time | legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it |
| legal-repository-document.set-terminated.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-terminated.k.empty-input | empty-input | legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage |
| legal-repository-document.set-terminated.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-terminated.t.set-to-terminated | screen.repository-details.status-option | Status set to Terminated. | the termination date is stored as that day, any hand-set status is cleared, and Last updated moves; no Undo shows (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices) | legal-repository-document.set-terminated.r.terminated-ends-it-that-day | n/a: no code yet |
| legal-repository-document.set-terminated.t.set-back | screen.repository-details.status-option | Status set to Active. (or Status set to Expired.) | the termination date is cleared, which undoes the termination; the pick is stored as the hand-set status only when the End date does not give it; the earlier date is not kept anywhere | legal-repository-document.set-terminated.r.undo-clears-the-date | n/a: no code yet |
| legal-repository-document.set-terminated.t.set-by-hand | screen.repository-details.status-option | Status set to Expired. (or Status set to Active.) | the pick is stored as the hand-set status when the document does not already work out to it, else any hand-set status is cleared (the page sends an empty value); a termination date is cleared; Last updated moves; no Undo shows | legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage | n/a: no code yet |
| legal-repository-document.set-terminated.t.refused | screen.repository-details.status-option | the refusal's reason, on the page | a Status pick from someone who is not the owner or a Legal Admin saves nothing; Status keeps its value | legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it | n/a: no code yet |
| legal-repository-document.set-terminated.t.erase-warning | screen.repository-details.status-option | a warning that the document will be erased in 24 hours, with Cancel | the Status change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) | legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-repository-document-hand-set-status-storage
blocks: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it]
ask: Since Atlas LB-871 an Editor may pick Active or Expired by hand in the Status dropdown, not only Terminated. Store a hand-picked status as its own value that wins over the worked-out one until someone picks again?
options: [yes: a new stored value holds the hand-picked Active or Expired, and it wins over the worked-out status until someone picks again | no new value: the dropdown only sets the End date and Renewal so that they work out to the picked status]
recommended: yes: a new stored value holds the hand-picked Active or Expired, and it wins over the worked-out status until someone picks again
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, stored and always wins, set only by a Legal Admin or the owner — pm:answers.md "Yes manual update always wins (can be done only by legal admin / owner of the file)". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-hand-set-active-after-the-end-date
blocks: [legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it]
ask: Hand-set Active, then the End date passes: stays Active or becomes Expired?
options: [becomes Expired on the day after the End date, as a worked-out status does | stays Active until someone picks again]
recommended: becomes Expired on the day after the End date, as a worked-out status does
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: Expired from the day after the End date; set Active again after it, it stays Active — pm:answers.md "Becomes Expired on the date after End Date, if again set to active manually, it stays Active (not automatically changed back to expire)". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-hand-set-active-on-an-auto-renewing-document
blocks: [legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document]
ask: The PM answered that a hand-set Active made before the End date "Becomes Expired on the date after End Date". On a document with Renewal Auto, which renews by itself and never reads Expired by date, what does a hand-set Active read once the End date passes?
options: [Active: Auto renews it, so the status is worked out as for any auto-renewing document, and nothing is stored | Expired from the day after the End date, as the answer reads, though Renewal is Auto]
recommended: Active: Auto renews it, so the status is worked out as for any auto-renewing document, and nothing is stored
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: Active, and nothing extra is stored — pm:answers.md "Q2: Agreed, Active, and nothing extra is stored.". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it. Given before dec.2026-11-17.expired-goes-by-the-end-date-alone; for a document past its End date, q.legal-repository-document-hand-set-active-on-an-auto-document-past-its-end-date replaces it
```

```question
id: q.legal-repository-document-hand-set-active-on-an-auto-document-past-its-end-date
blocks: [legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document]
ask: An Auto-renewing document whose End date has passed now reads Expired (LB-894). Someone sets it to Active by hand. Earlier (Q2) the answer was "Active, and nothing extra is stored", but that was before LB-894. If nothing is stored, it turns back to Expired the next time it is read. Should the hand-picked Active be stored, so it stays Active?
options: [yes: store it, like any other document past its End date | no: store nothing, so it reads Expired again]
recommended: yes: store it, like any other document past its End date
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: yes, stored, so it stays Active — pm:answers.md "yes: store it, like any other document past its End date.". Hitansh Chandra on Atlas LB-871, 2026-11-17, after dec.2026-11-17.expired-goes-by-the-end-date-alone. It replaces the Q2 answer for a document past its End date. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-ended-early-and-a-hand-set-status
blocks: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage]
ask: Confirm two things. Marking a document as ended early (Terminated) wins and clears a status set by hand. And picking Active or Expired on a document ended early undoes the termination.
options: [both: Terminated wins and clears a hand-set status, and picking Active or Expired on a terminated document clears its termination date | something else]
recommended: both: Terminated wins and clears a hand-set status, and picking Active or Expired on a terminated document clears its termination date
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: both confirmed — pm:answers.md "Q4: Confirmed, both. Marking a document as ended early wins and clears a status set by hand. Picking Active or Expired on a document ended early undoes the termination.". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-terminated-shows-no-date
blocks: [legal-repository-document.r.nine-document-fields-in-order]
ask: The details page Status field shows "Terminated" for a document ended early, as the 12 Nov request asked. Should it show only "Terminated"? Is the details page Status field the only place to change? The list's Status column and the line under the title already show no date. The date stays stored, since the 7-year clock uses it.
options: [only "Terminated", on the details page Status field alone; the date stays stored | keep "Terminated"]
recommended: only "Terminated", on the details page Status field alone; the date stays stored
default_if_no_answer: only "Terminated", on the details page Status field alone; the date stays stored
door: two-way
level: main
who: [product]
status: answered
answer: only "Terminated" on the details page Status field; the date stays stored — pm:answers.md "Dont want the date after Terminated. Yes, the details page Status field is the only place". Hitansh Chandra on Atlas LB-871, 2026-11-19
```

```question
id: q.legal-repository-document-status-message-names-the-person
blocks: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage, legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
ask: After a Status pick the message reads "Status set to Expired by <name>". Keep the name in it?
options: [drop the name: "Status set to Expired.", like the page's other messages | keep the name: "Status set to Expired by <name>."]
recommended: drop the name: "Status set to Expired.", like the page's other messages
default_if_no_answer: drop the name: "Status set to Expired.", like the page's other messages
door: two-way
level: edge
who: [product]
status: answered
answer: drop the name — pm:answers.md "Q6: Drop the name." Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-terminated-can-be-undone
blocks: [legal-repository-document.set-terminated.r.undo-clears-the-date]
ask: Can Terminated be undone, and what does that do to Last updated?
options: [yes: picking the other choice clears the termination date, and Last updated moves to that moment; yes, and Last updated goes back to what it was before the termination; no: Terminated is final]
recommended: yes: picking the other choice clears the termination date, and Last updated moves to that moment
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, and Last updated moves — pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp". dec.2026-11-12.terminated-can-be-undone carries it
```

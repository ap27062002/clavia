---
id: legal-repository-document.set-terminated
kind: action
thing: legal-repository-document
verb: update
title: Mark a document terminated, or undo it
feature: feat.repository-details.scope.status
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.status-option]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.terminated-on, legal-repository-document.f.last-updated, legal-repository-document.f.erase-not-before, legal-repository-document.f.terminated-while-in-force]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-repository-document.set-terminated.r.termination-after-expiry-keeps-the-clock -> legal-repository-document.r.the-seven-years-start-at-the-documents-end]
---

# Mark a document terminated, or undo it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-terminated.md](../../answers/legal-repository-document-set-terminated.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Any Editor of a document may end it early (legal-repository-document.r.viewer-and-editor). Its Status field, on the details page, offers two choices: the
status the system works out (Active or Expired) and Terminated. Picking Terminated ends the document
early, on that day. On a terminated document, picking the other choice undoes it, and the status is
worked out again. Either way Last updated moves. Nothing of this is built yet (`ours: no-code-yet`).

Only the termination date is stored; Active and Expired are worked out each time the document is
read (legal-repository-document.r.status-is-worked-out-when-read). The request's details-page table
says picking Terminated ends the document "today" and a terminated document shows
"Terminated · <date>" (legal-repository-document.r.nine-document-fields-in-order). What every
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

#### legal-repository-document.set-terminated.r.terminated-ends-it-that-day · Picking Terminated ends the document on that day
**When** a Legal user picks Terminated in a document's Status field, **the system shall** store that day as its termination date, so the document reads Terminated wherever it shows, whatever its End date and Renewal say.

```rule
id: legal-repository-document.set-terminated.r.terminated-ends-it-that-day
ears: event
uses: [legal-repository-document.f.terminated-on, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-12.terminated-can-be-undone
questions: []
examples: [legal-repository-document.set-terminated.x.ana-ends-the-birch-nda, legal-repository-document.set-terminated.x.an-expired-msa-is-terminated, legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the document was ended early."
  - pm:request-2026-11-12-repository.md "Any Legal role can set this"
  - pm:request-2026-11-12-repository.md "from the Status field on the details page."
  - pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."
```



What it does to the 7 years of keeping: see
legal-repository-document.r.the-seven-years-start-at-the-documents-end. A document still in force when
terminated, an auto-renewing one past its End date included, counts them from the termination date;
only a document that was already Expired keeps counting from the day it expired, the day after its
End date.

#### legal-repository-document.set-terminated.r.undo-clears-the-date · Undoing Terminated clears the date and the status is worked out again
**When** a Legal user picks the other choice in a terminated document's Status field, **the system shall** clear its termination date, so the document reads Active or Expired again as its End date and Renewal decide, and move Last updated to the latest timestamp.

```rule
id: legal-repository-document.set-terminated.r.undo-clears-the-date
ears: event
uses: [legal-repository-document.f.terminated-on, legal-repository-document.f.last-updated, legal-repository-document.c.is-expired, legal-repository-document.f.erase-not-before, legal-repository-document.f.terminated-while-in-force]
cases: []
states: [legal-repository-document.s.terminated, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-12.terminated-can-be-undone
questions: []
examples: [legal-repository-document.set-terminated.x.ana-undoes-it-next-day]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "be undone, and what does that do to Last updated?"
  - pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp"
```

This answers q.legal-repository-document-terminated-can-be-undone. The decision page
dec.2026-11-12.terminated-can-be-undone records it as a door the person decided.

## 3. Examples

```example
id: legal-repository-document.set-terminated.x.ana-ends-the-birch-nda
rules: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day]
case: happy path
states: [legal-repository-document.s.active, legal-repository-document.s.terminated]
given:
  - "Birch Labs NDA" is Active, End date 30 Jun 2028, Renewal Manual
when: on 12 Nov 2026, Ana, a Legal Senior, opens its Status field (Active, Terminated) and picks Terminated
then:
  - its Status reads "Terminated · 12 Nov 2026" and the subtitle "Birch Labs · Terminated"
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
  - "Orbit MSA" has End date 31 Mar 2020 and Renewal None, so it expired on 1 Apr 2020
when: on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it
then:
  - it reads "Terminated · 12 Nov 2026"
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
  - "Kestrel DPA 2015" has End date 30 Jun 2016 and Renewal Auto, and has rolled over every year since; it reads Active
when: on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it
then:
  - it reads "Terminated · 12 Nov 2026"
  - it was in force, not Expired, so its 7 years count from 12 Nov 2026, not from 30 Jun 2016, and no erase warning shows
  - read back: the retention runs of the following nights leave it; on 14 Nov 2026 the list still shows "Kestrel DPA 2015", Terminated
proof: none
```

```example
id: legal-repository-document.set-terminated.x.ana-undoes-it-next-day
rules: [legal-repository-document.set-terminated.r.undo-clears-the-date]
case: happy path
states: [legal-repository-document.s.terminated, legal-repository-document.s.active, legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028
when: on 13 Nov 2026, Ana opens its Status field (Active, Terminated) and picks Active
then:
  - its termination date is cleared and it reads Active
  - Last updated moves to the time of the undo, 13 Nov 2026
  - nothing on the page shows that it was ever terminated
  - read back: Ana reopens the document; Status reads Active and Last updated 13 Nov 2026; the list's Status chip counts it under Active
proof: none
```

## 4. Ripple
None: the termination date is held on the document itself and links to nothing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.set-terminated~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase whose termination is undone so it reads Active stops waiting: the next run reads the condition again and keeps it; one terminated now keeps its clock and still waits (legal-repository-document.r.the-seven-years-start-at-the-documents-end) | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | decided | see legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-terminated.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-terminated.k.copy | copy | n/a: terminating copies nothing; the date is held on the one document |
| legal-repository-document.set-terminated.k.outside | outside | n/a: nothing is sent out of the app; the counterparty is not told by Clavia |
| legal-repository-document.set-terminated.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.set-terminated.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-terminated.k.time | time | legal-repository-document.set-terminated.x.an-expired-msa-is-terminated |
| legal-repository-document.set-terminated.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-terminated.k.empty-input | empty-input | n/a: the Status field offers two choices only, Terminated and the worked-out status, and picking the current one changes nothing |
| legal-repository-document.set-terminated.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-terminated.t.set-to-terminated | screen.repository-details.status-option | Status set to Terminated by <person>. | the termination date is stored as that day, and Last updated moves | legal-repository-document.set-terminated.r.terminated-ends-it-that-day | n/a: no code yet |
| legal-repository-document.set-terminated.t.set-back | screen.repository-details.status-option | Status set to Active by <person>. (or Expired) | the termination date is cleared and the status is worked out again; the earlier date is not kept anywhere | legal-repository-document.set-terminated.r.undo-clears-the-date | n/a: no code yet |
| legal-repository-document.set-terminated.t.erase-warning | screen.repository-details.status-option | a warning that the document will be erased in 24 hours, with Cancel | the Status change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) | legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first | n/a: no code yet |

## 8. Open questions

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

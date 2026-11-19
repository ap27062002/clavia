---
id: book.answer-legal-repository-document-set-terminated
kind: generated
title: What happens when someone does this: Set a document's Status by hand, to Active, Expired or Terminated
status: generated
---

# What happens when: Set a document's Status by hand, to Active, Expired or Terminated

Action `legal-repository-document.set-terminated`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-terminated.md](../part-6-vault/legal-repository-document/set-terminated.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Active, Expired or Terminated, no Undo" on Document details page (ours: the Status dropdown, three choices, any settable by hand; no Undo link next to the field (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices)).
- **Where the code starts it:** `screen.repository-details.status-option`.
- **Its own rules:** 7 (6 decided, 1 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-repository-document.s.past-retention → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-6-vault/legal-repository-document/set-terminated.md](../part-6-vault/legal-repository-document/set-terminated.md))

## 2. Rules it follows

#### legal-repository-document.set-terminated.r.the-dropdown-has-three-choices · The Status dropdown offers Active, Expired and Terminated, with no Undo
**The system shall** show, in the Status dropdown, all three statuses, Active, Expired and Terminated, and let a Legal user who may edit the document pick any one of them by hand, and **shall not** show an Undo link next to the field: picking a different value in the same dropdown is the only way to change Status again.
- Status: decided.
- Example legal-repository-document.set-terminated.x.the-dropdown-shows-three-choices: Given "Birch Labs NDA" is Active; Ana, a Legal Senior, uploaded it, so she is its owner. When Ana opens its Status field, then picks Terminated. Then the dropdown lists Active, Expired and Terminated, in that order; after the pick the field reads "Terminated" and no Undo control shows anywhere next to it; read back: Ana reloads the page; Status still reads Terminated, and no Undo shows.

#### legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage · A status picked by hand is stored and wins over the worked-out one
**When** an Editor picks Active or Expired in a document's Status dropdown and its End date does not already work out to that status, **the system shall** store the pick as the document's hand-set status (legal-repository-document.f.status-by-hand), clear its termination date if it was Terminated, and show the picked status wherever the document shows, whatever its End date says, until a person picks a status again or an End date edit drops it; **when** the Editor picks the status its End date works out to, **the system shall** store nothing extra: on a document with a hand-set status the page sends an empty value and the hand-set status is cleared, and on a terminated document only the termination date is cleared; **when** the Editor picks Terminated, **the system shall** clear any hand-set status.
- Status: decided.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-terminated.x.ana-sets-the-birch-nda-expired: Given "Birch Labs NDA" works out to Active: End date 30 Jun 2028; Ana is its owner. When on 17 Nov 2026 Ana opens its Status field and picks Expired. Then Expired is stored as its hand-set status, and Last updated moves to now; the message reads "Status set to Expired."; its Status reads Expired, though its End date has not passed; read back: Raj, a Legal Junior and a Viewer of it, opens the list with the Status chip on Expired and sees "Birch Labs NDA"; on 18 Nov 2026 it still reads Expired.
- Example legal-repository-document.set-terminated.x.an-expired-msa-is-set-active: Given "Orbit MSA" has End date 31 Mar 2020, so it works out to Expired; Meera is a Legal Admin. When on 17 Nov 2026 Meera picks Active in its Status field. Then Active is stored as its hand-set status, and the message reads "Status set to Active."; it reads Active, and no passing day turns it back to Expired; read back: on 18 Nov 2026 Raj opens the list with the Status chip on Active and sees "Orbit MSA".
- Example legal-repository-document.set-terminated.x.a-terminated-nda-is-set-expired: Given "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028, so without the termination it works out to Active. When on 17 Nov 2026 Ana picks Expired in its Status field. Then its termination date is cleared, Expired is stored as its hand-set status, and Last updated moves; it reads Expired; read back: Ana reloads the page; Status reads Expired, with no date after it.
- Example legal-repository-document.set-terminated.x.a-terminated-nda-is-set-active: Given "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028, so without the termination it works out to Active. When on 17 Nov 2026 Ana picks Active in its Status field. Then its termination date is cleared and no hand-set status is stored, since its dates already give Active; the message reads "Status set to Active."; read back: on 1 Jul 2028 it reads Expired, worked out from its End date.

#### legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it · Only the document's owner or a Legal Admin sets its Status by hand
**If** a Status pick reaches the server from anyone but the document's owner (legal-repository-document.f.owner) or a Legal Admin, **then the system shall** refuse it, save nothing and show the refusal's reason on the page; anyone but those two who sees the document sees Status as plain words with no dropdown.
- Status: decided.
- Example legal-repository-document.set-terminated.x.a-viewer-sees-status-as-words: Given Ana owns "Birch Labs NDA" and added Raj, a Legal Junior, as a Viewer; it reads Active. When Raj opens it, and then a Status save for Expired is sent as Raj, not from the page. Then Raj sees Status as the plain word Active, with no chevron and no dropdown; the server refuses the save, and nothing is stored; read back: Ana opens it; Status reads Active and Last updated has not moved.

#### legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it · A hand-set Active made by the End date still expires the day after; one made after it stays Active
**When** an Editor picks Active on a document, **the system shall**, if its End date has not passed, store no hand-set status, so it reads Active until its End date and Expired from the day after; and, if its End date has passed, store Active by hand, so it stays Active and is never turned back to Expired by a passing day.
- Status: decided.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-terminated.x.a-hand-set-active-before-the-end-date: Given "Pine Ltd NDA" has End date 30 Nov 2026; on 10 Nov 2026 Meera set it to Expired by hand. When on 17 Nov 2026 Ana, its owner, picks Active in its Status field. Then its hand-set status is cleared and nothing new is stored, since its End date has not passed; it reads Active on 17 Nov and on 30 Nov 2026; read back: on 1 Dec 2026 it reads Expired in the list and on its details page, and Last updated still shows 17 Nov 2026.
- Example legal-repository-document.set-terminated.x.an-expired-msa-is-set-active: Given "Orbit MSA" has End date 31 Mar 2020, so it works out to Expired; Meera is a Legal Admin. When on 17 Nov 2026 Meera picks Active in its Status field. Then Active is stored as its hand-set status, and the message reads "Status set to Active."; it reads Active, and no passing day turns it back to Expired; read back: on 18 Nov 2026 Raj opens the list with the Status chip on Active and sees "Orbit MSA".

#### legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document · Active picked on an auto-renewing document past its End date is stored and stays Active
**Removed** (dec.2026-11-18.renewal-is-only-a-custom-field): Renewal is no longer a field of its own, so no document is told apart by it; legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it covers every document. Before: **When** an Editor picks Active on a document with Renewal Auto, **the system shall** handle the pick as legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it does for any document: Renewal no longer keeps it in force past its End date (dec.2026-11-17.expired-goes-by-the-end-date-alone), so a pick made once that date has passed is kept as the hand-set status and wins.
- Status: removed.
- Example legal-repository-document.set-terminated.x.a-hand-set-active-on-an-auto-renewing-dpa: Given "Kestrel DPA" has End date 31 Oct 2026 and Renewal Auto, so since 1 Nov 2026 it reads Expired. When on 17 Nov 2026 Meera, a Legal Admin, picks Active, and then 1 Jan 2027 comes. Then on 17 Nov 2026 Active is stored by hand, and the message reads "Status set to Active."; on 1 Jan 2027 it still reads Active; read back: on 2 Jan 2027 Raj opens the list with the Status chip on Active and sees "Kestrel DPA".

#### legal-repository-document.set-terminated.r.terminated-ends-it-that-day · Picking Terminated ends the document on that day
**When** a Legal user picks Terminated in a document's Status field, **the system shall** store that day as its termination date and clear any hand-set status, so the document reads Terminated wherever it shows, whatever its End date or an earlier hand-set status say.
- Status: decided.
- Example legal-repository-document.set-terminated.x.ana-ends-the-birch-nda: Given "Birch Labs NDA" is Active, End date 30 Jun 2028. When on 12 Nov 2026, Ana, a Legal Senior, opens its Status field (Active, Expired, Terminated) and picks Terminated. Then its Status reads "Terminated" and the subtitle "Birch Labs · Terminated"; Last updated moves to now; it had not expired, so its 7 years count from 12 Nov 2026; read back: Raj, a Legal Junior, opens the list with the Status chip on Terminated and sees "Birch Labs NDA"; its End date still reads 30 Jun 2028.
- Example legal-repository-document.set-terminated.x.an-expired-msa-is-terminated: Given "Orbit MSA" has End date 31 Mar 2020, so it expired on 1 Apr 2020. When on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it. Then it reads "Terminated"; it was already Expired, so its 7 years still count from the day it expired, 1 Apr 2020, not from 12 Nov 2026: it is past them from 1 Apr 2027; read back: on 2 Apr 2027, after the retention run on the night of 1 Apr 2027, the list no longer shows "Orbit MSA".
- Example legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated: Given "Kestrel DPA 2021" has End date 30 Jun 2022 and says it renews by itself each year (its Renewal custom field); it has read Expired since 1 Jul 2022 (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). When on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it. Then it reads "Terminated"; it was already Expired, so its 7 years still count from 1 Jul 2022, not from 12 Nov 2026: it is past them from 1 Jul 2029; read back: on 14 Nov 2026 the list still shows "Kestrel DPA 2021", Terminated.
- Example legal-repository-document.set-terminated.x.a-hand-set-expired-nda-is-terminated: Given "Birch Labs NDA" has End date 30 Jun 2028; Ana set it to Expired by hand on 17 Nov 2026. When on 20 Nov 2026 Ana picks Terminated in its Status field. Then it reads "Terminated", and its hand-set Expired is cleared; the message reads "Status set to Terminated."; read back: on 21 Nov 2026 Ana picks Active; it reads Active, worked out from its End date, and no hand-set status shows.

#### legal-repository-document.set-terminated.r.undo-clears-the-date · Undoing Terminated clears the date and the status is worked out again
**When** a Legal user picks Active or Expired in a terminated document's Status field, **the system shall** clear its termination date, which undoes the termination, and move Last updated to the latest timestamp; the document then reads the picked status, worked out from its End date when it gives it, with nothing extra stored, or stored as its hand-set status when it does not (legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage).
- Status: decided.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-terminated.x.ana-undoes-it-next-day: Given "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028. When on 13 Nov 2026, Ana opens its Status field (Active, Expired, Terminated) and picks Active. Then its termination date is cleared and it reads Active; Last updated moves to the time of the undo, 13 Nov 2026; nothing on the page shows that it was ever terminated, and no Undo link ever showed; read back: Ana reopens the document; Status reads Active and Last updated 13 Nov 2026; the list's Status chip counts it under Active.
- Example legal-repository-document.set-terminated.x.a-terminated-nda-is-set-active: Given "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028, so without the termination it works out to Active. When on 17 Nov 2026 Ana picks Active in its Status field. Then its termination date is cleared and no hand-set status is stored, since its dates already give Active; the message reads "Status set to Active."; read back: on 1 Jul 2028 it reads Expired, worked out from its End date.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **clear**. A document waiting for the retention erase whose termination is undone so it reads Active stops waiting: the next run reads the condition again and keeps it; one terminated now keeps its clock and still waits (legal-repository-document.r.the-seven-years-start-at-the-documents-end); one set to Expired by hand keeps waiting, since a hand-set Expired moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock, under dec.2026-11-17.a-hand-set-status-wins).
  - Rule [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) (decided): **While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.
  - Rule [legal-repository-document.r.the-seven-years-start-at-the-documents-end](../part-6-vault/legal-repository-document/00-about.md) (decided): **The system shall** count a document's 7 years from its termination date when it was terminated while in force, and otherwise from the day it expired, the day after its End date; terminating any document that has already expired shall leave them counting from that day; and a document with no End date shall not start them until it is terminated. Renewal plays no part (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). The day they start is the one legal-repository-document.c.past-seven-years names.
  - Rule [legal-repository-document.r.a-hand-set-expired-starts-no-clock](../part-6-vault/legal-repository-document/00-about.md) (decided): **When** an Editor sets a document's Status to Expired by hand, **the system shall** leave its 7 years of keeping where its End date and termination date put them: the pick is not an end, starts no clock and moves none, so a document set to Expired by hand while it would still be in force is not counted toward the retention erase from that day.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, setting a status copies nothing; the termination date and the hand-set status are held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage](../part-6-vault/legal-repository-document/set-terminated.md) · A status picked by hand is stored and wins over the worked-out one (decided).
- **outside**: n/a, nothing is sent out of the app; the counterparty is not told by Clavia.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it](../part-6-vault/legal-repository-document/set-terminated.md) · Only the document's owner or a Legal Admin sets its Status by hand (decided).
- **time**: [legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it](../part-6-vault/legal-repository-document/set-terminated.md) · A hand-set Active made by the End date still expires the day after; one made after it stays Active (decided).
- **who-may**: [legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it](../part-6-vault/legal-repository-document/set-terminated.md) · Only the document's owner or a Legal Admin sets its Status by hand (decided).

## 8. Where the screen says something else

- screen.repository-details.status-option shows: Status set to Terminated.. What really happens: the termination date is stored as that day, any hand-set status is cleared, and Last updated moves; no Undo shows (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices) (rule [legal-repository-document.set-terminated.r.terminated-ends-it-that-day](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: Status set to Active. (or Status set to Expired.). What really happens: the termination date is cleared, which undoes the termination; the pick is stored as the hand-set status only when the End date does not give it; the earlier date is not kept anywhere (rule [legal-repository-document.set-terminated.r.undo-clears-the-date](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: Status set to Expired. (or Status set to Active.). What really happens: the pick is stored as the hand-set status when the document does not already work out to it, else any hand-set status is cleared (the page sends an empty value); a termination date is cleared; Last updated moves; no Undo shows (rule [legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: the refusal's reason, on the page. What really happens: a Status pick from someone who is not the owner or a Legal Admin saves nothing; Status keeps its value (rule [legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: a warning that the document will be erased in 24 hours, with Cancel. What really happens: the Status change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) (rule [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) · A document back in force by the run is not erased (decided).
- [legal-repository-document.r.the-seven-years-start-at-the-documents-end](../part-6-vault/legal-repository-document/00-about.md) · The 7 years start at the document's end; terminating an expired document does not move them (decided).
- [legal-repository-document.r.a-hand-set-expired-starts-no-clock](../part-6-vault/legal-repository-document/00-about.md) · A status set to Expired by hand starts no 7-year clock (decided).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md) · A change that would make a document due for the erase asks first (decided).

## 10. Open questions on the way

- [q.legal-repository-document-ended-early-and-a-hand-set-status](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): Confirm two things. Marking a document as ended early (Terminated) wins and clears a status set by hand. And picking Active or Expired on a document ended early undoes the termination. If no answer: wait.
- [q.legal-repository-document-hand-set-active-after-the-end-date](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): Hand-set Active, then the End date passes: stays Active or becomes Expired? If no answer: wait.
- [q.legal-repository-document-hand-set-active-on-an-auto-document-past-its-end-date](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): An Auto-renewing document whose End date has passed now reads Expired (LB-894). Someone sets it to Active by hand. Earlier (Q2) the answer was "Active, and nothing extra is stored", but that was before LB-894. If nothing is stored, it turns back to Expired the next time it is read. Should the hand-picked Active be stored, so it stays Active? If no answer: wait.
- [q.legal-repository-document-hand-set-active-on-an-auto-renewing-document](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): The PM answered that a hand-set Active made before the End date "Becomes Expired on the date after End Date". On a document with Renewal Auto, which renews by itself and never reads Expired by date, what does a hand-set Active read once the End date passes? If no answer: wait.
- [q.legal-repository-document-hand-set-status-storage](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): Since Atlas LB-871 an Editor may pick Active or Expired by hand in the Status dropdown, not only Terminated. Store a hand-picked status as its own value that wins over the worked-out one until someone picks again? If no answer: wait.
- [q.legal-repository-document-terminated-can-be-undone](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): Can Terminated be undone, and what does that do to Last updated? If no answer: wait.
- [q.legal-repository-document-status-message-names-the-person](../part-6-vault/legal-repository-document/set-terminated.md) (two-way door, answered): After a Status pick the message reads "Status set to Expired by <name>". Keep the name in it? If no answer: drop the name: "Status set to Expired.", like the page's other messages.
- [q.legal-repository-document-terminated-shows-no-date](../part-6-vault/legal-repository-document/set-terminated.md) (two-way door, answered): The details page Status field shows "Terminated" for a document ended early, as the 12 Nov request asked. Should it show only "Terminated"? Is the details page Status field the only place to change? The list's Status column and the line under the title already show no date. The date stays stored, since the 7-year clock uses it. If no answer: only "Terminated", on the details page Status field alone; the date stays stored.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

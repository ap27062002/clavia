---
id: book.answer-legal-repository-document-set-terminated
kind: generated
title: What happens when someone does this: Mark a document terminated, or undo it
status: generated
---

# What happens when: Mark a document terminated, or undo it

Action `legal-repository-document.set-terminated`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-terminated.md](../part-6-vault/legal-repository-document/set-terminated.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Active or Expired, as worked out, and Terminated" on Document details page (ours: the Status dropdown, two choices).
- **Where the code starts it:** `screen.repository-details.status-option`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-repository-document.s.past-retention → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-6-vault/legal-repository-document/set-terminated.md](../part-6-vault/legal-repository-document/set-terminated.md))

## 2. Rules it follows

#### legal-repository-document.set-terminated.r.terminated-ends-it-that-day · Picking Terminated ends the document on that day
**When** a Legal user picks Terminated in a document's Status field, **the system shall** store that day as its termination date, so the document reads Terminated wherever it shows, whatever its End date and Renewal say.
- Status: decided.
- Example legal-repository-document.set-terminated.x.ana-ends-the-birch-nda: Given "Birch Labs NDA" is Active, End date 30 Jun 2028, Renewal Manual. When on 12 Nov 2026, Ana, a Legal Senior, opens its Status field (Active, Terminated) and picks Terminated. Then its Status reads "Terminated · 12 Nov 2026" and the subtitle "Birch Labs · Terminated"; Last updated moves to now; it had not expired, so its 7 years count from 12 Nov 2026; read back: Raj, a Legal Junior, opens the list with the Status chip on Terminated and sees "Birch Labs NDA"; its End date still reads 30 Jun 2028.
- Example legal-repository-document.set-terminated.x.an-expired-msa-is-terminated: Given "Orbit MSA" has End date 31 Mar 2020 and Renewal None, so it expired on 1 Apr 2020. When on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it. Then it reads "Terminated · 12 Nov 2026"; it was already Expired, so its 7 years still count from the day it expired, 1 Apr 2020, not from 12 Nov 2026: it is past them from 1 Apr 2027; read back: on 2 Apr 2027, after the retention run on the night of 1 Apr 2027, the list no longer shows "Orbit MSA".
- Example legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated: Given "Kestrel DPA 2015" has End date 30 Jun 2016 and Renewal Auto, and has rolled over every year since; it reads Active. When on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it. Then it reads "Terminated · 12 Nov 2026"; it was in force, not Expired, so its 7 years count from 12 Nov 2026, not from 30 Jun 2016, and no erase warning shows; read back: the retention runs of the following nights leave it; on 14 Nov 2026 the list still shows "Kestrel DPA 2015", Terminated.

#### legal-repository-document.set-terminated.r.undo-clears-the-date · Undoing Terminated clears the date and the status is worked out again
**When** a Legal user picks the other choice in a terminated document's Status field, **the system shall** clear its termination date, so the document reads Active or Expired again as its End date and Renewal decide, and move Last updated to the latest timestamp.
- Status: decided.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-terminated.x.ana-undoes-it-next-day: Given "Birch Labs NDA" was terminated on 12 Nov 2026; its End date is 30 Jun 2028. When on 13 Nov 2026, Ana opens its Status field (Active, Terminated) and picks Active. Then its termination date is cleared and it reads Active; Last updated moves to the time of the undo, 13 Nov 2026; nothing on the page shows that it was ever terminated; read back: Ana reopens the document; Status reads Active and Last updated 13 Nov 2026; the list's Status chip counts it under Active.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **clear**. A document waiting for the retention erase whose termination is undone so it reads Active stops waiting: the next run reads the condition again and keeps it; one terminated now keeps its clock and still waits (legal-repository-document.r.the-seven-years-start-at-the-documents-end).
  - Rule [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) (decided): **While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.
  - Rule [legal-repository-document.r.the-seven-years-start-at-the-documents-end](../part-6-vault/legal-repository-document/00-about.md) (decided): **The system shall** count a document's 7 years from its termination date when it was terminated while in force, and otherwise from the day it expired, the day after its End date; terminating any document that has already expired shall leave them counting from that day; and a document with Renewal Auto or no End date shall not start them while it stays Active. The day they start is the one legal-repository-document.c.past-seven-years names.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, terminating copies nothing; the date is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: n/a, the Status field offers two choices only, Terminated and the worked-out status, and picking the current one changes nothing.
- **outside**: n/a, nothing is sent out of the app; the counterparty is not told by Clavia.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-document.set-terminated.x.an-expired-msa-is-terminated](../part-6-vault/legal-repository-document/set-terminated.md). Given "Orbit MSA" has End date 31 Mar 2020 and Renewal None, so it expired on 1 Apr 2020. When on 12 Nov 2026, Meera, a Legal Admin, picks Terminated on it. Then it reads "Terminated · 12 Nov 2026"; it was already Expired, so its 7 years still count from the day it expired, 1 Apr 2020, not from 12 Nov 2026: it is past them from 1 Apr 2027; read back: on 2 Apr 2027, after the retention run on the night of 1 Apr 2027, the list no longer shows "Orbit MSA".
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-details.status-option shows: Status set to Terminated by <person>.. What really happens: the termination date is stored as that day, and Last updated moves (rule [legal-repository-document.set-terminated.r.terminated-ends-it-that-day](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: Status set to Active by <person>. (or Expired). What really happens: the termination date is cleared and the status is worked out again; the earlier date is not kept anywhere (rule [legal-repository-document.set-terminated.r.undo-clears-the-date](../part-6-vault/legal-repository-document/set-terminated.md)).
- screen.repository-details.status-option shows: a warning that the document will be erased in 24 hours, with Cancel. What really happens: the Status change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) (rule [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) · A document back in force by the run is not erased (decided).
- [legal-repository-document.r.the-seven-years-start-at-the-documents-end](../part-6-vault/legal-repository-document/00-about.md) · The 7 years start at the document's end; terminating an expired document does not move them (decided).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).
- [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md) · A change that would make a document due for the erase asks first (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-terminated-can-be-undone](../part-6-vault/legal-repository-document/set-terminated.md) (one-way door, answered): Can Terminated be undone, and what does that do to Last updated? If no answer: wait.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

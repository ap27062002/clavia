---
id: book.answer-legal-repository-document-set-end-date
kind: generated
title: What happens when someone does this: Change a document's End date
status: generated
---

# What happens when: Change a document's End date

Action `legal-repository-document.set-end-date`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-end-date.md](../part-6-vault/legal-repository-document/set-end-date.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Clear" on Document details page (ours: the End date calendar, under the grid, beside Today; Intake's own date picker (see screen.intake-list.due-button)); "a day of the month" on Document details page (ours: the End date calendar's grid; Intake's own date picker (see screen.intake-list.due-button)); "Today" on Document details page (ours: the End date calendar, under the grid; Intake's own date picker (see screen.intake-list.due-button)).
- **Where the code starts it:** `screen.repository-details.end-date-day`, `screen.repository-details.end-date-today`, `screen.repository-details.end-date-clear`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-repository-document.s.past-retention → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal user corrects when a document ends: they pick a day in the End date calendar of its details
page, or Clear it. The day is
saved at once as the End date, Last updated moves, and the status and Last renewal are worked out
again from it. Nothing of this is built yet (`ours: no-code-yet`).

The calendar works as the custom-field date editor does (previous and next month, weekdays from
Monday, the current date marked, a Today link that saves today, and a Clear link), and
it is Intake's date picker. The system itself never moves an End date forward
(legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so). What every Document
Field edit shares is on the thing page: legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. When the new day would put the document more than 7
years past its end, the save first warns that it will be erased in 24 hours, as
legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first. On a document
whose status was set by hand, the save first warns that the change can affect Status, and on confirm
clears the status set by hand (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status). The change
writes no history row (legal-repository-document.history.none).
When a new End date makes the document past its 7 years, the 24-hour wait starts in
legal-repository-document.f.erase-not-before; a later day or Clear that ends it empties the field
(legal-repository-document.r.a-newly-due-document-waits-a-day).

(from [part-6-vault/legal-repository-document/set-end-date.md](../part-6-vault/legal-repository-document/set-end-date.md))

## 2. Rules it follows

#### legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date · A day picked in the calendar becomes the End date
**When** a Legal user picks a day other than the current End date in a document's End date calendar, **the system shall** store it as the End date, close the calendar, and work the status and Last renewal out again from it, so a passed End date reads Expired, whatever Renewal says, and a future one reads Active; picking the day it already holds does nothing.
- Status: decided.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date: Given "Kestrel DPA" has no End date, Renewal None, so it reads Active and its End date is blank. When on 12 Nov 2026, Raj, a Legal Junior, opens its End date calendar and picks 30 Sep 2026. Then the message reads "End date set to 30 Sep 2026 by Raj Mehta."; its status now reads Expired, since the End date has passed; read back: Raj goes back to the list; the row shows End date 30 Sep 2026 and Status Expired, and the End date chip counts it under Already passed, not under No end date of its own.
- Example legal-repository-document.set-end-date.x.a-later-end-date-brings-it-back: Given "Orbit MSA" has End date 31 Mar 2018 and Renewal None; it reads Expired, and its 7 years end in 2025, so it waits for the retention erase. When before the timer runs, Meera, a Legal Admin, finds the extension and picks 31 Mar 2028 as its End date. Then it reads Active; read back: the retention timer runs that night and does not erase "Orbit MSA"; the list still shows it, Active, End date 31 Mar 2028.

#### legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock · A changed End date re-works the 7 years from the new expiry
**When** a Legal user changes or clears the End date of a document whose Renewal left Auto after its old End date, **the system shall** empty the day Renewal left Auto, so its 7 years count from the new expiry, the day after the new End date; while the document is Terminated, its termination date still governs.
- Status: decided.
- Uses the test [legal-repository-document.c.past-seven-years](../part-6-vault/legal-repository-document/00-about.md) (is past its 7 years): 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; the day Renewal left Auto (legal-repository-document.f.auto-renewal-ended-on), while the End date it was set against stands; else the day it expired, the day after its current End date, for any expired document whose Renewal is not Auto, whenever it is later terminated. A status set to Expired by hand is not an end and moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock). It never holds while a status set to Active by hand is stored; once that is dropped, it is read from the fields again (legal-repository-document.r.a-hand-set-active-and-the-seven-years). A document past its End date that was set to Active by hand and is then terminated counts from the day after its End date, not from the termination date (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with Renewal Auto or no End date is never past its 7 years while it stays Active. Since dec.2026-11-17.expired-goes-by-the-end-date-alone an Auto document past its End date reads Expired, yet its clock is left as it was until q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date is answered. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). Since Atlas LB-785 (dec.2026-11-14.the-renewal-field-holds-its-own-term), wherever this clock reads a renewal cycle of an Auto or Manual document, it reads the document's own stored renewal term rather than assuming 12 months. The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.renewal-none-starts-the-clock-that-day, dec.2026-11-13.an-end-date-change-reworks-the-clock)
- Example legal-repository-document.set-end-date.x.alpen-bank-gets-an-extension: Given "Alpen Bank AG NDA" had End date 31 Dec 2016 and Renewal Auto; on 13 Nov 2026 Meera set Renewal None, so it reads Expired and its day Renewal left Auto is 13 Nov 2026. When on 20 Nov 2026, after an extension is signed, Lena, a Legal Senior, sets its End date to 31 Dec 2030. Then the day Renewal left Auto is emptied, and the document reads Active until 31 Dec 2030 and Expired from 1 Jan 2031; its 7 years count from 1 Jan 2031, not from 13 Nov 2026; read back: on 14 Nov 2033 the list still shows "Alpen Bank AG NDA", Expired since 1 Jan 2031.

#### legal-repository-document.set-end-date.r.today-saves-today-as-intake-does · The calendar's Today link saves today, as Intake's picker does
**When** a Legal user clicks Today in a document's End date calendar, **the system shall** save today as the End date and close the calendar, as picking today's day does, the way Intake's date picker does.
- Status: decided.
- Example legal-repository-document.set-end-date.x.today-saves-today: Given "Orbit SOW" has End date 31 Mar 2025 and Renewal None, so it reads Expired; it is 13 Nov 2026 in Ana's browser. When Ana, a Legal Senior, opens its End date calendar, which opens on March 2025, and clicks Today. Then the calendar closes and the message reads "End date set to 13 Nov 2026 by Ana Silva."; it reads Active, since its End date is today; read back: Ana reopens "Orbit SOW"; End date reads 13 Nov 2026 and Status Active.

#### legal-repository-document.set-end-date.r.clear-empties-the-end-date · Clear empties the End date
**When** a Legal user clicks Clear in a document's End date calendar, **the system shall** empty its End date and close the calendar, so the document reads Active unless it is Terminated, never Expired, shows under No end date of its own, and stops counting toward its 7 years of keeping from that End date.
- Status: decided.
- Uses the test [legal-repository-document.c.has-no-end-date](../part-6-vault/legal-repository-document/00-about.md) (has no End date): the End date is blank. Then the End date shows blank, never "Follows the main agreement", and the status is never Expired (dec.2026-11-12.no-end-date-shows-blank). In the End date filter it is "No end date of its own"
- Uses the test [legal-repository-document.c.past-seven-years](../part-6-vault/legal-repository-document/00-about.md) (is past its 7 years): 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; the day Renewal left Auto (legal-repository-document.f.auto-renewal-ended-on), while the End date it was set against stands; else the day it expired, the day after its current End date, for any expired document whose Renewal is not Auto, whenever it is later terminated. A status set to Expired by hand is not an end and moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock). It never holds while a status set to Active by hand is stored; once that is dropped, it is read from the fields again (legal-repository-document.r.a-hand-set-active-and-the-seven-years). A document past its End date that was set to Active by hand and is then terminated counts from the day after its End date, not from the termination date (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with Renewal Auto or no End date is never past its 7 years while it stays Active. Since dec.2026-11-17.expired-goes-by-the-end-date-alone an Auto document past its End date reads Expired, yet its clock is left as it was until q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date is answered. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). Since Atlas LB-785 (dec.2026-11-14.the-renewal-field-holds-its-own-term), wherever this clock reads a renewal cycle of an Auto or Manual document, it reads the document's own stored renewal term rather than assuming 12 months. The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.renewal-none-starts-the-clock-that-day, dec.2026-11-13.an-end-date-change-reworks-the-clock)
- Example legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared: Given Ana, a Legal Senior, set an End date of 1 Feb 2025 on "Acme notice of non-renewal" by mistake, so it reads Expired; the notice has no end of its own. When Ana opens its End date calendar and clicks Clear. Then the End date is blank and the document reads Active; read back: Ana goes back to the list; the row shows End date "—", and the End date chip counts it under No end date of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **clear**. A document waiting for the retention erase that gets a later End date, back in force, or whose End date is cleared, stops waiting: the next run reads the condition again and keeps it.
  - Rule [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) (decided): **While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, changing an End date copies nothing; the date is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.set-end-date.r.clear-empties-the-end-date](../part-6-vault/legal-repository-document/set-end-date.md) · Clear empties the End date (decided).
- **outside**: n/a, the date is saved inside the app and sent nowhere.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-document.set-end-date.x.a-later-end-date-brings-it-back](../part-6-vault/legal-repository-document/set-end-date.md). Given "Orbit MSA" has End date 31 Mar 2018 and Renewal None; it reads Expired, and its 7 years end in 2025, so it waits for the retention erase. When before the timer runs, Meera, a Legal Admin, finds the extension and picks 31 Mar 2028 as its End date. Then it reads Active; read back: the retention timer runs that night and does not erase "Orbit MSA"; the list still shows it, Active, End date 31 Mar 2028.
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-details.end-date-today shows: Today. What really happens: today is saved as the End date at once, as Intake's picker does, and the calendar closes (rule [legal-repository-document.set-end-date.r.today-saves-today-as-intake-does](../part-6-vault/legal-repository-document/set-end-date.md)).
- screen.repository-details.end-date-clear shows: Clear. What really happens: the End date is emptied and saved at once, and the document reads Active unless Terminated (rule [legal-repository-document.set-end-date.r.clear-empties-the-end-date](../part-6-vault/legal-repository-document/set-end-date.md)).
- screen.repository-details.end-date-day shows: End date set to <date> by <person>.. What really happens: the End date is the picked day, Last updated moves, and the status may change with it, which the message does not say (rule [legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date](../part-6-vault/legal-repository-document/set-end-date.md)).
- screen.repository-details.end-date-day shows: a warning that the document will be erased in 24 hours, with Cancel. What really happens: the End date change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day) (rule [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md)).
- screen.repository-details.end-date-day shows: a warning naming Status as the field the change can affect, saying the status set by hand will be cleared, with Cancel. What really happens: on a document whose status was set by hand, the End date change (a picked day, Today or Clear) is saved only when the person confirms, and the status set by hand is then cleared, so Status is worked out from the new End date and Renewal; Cancel saves nothing (rule [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status](../part-6-vault/legal-repository-document/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) · A document back in force by the run is not erased (decided).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).
- [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md) · A change that would make a document due for the erase asks first (decided).
- [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status](../part-6-vault/legal-repository-document/00-about.md) · An End date or Renewal edit warns first, then drops a hand-set status (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-end-date-can-be-cleared](../part-6-vault/legal-repository-document/set-end-date.md) (two-way door, answered): The End date calendar picks a day. A Legal user who set an End date by mistake on a document with no end of its own (a notice, a DPA) cannot make it blank again. Should the calendar have a way to clear it? If no answer: no: the calendar only picks a day, as the request describes.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

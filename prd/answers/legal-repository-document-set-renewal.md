---
id: book.answer-legal-repository-document-set-renewal
kind: generated
title: What happens when someone does this: Change a document's Renewal
status: generated
---

# What happens when: Change a document's Renewal

Action `legal-repository-document.set-renewal`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-renewal.md](../part-6-vault/legal-repository-document/set-renewal.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Auto, Manual or None" on Document details page (ours: the Renewal dropdown, the current one ticked).
- **Where the code starts it:** `screen.repository-details.renewal-option`.
- **Its own rules:** 1 (1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-repository-document.s.past-retention → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal user records how a document renews: Auto, Manual or None, picked in the Renewal field of its
details page.
The value is saved at once, Last updated moves, and Last renewal is worked out again. The status does
not change: since Atlas LB-894 Expired goes by the End date alone (dec.2026-11-17.expired-goes-by-the-end-date-alone).
Atlas LB-894 also took the Renewal row off the Document Fields, so nothing on the page starts this
action today; whether it stays is open (q.legal-repository-document-what-renewal-still-does).
Nothing of this is built yet (`ours: no-code-yet`).

Detecting a cancelled auto-renewal is planned for later
(feat.repository-details.scope.cancelled-renewals-detected). What every Document Field edit shares
is on the thing page: legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. Switching an auto-renewing
agreement to Manual or None starts its 7 years that day (legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day), so it never
makes a document due at once; if another Renewal change ever does, the save first warns that the
document will be erased in 24 hours, as
legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first. When its status was set by hand, a Renewal pick asks first, in the status
warning, and confirming it drops the hand-picked status (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status). The change
writes no history row (legal-repository-document.history.none). A change from Auto to Manual or None
after the End date passed stores that day in legal-repository-document.f.auto-renewal-ended-on, and a
change back to Auto empties it (legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day).
It sets legal-repository-document.f.erase-not-before when it makes the document past its 7 years and clears it when it ends that, as legal-repository-document.r.a-newly-due-document-waits-a-day says.

(from [part-6-vault/legal-repository-document/set-renewal.md](../part-6-vault/legal-repository-document/set-renewal.md))

## 2. Rules it follows

#### legal-repository-document.set-renewal.r.a-picked-renewal-is-saved · A Renewal picked by hand is saved, and the status stays
**When** a Legal user picks Auto, Manual or None as a document's Renewal, **the system shall** store it and work Last renewal out again, and leave the status as the End date makes it: a document past its End date reads Expired under Auto, Manual or None.
- Status: unknown; open: q.legal-repository-document-what-renewal-still-does.
- Uses the test [legal-repository-document.c.is-expired](../part-6-vault/legal-repository-document/00-about.md) (is expired): the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date)
- Example legal-repository-document.set-renewal.x.the-acme-msa-renewal-is-cancelled: Given "Acme MSA" has End date 31 Dec 2025 and Renewal Auto; on 12 Nov 2026 it reads Expired, Last renewal "Auto-renewed on 31 Dec 2025"; Acme's notice of non-renewal for that date sits in the Repository as its own document. When Ana, a Legal Senior, picks None in its Renewal field. Then the message reads "Renewal set to None by Ana Silva."; it still reads Expired, and Last renewal is blank; read back: Ana goes back to the list; the row reads Expired, and the Status chip counts it under Expired, as before.
- Example legal-repository-document.set-renewal.x.auto-saves-an-old-nda: Given "Birch Labs NDA" has End date 30 Apr 2018 and a blank Renewal, so it reads Expired; Ana uploaded it at 09:00 today, already past its 7 years, so it waits for the retention erase from 09:00 tomorrow; the NDA in fact renews by itself. When before the timer runs, Raj, a Legal Junior, picks Auto in its Renewal field. Then it still reads Expired, Last renewal "Auto-renewed on 30 Apr 2026"; read back: the retention timer runs and does not erase it (q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date may change this); the list still shows "Birch Labs NDA", Expired.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **clear**. A document waiting for the retention erase that is set to Auto, back in force, stops waiting: the next run reads the condition again and keeps it.
  - Rule [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) (decided): **While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, changing a Renewal copies nothing; the value is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: n/a, the dropdown offers Auto, Manual and None only; a blank Renewal is left only by the extractor, and once a value is picked it cannot be made blank again.
- **outside**: n/a, the value is saved inside the app and sent nowhere; the counterparty is not told by Clavia.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day](../part-6-vault/legal-repository-document/00-about.md) · An auto-renewing document switched off Auto after its End date starts its 7 years that day (decided).
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-details.renewal-option shows: Renewal set to <value> by <person>.. What really happens: the Renewal is saved, Last updated moves, and Last renewal may change with it, which the message does not say; the status does not change (rule [legal-repository-document.set-renewal.r.a-picked-renewal-is-saved](../part-6-vault/legal-repository-document/set-renewal.md)).
- screen.repository-details.renewal-option shows: a warning that the document will be erased in 24 hours, with Cancel. What really happens: the Renewal change is saved only when the person confirms, and the first retention run 24 hours or more later erases the document for good; Cancel saves nothing. Under legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day no change from Auto makes a document due at once, so this warning shows only if a Renewal change ever does (dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.every-newly-due-document-waits-a-day, dec.2026-11-13.renewal-none-starts-the-clock-that-day) (rule [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md)).
- screen.repository-details.renewal-option shows: a warning naming Status as the field the change can affect, saying the status set by hand will be cleared, with Cancel. What really happens: on a document whose status was set by hand, the Renewal change is saved only when the person confirms, and the status set by hand is then cleared, so Status is worked out from the End date and the new Renewal; Cancel saves nothing (rule [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status](../part-6-vault/legal-repository-document/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased](../part-6-vault/legal-repository-document/erase-after-retention.md) · A document back in force by the run is not erased (decided).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day](../part-6-vault/legal-repository-document/00-about.md) · An auto-renewing document switched off Auto after its End date starts its 7 years that day (decided).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).
- [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first](../part-6-vault/legal-repository-document/erase-after-retention.md) · A change that would make a document due for the erase asks first (decided).
- [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status](../part-6-vault/legal-repository-document/00-about.md) · An End date or Renewal edit warns first, then drops a hand-set status (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-what-renewal-still-does](../part-6-vault/legal-repository-document/00-about.md) (one-way door, open): Renewal has no Document Fields row since Atlas LB-894, and no longer decides Expired. The read still stores Auto, Manual or None, and the page still shows Last renewal ("Auto-renewed on <date>"), now beside an Expired status. What is left of it? If no answer: wait.
- [q.legal-repository-document-renewal-term-units-and-editing](../part-6-vault/legal-repository-document/set-renewal.md) (two-way door, open): Atlas LB-785 moved the renewal term into the Renewal field itself, alongside Auto, Manual or None. What units does the term take (months only, or months and years), and how does a Legal user set it on the details page: typed beside the dropdown, a second small field, or a short picker of common terms? If no answer: whole months only, typed into a small field beside the Renewal dropdown, shown once Auto or Manual is picked.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

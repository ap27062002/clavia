---
id: book.answer-legal-repository-document-erase-after-retention
kind: generated
title: What happens when someone does this: Erase a document when its 7 years of keeping end
status: generated
---

# What happens when: Erase a document when its 7 years of keeping end

Action `legal-repository-document.erase-after-retention`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/erase-after-retention.md](../part-6-vault/legal-repository-document/erase-after-retention.md).

## In short

- **Who may:** Repository retention erase (`actor.repository-retention-timer`).
- **Started from:** Repository retention erase (timer).
- **Where the code starts it:** `actor.repository-retention-timer`.
- **Its own rules:** 11 (8 decided, 3 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** legal-repository-import.l.document → cascade; legal-review-row.l.repository-document → keep; legal-repository-import.l.document → cascade; legal-review-row.l.repository-document → keep; people in legal-repository-document.s.past-retention → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

No person starts this. The retention timer runs, finds every document whose 7 years of keeping have
ended, and erases each one for good: the document, its custom fields, its import and its stored file.
Nothing records that it existed. Nothing of this is built yet (`ours: no-code-yet`).

A document is kept 7 years after it expires, for now
(legal-repository-document.r.kept-seven-years-after-expiry), and when those 7 years start, for a
terminated document or one that has no End date, is legal-repository-document.c.past-retention. A
document that says it renews by itself counts them from the day after its End date like any other
(dec.2026-11-18.seven-years-from-the-end-date-for-every-document). The person asked for this erase in the plan check
(pm:request-2026-11-12-repository.md "Yes, plus a retention erase"). Its counterparty names go
with it, since they are kept on the document only (dec.2026-11-15.counterparty-is-free-text-on-each-document). Whether a Clavia document's
envelope is still known after the erase is q.legal-repository-import-clavia-after-delete. A person
with the document open when it goes meets legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends.
A trace of erased documents is planned for later
(feat.repository-download-and-delete.scope.erase-trace).

**The erase takes only the Repository copy.** Atlas LB-782: the same signed file may also sit on
the Intake request it was signed from (legal-document), and DocuSign keeps the completed envelope.
For now the retention erase removes only the Repository document; the request keeping its own copy
after the 7 years end is a known gap, written down on purpose rather than missed
(legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now).

**No Legal hold.** Atlas LB-783: nothing lets a Legal Admin put a document on hold so the erase
skips it; every document is erased strictly when its 7 years end
(legal-repository-document.erase-after-retention.r.no-legal-hold-for-now).

**No warning before the timer erases a document.** Atlas LB-784: unlike a hand edit that makes a
document newly due (legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first),
nobody is told ahead of a document becoming due by time passing alone
(legal-repository-document.erase-after-retention.r.no-advance-warning-for-now).

(from [part-6-vault/legal-repository-document/erase-after-retention.md](../part-6-vault/legal-repository-document/erase-after-retention.md))

## 2. Rules it follows

#### legal-repository-document.erase-after-retention.r.erases-what-is-past-retention · Each run erases every document past retention, with its fields, import and file
**When** the retention timer runs, **the system shall** erase every document for which legal-repository-document.c.past-retention holds at that moment, however many there are, and with each one its custom fields, its import, its stored file and, for a Clavia document, its certificate of completion, for good; the Intake request keeps its own copy of the certificate.
- Status: decided.
- Uses the test [legal-repository-document.c.past-retention](../part-6-vault/legal-repository-document/00-about.md) (is past retention): legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed: a document an add or a person's edit made past its 7 years waits 24 hours from that moment (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Read at the moment it is asked, never remembered
- Example legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased: Given "Birch Labs NDA 2016" has End date 30 Jun 2017, so it expired on 1 Jul 2017; it has 2 custom fields, its import and its stored PDF; Birch Labs is also the counterparty of other documents. When the retention timer runs on the night of 1 Jul 2024. Then the document, its 2 custom fields, its import and its PDF are erased; no history, audit, log or activity row is written about it; read back: on 2 Jul 2024 Ana searches the list for Birch Labs NDA 2016 and finds nothing; no screen anywhere shows the document existed.

#### legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased · A document back in force by the run is not erased
**While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.
- Status: decided.
- Uses the test [legal-repository-document.c.past-retention](../part-6-vault/legal-repository-document/00-about.md) (is past retention): legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed: a document an add or a person's edit made past its 7 years waits 24 hours from that moment (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Read at the moment it is asked, never remembered
- Example legal-repository-document.erase-after-retention.x.the-old-msa-was-extended: Given "Orbit MSA" has End date 31 Mar 2018; its 7 years ended in 2025, so it waits for the erase; in the afternoon, Meera, a Legal Admin, sets its End date to 31 Mar 2028. When the retention timer runs that night. Then "Orbit MSA" is not erased: the run reads it as Active; read back: the next morning the list shows "Orbit MSA", Active, End date 31 Mar 2028, with its custom fields and file.

#### legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves · An erase leaves no trace
**When** the timer erases a document, **the system shall** write no history, audit, log or activity row, and keep nothing that shows the document ever existed.
- Status: decided.
- Example legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased: Given "Birch Labs NDA 2016" has End date 30 Jun 2017, so it expired on 1 Jul 2017; it has 2 custom fields, its import and its stored PDF; Birch Labs is also the counterparty of other documents. When the retention timer runs on the night of 1 Jul 2024. Then the document, its 2 custom fields, its import and its PDF are erased; no history, audit, log or activity row is written about it; read back: on 2 Jul 2024 Ana searches the list for Birch Labs NDA 2016 and finds nothing; no screen anywhere shows the document existed.

#### legal-repository-document.erase-after-retention.r.how-often-it-runs · The retention timer runs once a day
**The system shall** run the retention timer once a day, at night, so a document is erased at most a day after its 7 years end.
- Status: unknown; open: q.legal-repository-document-erase-how-often.
- Example legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased: Given "Birch Labs NDA 2016" has End date 30 Jun 2017, so it expired on 1 Jul 2017; it has 2 custom fields, its import and its stored PDF; Birch Labs is also the counterparty of other documents. When the retention timer runs on the night of 1 Jul 2024. Then the document, its 2 custom fields, its import and its PDF are erased; no history, audit, log or activity row is written about it; read back: on 2 Jul 2024 Ana searches the list for Birch Labs NDA 2016 and finds nothing; no screen anywhere shows the document existed.

#### legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now · The retention erase removes only the Repository copy, for now
**When** the retention timer erases a document, **the system shall** remove only the Repository copy; the same signed file kept on the Intake request it was signed from, and the completed envelope at DocuSign, are not removed by this run, and that gap is a written-down known gap, not a miss.
- Status: decided.
- Example legal-repository-document.erase-after-retention.x.the-request-copy-survives-the-erase: Given "Birch Labs NDA 2016" was fetched into the Repository once signed, from Intake request RQ-900; its 7 years end, and the retention timer runs. When the document is erased. Then the Repository document, its custom fields, its import and its file are gone; read back: RQ-900 still shows its own copy of the signed file in Intake, untouched; the Repository has nothing with that name.

#### legal-repository-document.erase-after-retention.r.no-legal-hold-for-now · There is no Legal hold; every document is erased strictly on its 7 years
**The system shall** offer no Legal hold switch, or any other way, for a Legal Admin to make the retention timer skip a document; every document is erased strictly when its 7 years end, the same as dec.2026-11-13.every-newly-due-document-waits-a-day.
- Status: decided.
- Example legal-repository-document.erase-after-retention.x.no-hold-stops-the-erase: Given "Birch Labs NDA 2016" is past its 7 years; Ana is a Legal Admin. When Ana opens the document, looking for a way to stop the erase. Then no Legal hold switch or control of any kind exists on the details page; read back: the retention timer still erases it that night; nothing Ana could have clicked would have stopped it.

#### legal-repository-document.erase-after-retention.r.no-advance-warning-for-now · Nobody is told ahead of a document becoming due by time passing
**When** the passing of time alone makes documents due for the retention erase, **the system shall** warn nobody ahead of the run; no email, and nothing shown inside the Repository.
- Status: decided.
- Example legal-repository-document.erase-after-retention.x.no-email-before-the-erase: Given "Birch Labs NDA 2016" will become past its 7 years on 1 Jul, by the passing of time alone. When the days before 1 Jul pass, and then the retention timer runs that night. Then no email is sent to any Legal Admin, and nothing inside the Repository shows it was coming; read back: the first anyone sees of it is the document missing from the list the next morning.

#### legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first · A change that would make a document due for the erase asks first
**If** a Legal user's change to a document's End date, or an undo of its Terminated, would make legal-repository-document.c.past-seven-years hold, **then the system shall** warn before saving, in the erase warning dialog, saying the document will be erased in 24 hours, and save the change only if the person confirms; Cancel saves nothing.
- Status: decided.
- Uses the test [legal-repository-document.c.past-seven-years](../part-6-vault/legal-repository-document/00-about.md) (is past its 7 years): 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; else the day it expired, the day after its current End date, for any expired document, whenever it is later terminated. Renewal plays no part: a document that renews by itself counts from the day after its End date like any other (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). A status set to Expired by hand is not an end and moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock). It never holds while a status set to Active by hand is stored; once that is dropped, it is read from the fields again (legal-repository-document.r.a-hand-set-active-and-the-seven-years). A document past its End date that was set to Active by hand and is then terminated counts from the day after its End date, not from the termination date (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with no End date that is not terminated is never past its 7 years. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-end-date-change-reworks-the-clock, dec.2026-11-18.seven-years-from-the-end-date-for-every-document)
- Example legal-repository-document.erase-after-retention.x.a-typo-of-2016: Given "Acme MSA" has End date 31 Dec 2026. When on 12 Nov 2026, Raj, a Legal Junior, means to pick 31 Dec 2027 in its End date calendar and picks 31 Dec 2017 by mistake. Then before anything is saved, he is warned that the document will be erased in 24 hours; he cancels, and the End date stays 31 Dec 2026.
- Example legal-repository-document.erase-after-retention.x.raj-confirms-an-old-end-date: Given "Orbit NDA" has End date 31 Dec 2026, and its paper copy shows it really ended on 30 Jun 2017. When on 12 Nov 2026, Raj picks 30 Jun 2017 in its End date calendar, reads the warning, and confirms. Then the End date is saved as 30 Jun 2017, and the document reads Expired; the retention run on the night of 12 Nov leaves it, since 24 hours have not passed since his edit; read back: on the morning of 13 Nov the list still shows "Orbit NDA"; on the morning of 14 Nov, after the run on the night of 13 Nov, it is gone for good.

#### legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day · A run leaves a document whose erase-not-before time has not come
**While** a document's erase-not-before time is later than the moment the retention timer runs, **when** the timer runs, **the system shall** leave that document, though it is past its 7 years, and erase it at the first run at or after that time.
- Status: decided.
- Uses the test [legal-repository-document.c.past-retention](../part-6-vault/legal-repository-document/00-about.md) (is past retention): legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed: a document an add or a person's edit made past its 7 years waits 24 hours from that moment (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Read at the moment it is asked, never remembered
- Example legal-repository-document.erase-after-retention.x.a-2015-nda-is-uploaded: Given the retention timer runs every night; an NDA with End date 30 Jun 2015 is signed by both sides. When at 10:00 on 12 Nov 2026, Ana, a Legal Senior, uploads it, and it is added as "Kestrel NDA 2015". Then the run on the night of 12 Nov leaves it, since 24 hours have not passed; read back: on the morning of 13 Nov the list still shows "Kestrel NDA 2015"; on the morning of 14 Nov, after the run on the night of 13 Nov, it shows no such document, and its file and custom fields are gone.
- Example legal-repository-document.erase-after-retention.x.raj-confirms-an-old-end-date: Given "Orbit NDA" has End date 31 Dec 2026, and its paper copy shows it really ended on 30 Jun 2017. When on 12 Nov 2026, Raj picks 30 Jun 2017 in its End date calendar, reads the warning, and confirms. Then the End date is saved as 30 Jun 2017, and the document reads Expired; the retention run on the night of 12 Nov leaves it, since 24 hours have not passed since his edit; read back: on the morning of 13 Nov the list still shows "Orbit NDA"; on the morning of 14 Nov, after the run on the night of 13 Nov, it is gone for good.

#### legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way · A run that stops part way is finished by the next run
**If** a run stops part way, on one document (its row is gone but its file is not, or the reverse) or across documents (it reached some of those past retention and not others), **then the system shall** finish what is left at the next run, and keep a half-erased document off every list and every read meanwhile.
- Status: unknown; open: q.legal-repository-document-erase-stops-part-way.
- Example legal-repository-document.erase-after-retention.x.the-file-store-is-down: Given 3 documents are past retention; the run erases the first, then the file store stops answering on the second. When the run ends, and the next night's run starts. Then meanwhile the second document is on no list and reads as deleted; the next run erases what is left of the second and all of the third; read back: after the second run, none of the 3 documents, custom fields, imports or files is found.

#### legal-repository-document.erase-after-retention.r.a-download-already-started-finishes · A download already under way when the erase runs finishes
**While** a person's download or group .zip of a document is already under way, **when** the timer erases that document, **the system shall** let that download finish, and refuse any download asked for after the erase as legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends refuses it.
- Status: unknown; open: q.legal-repository-document-erase-during-a-download.
- Example legal-repository-document.erase-after-retention.x.raj-is-downloading-at-midnight: Given "Birch Labs NDA 2016" is past retention, and Raj has its details page open late at night; Raj presses Download, and the file has started coming. When the retention timer erases it before the file has finished. Then Raj's download finishes, and he has the file; a second press of Download on his open page is refused with "This document was deleted."; read back: Raj opens the saved file and it is whole; the next morning the list has no "Birch Labs NDA 2016".

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.document** (legal-repository-import → legal-repository-document): **cascade**. The import the erased document came from is erased with it; a Clavia document's certificate is erased too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate).
  - Rule [legal-repository-document.erase-after-retention.r.erases-what-is-past-retention](../part-6-vault/legal-repository-document/erase-after-retention.md) · Each run erases every document past retention, with its fields, import and file (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. When the erased document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it.
  - Rule [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading): **When** the Repository document a row reads is deleted from the Repository (legal-repository-document.delete) or erased after its seven years (legal-repository-document.erase-after-retention), **the system shall** keep the row in every table that holds it, with its answers, their comments and their History, show No longer in the Repository under its name, and no longer open the document from the row or from a citation.

### Things that point at this legal-repository-document, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-repository-import.l.document** (legal-repository-import stores it at `repositoryDocumentId`): **cascade**. Home: [legal-repository-import.l.document](../part-6-vault/legal-repository-import/00-about.md).
  - Rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) (decided): **When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.
- **legal-review-row.l.repository-document** (legal-review-row stores it at `repositoryDocumentId`): **keep**. Home: [legal-review-row.l.repository-document](../part-10-review-tables/legal-review-row/00-about.md).
  - Rule [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (its words are above).

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **cascade**. A document waiting for the erase is erased at the next run, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate), unless it is back in force by then.
  - Rule [legal-repository-document.erase-after-retention.r.erases-what-is-past-retention](../part-6-vault/legal-repository-document/erase-after-retention.md) · Each run erases every document past retention, with its fields, import and file (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-document.erase-after-retention.x.the-file-store-is-down](../part-6-vault/legal-repository-document/erase-after-retention.md). Given 3 documents are past retention; the run erases the first, then the file store stops answering on the second. When the run ends, and the next night's run starts. Then meanwhile the second document is on no list and reads as deleted; the next run erases what is left of the second and all of the third; read back: after the second run, none of the 3 documents, custom fields, imports or files is found.
- **copy**: n/a, the erase copies nothing; it keeps no copy of what it erases.
- **deleted-link**: n/a, a document a Legal user deleted before the run went with its custom fields, import and file (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file), so the run never finds it.
- **empty-input**: n/a, the timer takes no input; a run that finds no document past retention erases nothing and writes nothing.
- **outside**: n/a, the erase sends nothing out of the app; it erases the stored file where the app keeps it, which q.legal-repository-document-where-files-are-stored settles.
- **part-done**: [legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way](../part-6-vault/legal-repository-document/erase-after-retention.md) · A run that stops part way is finished by the next run (unknown; open: q.legal-repository-document-erase-stops-part-way).
- **read-cap**: [legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way](../part-6-vault/legal-repository-document/erase-after-retention.md) · A run that stops part way is finished by the next run (unknown; open: q.legal-repository-document-erase-stops-part-way).
- **same-time**: [legal-repository-document.erase-after-retention.r.a-download-already-started-finishes](../part-6-vault/legal-repository-document/erase-after-retention.md) · A download already under way when the erase runs finishes (unknown; open: q.legal-repository-document-erase-during-a-download).
- **takes-the-certificate**: [legal-repository-document.erase-after-retention.r.erases-what-is-past-retention](../part-6-vault/legal-repository-document/erase-after-retention.md) · Each run erases every document past retention, with its fields, import and file (decided).
- **time**: [legal-repository-document.erase-after-retention.r.how-often-it-runs](../part-6-vault/legal-repository-document/erase-after-retention.md) · The retention timer runs once a day (unknown; open: q.legal-repository-document-erase-how-often).
- **who-may**: n/a, no person starts the erase and no screen offers it; only actor.repository-retention-timer runs it.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (decided).

## 10. Open questions on the way

- [q.legal-repository-document-a-hand-edit-puts-it-past-retention](../part-6-vault/legal-repository-document/erase-after-retention.md) (one-way door, answered): A Legal user sets an End date more than 7 years back, sets Renewal None on an agreement whose End date is that old, or undoes Terminated on one. The document is then past retention, and the next run erases it for good. What should happen? If no answer: wait.
- [q.legal-repository-document-erase-leaves-a-trace](../part-6-vault/legal-repository-document/erase-after-retention.md) (one-way door, answered): When the retention erase removes a document, what record says it happened? If no answer: wait.
- [q.legal-repository-document-where-files-are-stored](../part-6-vault/legal-repository-document/00-about.md) (one-way door, open): Where are the Repository's files stored? The person handed this to the developers. If no answer: wait.
- [q.legal-repository-document-erase-during-a-download](../part-6-vault/legal-repository-document/erase-after-retention.md) (two-way door, open): A person is downloading a document, or a .zip that holds it, at the moment the timer erases it. What happens? If no answer: a download already under way finishes, and one asked for after the erase is refused as deleted.
- [q.legal-repository-document-erase-how-often](../part-6-vault/legal-repository-document/erase-after-retention.md) (two-way door, open): How often does the retention timer run? If no answer: once a day, at night.
- [q.legal-repository-document-erase-stops-part-way](../part-6-vault/legal-repository-document/erase-after-retention.md) (two-way door, open): A retention run stops part way, inside one document's erase or after some of the documents due. What is left, and who finishes it? If no answer: the next run finishes it, and meanwhile a half-erased document is on no list and reads as deleted.
- [q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? If no answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: chg.2026-11-14.repository-delete-main
kind: change
title: Legal users can delete a Repository document, with Undo
slice: slice.legal-repository-document-delete
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# Legal users can delete a Repository document, with Undo

## 1. Why
LB-739 and the gap scan confirm the Repository has no working Delete yet. The delete automation
(server-side hold, undo, now and erase) is already built and deployed; this change wires the
Repository list's row menu, the confirm dialog and the Undo toast to it, and records every
foundational book row this slice's code touches along the way, per the feature's book change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice, touched because delete opens the whole thing; why: request |
| legal-repository-document.c.may-use | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; delete's who_may reads this condition; why: t.01 |
| legal-repository-document.c.past-retention | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; read by the part-way row below; why: t.04 |
| legal-repository-document.c.has-no-end-date | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.c.is-duplicate | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.c.is-expired | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.c.names-match | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.c.past-seven-years | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.s.active | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.s.expired | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.s.terminated | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.s.past-retention | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the part-way state a deleted document may be waiting in; why: t.04 |
| legal-repository-document.l.envelope | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice; why: request |
| legal-repository-document.history.none | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.06 |
| legal-repository-document.delete | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.delete, t.01 |
| legal-repository-document.delete.k.confirm-first | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.02, d.01 |
| legal-repository-document.delete.r.asks-first | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.delete, t.02, d.01 |
| legal-repository-document.delete.r.gone-for-good-once-the-message-goes | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.03, d.02 |
| legal-repository-document.delete.r.the-row-goes-and-undo-shows | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.03, d.02 |
| legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.04 |
| legal-repository-document.delete.r.when-the-delete-is-made | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code already settles it this way; why: t.05, d.05; decided: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it |
| legal-repository-document.delete.t.deleted-undo | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.07, d.03 |
| legal-repository-document.delete.t.dialog | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.08, d.04 |
| legal-repository-document.delete~legal-repository-document.s.past-retention | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.04 |
| legal-repository-document.delete~legal-repository-import.l.document | changed | part-6-vault/legal-repository-document/delete.md | target text kept; the code must follow it; why: t.04 |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | changed | part-6-vault/legal-repository-document/erase-after-retention.md | target text kept; unchanged by this slice, out of its own scope; why: request |
| legal-repository-import.check | changed | part-6-vault/legal-repository-import/check.md | target text kept; unchanged by this slice, out of its own scope; why: request |
| legal-repository-import.check~legal-repository-import.l.document | changed | part-6-vault/legal-repository-import/check.md | target text kept; unchanged by this slice, out of its own scope; why: request |
| legal-repository-import.l.document | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.04 |
| screen.repository-delete-dialog.cancel | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-delete-dialog.cancel, t.08 |
| screen.repository-delete-dialog.delete | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: t.08, d.04 |
| screen.repository-list.row-delete | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.row-delete, t.02, d.01 |
| screen.repository-toast.undo | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-toast.undo, t.03, d.02 |
| legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | changed | part-6-vault/legal-repository-document/delete.md | decided: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it |
| legal-repository-document.delete.r.a-delete-that-stops-part-way | changed | part-6-vault/legal-repository-document/delete.md | decided: dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person: the delete retries automatically for 3 attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-delete-main
why: LB-739; the gap scan's confirmed rows for this slice, plus every other book row the delete action's own page touches
decisions: [dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer, dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person]
added: []
changed: [legal-repository-document, legal-repository-document.c.may-use, legal-repository-document.c.past-retention, legal-repository-document.c.has-no-end-date, legal-repository-document.c.is-duplicate, legal-repository-document.c.is-expired, legal-repository-document.c.names-match, legal-repository-document.c.past-seven-years, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated, legal-repository-document.s.past-retention, legal-repository-document.l.envelope, legal-repository-document.history.none, legal-repository-document.delete, legal-repository-document.delete.k.confirm-first, legal-repository-document.delete.r.asks-first, legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.the-row-goes-and-undo-shows, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.delete.r.when-the-delete-is-made, legal-repository-document.delete.t.deleted-undo, legal-repository-document.delete.t.dialog, legal-repository-document.delete~legal-repository-document.s.past-retention, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.erase-after-retention~legal-repository-import.l.document, legal-repository-import.check, legal-repository-import.check~legal-repository-import.l.document, legal-repository-import.l.document, screen.repository-delete-dialog.cancel, screen.repository-delete-dialog.delete, screen.repository-list.row-delete, screen.repository-toast.undo, legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.a-delete-that-stops-part-way]
removed: []
```

### part-6-vault/legal-repository-document/delete.md, 2. Rules

#### legal-repository-document.delete.r.asks-first · Delete asks first, naming the document
**When** a Legal user picks Delete in a document row's ⋯ menu, **the system shall** ask first, in a dialog titled "Delete "<document name>"?" that says "It is removed from the repository for everyone.", with Cancel and a Delete button shown as a dangerous action; Cancel closes the dialog and changes nothing.

#### legal-repository-document.delete.r.the-row-goes-and-undo-shows · Delete takes the row off at once and offers Undo while the message shows
**When** a Legal user presses Delete in the dialog, **the system shall** take the row off their list at once and show "<name> deleted." with Undo; Undo, pressed while the message is on screen, puts the document back exactly as it was.

#### legal-repository-document.delete.r.gone-for-good-once-the-message-goes · Once the message is gone, the document is gone for good
**When** the "<name> deleted." message leaves the screen without Undo, **the system shall** treat the document as deleted for good for every Legal user: no Undo, no restore, and no person or role can bring it back.

#### legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file · A delete takes the document's custom fields, its import and its stored file with it
**When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from and its stored file, together, so nothing of the document is left to open, find, list or download.

#### legal-repository-document.delete.r.when-the-delete-is-made · The delete is made on the server, held from the press until the message goes
**The system shall** hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first, or at once when the person leaves the Repository, opens a document or closes the browser, and until then keep the document stored and shown to other Legal users.

#### legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows · A browser cut off while the message shows
**If** the browser crashes, or loses its connection, while the "<name> deleted." message still shows, **then the system shall** still delete the document for good once the message's time is up, since no Undo can arrive.

#### legal-repository-document.delete.r.a-delete-that-stops-part-way · A delete that stops part way retries, then surfaces so a person can finish it by hand
**If** a sent delete stops part way (the document is gone but a custom field, the import or the stored file is not, or the reverse), **then the system shall** retry the rest automatically, for 3 attempts, keeping the document off every list and refusing every read of it as deleted meanwhile; if it is still not finished once those 3 attempts are used up, the system shall bring the document back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand.

### part-6-vault/legal-repository-document/00-about.md, 11. History rule

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-repository-document.history.none | legal-repository-document.add, legal-repository-document.set-counterparty, legal-repository-document.set-type, legal-repository-document.set-terminated, legal-repository-document.set-end-date, legal-repository-document.set-renewal, legal-repository-document.delete, legal-repository-document.erase-after-retention | none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace) | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-12-repository.md "A history of changes is planned for later (13)." · pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later" |

### part-6-vault/legal-repository-document/delete.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.delete.t.dialog | screen.repository-delete-dialog.delete | Delete "<document name>"? It is removed from the repository for everyone. | once the message after it goes, the document, its custom fields, its import and its file are deleted for good for everyone | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: no code yet |
| legal-repository-document.delete.t.deleted-undo | screen.repository-delete-dialog.delete | <name> deleted. Undo | the row is off the list; the document is deleted only when the message goes, or the person leaves the page or closes the browser first, and Undo before then keeps everything | legal-repository-document.delete.r.the-row-goes-and-undo-shows | n/a: no code yet |

### part-6-vault/legal-repository-document/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| legal-repository-document.c.has-no-end-date | has no End date | the End date is blank. Then the End date shows blank, never "Follows the main agreement", and the status is never Expired (dec.2026-11-12.no-end-date-shows-blank). In the End date filter it is "No end date of its own" | pm:request-2026-11-12-repository.md "they would never appear as 'Follows the main agreement'" |
| legal-repository-document.c.is-duplicate | is a duplicate | its name, counterparty and type are all the same as a document already in the Repository. A duplicate is still added, under a numbered name | pm:request-2026-11-12-repository.md "A file counts as a duplicate when its" · pm:request-2026-11-12-repository.md "as a document already in the Repository." |
| legal-repository-document.c.is-expired | is expired | the End date is set and has passed, Renewal is not Auto (Manual, None or blank), and the document is not terminated. A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date) | pm:request-2026-11-12-repository.md "the End date has passed" |
| legal-repository-document.c.may-use | may use the Repository | the person holds a Legal role: Legal Admin, Legal Senior or Legal Junior. Each may do everything in the Repository. A Non-legal Admin, Senior or Junior never does, and does not see it at all | pm:request-2026-11-12-repository.md "Legal Admin, Legal Senior, Legal Junior" · pm:request-2026-11-12-repository.md "do not see the Repository at all." |
| legal-repository-document.c.names-match | the two names match | two counterparty names approximately match: they are the same once case, punctuation, extra spaces and a legal-form ending like Ltd or Inc are ignored (which other endings count is q.legal-repository-document-counterparty-fuzzy-score); or they differ by at most 1 letter at any length, or at most 2 letters for names of 8 or more letters; or a fuzzy match, scored as the developers decide, says they are the same (q.legal-repository-document-counterparty-fuzzy-score). When more than one stored name matches, the most used is taken: the one the most Repository documents and Intake requests carry. Used on arrival (legal-repository-document.r.a-read-name-takes-the-matching-name-in-use), never on a name a person types | pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one" · pm:request-2026-11-12-repository.md "What counts as an approximate counterparty match (ignore case, punctuation, spaces and endings like Ltd/Inc; or also small spelling differences)?" · pm:request-2026-11-12-repository.md "Both" · pm:request-2026-11-12-repository.md "Both options along with fuzzy match" · pm:request-2026-11-12-repository.md "Yes, that is the rule" · pm:request-2026-11-12-repository.md "Fuzzy counterparty matching: how close is fuzzy, and what does most used count?" · pm:request-2026-11-12-repository.md "Dev team decides the score" |
| legal-repository-document.c.past-retention | is past retention | legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed: a document an add or a person's edit made past its 7 years waits 24 hours from that moment (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Read at the moment it is asked, never remembered | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)" · pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |
| legal-repository-document.c.past-seven-years | is past its 7 years | 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; the day Renewal left Auto (legal-repository-document.f.auto-renewal-ended-on), while the End date it was set against stands; else the day it expired, the day after its current End date, for any expired document, whenever it is later terminated. An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with Renewal Auto or no End date is never past its 7 years while it stays Active. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). Since Atlas LB-785 (dec.2026-11-14.the-renewal-field-holds-its-own-term), wherever this clock reads a renewal cycle of an Auto or Manual document, it reads the document's own stored renewal term rather than assuming 12 months. The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.renewal-none-starts-the-clock-that-day, dec.2026-11-13.an-end-date-change-reworks-the-clock) | pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated" · pm:request-2026-11-12-repository.md "Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)?" · pm:request-2026-11-12-repository.md "Any expired document" · pm:request-2026-11-12-repository.md "An auto-renewing agreement (End date 2016) is switched to Renewal None today. When do its 7 years start?" · pm:request-2026-11-12-repository.md "From today" · pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Yes: Expired from the day after" · pm:request-2026-11-12-repository.md "An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start?" · pm:request-2026-11-12-repository.md "From the new expiry" · pm:request-2026-11-14-repository-hitansh-answers.md "Last renewal, the In the next 90 days filter and the 7-year clock should use this term instead of assuming 12 months." |

### part-6-vault/legal-repository-document/00-about.md, 3. States

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-repository-document.s.active | Active | in force: not terminated, and legal-repository-document.c.is-expired does not hold | not stored: `terminatedOn` blank and legal-repository-document.c.is-expired false | legal-repository-document.add; legal-repository-document.set-terminated when Terminated is undone; legal-repository-document.set-end-date or legal-repository-document.set-renewal when the new value ends the expiry | legal-repository-document.set-terminated; the End date passing with Renewal not Auto (worked out, no action); legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "— everything else." |
| legal-repository-document.s.expired | Expired | the End date has passed and Renewal is not Auto | not stored: `terminatedOn` blank and legal-repository-document.c.is-expired true | legal-repository-document.add, for a document already past its End date; the End date passing (worked out, no action); legal-repository-document.set-end-date or legal-repository-document.set-renewal when the new value makes it expire; legal-repository-document.set-terminated when Terminated is undone on a document past its End date | legal-repository-document.set-terminated; legal-repository-document.set-end-date or legal-repository-document.set-renewal when the new value ends the expiry; legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "the End date has passed" |
| legal-repository-document.s.terminated | Terminated | a Legal user ended the document early | `terminatedOn` set | legal-repository-document.set-terminated | legal-repository-document.set-terminated, by undoing it (dec.2026-11-12.terminated-can-be-undone); legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "Any Legal role can set this" |

### part-6-vault/legal-repository-document/00-about.md, 4. Part-way states

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-repository-document.s.past-retention | Waiting for the retention erase | not stored: legal-repository-document.c.past-retention holds, read by the timer at each run | legal-repository-document.c.past-seven-years comes to hold by the calendar alone; or an add or a person's edit makes it hold, and then 24 hours pass (legal-repository-document.f.erase-not-before); a document that auto-renews or has no End date never enters while it stays Active | legal-repository-document.erase-after-retention; legal-repository-document.delete; or it stops being past its 7 years before the run (legal-repository-document.set-renewal, legal-repository-document.set-end-date, legal-repository-document.set-terminated) | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |

### part-6-vault/legal-repository-document/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-document.l.envelope | unknown | `envelopeId` | one | nothing | id only | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | n/a: a document is never copied | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." |

### part-6-vault/legal-repository-document/delete.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.delete.k.confirm-first | confirm-first | legal-repository-document.delete.r.asks-first |

### part-6-vault/legal-repository-document/delete.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | cascade | a document waiting for the retention erase that a Legal user deletes first is gone at once, with its custom fields, import and file; the erase finds nothing of it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | decided | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |

### part-6-vault/legal-repository-document/delete.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | legal-repository-import.l.document | cascade | the import the document came from is deleted with it, for good | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | decided | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |

### part-6-vault/legal-repository-document/erase-after-retention.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | legal-repository-import.l.document | cascade | the import the erased document came from is erased with it | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | decided | see legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |

### part-6-vault/legal-repository-import/check.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.check~legal-repository-import.l.document | legal-repository-import.l.document | keep | the document the add has just made is not changed by the check; the import only points at it from then on | legal-repository-import.check.r.a-pass-starts-the-add | decided | see legal-repository-import.check.r.a-pass-starts-the-add |

### part-6-vault/legal-repository-import/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-import.l.document | legal-repository-document | `repositoryDocumentId` | one | nothing | id only | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: a document has no archive | n/a: documents are never merged | n/a: an import is never copied | pm:request-2026-11-12-repository.md "It is removed from the repository for everyone." |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-delete-dialog.cancel | Cancel | ours: the dialog's buttons, first | no action: closes the dialog and changes nothing | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "closes the dialog and changes nothing." |
| screen.repository-delete-dialog.delete | Delete, shown as a dangerous action | ours: the dialog's buttons, second | legal-repository-document.delete | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "(shown as a dangerous action)." |
| screen.repository-list.row-delete | Delete | ours: the row menu, last item, after a divider | no action: opens screen.repository-delete-dialog | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "asks for confirmation first (12.2)." |
| screen.repository-toast.undo | Undo | ours: on the message "<name> deleted.", only while it shows | no action: keeps the document; the delete is never sent (legal-repository-document.delete.r.the-row-goes-and-undo-shows) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Undo, while the message is on screen, puts the document back." |

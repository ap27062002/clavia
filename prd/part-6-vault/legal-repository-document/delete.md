---
id: legal-repository-document.delete
kind: action
thing: legal-repository-document
verb: delete
title: Delete a document, with Undo while the message shows
feature: feat.repository-download-and-delete.scope.delete
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-delete-dialog.delete]
started_by: []
touches: [legal-repository-import.l.document, legal-review-row.l.repository-document]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-field, legal-repository-import]
ours: no-code-yet
status: draft
old_ids: []
---

# Delete a document, with Undo while the message shows

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-delete.md](../../answers/legal-repository-document-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user picks Delete in a row's ⋯ menu on the list; only the row menu offers it. A dialog asks
first. On Delete, the row leaves the list at once and a message "<name> deleted." offers Undo. Undo,
while the message shows, puts the document back as it was. Once the message is gone, the document,
its custom fields, its import and its stored file are gone for good, for everyone. Nothing of this
is built yet (`ours: no-code-yet`).

There is no restore and no archive (legal-repository-document, section 10). Its counterparty names
go with it: they were kept on the document only (dec.2026-11-15.counterparty-is-free-text-on-each-document). A Clavia document's
envelope, retried by DocuSign after the delete, is q.legal-repository-import-clavia-after-delete.
Where the stored file sits, and so what erasing it takes, is
q.legal-repository-document-where-files-are-stored. The delete writes no history row
(legal-repository-document.history.none). The other way a document goes is
legal-repository-document.erase-after-retention.

## 2. Rules

#### legal-repository-document.delete.r.asks-first · Delete asks first, naming the document
**When** a Legal user picks Delete in a document row's ⋯ menu, **the system shall** ask first, in a dialog titled "Delete "<document name>"?" that says "It is removed from the repository for everyone.", with Cancel and a Delete button shown as a dangerous action; Cancel closes the dialog and changes nothing.

```rule
id: legal-repository-document.delete.r.asks-first
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.delete.x.raj-cancels]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "From the row ⋯ menu only."
  - pm:request-2026-11-12-repository.md "Delete “<document name>”?"
  - pm:request-2026-11-12-repository.md "It is removed from the repository for everyone."
  - pm:request-2026-11-12-repository.md "(shown as a dangerous action)"
  - pm:request-2026-11-12-repository.md "closes the dialog and changes nothing."
```

#### legal-repository-document.delete.r.the-row-goes-and-undo-shows · Delete takes the row off at once and offers Undo while the message shows
**When** a Legal user presses Delete in the dialog, **the system shall** take the row off their list at once and show "<name> deleted." with Undo; Undo, pressed while the message is on screen, puts the document back exactly as it was.

```rule
id: legal-repository-document.delete.r.the-row-goes-and-undo-shows
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.delete.x.ana-deletes-and-undoes]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "removes the row and shows"
  - pm:request-2026-11-12-repository.md "Undo, while the message is on screen, puts the document back."
  - pm:request-2026-11-12-repository.md "Only Delete offers"
```

How long the message stays, and so how long Undo is offered, is Intake's (conv.messages.r.repository-messages-copy-intakes).

#### legal-repository-document.delete.r.gone-for-good-once-the-message-goes · Once the message is gone, the document is gone for good
**When** the "<name> deleted." message leaves the screen without Undo, **the system shall** treat the document as deleted for good for every Legal user: no Undo, no restore, and no person or role can bring it back.

```rule
id: legal-repository-document.delete.r.gone-for-good-once-the-message-goes
ears: event
uses: []
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-12.a-deleted-document-is-gone-for-good
questions: []
examples: [legal-repository-document.delete.x.ana-deletes-for-good]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?"
  - pm:request-2026-11-12-repository.md "Yes"
  - pm:request-2026-11-12-repository.md "It is removed from the repository for everyone."
```

The person answered Yes. This answers
q.legal-repository-document-delete-is-for-good; dec.2026-11-12.a-deleted-document-is-gone-for-good
records it as a door the person decided. How and when the delete is made, and so what other Legal
users see while the message shows, is legal-repository-document.delete.r.when-the-delete-is-made.

#### legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file · A delete takes the document's custom fields, its import and its stored file with it
**When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.

```rule
id: legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file
ears: event
uses: [legal-repository-document.f.file, legal-repository-document.f.certificate, legal-repository-document.f.custom-fields, legal-repository-import.f.document]
cases: [link]
states: []
status: decided
decision: dec.2026-11-12.a-deleted-document-is-gone-for-good
questions: []
examples: [legal-repository-document.delete.x.ana-deletes-for-good, legal-repository-document.delete.x.a-document-due-for-the-erase]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?"
  - pm:request-2026-11-12-repository.md "Yes"
  - pm:request-2026-11-12-repository.md "It is removed from the repository for everyone."
  - pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy."
```

A Clavia document's certificate of completion (legal-repository-document.f.certificate) goes with it,
for good, and the Intake request keeps its own copy: the PM decided it on Atlas LB-926
(dec.2026-11-19.legal-repository-document-delete-erases-the-certificate). Each document of an envelope
holds its own copy, so a delete takes only this document's
(dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document).

The custom fields and the import exist only for their document
(legal-repository-field.keep.with-its-document, legal-repository-import.keep.until-checked-then-with-its-document),
and the stored file is marked personal, so "gone for good" takes all three.

#### legal-repository-document.delete.r.leaving-the-page-sends-it · Leaving the page or closing the browser while the message shows deletes the document
**When** a Legal user leaves the Repository, opens a document, or closes the browser while the "<name> deleted." message still shows, **the system shall** delete the document for good then, as if the message had gone, and the message shall go with it, so Undo is no longer offered.

```rule
id: legal-repository-document.delete.r.leaving-the-page-sends-it
ears: event
uses: []
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.delete.x.meera-goes-to-intake, legal-repository-document.delete.x.meera-closes-the-browser]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"
  - pm:request-2026-11-12-repository.md "Undo, while the message is on screen, puts the document back."
```

A closed browser deletes the document too: this is not the option the question recommended, which
kept the document when the browser closed first. A browser that crashes or loses its connection
while the message shows is q.legal-repository-document-delete-when-the-browser-is-cut-off.

#### legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows · A browser cut off while the message shows
**If** the browser crashes, or loses its connection, while the "<name> deleted." message still shows, **then the system shall** still delete the document for good once the message's time is up, since no Undo can arrive.

```rule
id: legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows
ears: unwanted
uses: []
cases: [time, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer
questions: []
examples: [legal-repository-document.delete.x.meeras-laptop-loses-wifi]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"
  - pm:answers.md "the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it"
```

#### legal-repository-document.delete.r.when-the-delete-is-made · The delete is made on the server, held from the press until the message goes
**The system shall** hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first, or at once when the person leaves the Repository, opens a document or closes the browser, and until then keep the document stored and shown to other Legal users.

```rule
id: legal-repository-document.delete.r.when-the-delete-is-made
ears: ubiquitous
uses: []
cases: [time, same-time]
states: []
level: edge
status: decided
decision: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer
questions: []
examples: [legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "When someone presses Delete and the deleted message with Undo shows, when is the document actually removed?"
  - pm:request-2026-11-12-repository.md "Dev Team"
  - pm:answers.md "the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it"
```

The person handed this to the dev team. What he decided stands in the rules above: Undo while the
message shows keeps the document; leaving, opening a document or closing the browser deletes it; it
is gone for good once the message goes.

#### legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends · A gone document refuses what a page still showing it sends
**If** a save, a download or a second delete arrives for a document that is already gone (deleted for good or erased), **then the system shall** refuse it with "This document was deleted.", change nothing, and the page that sent it shall show the document as deleted, with the way back to the list.

```rule
id: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
ears: unwanted
uses: []
cases: [deleted-link, same-time, changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.delete.x.raj-edits-a-deleted-document, legal-repository-document.delete.x.two-people-delete-one-document]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Refused with 'This document was deleted.'; the page shows it as deleted with the way back"
  - pm:request-2026-11-12-repository.md "It is removed from the repository for everyone."
```

A deleted document on screen reads as deleted, never blank (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

Removed on 2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one): a file still being checked has no row in the list, so there is no row to delete (legal-repository-import.r.a-file-in-process-shows-in-no-row).

#### legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted · A row still In process cannot be deleted
```rule
id: legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted
ears: unwanted
uses: []
cases: []
states: []
status: removed
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "is still being imported."
```

#### legal-repository-document.delete.r.a-delete-that-stops-part-way · A delete that stops part way retries, then surfaces so a person can finish it by hand
**If** a sent delete stops part way (the document is gone but a custom field, the import or the stored file is not, or the reverse), **then the system shall** retry the rest automatically, for 3 attempts, keeping the document off every list and refusing every read of it as deleted meanwhile; if it is still not finished once those 3 attempts are used up, the system shall bring the document back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand.

```rule
id: legal-repository-document.delete.r.a-delete-that-stops-part-way
ears: unwanted
uses: [legal-repository-document.f.file]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person
questions: []
examples: [legal-repository-document.delete.x.the-file-store-times-out]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?"
  - pm:answers.md "the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand"
```

## 3. Examples

```example
id: legal-repository-document.delete.x.raj-cancels
rules: [legal-repository-document.delete.r.asks-first]
case: happy path
states: []
given:
  - "Orbit SOW" is on the list
when: Raj, a Legal Junior, opens its row's ⋯ menu, picks Delete, then presses Cancel
then:
  - the dialog read "Delete “Orbit SOW”?" and "It is removed from the repository for everyone."
  - it closes and nothing changes
  - read back: Raj's list still shows "Orbit SOW", and opening it shows every field as before
proof: none
```

```example
id: legal-repository-document.delete.x.ana-deletes-and-undoes
rules: [legal-repository-document.delete.r.the-row-goes-and-undo-shows]
case: happy path
states: []
given:
  - "Acme MSA" has 3 custom fields
when: Ana, a Legal Senior, deletes it in the dialog, then presses Undo while "Acme MSA deleted." shows
then:
  - the row left her list at once, and comes back in its place
  - read back: Ana opens "Acme MSA"; its 3 custom fields, its file and its Last updated are as before
proof: none
```

```example
id: legal-repository-document.delete.x.ana-deletes-for-good
rules: [legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file]
case: link
states: [legal-repository-document.s.active]
given:
  - "Acme MSA" is Active, has 3 custom fields, the import it came from, and its stored PDF
when: Ana deletes it and lets "Acme MSA deleted." leave the screen
then:
  - the document, its 3 custom fields, its import and its PDF are all deleted
  - read back: Raj reloads the list; "Acme MSA" is not there, a search for it finds nothing, the switcher does not list it, and the Counterparty chip no longer counts it; no screen offers to bring it back
proof: none
```

```example
id: legal-repository-document.delete.x.a-document-due-for-the-erase
rules: [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file]
case: link
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" expired on 1 Jul 2017; its 7 years have ended and it waits for tonight's retention run
when: in the afternoon, Meera, a Legal Admin, deletes it and lets the message go
then:
  - it is deleted with its custom fields, its import and its file at once
  - read back: that night's retention run finds nothing of it to erase, and the list has no "Birch Labs NDA 2016"
proof: none
```

```example
id: legal-repository-document.delete.x.meera-goes-to-intake
rules: [legal-repository-document.delete.r.leaving-the-page-sends-it]
case: time
states: []
given:
  - Meera, a Legal Admin, deletes "Birch Labs NDA"
when: while "Birch Labs NDA deleted." still shows, she picks Intake in the rail
then:
  - the document is deleted for good as she leaves
  - read back: Meera comes back to the Repository; "Birch Labs NDA" is not there, and Raj's list no longer shows it after a reload
proof: none
```

```example
id: legal-repository-document.delete.x.meera-closes-the-browser
rules: [legal-repository-document.delete.r.leaving-the-page-sends-it]
case: time
states: []
given:
  - Meera, a Legal Admin, deletes "Kestrel DPA"
when: while "Kestrel DPA deleted." still shows, she closes the browser
then:
  - the document is deleted for good, with its custom fields, its import and its file
  - read back: Raj reloads the list; "Kestrel DPA" is not there, and Meera, opening the Repository again, sees no message and no Undo
proof: none
```

```example
id: legal-repository-document.delete.x.meeras-laptop-loses-wifi
rules: [legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows]
case: call-fails
states: []
given:
  - Meera deletes "Orion MSA", and her laptop loses its connection while "Orion MSA deleted." shows
when: the message's time is up, and Meera's laptop comes back online an hour later
then:
  - "Orion MSA" is deleted for good, as if the message had gone
  - read back: Raj reloads the list; "Orion MSA" is not there
proof: none
```

```example
id: legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows
rules: [legal-repository-document.delete.r.when-the-delete-is-made]
case: same-time
states: []
given:
  - Ana deletes "Orbit SOW", and "Orbit SOW deleted." shows on her screen
when: Raj reloads his list while her message still shows, and again after it has gone
then:
  - the first time, "Orbit SOW" is still on Raj's list
  - read back: the second time, it is not, and the server holds no "Orbit SOW"
proof: none
```

```example
id: legal-repository-document.delete.x.raj-edits-a-deleted-document
rules: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends]
case: deleted-link
states: []
given:
  - Raj has "Orbit SOW" open on its details page
  - Ana deletes it, and her Undo message goes
when: Raj picks DPA in Type on his open page
then:
  - the save is refused with "This document was deleted." and nothing is stored
  - his page shows "Orbit SOW" as deleted, with "← Repository" to go back
proof: none
```

```example
id: legal-repository-document.delete.x.two-people-delete-one-document
rules: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends]
case: same-time
states: []
given:
  - Ana and Raj both have the list open on "Orbit SOW"
when: both delete it, and Ana's message goes first
then:
  - Ana's delete takes the document; Raj's, when his message goes, is refused as deleted and changes nothing
proof: none
```

```example
id: legal-repository-document.delete.x.the-file-store-times-out
rules: [legal-repository-document.delete.r.a-delete-that-stops-part-way]
case: call-fails
states: []
given:
  - Ana's delete of "Acme MSA" is sent; the document row and its custom fields go, and the file store does not answer
when: Raj searches the list and the switcher for "Acme MSA" a minute later
then:
  - no list and no switcher shows it
  - the stored PDF is deleted on a later retry, with nothing for a person to do
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | legal-repository-import.l.document | cascade | the import the document came from is deleted with it, for good; a Clavia document's certificate goes too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | decided | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.delete~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | when the deleted document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it, and the delete is never refused for it | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | decided | see legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | cascade | a document waiting for the retention erase that a Legal user deletes first is gone at once, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate); the erase finds nothing of it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | decided | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.delete.k.same-time | same-time | legal-repository-document.delete.x.two-people-delete-one-document |
| legal-repository-document.delete.k.copy | copy | n/a: a delete copies nothing, and a numbered duplicate keeps its own name (legal-repository-document.add.r.a-number-is-given-once) |
| legal-repository-document.delete.k.outside | outside | n/a: the delete sends nothing out of the app; the stored file is erased where the app keeps it |
| legal-repository-document.delete.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.delete.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.delete.k.time | time | legal-repository-document.delete.r.gone-for-good-once-the-message-goes |
| legal-repository-document.delete.k.part-done | part-done | legal-repository-document.delete.r.a-delete-that-stops-part-way |
| legal-repository-document.delete.k.call-fails | call-fails | legal-repository-document.delete.x.the-file-store-times-out |
| legal-repository-document.delete.k.changed-while-open | changed-while-open | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the one row whose menu it is in, and a file still being checked has no row to act on (legal-repository-import.r.a-file-in-process-shows-in-no-row) |
| legal-repository-document.delete.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.delete.k.read-cap | read-cap | n/a: the delete finds a document's custom fields and its one import by the document's id and deletes every one; it lists nothing for a person |
| legal-repository-document.delete.k.confirm-first | confirm-first | legal-repository-document.delete.r.asks-first |
| legal-repository-document.delete.k.takes-the-certificate | takes-the-certificate | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.delete.k.sibling-holds-the-same-certificate | sibling-holds-the-same-certificate | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.delete.k.stops-part-way-between-the-two-files | stops-part-way-between-the-two-files | legal-repository-document.delete.r.a-delete-that-stops-part-way |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.delete.t.dialog | screen.repository-delete-dialog.delete | Delete "<document name>"? It is removed from the repository for everyone. | once the message after it goes, the document, its custom fields, its import, its file and, for a Clavia document, its certificate are deleted for good for everyone (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: no code yet |
| legal-repository-document.delete.t.deleted-undo | screen.repository-delete-dialog.delete | <name> deleted. Undo | the row is off the list; the document is deleted only when the message goes, or the person leaves the page or closes the browser first, and Undo before then keeps everything | legal-repository-document.delete.r.the-row-goes-and-undo-shows | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-repository-document-delete-is-for-good
blocks: [legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file]
ask: Is a deleted document gone for good once the Undo message disappears, with its custom fields, its import and its file?
options: [yes: once the message is gone, nothing brings it back; no: a Legal Admin can restore it for 30 days]
recommended: yes: once the message is gone, nothing brings it back
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes — pm:request-2026-11-12-repository.md "Yes", on the line pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?". dec.2026-11-12.a-deleted-document-is-gone-for-good carries it
```

```question
id: q.legal-repository-document-delete-when-the-page-is-left
blocks: [legal-repository-document.delete.r.leaving-the-page-sends-it]
ask: The delete is sent when the "<name> deleted." message leaves the screen. What if the person leaves the Repository, opens a document, or closes the browser while it still shows?
options: [leaving the Repository or opening a document sends the delete then, and only a browser closed or cut off first keeps the document; the delete is sent the moment Delete is pressed, and Undo sends a restore; anything that takes the message off the screen before it times out keeps the document]
recommended: leaving the Repository or opening a document sends the delete then, and only a browser closed or cut off first keeps the document
default_if_no_answer: leaving the Repository or opening a document sends the delete then, and only a browser closed or cut off first keeps the document
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: leaving the Repository, opening a document or closing the browser while the message shows deletes the document for good, and the message goes — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears". Not the recommended option: a closed browser no longer keeps the document
```

It was recommended because the person pressed Delete and moved on, and only Undo was to keep the
document (pm:request-2026-11-12-repository.md "Undo, while the message is on screen, puts the document back.").
The answer goes one step further: closing the browser deletes it too.

```question
id: q.legal-repository-document-delete-when-the-browser-is-cut-off
blocks: [legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.when-the-delete-is-made]
ask: When is a deleted document actually removed, and how? The person decided the outcomes - Undo while the message shows keeps it; leaving, opening a document or closing the browser deletes it; it is gone for good once the message goes - and handed the how to the dev team (pm:request-2026-11-12-repository.md "Dev Team"). A browser that crashes or loses its connection cannot say it is closing, and other Legal users may reload meanwhile.
options: [the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it; the browser sends the delete as it closes, and a crash or a lost connection keeps the document]
recommended: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it (dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer) — pm:answers.md "the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it"
```

It is a one-way door because it decides when stored documents are deleted. It is recommended because the person's answer deletes the document whenever the message leaves the
screen without Undo (pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears").

```question
id: q.legal-repository-document-a-gone-document-on-an-open-page
blocks: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends]
ask: Raj has a document's details page open while Ana deletes it for good (or the retention erase removes it). Then Raj saves a field, downloads it, or deletes it too. What happens?
options: [it is refused with This document was deleted., nothing changes, and Raj's page shows the document as deleted with the way back to the list; the call fails with a general error; Raj's page notices at once and closes the document]
recommended: it is refused with This document was deleted., nothing changes, and Raj's page shows the document as deleted with the way back to the list
default_if_no_answer: it is refused with This document was deleted., nothing changes, and Raj's page shows the document as deleted with the way back to the list
door: two-way
level: edge
who: [product]
status: answered
answer: it is refused with This document was deleted., nothing changes, and Raj's page shows the document as deleted with the way back to the list — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Refused with 'This document was deleted.'; the page shows it as deleted with the way back"
```

```question
id: q.legal-repository-document-delete-an-in-process-row
blocks: [legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted]
ask: An In process row has a ⋯ menu like any row. What does Delete do on it?
options: [it is refused with <name> is still being imported., as Download is; the menu offers no Delete on an In process row; it stops the import and drops the file]
recommended: it is refused with <name> is still being imported., as Download is
default_if_no_answer: it is refused with <name> is still being imported., as Download is
door: two-way
level: edge
who: [product]
status: answered
answer: it is refused with <name> is still being imported., as Download is — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Refused with '<name> is still being imported.', as Download is"
```

It is recommended because the request refuses the row's other actions the same way
(pm:request-2026-11-12-repository.md "is still being imported."), and the file is no document yet.

```question
id: q.legal-repository-document-delete-stops-part-way
blocks: [legal-repository-document.delete.r.a-delete-that-stops-part-way]
ask: A sent delete removes four things - the document, its custom fields, its import and its stored file. If one of those steps fails or never answers, what is left?
options: [the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere; the document comes back on the list with a message that it could not be deleted, and pressing Delete again finishes the job by hand; the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand]
recommended: the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand (dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person) — pm:answers.md "the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand"
```

It is recommended because the person was told the document is gone for everyone, and a file left
behind is personal data kept with no document to find it by.

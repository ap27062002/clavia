---
id: book.answer-legal-repository-document-add
kind: generated
title: What happens when someone does this: Make a Repository document from a file that passed its checks
status: generated
---

# What happens when: Make a Repository document from a file that passed its checks

Action `legal-repository-document.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/add.md](../part-6-vault/legal-repository-document/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), DocuSign Connect, and the status fetch every 20 minutes (`actor.docusign-connect`).
- **Started from:** the action Check an incoming file, and add it only if it is signed by all and readable.
- **Its own rules:** 14 (11 decided, 1 removed, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-document.l.envelope → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

No person presses anything. legal-repository-import.check starts this action the moment an
incoming file passes every check, whichever way it came in: uploaded from a computer, picked in
SharePoint or Google Drive, or signed by everyone in DocuSign. It makes the one Repository document
the file becomes: its name, its stored file, its source, the fields the extractor read, the type the
matcher set, and its custom fields. It hands the new document's id back to the check, which marks the
import Added and points it at the document (legal-repository-import.check.r.a-pass-starts-the-add). Nothing of this is built yet (`ours: no-code-yet`).

What the add may fill, and what it leaves blank, are the thing's own rules:
legal-repository-document.r.a-value-not-found-stays-blank, legal-repository-document.r.type-is-matched-once-at-50-percent
and legal-repository-document.r.read-counterparty-names-are-kept-as-read. The counterparty names the
add reads stay on the new document only; no list of names elsewhere is told
(legal-repository-document.add.r.read-names-are-stored-on-the-document). Which custom fields a
document gets is legal-repository-field.r.the-ai-decides-which-fields. A document is only ever made
from a file that passed (legal-repository-document.r.only-fully-signed-documents-are-kept). The add
sets the owner, General access Restricted and, for a Clavia document, the Viewers copied from its
request (legal-repository-document.r.a-clavia-documents-viewers-are-copied-once). The add
writes no history row (legal-repository-document.history.none).

(from [part-6-vault/legal-repository-document/add.md](../part-6-vault/legal-repository-document/add.md))

## 2. Rules it follows

#### legal-repository-document.add.r.one-document-per-passed-import · A file that passes becomes one document
**When** legal-repository-import.check passes a file, **the system shall** make one Repository document from it, holding the file in its own format, its source, the envelope and the envelope's document it was signed as when it came from DocuSign, the fields the extractor read and the type the matcher set, with Created on and Last updated set to that moment, and shall hand the new document's id back to the check.
- Status: decided.
- Example legal-repository-document.add.x.acme-msa-arrives: Given Ana, a Legal Senior, uploads "Acme MSA.pdf", signed by both parties; the extractor reads counterparty Acme Corp, End date 31 Dec 2027, Signed date 2 Jan 2025, and the custom fields Notice period (90 days) then Governing law (England); the type matcher says MSA, with a confidence of 72%. When legal-repository-import.check passes the file. Then one document "Acme MSA" is made, Source Device upload, format PDF, Type Master Services Agreement, Counterparty Acme Corp, Created on and Last updated set to now; its custom fields are Notice period, then Governing law; no confidence score is stored; Ana is its owner and its General access is Restricted (legal-repository-document.add.r.sets-the-owner-and-who-may-see-it); read back: Ana opens the Repository list and sees the row "Acme MSA · Acme Corp · MSA · Active · 31 Dec 2027 · Device upload"; opening it shows Notice period above Governing law, and nothing says 72%; read back: Raj, a Legal Junior who is not its owner, not a Viewer and not a Legal Admin, does not see the row, because a Restricted document shows only to its owner, its Viewers and a Legal Admin (legal-repository-document.r.access-by-source-and-share).
- Example legal-repository-document.add.x.a-kestrel-dpa-from-docusign: Given an Intake request's document "Kestrel DPA" goes out through DocuSign as the file "kestrel_dpa_v4.docx"; every signer signs, and DocuSign's completion starts legal-repository-import.add-signed-in-clavia. When the import passes its checks. Then the document is named "Kestrel DPA", Source Clavia, and keeps the envelope's id; read back: Ana opens the Repository list and sees "Kestrel DPA" with Source Clavia; its details page shows Source Clavia.

#### legal-repository-document.add.r.the-name-is-the-file-name · A document is named after its file
**When** a document is made, **the system shall** name it after its file, without the extension; a document signed in Clavia takes the name of the request document it was signed from.
- Status: decided.
- Example legal-repository-document.add.x.birch-labs-keeps-its-file-name: Given Ana uploads "Birch Labs NDA v3 FINAL.docx", whose first page is headed "Mutual Non-Disclosure Agreement". When the file passes its checks. Then the document is named "Birch Labs NDA v3 FINAL", not "Mutual Non-Disclosure Agreement"; read back: Ana opens it from the list, and the details page title reads Birch Labs NDA v3 FINAL.
- Example legal-repository-document.add.x.a-kestrel-dpa-from-docusign: Given an Intake request's document "Kestrel DPA" goes out through DocuSign as the file "kestrel_dpa_v4.docx"; every signer signs, and DocuSign's completion starts legal-repository-import.add-signed-in-clavia. When the import passes its checks. Then the document is named "Kestrel DPA", Source Clavia, and keeps the envelope's id; read back: Ana opens the Repository list and sees "Kestrel DPA" with Source Clavia; its details page shows Source Clavia.

#### legal-repository-document.add.r.a-duplicate-is-added-with-a-number · A duplicate is still added, under a numbered name
**When** a new document's name, counterparty and type are all the same as those of a document already in the Repository, **the system shall** still add it, numbered the way a computer numbers repeated downloads, "Name (1)", then "Name (2)"; when any of the three differs, it keeps its own name with no number.
- Status: decided.
- Uses the test [legal-repository-document.c.is-duplicate](../part-6-vault/legal-repository-document/00-about.md) (is a duplicate): its name, counterparty and type are all the same as a document already in the Repository. A duplicate is still added, under a numbered name
- Example legal-repository-document.add.x.a-second-acme-msa: Given the Repository holds "Acme MSA", counterparty Acme Corp, type MSA. When Raj uploads another "Acme MSA.pdf" read as Acme Corp and MSA, and then one read as Acme GmbH and MSA. Then the first is added as "Acme MSA (1)"; the second keeps the plain name "Acme MSA", because its counterparty differs; read back: the list, searched for Acme MSA, shows "Acme MSA" (Acme Corp), "Acme MSA (1)" (Acme Corp) and "Acme MSA" (Acme GmbH).
- Example legal-repository-document.add.x.the-first-copy-is-gone: Given the Repository held "Acme MSA" (Acme Corp, MSA), and Meera, a Legal Admin, deleted it for good this morning. When Ana uploads "Acme MSA.pdf", read as Acme Corp and MSA. Then it is no duplicate, since no document has that name, counterparty and type now; it is added as "Acme MSA", with no number; read back: the list shows one "Acme MSA" row.

#### legal-repository-document.add.r.an-identical-file-is-still-added-for-now · A file identical to one already stored is still added, numbered, for now
**When** an incoming file's content is exactly the same as a file already stored in the Repository, **the system shall** still add it, numbered the same way as a name-counterparty-type duplicate.
- Status: decided; open: q.legal-repository-document-how-exact-file-duplicates-are-told-apart.
- Example legal-repository-document.add.x.the-exact-same-file-again: Given "Acme MSA.pdf" is already a document in the Repository; Ana uploads the exact same file again, byte for byte, under the same name. When it passes the checks. Then it is still added, as its own document "Acme MSA (1)"; read back: Raj opens the Repository list and sees both "Acme MSA" and "Acme MSA (1)", each its own row and its own copy of the file.

#### legal-repository-document.add.r.the-first-to-finish-keeps-the-plain-name · In one batch, the duplicate that finishes first keeps the plain name
**When** two duplicates come in the same batch, **the system shall** give the plain name to the one whose checks finish first, and "(1)" to the one that finishes next.
- Status: decided.
- Example legal-repository-document.add.x.two-copies-in-one-batch: Given no "Orbit SOW" is in the Repository; Ana picks "Orbit SOW.pdf" (12 pages, a scan) and then "Orbit SOW.docx" (2 pages) in one upload, both read as Orbit Ltd and SoW. When the short DOCX finishes its checks first. Then the DOCX is "Orbit SOW" and the scanned PDF, which finishes later, is "Orbit SOW (1)"; read back: Ana reloads the list and sees "Orbit SOW" with format DOCX and "Orbit SOW (1)" with format PDF.

#### legal-repository-document.add.r.a-number-is-given-once · A duplicate's number is given once and never changes
**The system shall** give a duplicate its number once, when it is added: a later change to any document's counterparty or type, or the delete of another copy, renames no document, and a new copy takes the lowest number not in use.
- Status: decided.
- Uses the test [legal-repository-document.c.is-duplicate](../part-6-vault/legal-repository-document/00-about.md) (is a duplicate): its name, counterparty and type are all the same as a document already in the Repository. A duplicate is still added, under a numbered name
- Example legal-repository-document.add.x.the-gap-is-filled: Given the Repository holds "Acme MSA", "Acme MSA (1)" and "Acme MSA (2)", all Acme Corp and MSA; Meera deletes "Acme MSA (1)" for good, and Raj changes the counterparty of "Acme MSA (2)" to Acme GmbH. When Ana uploads one more "Acme MSA.pdf", read as Acme Corp and MSA. Then "Acme MSA (2)" keeps its name, though it is no longer a duplicate; the new document is "Acme MSA (1)", the lowest number not in use; read back: the list shows "Acme MSA", "Acme MSA (1)" (the new one, Created on today) and "Acme MSA (2)" (Acme GmbH).

#### legal-repository-document.add.r.no-two-copies-share-a-number · Two duplicates finishing at once never get the same name
**If** two duplicates finish their checks at the same moment, **then the system shall** still give them two different names, the lowest free one to the first it writes and the next to the other, and never store one name twice.
- Status: unknown; open: q.legal-repository-document-two-duplicates-at-the-same-moment.
- Example legal-repository-document.add.x.ana-and-raj-at-the-same-second: Given the Repository holds "Acme MSA" (Acme Corp, MSA); Ana and Raj each upload a copy of "Acme MSA.pdf", and both finish their checks in the same second. When both adds write. Then one is "Acme MSA (1)" and the other "Acme MSA (2)"; no two documents are named "Acme MSA (1)"; read back: the list shows "Acme MSA", "Acme MSA (1)" and "Acme MSA (2)".

#### legal-repository-document.add.r.the-confidence-is-not-kept · The type matcher's confidence is used once and dropped
**When** the type matcher has given its type, **the system shall** keep the type only and store no confidence score anywhere.
- Status: decided.
- Example legal-repository-document.add.x.acme-msa-arrives: Given Ana, a Legal Senior, uploads "Acme MSA.pdf", signed by both parties; the extractor reads counterparty Acme Corp, End date 31 Dec 2027, Signed date 2 Jan 2025, and the custom fields Notice period (90 days) then Governing law (England); the type matcher says MSA, with a confidence of 72%. When legal-repository-import.check passes the file. Then one document "Acme MSA" is made, Source Device upload, format PDF, Type Master Services Agreement, Counterparty Acme Corp, Created on and Last updated set to now; its custom fields are Notice period, then Governing law; no confidence score is stored; Ana is its owner and its General access is Restricted (legal-repository-document.add.r.sets-the-owner-and-who-may-see-it); read back: Ana opens the Repository list and sees the row "Acme MSA · Acme Corp · MSA · Active · 31 Dec 2027 · Device upload"; opening it shows Notice period above Governing law, and nothing says 72%; read back: Raj, a Legal Junior who is not its owner, not a Viewer and not a Legal Admin, does not see the row, because a Restricted document shows only to its owner, its Viewers and a Legal Admin (legal-repository-document.r.access-by-source-and-share).

#### legal-repository-document.add.r.sets-the-owner-and-who-may-see-it · The add sets the owner, General access Restricted and a Clavia document's Viewers
**When** a document is added, **the system shall** set its owner to the person who uploaded or picked the file, or for a Clavia document to its request's assignee, unless legal-repository-document.r.no-owner-without-a-legal-assignee leaves it empty, set its General access to Restricted, and leave its Viewers list empty, except that a Clavia document's Viewers are copied from its request as legal-repository-document.r.a-clavia-documents-viewers-are-copied-once says.
- Status: decided.
- Example legal-repository-document.add.x.birch-labs-is-ana-s: Given Ana uploads "Birch Labs NDA.pdf" from her computer. When it passes its checks and is added. Then its owner is Ana, its General access is Restricted, and its Viewers list is empty; read back: Ana's row menu offers Share; Meera, a Legal Junior, does not see the document.

#### legal-repository-document.add.r.read-names-are-stored-on-the-document · The counterparty names the add reads are stored on the document only
**When** a document is added, **the system shall** store the counterparty names the extractor read on that document alone, as legal-repository-document.r.read-counterparty-names-are-kept-as-read says, and start no other action with them, so no other document and no Intake request is changed or told.
- Status: decided.
- Example legal-repository-document.add.x.kestrel-stays-on-its-document: Given "Acme MSA" holds the counterparty name Acme Corp. When two documents are added, one read as Kestrel Ventures LLP and one read as ACME Corp.. Then the first holds Kestrel Ventures LLP, and the second holds ACME Corp., spelled as read, not Acme Corp; "Acme MSA" still holds Acme Corp, unchanged; read back: the Counterparty chip on the list offers Acme Corp, ACME Corp. and Kestrel Ventures LLP, each counting 1.

#### legal-repository-document.add.r.every-stored-name-goes-to-the-name-list · Every counterparty name the add stores is handed to the name list
**When** a document is added with a counterparty name, matched to a stored name or not, **the system shall** start legal-counterparty-name.add with that name, and leave to that action alone whether the name is new to the list.
- Status: removed.

#### legal-repository-document.add.r.custom-fields-come-with-it · The custom fields the extractor found are kept with the document
**When** a document is made, **the system shall** keep each key and value the extractor found as a custom field of that document, in the order they appear in the file, each with the passage it was read from.
- Status: decided.
- Uses the test [legal-repository-field.c.shown](../part-6-vault/legal-repository-field/00-about.md) (is shown): the custom field was found with a value at extraction (a value a Legal user cleared since still holds its key, blank, legal-repository-field.r.a-cleared-pair-still-shows), its key appears once on its document, and its key is not one of the seven Document Fields (no second "Counterparty" or "End date"). "Renewal" is not a Document Field, so a Renewal custom field shows (dec.2026-11-18.renewal-is-only-a-custom-field)
- Example legal-repository-document.add.x.acme-msa-arrives: Given Ana, a Legal Senior, uploads "Acme MSA.pdf", signed by both parties; the extractor reads counterparty Acme Corp, End date 31 Dec 2027, Signed date 2 Jan 2025, and the custom fields Notice period (90 days) then Governing law (England); the type matcher says MSA, with a confidence of 72%. When legal-repository-import.check passes the file. Then one document "Acme MSA" is made, Source Device upload, format PDF, Type Master Services Agreement, Counterparty Acme Corp, Created on and Last updated set to now; its custom fields are Notice period, then Governing law; no confidence score is stored; Ana is its owner and its General access is Restricted (legal-repository-document.add.r.sets-the-owner-and-who-may-see-it); read back: Ana opens the Repository list and sees the row "Acme MSA · Acme Corp · MSA · Active · 31 Dec 2027 · Device upload"; opening it shows Notice period above Governing law, and nothing says 72%; read back: Raj, a Legal Junior who is not its owner, not a Viewer and not a Legal Admin, does not see the row, because a Restricted document shows only to its owner, its Viewers and a Legal Admin (legal-repository-document.r.access-by-source-and-share).

#### legal-repository-document.add.r.a-half-made-document-is-taken-back · An add that stops part way leaves no half-made document
**If** a write of the add fails or never answers part way (the document is written but one of its custom fields or its stored file is not), **then the system shall** take back what it wrote, try the whole add once more, and, if that fails too, end the file as Not added with "Could not be read".
- Status: unknown; open: q.legal-repository-document-add-is-all-or-nothing.
- Example legal-repository-document.add.x.a-custom-field-write-fails: Given Ana uploads "Birch Labs NDA.pdf"; it passes its checks. When the add writes the document and its first custom field, and the write of the second custom field times out, on the first try and on the second. Then the document and its custom fields are taken back; Ana's Upload details lists the file under Could not be read; read back: Ana reloads the list; no "Birch Labs NDA" row is there, and no In process row for it.

#### legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate · A Clavia document takes its request and the envelope's certificate when it lands
**When** a Clavia import is added as a document, **the system shall** store on the document the request it came from (legal-repository-document.f.request) and the envelope's certificate of completion as a separate file (legal-repository-document.f.certificate), once, and shall copy the certificate and the signed copy into the Repository's store without either ever sitting on a link anyone can open; no document of another source holds either.
- Status: decided.
- Example legal-repository-import.x.an-envelope-with-two-documents: Given an Intake request sent "Mutual NDA" and "DPA" for signature in one envelope. When the last signer signs, and Clavia learns the envelope is completed. Then two imports come in, "Mutual NDA" and "DPA", each Source Clavia; each document they become holds the request as its request, and the envelope's certificate of completion as a separate file; read back: opening the DPA shows the request's number in Request, above Source, and its Download offers Download certificate.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-document.l.envelope** (legal-repository-document → unknown): **keep**. A Clavia document keeps its envelope's id; the envelope is DocuSign's and is not changed.
  - Rule [legal-repository-document.add.r.one-document-per-passed-import](../part-6-vault/legal-repository-document/add.md) · A file that passes becomes one document (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-repository-document.l.envelope: Clavia (kind.legal-repository-source.clavia).

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-document.add.x.a-custom-field-write-fails](../part-6-vault/legal-repository-document/add.md). Given Ana uploads "Birch Labs NDA.pdf"; it passes its checks. When the add writes the document and its first custom field, and the write of the second custom field times out, on the first try and on the second. Then the document and its custom fields are taken back; Ana's Upload details lists the file under Could not be read; read back: Ana reloads the list; no "Birch Labs NDA" row is there, and no In process row for it.
- **copy**: [legal-repository-document.add.r.a-duplicate-is-added-with-a-number](../part-6-vault/legal-repository-document/add.md) · A duplicate is still added, under a numbered name (decided).
- **deleted-link**: [legal-repository-document.add.x.the-first-copy-is-gone](../part-6-vault/legal-repository-document/add.md). Given the Repository held "Acme MSA" (Acme Corp, MSA), and Meera, a Legal Admin, deleted it for good this morning. When Ana uploads "Acme MSA.pdf", read as Acme Corp and MSA. Then it is no duplicate, since no document has that name, counterparty and type now; it is added as "Acme MSA", with no number; read back: the list shows one "Acme MSA" row.
- **empty-input**: [legal-repository-document.r.a-value-not-found-stays-blank](../part-6-vault/legal-repository-document/00-about.md) · A value the document does not support stays blank (decided).
- **numeric-range**: n/a, the add writes no number field; the custom fields' order is the order of the document's list, not a stored number.
- **outside**: n/a, the add writes what legal-repository-import.check brought back from the reader, the matcher and the extractor; it calls nothing outside the app itself.
- **part-done**: [legal-repository-document.add.r.a-half-made-document-is-taken-back](../part-6-vault/legal-repository-document/add.md) · An add that stops part way leaves no half-made document (unknown; open: q.legal-repository-document-add-is-all-or-nothing).
- **read-cap**: n/a, the add reads the one import the check hands it, and asks whether one document with the same name, counterparty and type exists; neither read lists rows for anyone to see.
- **same-time**: [legal-repository-document.add.r.no-two-copies-share-a-number](../part-6-vault/legal-repository-document/add.md) · Two duplicates finishing at once never get the same name (unknown; open: q.legal-repository-document-two-duplicates-at-the-same-moment).
- **time**: n/a, the document is made the moment its checks pass; its status is worked out each time it is read, so the add stores no status.
- **who-may**: n/a, no person starts the add; legal-repository-import.check starts it once a file passes, and who may bring a file in is on the three import pages.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.a-value-not-found-stays-blank](../part-6-vault/legal-repository-document/00-about.md) · A value the document does not support stays blank (decided).

## 10. Open questions on the way

- [q.legal-repository-document-add-is-all-or-nothing](../part-6-vault/legal-repository-document/add.md) (two-way door, open): The add writes the document, its custom fields and its stored file. If one of those writes fails or never answers, what is left? If no answer: nothing: what was written is taken back, the add is tried once more, and then the file is Not added with Could not be read.
- [q.legal-repository-document-duplicate-number-is-kept](../part-6-vault/legal-repository-document/add.md) (two-way door, answered): A duplicate is numbered "Name (1)", "Name (2)" when it is added. Later, a Legal user changes a copy's counterparty or type, or deletes one copy. Do names change, and what number does the next copy take? If no answer: no name ever changes after the add, and a new copy takes the lowest number not in use, as a computer does.
- [q.legal-repository-document-duplicates-in-one-batch](../part-6-vault/legal-repository-document/add.md) (two-way door, answered): Two duplicates come in one batch. Which one gets "(1)"? If no answer: the one that finishes first is Name and the next is Name (1).
- [q.legal-repository-document-how-exact-file-duplicates-are-told-apart](../part-6-vault/legal-repository-document/add.md) (two-way door, open): Two files may be exactly the same even when their name, counterparty or type reads differently (or the same file re-uploaded). How is "exactly the same file" told, and does that test replace, or run beside, legal-repository-document.c.is-duplicate's name-counterparty-type test for numbering? If no answer: left to the developers to decide later, as the PM said.
- [q.legal-repository-document-keeps-the-confidence](../part-6-vault/legal-repository-document/add.md) (two-way door, answered): Is the type matcher's confidence score stored on the document? If no answer: no: it is used once, against 50 percent, and dropped.
- [q.legal-repository-document-name-from-file-or-title](../part-6-vault/legal-repository-document/add.md) (two-way door, answered): A document's Name is "the file name, or the title read from the document". Which one, and when? If no answer: the file name without its extension, and a Clavia document takes its request document's name.
- [q.legal-repository-document-two-duplicates-at-the-same-moment](../part-6-vault/legal-repository-document/add.md) (two-way door, open): Two duplicates of one document finish their checks in the same instant, from two people's uploads. How is it made sure they never get the same numbered name? If no answer: the store holds each name once for that counterparty and type, and the second write that finds its name taken takes the next free number.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

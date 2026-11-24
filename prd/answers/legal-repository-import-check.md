---
id: book.answer-legal-repository-import-check
kind: generated
title: What happens when someone does this: Check an incoming file, and add it only if it is signed by all and readable
status: generated
---

# What happens when: Check an incoming file, and add it only if it is signed by all and readable

Action `legal-repository-import.check`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/check.md](../part-6-vault/legal-repository-import/check.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), DocuSign Connect, and the status fetch every 20 minutes (`actor.docusign-connect`).
- **Started from:** Field extractor (agent); Text recognition (program); Signature check (program); Type matcher (agent); the action Upload signed files from the computer into the Repository; the action Add signed files from SharePoint or Google Drive through the company connection; the action A document every signer signed in DocuSign lands in the Repository, exactly once; the action Retry a file that could not be read, in Upload details.
- **Its own rules:** 10 (8 decided, 1 removed, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.document → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Every import the three adds make runs through the checks, one step after another, while it is In
process: reading the file, recognising text in scans, checking signatures, checking for duplicates,
matching type and counterparty, and extracting fields. A file that is not signed by all its parties,
or cannot be read, is Not added, with its reason in the uploader's Upload details, and nothing of it
is kept (legal-repository-import.r.a-file-not-added-keeps-nothing). A file that passes starts
legal-repository-document.add when its batch ends, which makes the document, and the import is Added. A duplicate is
never a reason to refuse: it is added under a numbered name by legal-repository-document.add.
Nothing of this is built yet.

The steps call outside programs: actor.ocr, actor.signature-check, actor.type-matcher and
actor.field-extractor. What the type matcher and the field extractor decide is the document's
(legal-repository-document.r.type-is-matched-once-at-50-percent,
legal-repository-document.r.a-read-name-takes-the-matching-name-in-use,
legal-repository-field.r.the-ai-decides-which-fields).

(from [part-6-vault/legal-repository-import/check.md](../part-6-vault/legal-repository-import/check.md))

## 2. Rules it follows

#### legal-repository-import.check.r.the-six-steps-in-order · The file moves through six steps, each shown as it starts
**When** an import is In process, **the system shall** run it through "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty" and "Extracting fields", in that order, and write each step on the import as it starts, so the corner card can show the name of the one step the batch has reached (legal-repository-import.r.progress-is-one-card-per-batch); the card shows no "Step <n> of 6".
- Status: decided.
- Example legal-repository-import.check.x.alpen-msa-passes: Given Priya uploaded "Alpen MSA.pdf", signed by both parties with a DocuSign certificate. When its checks run. Then the corner card shows each of the six steps in order, then "Processing completed" and "All 1 file added"; the document "Alpen MSA" is made as soon as it passes, and joins her list when the upload ends; read back: Ravi, another Legal user, opens the Repository and sees "Alpen MSA" with Source Device upload.

#### legal-repository-import.check.r.not-signed-by-all-is-not-added · A file not signed by all its parties is not added
**If** legal-repository-import.c.signed-by-all does not hold (a party's signature is missing, a signature block is empty, the file is an unsigned draft, or it has neither e-signature evidence nor signatures), **then the system shall** not add it, set it Not added with the reason not-signed, shown as "Not signed by all parties", so that it is listed in Upload details under Not signed by all parties when the batch ends
- Status: decided.
- Uses the test [legal-repository-import.c.signed-by-all](../part-6-vault/legal-repository-import/00-about.md) (is signed by all): every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored)
- Example legal-repository-import.check.x.an-empty-signature-block: Given Priya uploads "Vendor MSA.docx"; the company has signed it and the vendor's signature block is empty. When the check reaches Checking signatures. Then the card reads "0 of 1 file added · 1 failed", and Upload details lists "Vendor MSA.docx" under "Not signed by all parties · 1 document failed", with no retry; no document is made, and nothing of the file is kept.
- Example legal-repository-import.check.x.a-scan-with-no-certificate: Given "Birch NDA.pdf" is a scan with no e-signature certificate, and both signature blocks hold a hand signature. When its checks run. Then the signature check finds a signature for each party, and the file goes on.

#### legal-repository-import.check.r.no-one-overrides-a-refusal · No one may add a file the check refused
**The system shall** offer no one, a Legal Admin included, any way to add a file the check refused: no override control and no call that skips a check. A retry is a new attempt checked in full (legal-repository-import.check.r.a-retry-is-checked-in-full).
- Status: decided.
- Uses the test [legal-repository-import.c.signed-by-all](../part-6-vault/legal-repository-import/00-about.md) (is signed by all): every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored)
- Example legal-repository-import.check.x.an-admin-cannot-override: Given Ravi, a Legal Admin, uploaded "Orion SOW.pdf", and it was Not added, "Not signed by all parties". When he looks at the corner card and at the file's place in the list. Then no control offers to add it anyway or to check it again; his only way is to upload a fully signed copy.

#### legal-repository-import.check.r.a-retry-is-checked-in-full · A retried file goes through every check again, the signature check included
**When** a retried file comes in (legal-repository-import.retry), **the system shall** run it through every step from the first, the signature check included, as for any new file, and add it only if it passes.
- Status: decided.
- Uses the test [legal-repository-import.c.signed-by-all](../part-6-vault/legal-repository-import/00-about.md) (is signed by all): every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored)
- Example legal-repository-import.check.x.a-retried-scan-is-checked-again: Given "Scan 0412.pdf" could not be read the first time, and Priya presses Retry. When the retried file comes in. Then it goes through Reading files, Recognising text in scans, Checking signatures, Checking for duplicates, Matching type and counterparty and Extracting fields again; read back: once it passes, the list shows "Scan 0412" as a document.

#### legal-repository-import.check.r.unreadable-is-not-added · A file that cannot be read is not added
**If** legal-repository-import.c.readable does not hold (the file is damaged, cannot be opened, is empty, is password-protected, or its text cannot be read), **then the system shall** not add it and set it Not added with the reason unreadable, so that it is listed in Upload details under Could not be read when the batch ends
- Status: decided.
- Uses the test [legal-repository-import.c.readable](../part-6-vault/legal-repository-import/00-about.md) (is readable): the file can be opened and read
- Example legal-repository-import.check.x.an-empty-file: Given Priya uploads "Lease.pdf", a file of 0 bytes. When the check reaches Reading files. Then the card reads "0 of 1 file added · 1 failed", and Upload details lists "Lease.pdf" under "Could not be read · 1 document failed", with its retry icon.

#### legal-repository-import.check.r.a-pass-starts-the-add · A file that passes every check becomes a document
**When** every check passes, **the system shall** start legal-repository-document.add with the import at once, while the rest of its batch is still being checked, though no list shows the document until the batch ends (legal-repository-import.r.passed-files-are-added-together-at-the-end), then set the import Added, holding the new document's id and no longer holding the file, which is now the document's.
- Status: decided.
- Example legal-repository-import.check.x.alpen-msa-passes: Given Priya uploaded "Alpen MSA.pdf", signed by both parties with a DocuSign certificate. When its checks run. Then the corner card shows each of the six steps in order, then "Processing completed" and "All 1 file added"; the document "Alpen MSA" is made as soon as it passes, and joins her list when the upload ends; read back: Ravi, another Legal user, opens the Repository and sees "Alpen MSA" with Source Device upload.
- Example legal-repository-import.check.x.two-duplicates-finish-together: Given "Alpen MSA" with counterparty Alpen Bank AG and type MSA is already a document; Priya's batch holds two more copies of the same file. When both copies pass their checks within the same second. Then each starts its own add, and the numbering of the two duplicates is legal-repository-document.add's; read back: the list shows three documents, "Alpen MSA", "Alpen MSA (1)" and "Alpen MSA (2)".

#### legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning · A file already past its 7 years is added, then warned of on the progress card
**When** a file passes and the document it becomes has already passed its 7 years, as legal-repository-document.c.past-seven-years tests with the 24 hours left aside, **the system shall** still add it and then, after adding, show on its line of the uploader's progress card "<file name> was added, but it is past the 7-year keep: it will be erased in 24 hours."; the card asks for nothing, and the person does nothing to let it go on.
- Status: removed.
- Uses the test [legal-repository-document.c.past-seven-years](../part-6-vault/legal-repository-document/00-about.md) (is past its 7 years): 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; else the day it expired, the day after its current End date, for any expired document, whenever it is later terminated. Renewal plays no part: a document that renews by itself counts from the day after its End date like any other (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). A status set to Expired by hand is not an end and moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock). It never holds while a status set to Active by hand is stored; once that is dropped, it is read from the fields again (legal-repository-document.r.a-hand-set-active-and-the-seven-years). A document past its End date that was set to Active by hand and is then terminated counts from the day after its End date, not from the termination date (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with no End date that is not terminated is never past its 7 years. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-end-date-change-reworks-the-clock, dec.2026-11-18.seven-years-from-the-end-date-for-every-document)

#### legal-repository-import.check.r.a-clavia-file-skips-the-signature-check · A Clavia-signed file skips the signature check
**While** an import's source is Clavia, **the system shall** skip the signature check, since DocuSign's completion already shows every signer signed, and still run every other step.
- Status: decided.
- Uses the test [legal-repository-import.c.signed-by-all](../part-6-vault/legal-repository-import/00-about.md) (is signed by all): every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored)
- Example legal-repository-import.check.x.a-clavia-nda: Given a Clavia import "Birch NDA" came from a DocuSign envelope every signer completed. When its checks run. Then no Checking signatures step runs for it; the other five run; read back: once Added, the list shows "Birch NDA" with Source Clavia.

#### legal-repository-import.check.r.a-step-that-fails · A step that fails, or an add that fails, is tried once more
**If** a step, or the add it starts, fails, is refused or has not answered within 5 minutes, **then the system shall** try it once more, and if it fails again, or again has not answered within 5 minutes, set the import Not added with the reason unreadable, shown as "Could not be read" and keep nothing of it, with no document left half made; its batch then ends as any batch ends, with the finished card (legal-repository-import.r.the-finished-card), and never with "Upload cancelled. Nothing was added.", which only Cancel shows (legal-repository-import.r.cancel-adds-nothing).
- Status: decided.
- Example legal-repository-import.check.x.the-ocr-times-out: Given "Scan 0412.pdf" is at Recognising text in scans, and the OCR program does not answer, twice. When the second try has had no answer for 5 minutes, about 10 minutes after the step began. Then Upload details lists the file under Could not be read; the card reads Processing completed, and "Upload cancelled. Nothing was added." never shows; no document and no custom field is left behind.

#### legal-repository-import.check.r.what-the-outside-programs-may-keep · The outside programs read a file and keep nothing of it
**When** a step sends the file, or text read from it, to an outside program (OCR, the signature check, the type matcher, the field extractor), **the system shall** send it only to the AI service the company already uses for Legal Brain, and that service shall keep nothing of it once it answers; the type matcher gets the eight fixed types, the same on every install, and the matcher of names gets the stored counterparty names.
- Status: unknown; open: q.legal-repository-import-what-the-ai-keeps.
- Example legal-repository-import.check.x.what-the-matcher-gets: Given "Kestrel DPA.docx" reaches Matching type and counterparty. When the type matcher is called. Then it is given the file's text and the eight types, Mutual NDA to Other, and nothing else; read back: a request to the AI service the next day for that file's text finds nothing kept.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.document** (legal-repository-import → legal-repository-document): **keep**. The document the add has just made is not changed by the check; the import only points at it from then on.
  - Rule [legal-repository-import.check.r.a-pass-starts-the-add](../part-6-vault/legal-repository-import/check.md) · A file that passes every check becomes a document (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-import.check.x.the-ocr-times-out](../part-6-vault/legal-repository-import/check.md). Given "Scan 0412.pdf" is at Recognising text in scans, and the OCR program does not answer, twice. When the second try has had no answer for 5 minutes, about 10 minutes after the step began. Then Upload details lists the file under Could not be read; the card reads Processing completed, and "Upload cancelled. Nothing was added." never shows; no document and no custom field is left behind.
- **copy**: n/a, the check copies nothing; the add moves the file from the import to the document.
- **deleted-link**: n/a, the check links to no record until the add has made the document; whether a file is a duplicate is read by legal-repository-document.add at the moment it writes, so a document deleted while the file was checked is simply not counted.
- **empty-input**: [legal-repository-import.check.x.an-empty-file](../part-6-vault/legal-repository-import/check.md). Given Priya uploads "Lease.pdf", a file of 0 bytes. When the check reaches Reading files. Then the card reads "0 of 1 file added · 1 failed", and Upload details lists "Lease.pdf" under "Could not be read · 1 document failed", with its retry icon.
- **outside**: [legal-repository-import.check.x.what-the-matcher-gets](../part-6-vault/legal-repository-import/check.md). Given "Kestrel DPA.docx" reaches Matching type and counterparty. When the type matcher is called. Then it is given the file's text and the eight types, Mutual NDA to Other, and nothing else; read back: a request to the AI service the next day for that file's text finds nothing kept.
- **outside-value**: [legal-repository-import.check.r.what-the-outside-programs-may-keep](../part-6-vault/legal-repository-import/check.md) · The outside programs read a file and keep nothing of it (unknown; open: q.legal-repository-import-what-the-ai-keeps).
- **part-done**: [legal-repository-import.check.r.a-step-that-fails](../part-6-vault/legal-repository-import/check.md) · A step that fails, or an add that fails, is tried once more (decided).
- **read-cap**: n/a, the duplicate test asks the store for documents with one name, counterparty and type, and the name match compares one name with the stored names on the server; neither returns a list to a screen.
- **same-time**: [legal-repository-import.check.x.two-duplicates-finish-together](../part-6-vault/legal-repository-import/check.md). Given "Alpen MSA" with counterparty Alpen Bank AG and type MSA is already a document; Priya's batch holds two more copies of the same file. When both copies pass their checks within the same second. Then each starts its own add, and the numbering of the two duplicates is legal-repository-document.add's; read back: the list shows three documents, "Alpen MSA", "Alpen MSA (1)" and "Alpen MSA (2)".
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-import.check.r.the-six-steps-in-order](../part-6-vault/legal-repository-import/check.md) · The file moves through six steps, each shown as it starts (decided).
- **who-may**: [legal-repository-import.check.r.no-one-overrides-a-refusal](../part-6-vault/legal-repository-import/check.md) · No one may add a file the check refused (decided).

## 8. Where the screen says something else

- screen.repository-upload-details.reason shows: Not signed by all parties, a reason heading in Upload details. What really happens: the file failed the signature check, is not added, and nothing of it is kept (rule [legal-repository-import.check.r.not-signed-by-all-is-not-added](../part-6-vault/legal-repository-import/check.md)).
- screen.repository-upload-details.reason shows: Could not be read, a reason heading in Upload details. What really happens: the file failed the readable check, or a step failed twice, and nothing of it is kept (rule [legal-repository-import.check.r.unreadable-is-not-added](../part-6-vault/legal-repository-import/check.md)).
- screen.repository-upload-progress shows: Reading files, Recognising text in scans, Checking signatures, Checking for duplicates, Matching type and counterparty, Extracting fields. What really happens: not built yet, so nothing shows today; once built, the step now running; a Clavia file skips Checking signatures if q.legal-repository-import-clavia-skips-the-checks is answered so (rule [legal-repository-import.check.r.the-six-steps-in-order](../part-6-vault/legal-repository-import/check.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-import-device-signature-evidence](../part-6-vault/legal-repository-import/check.md) (one-way door, answered): A file uploaded from a computer often has no e-signature evidence. How does it pass the signature check? If no answer: wait.
- [q.legal-repository-import-false-not-signed-override](../part-6-vault/legal-repository-import/check.md) (one-way door, answered): The signature check may wrongly call a signed file not signed. Who may override it and add the file anyway? If no answer: wait.
- [q.legal-repository-import-how-long-a-step-may-run](../part-6-vault/legal-repository-import/check.md) (one-way door, answered): A step that never answers is tried once more, then Not added as Could not be read (q.legal-repository-import-a-step-fails, answered on Atlas LB-1019). How long may a file sit at one step with no answer before that happens? If no answer: wait.
- [q.legal-repository-import-what-the-ai-keeps](../part-6-vault/legal-repository-import/check.md) (one-way door, open): The checks send each signed file, or its text, to OCR and to AI programs that read text and images. A signed contract holds signers' names and the company's terms. Which service reads it, and may that service keep anything? If no answer: wait.
- [q.legal-repository-import-a-step-fails](../part-6-vault/legal-repository-import/check.md) (two-way door, answered): A step of the checks (or the add that follows them) fails, is refused or never answers. What happens to the file? If no answer: the system tries once more, then sets it Not added with Could not be read, and keeps nothing.
- [q.legal-repository-import-clavia-skips-the-checks](../part-6-vault/legal-repository-import/check.md) (two-way door, answered): A document signed in Clavia through DocuSign arrives once every signer has signed. Does it still run the signature check? The request names only uploads, SharePoint and Google Drive for the checks. If no answer: it skips the signature check, since DocuSign's completion is the proof, and runs every other step.
- [q.legal-repository-import-not-in-english](../part-6-vault/legal-repository-import/check.md) (two-way door, answered): The book does not say how a signed document that is not in English is read: whether its type is still matched, what language its custom field labels are in, and how its dates are read. If no answer: read the same way; custom field labels in English, values copied as the document writes them.
- [q.legal-repository-import-witness-and-optional-blocks](../part-6-vault/legal-repository-import/check.md) (two-way door, answered): Every party that must sign has signed, but the file also has an empty witness line, initials box or optional signer's block. Is it added? If no answer: added: only the parties that must sign count; witness, initials and optional blocks are ignored.

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

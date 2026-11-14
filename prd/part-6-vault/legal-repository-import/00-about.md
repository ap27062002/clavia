---
id: legal-repository-import
kind: thing
title: Repository import
part: part-6-vault
features: [feat.repository-add, feat.repository-list]
stored_as: legal_repository_import
parent: none
held_by: []
runs: yes
status: draft
old_ids: [legal-repository-import.x.a-retried-file-passes -> legal-repository-import.x.retry-closes-the-card, legal-repository-import.r.an-added-row-keeps-its-place-until-the-list-reads-again -> legal-repository-import.r.an-added-row-follows-the-filter-at-once, legal-repository-import.x.added-under-an-expired-filter -> legal-repository-import.x.added-under-an-expired-filter-leaves]
---

# Repository import

## 1. What it is
One incoming file on its way into the Repository: a file uploaded from a computer, a file picked
in SharePoint or Google Drive, or a document whose DocuSign envelope every signer completed. It is
not yet a document. It shows as an "In process" row at the top of its uploader's list and as a
line in the upload progress, while the checks run: signed by all, readable, an accepted type. A
file that passes becomes a Repository document, and the import keeps that document's id. A file
that fails is not added, and nothing of it is kept.

Nothing of this record is built yet. The table name `legal_repository_import` is planned, and
whether an incoming file is its own record or a document in an In process state is
q.legal-repository-import-is-its-own-record. The imports of one pick share a batch key; a batch is
not a record (a person cannot act on it by itself).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.f.file-name | file name | `fileName` | text | yes | no | n/a: words, not an id | the incoming file's own name, with its extension; the In process row and the progress line show it | pm:request-2026-11-12-repository.md "was not added: it is not signed by all parties." |
| legal-repository-import.f.source | source | `source` | choice: device-upload (none), sharepoint (none), google-drive (none), clavia | yes | no | n/a: a choice, not an id | how the file is arriving; the same closed list as legal-repository-document.f.source (kinds-legal-repository-source.md), copied onto the document when it is added. Clavia fills legal-repository-import.f.envelope-id | pm:request-2026-11-12-repository.md "Source is set to SharePoint or Google Drive." |
| legal-repository-import.f.batch | batch | `batch` | text | no | no | n/a: a key the imports of one pick share, no record stands behind it | groups the files chosen or picked together, for "Uploading N files" and its result. Blank for a Clavia import, which arrives alone | pm:request-2026-11-12-repository.md "Uploading N files" |
| legal-repository-import.f.state | state | `state` | choice: in-process, added, not-added | yes | no | n/a: a choice, not an id | where the file stands. In process holds the file in legal-repository-import.f.file; Added holds the document's id in legal-repository-import.f.document; Not added holds why in legal-repository-import.f.reason | pm:request-2026-11-12-repository.md "An overall progress bar, then a line per file with its state" |
| legal-repository-import.f.step | step | `step` | choice: reading, recognising-text, checking-signatures, checking-duplicates, matching, extracting | no | no | n/a: a choice, not an id | the check step now running, shown in the progress as "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty", "Extracting fields". Blank once the file is Added or Not added | pm:request-2026-11-12-repository.md "The steps it moves through:" |
| legal-repository-import.f.reason | reason | `reason` | choice: not-signed, unreadable | when legal-repository-import.f.state = not-added | no | n/a: a choice, not an id | why the file was not added: "Not signed by all parties" or "Could not be read". A duplicate is never a reason: it is added under a numbered name | pm:request-2026-11-12-repository.md "A file that fails is" |
| legal-repository-import.f.file | file | `file` | text | when legal-repository-import.f.state = in-process | yes | n/a: a handle into the file store, which is no record of this book | the incoming file while it is checked. Once Added, the stored file is the document's (legal-repository-document.f.file) and the import holds none; once Not added, it is erased. Marked personal for the same reason as the document's file: a signed document carries signers' names and signatures | pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it." |
| legal-repository-import.f.document | document | `repositoryDocumentId` | id | when legal-repository-import.f.state = added | no | legal-repository-import.l.document | the Repository document this import became | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| legal-repository-import.f.envelope-id | DocuSign envelope | `envelopeId` | id | when legal-repository-import.f.source = clavia | no | legal-repository-import.l.envelope | the completed DocuSign envelope a Clavia import comes from. An envelope with several documents gives one import each; with legal-repository-import.f.envelope-document it is the key that lets a repeated DocuSign Connect event, or the status fetch run every 20 minutes behind it, find them and add nothing twice (how, the developers decide: legal-repository-import.r.signed-documents-are-fetched-like-intake) | pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made." |
| legal-repository-import.f.envelope-document | DocuSign document | `envelopeDocumentId` | text | when legal-repository-import.f.source = clavia | no | n/a: DocuSign's own handle for one document inside the envelope, which is no record of this book | which document of the envelope this import brings in; copied onto the Repository document | pm:request-2026-11-12-repository.md "One per document, unlinked" |
| legal-repository-import.f.started-by | started by | `startedBy` | id | no | yes | legal-repository-import.l.started-by | the platform user who uploaded or picked the file; only they see its In process row (legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top). It has no other use, so it is cleared the moment the import turns Added or Not added. Blank for a Clavia import, which DocuSign's completion starts, learned as Intake learns it | pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top" |
| legal-repository-import.f.created-on | created on | `createdOn` | date | yes | no | n/a: a timestamp, not an id | when the file came in; In process rows sit newest first | pm:request-2026-11-12-repository.md "Its row sits at the top of the list." |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-repository-import.s.in-process | In process | the file is in and its checks are running; it cannot be opened yet | `state = in-process` | legal-repository-import.add-from-device; legal-repository-import.add-from-connection; legal-repository-import.add-signed-in-clavia; legal-repository-import.retry, as a new import for a file Not added as unreadable | legal-repository-import.check | no | pm:request-2026-11-12-repository.md "marker; the other cells stay blank." |
| legal-repository-import.s.added | Added | the file passed every check and is now a Repository document | `state = added` | legal-repository-import.check, from In process, once legal-repository-document.add has written the document | legal-repository-document.delete; legal-repository-document.erase-after-retention (the import goes with its document) | yes | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| legal-repository-import.s.not-added | Not added | the file failed a check: not signed by all parties, or unreadable | `state = not-added`, only until the refusal reaches the uploader's progress (dec.2026-11-12.a-file-not-added-keeps-nothing) | legal-repository-import.check, from In process | n/a: final; the import and its file are erased (legal-repository-import.r.a-file-not-added-keeps-nothing). A Retry never brings it back: it starts a new import (legal-repository-import.retry) | yes | pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" |

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-repository-import.s.mid-check | Part way through the checks | `state = in-process`, with `step` the step now running | legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.add-signed-in-clavia or legal-repository-import.retry brings the file in | legal-repository-import.check finishes: Added or Not added | pm:request-2026-11-12-repository.md "The steps it moves through:" |

The file waits here, not a person; its uploader watches it in the progress card. An action that
changes documents while a file is here (a delete that a duplicate check counted, a counterparty name
typed while the matcher runs) answers it in its own part-way table.

## 5. Part-way things that reach it
None: no other thing's link reaches an import part way through. Only an Added import stores a
document id, and an import part way through stores none.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-import.l.document | legal-repository-document | `repositoryDocumentId` | one | nothing | id only | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: a document has no archive | n/a: documents are never merged | n/a: an import is never copied | pm:request-2026-11-12-repository.md "It is removed from the repository for everyone." |
| legal-repository-import.l.envelope | unknown | `envelopeId` | one | nothing | id only | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | n/a: an import is never copied | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." |
| legal-repository-import.l.started-by | n/a: a platform user of the tenant, which is not a record of this app and has no page | `startedBy` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: an import is never copied | pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top" |

The retention erase takes an Added import with its document, with the same answer word (cascade)
on its own ripple row. Whether a Clavia document's envelope id is still remembered after its
document is deleted, so a retried event adds nothing, is q.legal-repository-import-clavia-after-delete,
on the add-signed-in-clavia page.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add signed files from SharePoint or Google Drive through the company connection](../../answers/legal-repository-import-add-from-connection.md), [Upload signed files from the computer into the Repository](../../answers/legal-repository-import-add-from-device.md), [A document every signer signed in DocuSign lands in the Repository, exactly once](../../answers/legal-repository-import-add-signed-in-clavia.md), [Check an incoming file, and add it only if it is signed by all and readable](../../answers/legal-repository-import-check.md), [Retry a file that could not be read, from the progress card](../../answers/legal-repository-import-retry.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-repository-import.l.document | cascade | A delete takes the document's custom fields, its import and its stored file with it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-repository-import.l.document | cascade | A delete takes the document's custom fields, its import and its stored file with it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-erase-after-retention.md) |
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-repository-import.l.document | cascade | the import the document came from is deleted with it, for good | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-repository-import.l.document | cascade | the import the erased document came from is erased with it | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | [open](../../answers/legal-repository-document-erase-after-retention.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Google Drive kind on Repository document sources (`kind.legal-repository-source.google-drive`) | legal-repository-import.add-from-connection | [open](../../answers/legal-repository-import-add-from-connection.md) |
| the SharePoint kind on Repository document sources (`kind.legal-repository-source.sharepoint`) | legal-repository-import.add-from-connection | [open](../../answers/legal-repository-import-add-from-connection.md) |
| the Device upload kind on Repository document sources (`kind.legal-repository-source.device-upload`) | legal-repository-import.add-from-device | [open](../../answers/legal-repository-import-add-from-device.md) |
| the Clavia kind on Repository document sources (`kind.legal-repository-source.clavia`) | legal-repository-import.add-signed-in-clavia | [open](../../answers/legal-repository-import-add-signed-in-clavia.md) |
| DocuSign Connect, and the status fetch every 20 minutes (outside) (`actor.docusign-connect`) | legal-repository-import.add-signed-in-clavia | [open](../../answers/legal-repository-import-add-signed-in-clavia.md) |
| Field extractor (agent) (`actor.field-extractor`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| Text recognition (program) (`actor.ocr`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| Signature check (program) (`actor.signature-check`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| Type matcher (agent) (`actor.type-matcher`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| the action Upload signed files from the computer into the Repository (`legal-repository-import.add-from-device`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| the action Add signed files from SharePoint or Google Drive through the company connection (`legal-repository-import.add-from-connection`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| the action A document every signer signed in DocuSign lands in the Repository, exactly once (`legal-repository-import.add-signed-in-clavia`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |
| the action Retry a file that could not be read, from the progress card (`legal-repository-import.retry`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-repository-import.c.accepted-type | is an accepted type | the file is a single PDF, DOC or DOCX file. A folder is never a file to add: its files are each tested. Image scans (JPG, PNG, TIFF) are not accepted in this version | pm:request-2026-11-12-repository.md "Accepted file types: PDF, DOC and DOCX." · pm:request-2026-11-12-repository.md "Folders themselves, unsigned files and other file types are not." |
| legal-repository-import.c.signed-by-all | is signed by all | every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored) | pm:request-2026-11-12-repository.md "using whatever works best: e-signature evidence" · pm:request-2026-11-12-repository.md "It wont pass and wont get uploaded, without e-signatures or signatures we wont allow the to sit in Repository, and so no override option appears" · pm:request-2026-11-13-repository-lb-771-and-lb-773.md "A" |
| legal-repository-import.c.readable | is readable | the file can be opened and read | pm:request-2026-11-12-repository.md "A file that cannot be opened or read is not added." |

## 9. Always-true rules

#### legal-repository-import.r.every-incoming-file-is-checked · Every incoming file is checked, and only one that passes becomes a document
**The system shall** run every file from an upload, SharePoint or Google Drive through the checks (legal-repository-import.c.signed-by-all, legal-repository-import.c.readable, legal-repository-import.c.accepted-type, and the duplicate naming), and shall make a Repository document only from a file that passes.

```rule
id: legal-repository-import.r.every-incoming-file-is-checked
ears: ubiquitous
uses: [legal-repository-import.c.signed-by-all, legal-repository-import.c.readable, legal-repository-import.c.accepted-type]
cases: [bad-input]
states: [legal-repository-import.s.in-process, legal-repository-import.s.added, legal-repository-import.s.not-added]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.three-files-one-unsigned]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added."
  - pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added."
```

```example
id: legal-repository-import.x.three-files-one-unsigned
rules: [legal-repository-import.r.every-incoming-file-is-checked]
case: bad-input
states: [legal-repository-import.s.added, legal-repository-import.s.not-added]
given:
  - Priya uploads three files; one has an empty counterparty signature block
when: the checks finish
then:
  - two files are Added and are documents in the list
  - the third is Not added, "Not signed by all parties", and no document is made from it
proof: none
```

#### legal-repository-import.r.only-single-pdf-doc-or-docx-files · Only single PDF, DOC or DOCX files come in
**The system shall** accept only single PDF, DOC or DOCX files: the computer's file chooser offers no other type, and from a SharePoint or Google Drive folder only its accepted files are considered, never the folder itself or another type.

```rule
id: legal-repository-import.r.only-single-pdf-doc-or-docx-files
ears: ubiquitous
uses: [legal-repository-import.c.accepted-type]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.a-folder-with-a-spreadsheet]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Accepted file types: PDF, DOC and DOCX."
  - pm:request-2026-11-12-repository.md "Other types cannot be picked."
  - pm:request-2026-11-12-repository.md "Folders themselves, unsigned files and other file types are not."
  - pm:request-2026-11-12-repository.md "Image scans (JPG, PNG, TIFF) are not accepted in this version."
```

What a folder's skipped files show in progress is q.legal-repository-import-connection-folder-failures,
on the add-from-connection page.

```example
id: legal-repository-import.x.a-folder-with-a-spreadsheet
rules: [legal-repository-import.r.only-single-pdf-doc-or-docx-files]
case: bad-input
states: []
given:
  - a SharePoint folder holds "Lease.pdf", "Rates.xlsx" and a sub-folder
when: a Legal user picks the folder and confirms
then:
  - "Lease.pdf" is brought in and checked
  - no import is made for "Rates.xlsx" or for the sub-folder
proof: none
```

#### legal-repository-import.r.no-limit-on-files-or-size · An upload has no limit on files or size
**The system shall** accept any number of files, of any total size, in one upload or pick.

```rule
id: legal-repository-import.r.no-limit-on-files-or-size
ears: ubiquitous
uses: []
cases: [too-many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.four-hundred-files]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "There is no limit on the number of files or the total size."
```

The load and cost this puts on the checks are the feature page's question
(q.feat-repository-add-load-and-cost).

```example
id: legal-repository-import.x.four-hundred-files
rules: [legal-repository-import.r.no-limit-on-files-or-size]
case: too-many
states: [legal-repository-import.s.in-process]
given:
  - a Legal Admin selects 400 signed PDFs, 2 GB in all, from their computer
when: they confirm the chooser
then:
  - all 400 come in, each with its own In process row and progress line
proof: none
```

#### legal-repository-import.r.drive-files-are-copied-in-once · A file from SharePoint or Google Drive is copied in once
**The system shall** copy each file picked in SharePoint or Google Drive into the Repository and store it, never only link to it or index it, and shall not carry later changes from the source.

```rule
id: legal-repository-import.r.drive-files-are-copied-in-once
ears: ubiquitous
uses: [legal-repository-import.f.file]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.the-sharepoint-copy-changes-later]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it."
  - pm:request-2026-11-12-repository.md "Later changes in SharePoint or Google Drive do not reach the Repository."
```

Ongoing sync is planned for later (feat.repository-add.scope.ongoing-sync).

```example
id: legal-repository-import.x.the-sharepoint-copy-changes-later
rules: [legal-repository-import.r.drive-files-are-copied-in-once]
case: outside
states: []
given:
  - "Kestrel MSA.pdf" was added from SharePoint on 1 Nov 2026
when: someone replaces the file in SharePoint on 5 Nov 2026
then:
  - the Repository's copy is still the 1 Nov file
proof: none
```

#### legal-repository-import.r.files-come-through-the-one-company-connection · SharePoint and Google Drive are reached through one company connection
**The system shall** reach SharePoint and Google Drive only through the one company connection the platform team sets up; no person connects a source in the app; the Upload menu offers only the sources that are connected, and Upload Files alone when none is; and every Legal user picks files through the company account, in Microsoft's or Google's own picker.

```rule
id: legal-repository-import.r.files-come-through-the-one-company-connection
ears: ubiquitous
uses: []
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-11-12.one-company-connection
questions: []
examples: [legal-repository-import.x.google-drive-not-connected]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One company connection"
  - pm:request-2026-11-12-repository.md "This would be handled by us from the platform"
  - pm:request-2026-11-12-repository.md "then one item per connected source:"
```

dec.2026-11-12.one-company-connection records it. So every Legal user can pick any file the company account can open; what that account reaches is
the platform team's choice. The request's own connect dialog is gone.

```example
id: legal-repository-import.x.google-drive-not-connected
rules: [legal-repository-import.r.files-come-through-the-one-company-connection]
case: outside
states: []
given:
  - the platform team has connected the company's SharePoint and not its Google Drive
when: a Legal user opens Upload
then:
  - the menu offers Upload Files and, under Add from, SharePoint only
  - nothing asks the person to connect anything
proof: none
```

#### legal-repository-import.r.one-import-per-signed-document · A completed envelope gives one import per document, with no link to its request
**When** Clavia learns that every signer of an Intake request's DocuSign envelope has signed (legal-repository-import.r.signed-documents-are-fetched-like-intake), **the system shall** make one import for each document in the envelope, holding DocuSign's signed copy of that document without the certificate of completion, named as the request's document, with Source Clavia, and keeping no link to the request.

```rule
id: legal-repository-import.r.one-import-per-signed-document
ears: event
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document]
cases: [outside]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-12.one-repository-document-per-signed-document
questions: []
examples: [legal-repository-import.x.an-envelope-with-two-documents]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One per document, unlinked"
  - pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only"
  - pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name"
  - pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made."
```

dec.2026-11-12.one-repository-document-per-signed-document records it. Hitansh Chandra confirmed the
file on a card on 2026-11-13: pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only".
The certificate stays beside the request's own signed copy (legal-request.r.the-certificate-stays-beside-the-signed-copy).

```example
id: legal-repository-import.x.an-envelope-with-two-documents
rules: [legal-repository-import.r.one-import-per-signed-document]
case: outside
states: [legal-repository-import.s.in-process]
given:
  - an Intake request sent "Mutual NDA" and "DPA" for signature in one envelope
when: the last signer signs, and Clavia learns the envelope is completed
then:
  - two imports come in, "Mutual NDA" and "DPA", each Source Clavia
  - neither import, nor the documents they become, names the request
proof: none
```

#### legal-repository-import.r.signed-documents-are-fetched-like-intake · The Repository learns a document is signed the way Intake does
**The system shall** learn that an Intake request's envelope is completed the same way Intake learns it today: mainly from DocuSign Connect events, with a status fetch from DocuSign every 20 minutes as the backstop for an event that was missed; a completed envelope's documents then come in as Clavia imports (legal-repository-import.add-signed-in-clavia) and skip the signature check.

```rule
id: legal-repository-import.r.signed-documents-are-fetched-like-intake
ears: ubiquitous
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document]
cases: [outside, same-time]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-13.signed-documents-are-fetched-like-intake
questions: []
examples: [legal-repository-import.x.the-fetch-finds-it-signed]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "I leave this for the devs to solve. In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature and if it says signed then we update in the intake, here in repository we need to do the same, but ensure that on mutliple fetching we dont upload duplicated and also solve this delete use case where once deleted we should not again fetch it again"
  - pm:request-2026-11-12-repository.md "No need as we are fetching the status and then uploading"
  - be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_1.json "Legal Intake | DocuSign Event | everyone signed"
  - be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)"
```

The person described Intake as fetching continuously; the deployed code learns mainly from DocuSign
Connect events (`Legal Intake | DocuSign Event | everyone signed`), and its fetch, `Legal Intake |
DocuSign Sync`, runs every 20 minutes as a backstop. Its
inventory action (`legal-activity.legal-intake-docusign-sync`) has no page in this book. The
Repository follows the same two ways. Three things the person handed to the developers sit on the
add-signed-in-clavia page: an event or fetch that repeats never adds a document twice, a document deleted from the Repository is never fetched again, and an envelope
whose Intake request or document was deleted is not fetched.

```example
id: legal-repository-import.x.the-fetch-finds-it-signed
rules: [legal-repository-import.r.signed-documents-are-fetched-like-intake]
case: outside
states: [legal-repository-import.s.in-process]
given:
  - the Kestrel MSA went out for signature from an Intake request, and its last signer signs at 10:02
when: DocuSign's Connect event for the completed envelope arrives; or, if that event is missed, the next status fetch, run every 20 minutes, runs
then:
  - the envelope is seen as completed, and the MSA comes in as a Clavia import with no signature check
  - the event and a later fetch of the same envelope bring it in once
  - read back: once Added, every Legal user sees the Kestrel MSA, Source Clavia
proof: none
```

#### legal-repository-import.r.a-file-not-added-keeps-nothing · Nothing is kept of a file not added
**When** a file fails a check, **the system shall** keep nothing of it on the server, neither the file nor a log row; only the uploader's progress card says the file was not added and why, and only while it shows. A Retry of a file Not added as unreadable is a new import, never the old one kept (legal-repository-import.r.where-a-not-added-line-is-held says what the browser holds meanwhile).

```rule
id: legal-repository-import.r.a-file-not-added-keeps-nothing
ears: event
uses: [legal-repository-import.f.file, legal-repository-import.f.reason]
cases: [bad-input]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-12.a-file-not-added-keeps-nothing
questions: []
examples: [legal-repository-import.x.an-unreadable-file-leaves-no-trace]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc"
```

dec.2026-11-12.a-file-not-added-keeps-nothing records it as a privacy door the person decided.

```example
id: legal-repository-import.x.an-unreadable-file-leaves-no-trace
rules: [legal-repository-import.r.a-file-not-added-keeps-nothing]
case: bad-input
states: [legal-repository-import.s.not-added]
given:
  - Priya uploads "Scan 0412.pdf", which cannot be opened
when: the check refuses it and she closes the progress card
then:
  - no row, file or log line of "Scan 0412.pdf" is left anywhere
  - read back: the list has no row for it, In process or otherwise
proof: none
```

#### legal-repository-import.r.where-a-not-added-line-is-held · A not-added line lives only in the uploader's browser
**When** the check refuses a file, **the system shall** erase the import and its file on the server at once and hand the file name and reason to the uploader's progress card; for a file Not added as unreadable, the uploader's browser also keeps the file itself (a device upload) or its place in SharePoint or Google Drive (a picked file), so Retry can send or copy it again. The browser holds all of it in the page's memory only, never in its own storage, and only until the card is closed or the page is left, and a retryable file only until its retry has been sent; the server holds none of it.

```rule
id: legal-repository-import.r.where-a-not-added-line-is-held
ears: event
uses: [legal-repository-import.f.file-name, legal-repository-import.f.reason]
cases: [bad-input]
states: [legal-repository-import.s.not-added]
status: unknown
decision: none
questions: [q.legal-repository-import-where-a-not-added-line-is-held]
examples: [legal-repository-import.x.a-refused-line-after-reload]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc"
  - pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"
  - pm:request-2026-11-13-repository-failed-files.md "do you want to retry or skip and import the res"
```

```example
id: legal-repository-import.x.a-refused-line-after-reload
rules: [legal-repository-import.r.where-a-not-added-line-is-held]
case: bad-input
states: [legal-repository-import.s.not-added]
given:
  - Priya's progress card shows "Draft NDA.docx — Not added, Not signed by all parties"
when: she reloads the page
then:
  - the line is gone, and nothing on the server can bring it back
proof: none
```

#### legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top · Only the uploader sees In process rows, always at the top
**While** a file is In process, **the system shall** show its row only to the person who uploaded or picked it, always at the top of their list whatever filter, search or grouping is on, with "In process" after its name and its other cells blank; the row shall not open, a download from it shall be refused with a message, and it shall be left out of the filter counts and of a group's ZIP.

```rule
id: legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top
ears: state
uses: [legal-repository-import.f.started-by]
cases: [who-may, filter-cleared]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.a-colleague-does-not-see-it, legal-repository-import.x.it-stays-on-top-under-a-filter]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
  - pm:request-2026-11-12-repository.md "marker; the other cells stay blank."
  - pm:request-2026-11-12-repository.md "Details open when the import finishes."
  - pm:request-2026-11-12-repository.md "It is left out of the filter counts and of a group's ZIP download."
```

```example
id: legal-repository-import.x.a-colleague-does-not-see-it
rules: [legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top]
case: who-may
states: [legal-repository-import.s.in-process]
given:
  - Priya has just uploaded "Alpen Bank AG MSA.pdf", still In process
when: Ravi, another Legal user, opens the Repository list
then:
  - Ravi sees no row for it
  - once it is Added, both of them see the document
proof: none
```

```example
id: legal-repository-import.x.it-stays-on-top-under-a-filter
rules: [legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top]
case: filter
states: [legal-repository-import.s.in-process]
given:
  - Priya's list is grouped by Type and filtered to Status Expired
when: she uploads "Birch Labs DPA.docx"
then:
  - its In process row sits at the top, above the first group
  - the Status chip's counts do not change until it is Added
proof: none
```

#### legal-repository-import.r.a-retried-file-shows-in-process-in-the-list · A retried file shows as In process in its uploader's list while it is checked again
**While** a retried file is checked again after the card has closed, **the system shall** show it to its uploader as an In process row at the top of the list, as any upload does (legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top), and to no one else.

```rule
id: legal-repository-import.r.a-retried-file-shows-in-process-in-the-list
ears: state
uses: [legal-repository-import.f.started-by]
cases: [who-may]
states: [legal-repository-import.s.in-process]
level: edge
status: unknown
decision: none
questions: [q.legal-repository-import-a-retried-file-in-the-list]
examples: [legal-repository-import.x.the-scan-is-checked-again]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
```

```example
id: legal-repository-import.x.the-scan-is-checked-again
rules: [legal-repository-import.r.a-retried-file-shows-in-process-in-the-list]
case: who-may
states: [legal-repository-import.s.in-process]
given:
  - Priya presses Retry on the Could not be read group, and the card closes
when: "Scan 0412.pdf" is checked again
then:
  - her list shows it at the top as In process until the check ends
  - Ravi, another Legal user, sees no row for it
proof: none
```

#### legal-repository-import.r.an-added-row-follows-the-filter-at-once · A row that turns Added leaves at once if it no longer matches the filter
**When** an uploader's In process row turns Added while a filter, search or grouping is on that the new document does not match, **the system shall** take the row out of the uploader's list at once; a row the new document does match stays, as an added document, in its place in the sort.

```rule
id: legal-repository-import.r.an-added-row-follows-the-filter-at-once
ears: event
uses: [legal-repository-import.f.started-by]
cases: [changed-while-open, filter-cleared]
states: [legal-repository-import.s.in-process, legal-repository-import.s.added]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.added-under-an-expired-filter-leaves]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A file the person uploaded is added but no longer matches the filter their list shows. What happens to its row?"
  - pm:request-2026-11-12-repository.md "Disappears at once"
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
```

This is not the recommended option of
q.legal-repository-import-a-row-turns-added-under-a-filter.

```example
id: legal-repository-import.x.added-under-an-expired-filter-leaves
rules: [legal-repository-import.r.an-added-row-follows-the-filter-at-once]
case: filter
states: [legal-repository-import.s.added]
given:
  - Priya's list is filtered to Status Expired, and her upload "Birch Labs DPA.docx" is In process at the top
when: it turns Added, and the DPA reads Active
then:
  - its row leaves her list at once
  - read back: clearing the Status filter shows the DPA as an Active document
proof: none
```

#### legal-repository-import.r.a-clavia-import-shows-no-in-process-row · A Clavia import shows no In process row
**While** a Clavia import is In process, **the system shall** show it to no one, since no person uploaded it; its document appears once it is Added.

```rule
id: legal-repository-import.r.a-clavia-import-shows-no-in-process-row
ears: state
uses: [legal-repository-import.f.started-by]
cases: [who-may]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.x.an-envelope-completes]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
  - pm:request-2026-11-12-repository.md "A DocuSign document arrives by itself: who sees its In process row?"
  - pm:request-2026-11-12-repository.md "No one"
```

```example
id: legal-repository-import.x.an-envelope-completes
rules: [legal-repository-import.r.a-clavia-import-shows-no-in-process-row]
case: who-may
states: [legal-repository-import.s.in-process]
given:
  - the last signer of an Intake request's envelope signs in DocuSign
when: Clavia learns the envelope is completed and the checks run
then:
  - no Legal user sees an In process row for it
  - when it is Added, every Legal user sees the document, Source Clavia
proof: none
```

#### legal-repository-import.r.progress-is-one-card-per-batch · Upload progress is one card per batch, a line per file, and a summary of the failed files by reason at the end
**When** files are chosen or picked, **the system shall** show one working card for the batch, titled "Uploading N files", with an overall progress bar, the six steps, and a line per file moving from In process to Added, or to Not added with its reason (files that pass do not wait: see legal-repository-import.retry.r.passed-files-do-not-wait). Only once every file of the batch has been checked shall it show the result ("12 added · 2 not added"), the message that the documents are ready, and, on the card itself and not in a dialog, a summary of the files not added, grouped by reason, each group with a dropdown of its files (legal-repository-import.r.the-failed-files-summary-words); Retry sits on the group, not on a file, and only the Could not be read group has it: it retries every file in the group not yet retried, each file once only (see legal-repository-import.retry.r.a-retry-that-fails-again, and legal-repository-import.retry.r.no-retry-for-a-file-not-signed for the Not signed by all parties group); at the bottom right, Retry all shows whenever any file can still be retried, and Skip drops the failed files and closes the card, the added files staying added and nothing kept. Close while files are still being checked hides the card and the imports go on, and the card with its summary comes back when the batch finishes, so no failure is missed. Close on a finished card drops the failed files, as Skip does, with no way back to retry them. Pressing a group's Retry or Retry all closes the card for good: the retried files are checked again in the background, the files not retried are dropped as with Skip, and the card never opens again for that batch; one short message then reports the retried files' result (legal-repository-import.retry), and a file that fails again is dropped.
```rule
id: legal-repository-import.r.progress-is-one-card-per-batch
ears: event
uses: [legal-repository-import.f.batch, legal-repository-import.f.step, legal-repository-import.f.reason]
cases: [loads-in-pieces]
states: [legal-repository-import.s.in-process, legal-repository-import.s.added, legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
remembers: the card holds which files of the batch failed, their reasons and any retryable file in the page's memory, never on the server, until the card is closed after the batch is done (by Close, Skip, Retry or Retry all) or the page is left
examples: [legal-repository-import.x.closed-while-running, legal-repository-import.x.two-files-fail-one-can-retry, legal-repository-import.x.retry-closes-the-card]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One working card for the batch with six steps and a line per file; Close hides it, imports go on; In process rows stay"
  - pm:request-2026-11-12-repository.md "An overall progress bar, then a line per file with its state"
  - pm:request-2026-11-12-repository.md "The steps it moves through:"
  - pm:request-2026-11-12-repository.md "When everything is done the progress shows the result"
  - pm:request-2026-11-12-repository.md "12 added · 2 not added"
  - pm:request-2026-11-12-repository.md "Upload finished. Documents are ready in the repository."
  - pm:request-2026-11-13-repository-failed-files.md "whichever files fail we should also add a summary saying, these files cannot be upload due to xyz reasons"
  - pm:request-2026-11-13-repository-failed-files.md "do you want to retry or skip and import the res"
  - pm:request-2026-11-13-repository-failed-files.md "Added as they pass"
  - pm:request-2026-11-13-repository-failed-files.md "On the progress card"
  - pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"
  - pm:request-2026-11-13-repository-failed-files.md "Once a batch has finished and its summary shows the failed files, what does closing the card do?"
  - pm:request-2026-11-13-repository-failed-files.md "Drops the failed files"
  - pm:request-2026-11-13-repository-failed-files.md "Someone closes the card while files are still being checked, and one of them fails afterwards. What happens?"
  - pm:request-2026-11-13-repository-failed-files.md "The card should appear only after all the files are processed and evaluated"
  - pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip"
  - pm:request-2026-11-13-repository-failed-files.md "With failures grouped by reason, should the 'Not signed by all parties' group have a Retry?"
  - pm:request-2026-11-13-repository-failed-files.md "No Retry"
  - pm:request-2026-11-13-repository-failed-files.md "What does 'Skip' (bottom right) do?"
  - pm:request-2026-11-13-repository-failed-files.md "Drop failed files, close card"
  - pm:request-2026-11-13-repository-failed-files.md "When should Retry all show?"
  - pm:request-2026-11-13-repository-failed-files.md "Always, if anything can retry"
  - pm:request-2026-11-13-repository-failed-files.md "After retry it should not again open the cars, just tell these many files failed on retry again"
  - pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
  - pm:request-2026-11-13-repository-failed-files.md "What does the message after a retry say?"
  - pm:request-2026-11-13-repository-failed-files.md "1st option but on success tell x files uploaded successfully in the message"
```

The card is drawn where Intake draws its working card (see
legal-request.r.every-wait-shows-the-working-card); Intake has no card for many files at once.

dec.2026-11-13.failed-files-summary-and-retry records the summary and Retry. The person's "skip and import the rest" is Close on a finished
card: files that pass are already added, so nothing is left to import. A file not signed by all
parties still has no override and no retry (dec.2026-11-12.only-signed-files-enter-with-no-override).
The summary's exact words are legal-repository-import.r.the-failed-files-summary-words.

```example
id: legal-repository-import.x.closed-while-running
rules: [legal-repository-import.r.progress-is-one-card-per-batch]
case: loads-in-pieces
states: [legal-repository-import.s.in-process]
given:
  - Priya uploads 14 files and the card reads "Uploading 14 files", at Checking signatures
when: she closes the card
then:
  - the card goes and the 14 In process rows stay at the top
  - the files go on being checked, and Added ones appear as documents
  - read back: when the last file is checked, the card comes back with the result and, if any file failed, its summary
proof: none
```

```example
id: legal-repository-import.x.two-files-fail-one-can-retry
rules: [legal-repository-import.r.progress-is-one-card-per-batch]
case: bad-input
states: [legal-repository-import.s.added, legal-repository-import.s.not-added]
given:
  - Priya uploads 5 files; "Draft NDA.docx" is not signed by all parties and "Scan 0412.pdf" cannot be read
when: the batch is done
then:
  - the card, not a dialog, shows two groups: Could not be read, with Retry, and Not signed by all parties, with none
  - Retry all and Skip show at the bottom right
  - read back: once Priya presses Skip, the card closes, the 3 added files stay, and neither failed file can be retried
proof: none
```

```example
id: legal-repository-import.x.retry-closes-the-card
rules: [legal-repository-import.r.progress-is-one-card-per-batch]
case: state
states: [legal-repository-import.s.added, legal-repository-import.s.not-added]
given:
  - Priya's finished card reads "3 added · 2 not added", with "Scan 0412.pdf" in the Could not be read group and "Draft NDA.docx" in the Not signed by all parties group
when: she presses the Could not be read group's Retry, and the scan then passes
then:
  - the card closes at once and never opens again for this batch; "Draft NDA.docx" is dropped
  - read back: one message reads "1 file uploaded successfully", and "Scan 0412.pdf" is in the list as a document
proof: none
```


#### legal-repository-import.r.the-failed-files-summary-words · The failed-files summary has one group per reason, each with a dropdown of its files
**When** a batch is done with files not added, **the system shall** show one group per reason, headed "X files couldn't be uploaded: <reason>" ("1 file couldn't be uploaded: <reason>" for one), such as "2 files couldn't be uploaded: Could not be read", each with a dropdown that lists the names of the files that failed for that reason.

```rule
id: legal-repository-import.r.the-failed-files-summary-words
ears: event
uses: [legal-repository-import.f.file-name, legal-repository-import.f.reason]
cases: [figures]
states: [legal-repository-import.s.not-added]
level: main
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.x.the-summary-for-two-files]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "whichever files fail we should also add a summary saying, these files cannot be upload due to xyz reasons"
  - pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip"
```

```example
id: legal-repository-import.x.the-summary-for-two-files
rules: [legal-repository-import.r.the-failed-files-summary-words]
case: figures
states: [legal-repository-import.s.not-added]
given:
  - in Priya's batch, "Draft NDA.docx" was not signed by all parties and "Scan 0412.pdf" could not be read
when: the batch is done
then:
  - the summary shows "1 file couldn't be uploaded: Not signed by all parties" and "1 file couldn't be uploaded: Could not be read"
  - opening the second group's dropdown lists "Scan 0412.pdf"
proof: none
```

The heading's words are our reading of the person's "X files couldn't be uploaded for abc reason":
the count, then the reason after a colon. The grouped summary replaces the earlier single heading and
line per file.
## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-repository-import.add-from-device | pm:request-2026-11-12-repository.md "opens the computer's own file chooser straight away." |
| create | legal-repository-import.add-from-connection | pm:request-2026-11-12-repository.md "confirming in the picker starts the transfer." |
| create | legal-repository-import.add-signed-in-clavia | pm:request-2026-11-12-repository.md "the signed document is added to the Repository automatically, with Source" |
| update | n/a: no person changes an import; its step, state and reason are written by legal-repository-import.check | pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added." |
| delete | n/a: no one deletes an import; a Not added one is erased by legal-repository-import.check (legal-repository-import.r.a-file-not-added-keeps-nothing), and an Added one goes with its document (legal-repository-import.l.document) | pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" |
| archive | n/a: an import has no archive | pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" |
| restore | n/a: a file not added is not kept, so nothing can be restored; there is no override | pm:request-2026-11-12-repository.md "and so no override option appears" |
| move | n/a: an import belongs to no folder | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| copy | n/a: an import is never copied | pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made." |
| merge | n/a: imports are never merged; each file is checked on its own | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| retry | legal-repository-import.retry | pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'" |
| check | legal-repository-import.check | pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-repository-import.history.none | legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.add-signed-in-clavia, legal-repository-import.check, legal-repository-import.retry | none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing) | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-repository-import.keep.until-checked-then-with-its-document | An import In process is kept, with its file, until its checks finish. A Not added import and its file are erased at once (dec.2026-11-12.a-file-not-added-keeps-nothing); a file Not added as unreadable may wait only in the uploader's browser, in the page's memory, for Retry, until the card is closed or the page is left. An Added import keeps no file and no one's id: who started it is cleared when it turns Added. It stays as long as its document, for the envelope key that stops a Clavia document being added twice, and is erased with it by a delete or the retention erase | n/a: no duty in goals-duties-cost.md names the Repository yet | pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" · pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions

```question
id: q.legal-repository-import-is-its-own-record
blocks: [legal-repository-import.f.state, legal-repository-import.f.document]
ask: Is an incoming file its own record until it passes, or a Repository document in an In process state?
options: [its own record, which becomes a document only once it passes, so a document is always fully signed; a document row with an In process state, hidden from everything but its uploader's list]
recommended: its own record, which becomes a document only once it passes, so a document is always fully signed
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-import-what-a-failed-file-keeps
blocks: [legal-repository-import.r.a-file-not-added-keeps-nothing, legal-repository-import.s.not-added]
ask: What is kept of a file that was not added?
options: [nothing: only the progress shows which files were not added and why; a log row with the file name and reason; the file too, for a Legal Admin to review]
recommended: nothing: only the progress shows which files were not added and why
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: nothing — pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc". dec.2026-11-12.a-file-not-added-keeps-nothing carries it
```

```question
id: q.legal-repository-import-where-a-not-added-line-is-held
blocks: [legal-repository-import.r.where-a-not-added-line-is-held]
ask: Nothing is kept on the server of a file not added (dec.2026-11-12.a-file-not-added-keeps-nothing), but its line shows in the progress card, and a file Not added as unreadable can be retried from it. How does the browser hold the line and a retryable file?
options: [the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server; the card holds only the file name and reason in the page's memory, and an unreadable file must be chosen or picked again to retry, with nothing on the server]
recommended: the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server
default_if_no_answer: the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server
door: two-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-import-progress-shape
blocks: [legal-repository-import.r.progress-is-one-card-per-batch]
ask: Intake shows one working card per wait; the Repository wants "Uploading N files" with a line per file. What shape, may it close while running, and do the In process rows stay?
options: [one working card for the batch with its six steps and a line per file, Close hides it, the imports go on, the In process rows stay; one card per file; a page of its own]
recommended: one working card for the batch with its six steps and a line per file, Close hides it, the imports go on, the In process rows stay
default_if_no_answer: one working card for the batch with its six steps and a line per file, Close hides it, the imports go on, the In process rows stay
door: two-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "One working card for the batch with six steps and a line per file; Close hides it, imports go on; In process rows stay"
```

```question
id: q.legal-repository-import-in-process-rows-under-filters-and-groups
blocks: [legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top]
ask: Who sees In process rows, and where do they sit while a filter, a search or grouping is on?
options: [every Legal user, at the top only while no filter or search is on, in no group; only the uploader, always at the top]
recommended: every Legal user, at the top only while no filter or search is on, in no group
default_if_no_answer: every Legal user, at the top only while no filter or search is on, in no group
door: two-way
level: edge
who: [product]
status: answered
answer: only the uploader, always at the top — pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top". Other Legal users never see another person's In process rows
```

```question
id: q.legal-repository-import-clavia-in-process-row
blocks: [legal-repository-import.r.a-clavia-import-shows-no-in-process-row]
ask: Only the uploader sees In process rows, and nobody uploads a Clavia document: DocuSign's completion brings it in. Who sees its In process row?
options: [no one: the document appears once it is Added; the Intake request's assignee; every Legal user]
recommended: no one: the document appears once it is Added
default_if_no_answer: no one: the document appears once it is Added
door: two-way
level: edge
who: [product]
status: answered
answer: no one: the document appears once it is Added — pm:request-2026-11-12-repository.md "No one", on the line pm:request-2026-11-12-repository.md "A DocuSign document arrives by itself: who sees its In process row?"
```

```question
id: q.legal-repository-import-a-row-turns-added-under-a-filter
blocks: [legal-repository-import.r.an-added-row-follows-the-filter-at-once]
ask: An uploader's In process row sits at the top whatever the filter. When it turns Added and the new document does not match the filter, search or grouping on, what happens to the row?
options: [it stays in view until the list is next read again, then follows the filter; it leaves the list at once; it stays at the top until the person leaves the page]
recommended: it stays in view until the list is next read again, then follows the filter
default_if_no_answer: it stays in view until the list is next read again, then follows the filter
door: two-way
level: edge
who: [product]
status: answered
answer: it leaves the list at once — pm:request-2026-11-12-repository.md "Disappears at once", on the line pm:request-2026-11-12-repository.md "A file the person uploaded is added but no longer matches the filter their list shows. What happens to its row?"
```

```question
id: q.legal-repository-import-failed-files-summary-words
blocks: [legal-repository-import.r.the-failed-files-summary-words]
ask: The progress card ends with a summary of the files that could not be uploaded, each with its reason. What are its exact words?
options: [a heading "N files couldn't be uploaded" ("1 file couldn't be uploaded" for one), then one line per file "<file name> · <reason>"; a heading "Not added (N)", then the same lines; no heading, only the lines]
recommended: a heading "N files couldn't be uploaded" ("1 file couldn't be uploaded" for one), then one line per file "<file name> · <reason>"
default_if_no_answer: a heading "N files couldn't be uploaded" ("1 file couldn't be uploaded" for one), then one line per file "<file name> · <reason>"
door: two-way
level: main
who: [product]
status: answered
answer: none of the options as written — one group per reason, headed "X files couldn't be uploaded: <reason>", each with a dropdown of its files: decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip". It replaces his earlier answers on this question (a single heading and a line per file). dec.2026-11-13.failed-files-summary-and-retry carries it
```

```question
id: q.legal-repository-import-a-retried-file-in-the-list
blocks: [legal-repository-import.r.a-retried-file-shows-in-process-in-the-list]
ask: Retry closes the card, so a retried file has no line on it while it is checked again. Does its uploader see it as an In process row in the list meanwhile?
options: [yes, at the top of their list, the same as any upload; no, nothing shows until the message after the retry]
recommended: yes, at the top of their list, the same as any upload
default_if_no_answer: yes, at the top of their list, the same as any upload
door: two-way
level: edge
who: [product]
status: open
answer: none
```

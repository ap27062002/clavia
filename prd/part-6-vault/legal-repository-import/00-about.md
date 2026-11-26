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
old_ids: [legal-repository-import.r.files-are-added-when-the-batch-ends -> legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list -> legal-repository-import.r.a-retried-file-shows-no-in-process-row, legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all -> legal-repository-import.r.upload-details-closes-only-by-close-or-retry, legal-repository-import.x.a-retried-file-passes -> legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.r.an-added-row-keeps-its-place-until-the-list-reads-again -> legal-repository-import.r.an-added-row-follows-the-filter-at-once, legal-repository-import.x.added-under-an-expired-filter -> legal-repository-import.x.added-under-an-expired-filter-leaves, legal-repository-import.r.each-file-is-added-as-it-passes -> legal-repository-import.r.passed-files-are-added-together-at-the-end]
---

# Repository import

## 1. What it is
One incoming file on its way into the Repository: a file uploaded from a computer, a file picked
in SharePoint or Google Drive, or a document whose DocuSign envelope every signer completed. It is
not yet a document, and no row in the list shows it: it shows only on its uploader's corner card
and in Upload details while the checks run: signed by all, readable, an accepted type. A file that
passes becomes a Repository document at once, behind the scenes, and the import keeps that
document's id; it shows as a row in the list only when the whole upload has ended, together with
the other files of the upload that passed. A file that fails is not added, and
nothing of it is kept.

Nothing of this record is built yet. The table name `legal_repository_import` is planned, and
whether an incoming file is its own record or a document in an In process state is
q.legal-repository-import-is-its-own-record. The imports of one pick share a batch key; a batch is
not a record (a person cannot act on it by itself).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.f.file-name | file name | `fileName` | text | yes | no | n/a: words, not an id | the incoming file's own name, with its extension; Upload details shows it | pm:request-2026-11-12-repository.md "was not added: it is not signed by all parties." |
| legal-repository-import.f.source | source | `source` | choice: device-upload (none), sharepoint (none), google-drive (none), clavia | yes | no | n/a: a choice, not an id | how the file is arriving; the same closed list as legal-repository-document.f.source (kinds-legal-repository-source.md), copied onto the document when it is added. Clavia fills legal-repository-import.f.envelope-id | pm:request-2026-11-12-repository.md "Source is set to SharePoint or Google Drive." |
| legal-repository-import.f.batch | batch | `batch` | text | no | no | n/a: a key the imports of one pick share, no record stands behind it | groups the files chosen or picked together, for "Uploading N files" and its result. Blank for a Clavia import, which arrives alone | pm:request-2026-11-12-repository.md "Uploading N files" |
| legal-repository-import.f.state | state | `state` | choice: in-process, added, not-added | yes | no | n/a: a choice, not an id | where the file stands. In process holds the file in legal-repository-import.f.file; Added holds the document's id in legal-repository-import.f.document; Not added holds why in legal-repository-import.f.reason | pm:request-2026-11-12-repository.md "An overall progress bar, then a line per file with its state" |
| legal-repository-import.f.step | step | `step` | choice: reading, recognising-text, checking-signatures, checking-duplicates, matching, extracting | no | no | n/a: a choice, not an id | the check step now running, shown in the progress as "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty", "Extracting fields". Blank once the file is Added or Not added | pm:request-2026-11-12-repository.md "The steps it moves through:" |
| legal-repository-import.f.reason | reason | `reason` | choice: not-signed, unreadable | when legal-repository-import.f.state = not-added | no | n/a: a choice, not an id | why the file was not added: "Not signed by all parties" or "Could not be read". A duplicate is never a reason: it is added under a numbered name | pm:request-2026-11-12-repository.md "A file that fails is" |
| legal-repository-import.f.file | file | `file` | text | when legal-repository-import.f.state = in-process | yes | n/a: a handle into the file store, which is no record of this book | the incoming file while it is checked. Once Added, the stored file is the document's (legal-repository-document.f.file) and the import holds none; once Not added, it is erased. Marked personal for the same reason as the document's file: a signed document carries signers' names and signatures | pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it." |
| legal-repository-import.f.document | document | `repositoryDocumentId` | id | when legal-repository-import.f.state = added | no | legal-repository-import.l.document | the Repository document this import became | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| legal-repository-import.f.envelope-id | DocuSign envelope | `envelopeId` | id | when legal-repository-import.f.source = clavia | no | legal-repository-import.l.envelope | the completed DocuSign envelope a Clavia import comes from. An envelope with several documents gives one import each; with legal-repository-import.f.envelope-document it is the key that lets a repeated DocuSign Connect event, or the status fetch run every 20 minutes behind it, find them and add nothing twice (how, the developers decide: legal-repository-import.r.signed-documents-are-fetched-like-intake) | pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made." |
| legal-repository-import.f.envelope-document | DocuSign document | `envelopeDocumentId` | text | when legal-repository-import.f.source = clavia | no | n/a: DocuSign's own handle for one document inside the envelope, which is no record of this book | which document of the envelope this import brings in; copied onto the Repository document | pm:request-2026-11-12-repository.md "One per document" |
| legal-repository-import.f.started-by | started by | `startedBy` | id | no | yes | legal-repository-import.l.started-by | the platform user who uploaded or picked the file; only they see its corner card and Upload details (legal-repository-import.retry.r.only-the-uploader-retries). It has no other use, so it is cleared the moment the import turns Added or Not added. Blank for a Clavia import, which DocuSign's completion starts, learned as Intake learns it | pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top" |
| legal-repository-import.f.created-on | created on | `createdOn` | date | yes | no | n/a: a timestamp, not an id | when the file came in; Upload details lists the files in process in the order they came in | pm:request-2026-11-12-repository.md "Its row sits at the top of the list." |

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
**What happens when someone acts on it:** [Add signed files from SharePoint or Google Drive through the company connection](../../answers/legal-repository-import-add-from-connection.md), [Upload signed files from the computer into the Repository](../../answers/legal-repository-import-add-from-device.md), [A document every signer signed in DocuSign lands in the Repository, exactly once](../../answers/legal-repository-import-add-signed-in-clavia.md), [Check an incoming file, and add it only if it is signed by all and readable](../../answers/legal-repository-import-check.md), [Retry a file that could not be read, in Upload details](../../answers/legal-repository-import-retry.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-repository-import.l.document | cascade | A delete takes the document's custom fields, its import and its stored file with it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-repository-import.l.document | cascade | A delete takes the document's custom fields, its import and its stored file with it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-erase-after-retention.md) |
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-repository-import.l.document | cascade | the import the document came from is deleted with it, for good; a Clavia document's certificate goes too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-repository-import.l.document | cascade | the import the erased document came from is erased with it; a Clavia document's certificate is erased too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | [open](../../answers/legal-repository-document-erase-after-retention.md) |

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
| the action Retry a file that could not be read, in Upload details (`legal-repository-import.retry`) | legal-repository-import.check | [open](../../answers/legal-repository-import-check.md) |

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
  - all 400 come in under one corner card "Uploading 400 files", with no row in the list for a file until it is added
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
**The system shall** reach SharePoint and Google Drive only through the one company connection the platform team sets up; no person connects a source in the app; the Upload menu offers Google Drive only while it is connected, and always offers SharePoint, which, while the organization's SharePoint is not connected, opens Settings › Connectors on the SharePoint row instead of a picker or a connect page; and every Legal user picks files through the company account, in Microsoft's or Google's own picker.

```rule
id: legal-repository-import.r.files-come-through-the-one-company-connection
ears: ubiquitous
uses: []
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-11-12.one-company-connection
questions: []
examples: [legal-repository-import.x.google-drive-not-connected, legal-repository-import.x.sharepoint-not-connected-opens-settings]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One company connection"
  - pm:request-2026-11-12-repository.md "This would be handled by us from the platform"
  - pm:request-2026-11-12-repository.md "then one item per connected source:"
  - pm:request-2026-11-16-connector-levels.md "Whenever I click on connect SharePoint, I should be instead navigated to that settings page"
```

dec.2026-11-12.one-company-connection records it, and dec.2026-11-16.connector-levels makes the same organization connection the chat's too, with SharePoint always on the menu. So every Legal user can pick any file the company account can open; what that account reaches is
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

```example
id: legal-repository-import.x.sharepoint-not-connected-opens-settings
rules: [legal-repository-import.r.files-come-through-the-one-company-connection]
case: outside
states: []
given:
  - no admin has set up the organization's SharePoint connection
when: Ravi, a Legal Junior, opens Upload and picks SharePoint under Add from
then:
  - no picker and no connect page opens; Settings opens on Connectors with the SharePoint row shaded, reading Not connected and Ask your admin to set this up.
  - read back: no import is made and the Repository list is unchanged
proof: none
```

#### legal-repository-import.r.one-import-per-signed-document · A completed envelope gives one import per document, linked to its request
**When** Clavia learns that every signer of an Intake request's DocuSign envelope has signed (legal-repository-import.r.signed-documents-are-fetched-like-intake), **the system shall** make one import for each document in the envelope, holding DocuSign's signed copy of that document without the certificate of completion, named as the request's document, with Source Clavia, and the document it becomes keeps the request the envelope was sent from and the envelope's certificate of completion beside it, both taken from the envelope when it is added (legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate).

```rule
id: legal-repository-import.r.one-import-per-signed-document
ears: event
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document]
cases: [outside]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-import.x.an-envelope-with-two-documents]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "(1) the document keeps a link to its Intake request;"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "(2) the envelope's certificate of completion is also kept with the document, as a separate file that can be downloaded."
  - pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only"
  - pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name"
  - pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made."
```

dec.2026-11-12.one-repository-document-per-signed-document records it. Hitansh Chandra confirmed the
file on a card on 2026-11-13: pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only".
The main file is still the signed copy without the certificate page. Since 2026-11-19 (dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate)
the certificate is also kept with the Repository document, as a separate file, and the request keeps
its own copy as before (legal-request.r.the-certificate-stays-beside-the-signed-copy). The import
named no request until then.

```example
id: legal-repository-import.x.an-envelope-with-two-documents
rules: [legal-repository-import.r.one-import-per-signed-document, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate]
case: outside
states: [legal-repository-import.s.in-process]
given:
  - an Intake request sent "Mutual NDA" and "DPA" for signature in one envelope
when: the last signer signs, and Clavia learns the envelope is completed
then:
  - two imports come in, "Mutual NDA" and "DPA", each Source Clavia
  - each document they become holds the request as its request, and the envelope's certificate of completion as a separate file
  - read back: opening the DPA shows the request's number in Request, above Source, and its Download offers Download certificate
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
  - be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_2.json "Legal Intake | DocuSign Event | everyone signed"
  - be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)"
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
  - read back: once Added, the request's assignee, its Legal deal team, owner and shares, and every Legal Admin see the Kestrel MSA, Source Clavia (legal-repository-document.r.a-clavia-documents-viewers-are-copied-once)
proof: none
```

#### legal-repository-import.r.a-file-not-added-keeps-nothing · Nothing is kept of a file not added
**When** a file fails a check, **the system shall** keep nothing of it on the server, neither the file nor a log row; only the uploader's Upload details says the file was not added and why, and only while the card shows. A Retry of a file Not added as unreadable is a new import, never the old one kept (legal-repository-import.r.where-a-not-added-line-is-held says what the browser holds meanwhile).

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

#### legal-repository-import.r.a-file-in-process-shows-in-no-row · A file still being checked shows in no row of the list
**While** a file is In process, or has passed while the rest of its batch is still being checked, **the system shall** show it nowhere a document shows, to its uploader or anyone else: no row in the Repository list, no place in any count, search, filter, group or the details page's switcher; while it is checked it shows only on its uploader's corner card and in Upload details' "Uploading · N files" (legal-repository-import.r.the-failed-files-summary-words), and it shows in the list once its batch has ended (legal-repository-import.r.passed-files-are-added-together-at-the-end).

```rule
id: legal-repository-import.r.a-file-in-process-shows-in-no-row
ears: state
uses: [legal-repository-import.f.state]
cases: [who-may, filter-cleared]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-18.files-appear-together-at-the-end
questions: []
examples: [legal-repository-import.x.nothing-in-the-list-until-added, legal-repository-import.x.added-under-an-expired-filter-leaves]
proofs: []
sources:
  - pm:request-2026-11-17-repository-upload-one-by-one.md "A file still being checked shows nowhere in the list, only in the card and in Upload details."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "but in the list view they would only be shown once whole processing is ending"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "While the process is on, you can see the in process up,oading ones in the show progress open modal, as designed"
```

```example
id: legal-repository-import.x.nothing-in-the-list-until-added
rules: [legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.passed-files-are-added-together-at-the-end]
case: who-may
states: [legal-repository-import.s.in-process]
given:
  - Priya's list is grouped by Type and filtered to Status Active
when: she uploads "Birch Labs DPA.docx" and "Alpen Bank AG MSA.pdf", and Ravi, another Legal user, opens the list
then:
  - while the two files are checked, neither Priya's list nor Ravi's has a row for them, and the Status chip's counts do not change
  - Priya's Upload details lists both, each with a spinner, with no "Uploading · 2 files" label since no file has failed
  - once "Birch Labs DPA.docx" passes, it is still no row in either list while the MSA is checked
  - read back: once the MSA's checks end too, both are rows in both lists together, each in its Type group
proof: none
```

```example
id: legal-repository-import.x.added-under-an-expired-filter-leaves
rules: [legal-repository-import.r.a-file-in-process-shows-in-no-row]
case: filter
states: [legal-repository-import.s.added]
given:
  - Priya's list is filtered to Status Expired
when: she uploads "Birch Labs DPA.docx", and it passes and reads Active
then:
  - no row for it shows in her filtered list, while it is checked or after the upload ends
  - read back: clearing the Status filter shows the DPA as an Active document
proof: none
```

Removed on 2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one): files being checked no longer show as In process rows at the top of the uploader's list.

#### legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top · Only the uploader sees In process rows, always at the top
```rule
id: legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top
ears: state
uses: [legal-repository-import.f.started-by]
cases: []
states: [legal-repository-import.s.in-process]
status: removed
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
```

#### legal-repository-import.r.a-retried-file-shows-no-in-process-row · A retried file shows on its row in Upload details or on the card, never as a row in the list
**While** a file retried from its row is checked again, **the system shall** show its spinner on its row in Upload details; **while** the files the footer's Retry sends are checked, it shall show them on the corner card as a new upload; in neither case does the list show a row for a file until it is added (legal-repository-import.r.a-file-in-process-shows-in-no-row).

```rule
id: legal-repository-import.r.a-retried-file-shows-no-in-process-row
ears: state
uses: [legal-repository-import.f.state]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.x.the-scan-is-checked-again]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Clicking it shows a short spinner, then a tick (“Added”) or a cross (“Failed again”)."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "The button is called Retry and works as Retry all did."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "A file still being checked shows nowhere in the list, only in the card and in Upload details."
```

```example
id: legal-repository-import.x.the-scan-is-checked-again
rules: [legal-repository-import.r.a-retried-file-shows-no-in-process-row]
case: who-may
states: []
given:
  - Priya's Upload details lists "Scan A.pdf" and "Scan B.pdf" under Could not be read
when: she retries "Scan A.pdf" from its row, then presses Retry in the footer for "Scan B.pdf"
then:
  - while "Scan A.pdf" is checked, its row shows a spinner and her list shows no row for it
  - while "Scan B.pdf" is checked, the corner card reads "Uploading 1 file" and her list shows no row for it
  - Ravi, a Legal Admin, sees neither until it is added
proof: none
```

Removed on 2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one): with no In process rows, nothing turns Added in place under a filter; an added document follows the list's filters as any document does, once its upload has ended.

#### legal-repository-import.r.an-added-row-follows-the-filter-at-once · A row that turns Added leaves at once if it no longer matches the filter
```rule
id: legal-repository-import.r.an-added-row-follows-the-filter-at-once
ears: event
uses: [legal-repository-import.f.started-by]
cases: []
states: [legal-repository-import.s.added]
status: removed
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Disappears at once"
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
  - when it is Added, its owner, its Viewers and every Legal Admin see the document, Source Clavia
proof: none
```

#### legal-repository-import.r.choosing-files-shows-the-card-at-once · Choosing files shows the card at once and puts the list back in its default order
**When** a Legal user chooses files in the file chooser, or confirms files in the SharePoint or Google Drive picker, **the system shall** show the corner card at once and put the list back in its default order, newest first by Created on (legal-repository-document.r.every-heading-sorts-and-blanks-go-last), with no separate message.

```rule
id: legal-repository-import.r.choosing-files-shows-the-card-at-once
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.x.fourteen-files-in-the-corner]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "On choosing files: the progress card appears straight away and the list returns to its default order. No separate notification is shown."
  - pm:request-2026-11-15-repository-upload-corner.md "Other sources: adding from SharePoint or Google Drive uses the same card, window and rules."
```

Ours (`ours: yes`): only the sort goes back to its default; the filters, search and grouping the person set stay, and the files that passed join the list where they put it when the upload ends (legal-repository-import.r.passed-files-are-added-together-at-the-end).

#### legal-repository-import.r.progress-is-one-card-per-batch · While an upload runs, one card in the list's bottom-right corner shows the time left and its current step
**While** a batch is processing, **the system shall** show one card floating in the bottom-right corner of the Repository list, moving nothing on the list, with the Clavia icon, the title "Uploading N files", or "Importing N files from <source>" for SharePoint or Google Drive, a Cancel button on the title line, a round × on the card's top-right corner whose tooltip reads "Close. We'll notify once completed" (legal-repository-import.r.hiding-the-card), under the title the time left, "Less than a minute left" or "About N min left", a bar for the share of files checked, and only the current step's name, with a spinning mark and a Show progress link beside it that opens Upload details (legal-repository-import.r.the-failed-files-summary-words).

```rule
id: legal-repository-import.r.progress-is-one-card-per-batch
ears: state
uses: [legal-repository-import.f.batch, legal-repository-import.f.step]
cases: [loads-in-pieces]
states: []
status: decided
decision: dec.2026-11-18.upload-card-hides-and-notifies
questions: []
examples: [legal-repository-import.x.fourteen-files-in-the-corner]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Position: bottom-right corner of the Repository list, floating over it. It doesn’t move the list."
  - pm:request-2026-11-15-repository-upload-corner.md "Clavia icon and the title “Uploading N files” (from SharePoint or Google Drive: “Importing N files from <source>“)."
  - pm:request-2026-11-15-repository-upload-corner.md "Cancel button on the title line."
  - pm:request-2026-11-15-repository-upload-corner.md "A progress bar for overall progress."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Time left: replace"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Less than a minute left"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Add: while the batch runs, a round × on the card's top-right corner; its tooltip reads"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Close. We'll notify once completed"
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Then the bar, then the current step's name with a Show progress link that opens Upload details."
```

Ours (`ours: yes`): how the time left is worked out, from the files still to check; the prototype
counts about 15 seconds a file.
"We'll notify you" means the upload notice (legal-repository-import.r.the-upload-notice), or the card
turning to "Processing completed" when it is open on the list.

Ours (`ours: yes`): a picked folder's warning that its other files were skipped sits on the card under
the step line, as the prototype draws it (proto:src/repository.js "class: 'rp-up-warn'").


The steps and their order are legal-repository-import.check.r.the-six-steps-in-order.

```example
id: legal-repository-import.x.fourteen-files-in-the-corner
rules: [legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.r.passed-files-are-added-together-at-the-end]
case: loads-in-pieces
states: []
given:
  - Priya's list is sorted by End date
when: she chooses 14 files in the file chooser
then:
  - the list goes back to newest first, with no row for the 14 files yet, and no message shows
  - the corner card reads "Uploading 14 files", with Cancel, the round ×, "About 4 min left", a bar, and "Checking signatures" with Show progress once the batch reaches that step
  - the files that passed join the list together when the batch ends
  - read back: picking 3 files in SharePoint instead titles the card "Importing 3 files from SharePoint"
proof: none
```

#### legal-repository-import.r.the-card-shows-on-the-list-only · The card shows on the Repository list only, and processing carries on elsewhere
**While** a batch is processing or its card is open, **the system shall** show the card only on the Repository list; if the uploader leaves the Repository for any other page or tab of the app, processing carries on, and the card shows again, as it now stands, when they come back to the list, unless they hid it with its × (legal-repository-import.r.hiding-the-card): then it stays hidden until the batch ends, or until they reload the Repository list while it runs, and the upload notice follows (legal-repository-import.r.the-upload-notice).

```rule
id: legal-repository-import.r.the-card-shows-on-the-list-only
ears: state
uses: [legal-repository-import.f.batch]
cases: []
states: []
status: decided
decision: dec.2026-11-18.upload-card-hides-and-notifies
questions: []
examples: [legal-repository-import.x.away-and-back]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Where it shows: on the Repository list only. If the person leaves the Repository, processing carries on, and the card shows again when they return to the list."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Add: unless the uploader hid it with × (r.hiding-the-card); then it stays hidden until the batch ends, when r.the-upload-notice applies."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "If Priya went to intake without clicking x and then comes back, then it would have been remaining open."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "going to any other page / tab on platform should show similar behaviour"
```

Ours (`ours: yes`): what survives a reload. The imports and their step are kept on the server while
the batch runs, so after a reload the card shows again at the step reached. The files that failed
are held only in the page (legal-repository-import.r.where-a-not-added-line-is-held), so after a
reload once the batch has ended, the card does not show again and those files cannot be retried;
moving to another screen of the app and back keeps them.


```example
id: legal-repository-import.x.away-and-back
rules: [legal-repository-import.r.the-card-shows-on-the-list-only]
case: state
states: []
given:
  - Priya's upload of 6 files is at its second step
when: she opens Intake, and comes back to the Repository a minute later
then:
  - Intake shows no card
  - back on the list the card shows again, at the step the batch has reached, or "Processing completed" if it ended
proof: none
```

#### legal-repository-import.r.hiding-the-card · The card's × hides it until the batch ends, and processing carries on
**When** the uploader presses the × on the card while the batch is processing, **the system shall** hide the card and carry on processing, cancelling nothing; the card stays hidden until the batch ends, on the Repository list and after leaving it and coming back, unless she reloads the Repository list while the batch still runs, which shows the card again at the step reached, with its ×, Cancel and Show progress; when the batch ends with the card still hidden, the upload notice shows (legal-repository-import.r.the-upload-notice) in place of the card, and on other pages the notice shows as before.

```rule
id: legal-repository-import.r.hiding-the-card
ears: event
uses: [legal-repository-import.f.batch]
cases: [state]
states: []
status: decided
decision: dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card
questions: []
examples: [legal-repository-import.x.priya-hides-the-card, legal-repository-import.x.priya-reloads-the-list-while-hidden]
proofs: []
sources:
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "When the uploader presses × on the card while the batch is processing, the system shall hide the card and carry on processing; the card stays hidden until the batch ends."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Yes, I prefer this."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Add: unless the uploader hid it with × (r.hiding-the-card); then it stays hidden until the batch ends, when r.the-upload-notice applies."
  - pm:request-2026-11-24-repository-upload-qa-round-4.md "After × hides the progress card, reloading the Repository page shows the card again while the upload is still running."
  - pm:request-2026-11-24-repository-upload-qa-round-4.md "On other pages, the notice works as it does today."
```

Ours (`ours: yes`): the × shows only while the batch is processing; the finished card keeps Close and
has no ×. Leaving the list and coming back, with no reload, does not bring a hidden card back; the
round-4 ask names a reload of the Repository page only. A reload there brings the card back, with
Cancel, so Cancel is in reach again.

```example
id: legal-repository-import.x.priya-hides-the-card
rules: [legal-repository-import.r.hiding-the-card]
case: state
states: []
given:
  - Priya's upload of 14 files is at its second step, and its card shows on the Repository list
when: she presses the card's ×, opens Intake, and comes back to the Repository list while the batch still runs
then:
  - the card goes at once, and nothing is cancelled: the 14 files are still checked
  - back on the list no card shows
  - read back: when the batch ends, the upload notice shows on the list, and its "status" link brings back the finished card
proof: none
```

```example
id: legal-repository-import.x.priya-reloads-the-list-while-hidden
rules: [legal-repository-import.r.hiding-the-card]
case: state
states: []
given:
  - Priya's upload of 14 files is at its third step, and she has hidden its card with ×
when: she reloads the Repository list while the batch still runs
then:
  - the card shows again at the step reached, with its ×, Cancel and Show progress
  - when the batch ends the card itself turns to "Processing completed", and no notice shows
  - read back: had she reloaded Intake instead, the card stays hidden and the notice shows there when the batch ends
proof: none
```

#### legal-repository-import.r.the-upload-notice · When a batch ends out of the card's sight, a notice says so at the top right
**When** a batch ends while its uploader is on any page or tab of the app other than the Repository list, or on the Repository list with the card hidden (legal-repository-import.r.hiding-the-card), **the system shall** show once, in the top-right corner, a notice with an upload mark reading "Upload process completed · Check status", where only "status" is a link, and an ×; it stays until the × or the link is pressed, with no timer; "status" opens the Repository list with the finished card showing (legal-repository-import.r.the-finished-card) and closes the notice; a notice closed with its × leaves the finished card to show the next time the uploader is on the Repository list, so its failed files can still be retried. While the card is open on the Repository list, no notice shows: the card itself turns to "Processing completed".

```rule
id: legal-repository-import.r.the-upload-notice
ears: event
uses: [legal-repository-import.f.batch]
cases: [state]
states: []
status: decided
decision: dec.2026-11-18.upload-card-hides-and-notifies
questions: []
examples: [legal-repository-import.x.the-notice-on-intake, legal-repository-import.x.the-notice-on-the-list, legal-repository-import.x.no-notice-with-the-card-open]
proofs: []
sources:
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "a notice with an upload mark reading"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Upload process completed · Check status"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "It stays until × or the link (no timer); once per batch."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "opens the Repository list with the finished card (r.the-finished-card) showing; the notice closes."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "On the Repository list with the card open: no notice; the card itself turns to"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Processing completed"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "A cancelled upload raises no notice. A footer Retry run gets the same corner card and ×, so the same notice rule applies."
```

Ours (`ours: yes`): only the uploader sees the notice, as only they see the card
(legal-repository-import.retry.r.only-the-uploader-retries). A cancelled batch raises none. A run the
footer's Retry starts is a batch of its own, so it raises its own notice by the same rule. The notice
lives in the page that started the batch and watches it, as the failed files do
(legal-repository-import.r.where-a-not-added-line-is-held); a reloaded page of the app watches the
uploader's running batch again, keeps a hide made with × unless the reload is of the Repository
list (legal-repository-import.r.hiding-the-card), and raises the notice at the end, so nothing stored has to name the uploader
at the batch's end, when legal-repository-import.f.started-by is already cleared; a notice already shown
does not show again after a reload. A notice closed with × leaves the finished card waiting for the next visit to the list,
not dropped: the brief says only what "status" does, and dropping the card would drop the failed files.

```example
id: legal-repository-import.x.the-notice-on-intake
rules: [legal-repository-import.r.the-upload-notice]
case: state
states: []
given:
  - Priya starts an upload of 14 files and opens Intake while it runs
when: the batch ends with 11 files added and 3 failed
then:
  - Intake shows, top right, the upload mark and "Upload process completed · Check status", with an ×
  - it stays while she works, with no timer
  - read back: "status" opens the Repository list with the card reading "Processing completed" and "11 of 14 files added · 3 failed", and the notice is gone
proof: none
```

```example
id: legal-repository-import.x.the-notice-on-the-list
rules: [legal-repository-import.r.the-upload-notice]
case: state
states: []
given:
  - Priya hid her upload's card with its × and stays on the Repository list
when: the batch ends
then:
  - the notice "Upload process completed · Check status" shows top right on the list
  - read back: "status" brings back the finished card, and the notice closes
proof: none
```

```example
id: legal-repository-import.x.no-notice-with-the-card-open
rules: [legal-repository-import.r.the-upload-notice]
case: state
states: []
given:
  - Priya keeps her upload's card open on the Repository list
when: the batch ends
then:
  - no notice shows; the card itself turns to "Processing completed"
proof: none
```

#### legal-repository-import.r.cancel-adds-nothing · Cancel stops the upload and adds nothing from it
**When** the uploader presses Cancel on the card while the batch is processing, **the system shall** stop it, close the card and Upload details if open, take back every document its files had already become behind the scenes, which no one has seen since none shows before the batch ends (legal-repository-import.r.passed-files-are-added-together-at-the-end), check no more of its files, keep nothing of them, raise no upload notice, and show "Upload cancelled. Nothing was added."

```rule
id: legal-repository-import.r.cancel-adds-nothing
ears: event
uses: [legal-repository-import.f.batch, legal-repository-import.f.state]
cases: [part-done]
states: []
status: decided
decision: dec.2026-11-18.files-appear-together-at-the-end
questions: []
examples: [legal-repository-import.x.cancel-at-step-four]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Cancel: stops processing, closes the card and shows “Upload cancelled. Nothing was added.” Nothing from that upload is added."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Cancel still takes back the documents already added behind the scenes; the uploader sees"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Upload cancelled. Nothing was added."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "and nothing ever shows in the list."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "basically one at a time addition would happen in the backend in the similar way"
```

Ours (`ours: yes`): closing Upload details with the card. Cancel on the run the footer's Retry starts stops only
that run: the files the first run added stay added. Cancel shows only while the batch is
processing; a press that reaches the server after the batch has ended changes nothing, and the
card shows its finished summary.


```example
id: legal-repository-import.x.cancel-at-step-four
rules: [legal-repository-import.r.cancel-adds-nothing]
case: part-done
states: []
given:
  - Priya's upload of 5 files is at its fourth step, and 2 of the files have passed, with no row in her list yet
when: she presses Cancel
then:
  - the card closes and "Upload cancelled. Nothing was added." shows
  - the 2 documents already made for the passed files are taken back, having never shown in any list, and the other 3 files are not checked further
  - no upload notice shows
  - read back: the list holds none of the 5 files, Ravi's list holds none of them either, and Upload is on again
proof: none
```

#### legal-repository-import.r.another-sign-in-sees-no-card · A browser now signed in as someone else shows no card for the upload
**If** the upload's status answers that the batch holds files but none of them are the signed-in person's (the browser was signed in as someone other than the uploader, in this tab or another), **then the system shall** remove the card and Upload details at once, and stop watching that batch in this tab, with no message, no "Upload cancelled. Nothing was added." and no upload notice; nothing of the upload is cancelled, and it carries on for its uploader.

```rule
id: legal-repository-import.r.another-sign-in-sees-no-card
ears: unwanted
uses: [legal-repository-import.f.batch]
cases: [state]
states: []
status: decided
decision: dec.2026-11-25.another-sign-in-sees-no-upload-card
questions: []
examples: [legal-repository-import.x.ravi-signs-in-where-priya-uploads]
proofs: []
sources:
  - pm:request-2026-11-25-repository-upload-another-sign-in.md "It should not be visible to another user at all, it should only be visible to the user who has uploaded the file(s)."
```

```example
id: legal-repository-import.x.ravi-signs-in-where-priya-uploads
rules: [legal-repository-import.r.another-sign-in-sees-no-card]
case: state
states: []
given:
  - Priya's upload of 6 files runs and its card shows on her Repository list
when: in another tab of the same browser she signs out and Ravi signs in, and her tab reads the upload's status again
then:
  - the card goes from her tab with no message, and "Upload cancelled. Nothing was added." does not show
  - no upload notice shows in that tab when the batch ends
  - read back: the 6 files are still checked, and when Priya signs in again they are in her list or her Upload details
proof: none
```

#### legal-repository-import.r.passed-files-are-added-together-at-the-end · Each file is added as it passes, and the batch's added files show in the list together when it ends
**When** a file of a batch passes every check, **the system shall** add it as a document at once, behind the scenes, while the rest of the batch is still being checked, and show it in no list (legal-repository-import.r.a-file-in-process-shows-in-no-row); **when** the batch ends, it shall show every document the batch added as a normal row in the Repository list, together. A retry is a batch of its own: a first batch's added files show when it ends, never waiting for its retries, and the files a retry adds show when that retry ends, or, for one file retried from its row, as soon as it passes.

```rule
id: legal-repository-import.r.passed-files-are-added-together-at-the-end
ears: event
uses: [legal-repository-import.f.state]
cases: [loads-in-pieces]
states: [legal-repository-import.s.added]
status: decided
decision: dec.2026-11-18.files-appear-together-at-the-end
questions: []
examples: [legal-repository-import.x.fourteen-files-in-the-corner, legal-repository-import.x.nothing-in-the-list-until-added]
proofs: []
sources:
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "We're keeping files appearing all together at the end: each file is checked in the background, and the passed files show in the list together once the whole upload is done, as today."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "basically one at a time addition would happen in the backend in the similar way, but in the list view they would only be shown once whole processing is ending"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "They would be treated as a separate batch, the first processing should the add the ones already done."
  - pm:request-2026-11-15-repository-upload-corner.md "Added files: every file that is added appears as a normal row in the Repository list. This includes files added on retry."
```

The rule was legal-repository-import.r.files-are-added-when-the-batch-ends until 2026-11-17, then
legal-repository-import.r.each-file-is-added-as-it-passes, when each file showed as it passed. Since
2026-11-18 each file is still added as it passes, but the list shows a batch's files together when it ends.

Ours (`ours: yes`): how a document is held back until its batch ends is the build's; the batch
ending is what lets it show, wherever documents show.

#### legal-repository-import.r.the-finished-card · When the batch ends, the card says what was added and what failed
**When** a batch has ended, **the system shall** show on the card the title "Processing completed", the summary "All N files added" with a tick when every file was added, or "X of N files added · Y failed" with a warning mark when any failed, View details only when at least one file failed, and Close, which dismisses the card; the card stays until the uploader closes it.

```rule
id: legal-repository-import.r.the-finished-card
ears: event
uses: [legal-repository-import.f.state]
cases: [figures]
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.x.two-files-fail-one-can-retry]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Title: “Processing completed”."
  - pm:request-2026-11-15-repository-upload-corner.md "Some failed: “X of N files added · Y failed”."
  - pm:request-2026-11-15-repository-upload-corner.md "None failed: “All N files added”."
  - pm:request-2026-11-15-repository-upload-corner.md "Status icon: a tick when everything was added, a warning mark when something failed."
  - pm:request-2026-11-15-repository-upload-corner.md "View details opens the Upload details window. It is shown only when at least one file failed."
  - pm:request-2026-11-15-repository-upload-corner.md "Close dismisses the card."
```

Ours (`ours: yes`): Close on a finished card drops the files that failed, since nothing of them is
kept on the server. After the footer Retry's own run ends, the card shows that run's summary; View details
shows if any of those files failed again, and its Upload details lists them each with "Failed again"
and no retry icon, since a file is retried once, so the footer's Retry is off.


```example
id: legal-repository-import.x.two-files-fail-one-can-retry
rules: [legal-repository-import.r.the-finished-card]
case: figures
states: []
given:
  - Priya uploads 5 files; "Draft NDA.docx" is not signed by all parties and "Scan 0412.pdf" cannot be read
when: the batch ends
then:
  - the card reads "Processing completed" and "3 of 5 files added · 2 failed", with a warning mark, View details and Close
  - read back: the 3 added files are rows in the list; a later upload of 2 good files ends "All 2 files added" with a tick and no View details
proof: none
```

#### legal-repository-import.r.the-failed-files-summary-words · Upload details lists the failed files by reason, each reason folded until opened unless it is the only one
**When** the uploader presses View details on the finished card, or Show progress while the batch runs, **the system shall** open a centred dialog over a dimmed page titled "Upload details"; the dialog keeps one fixed height whatever it holds, with what fits centred in it and the rest scrolling inside it under a title and footer that stay in place; while the batch runs, its subtitle reads "N files upload in process", with " · M failed" once any file has failed, each file that fails shows under its reason as it fails, the reasons come first, and below them the files still being checked, each with a spinner, under the label "Uploading · N files", which shows only when a reason sits above it; the first five of them show, then "View all N files", which shows the rest in place, and "Show fewer", which goes back to five, the choice holding until the dialog closes; once the batch has ended, the subtitle reads "Y of N files could not be added." (or "Every file that failed has now been added." once none is left); there is one section per failure reason as a plain list with no cards and no dividers, each headed by a mark, the red Terminated mark for Not signed by all parties and an amber warning mark for Could not be read, then "<Reason> · n document(s) failed" and a chevron, folded until its heading is clicked and folded again on a second click, except that when it is the only reason in the dialog it opens with its files already showing, and stays open if another reason fails under it while the batch runs, the chevron down when folded and up when open, and each failed file's name greyed out; the reasons are Not signed by all parties and Could not be read, and its footer holds Close and Retry.

```rule
id: legal-repository-import.r.the-failed-files-summary-words
ears: event
uses: [legal-repository-import.f.reason]
cases: [figures]
states: []
status: decided
decision: dec.2026-11-18.upload-card-hides-and-notifies
questions: []
examples: [legal-repository-import.x.the-summary-for-two-files, legal-repository-import.x.details-while-it-runs, legal-repository-import.x.one-reason-opens-by-itself]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Placement: a centred dialog over a dimmed page."
  - pm:request-2026-11-15-repository-upload-corner.md "Header: the title “Upload details”, then the subtitle “Y of N files could not be added.”"
  - pm:request-2026-11-15-repository-upload-corner.md "Reason sections: one per failure reason, shown as a plain list. There are no cards, and there are no dividers between sections or between files."
  - pm:request-2026-11-15-repository-upload-corner.md "Heading: “<Reason> · n document(s) failed”, followed by a chevron."
  - pm:request-2026-11-15-repository-upload-corner.md "Collapsed by default. Clicking the heading shows that reason’s files; clicking again hides them. The chevron points down when closed and up when open."
  - pm:request-2026-11-15-repository-upload-corner.md "File rows: each failed file shows its name, greyed out."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Show progress opens it while the upload runs."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "N files upload in process"
  - pm:request-2026-11-17-repository-upload-one-by-one.md "shows each file still being checked with a spinner."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Failed files appear under their reason as they fail. View details after the end stays as it is."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "The dialog keeps one fixed height whatever its content; content that fits sits vertically centred; more content scrolls inside the dialog while the title and footer stay in place."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "While the batch runs, failure reasons come first, then the files still being checked under the label"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Uploading · N files"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "(the label shows only when a failure reason sits above it)."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "The files in process show the first five, then"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "View all N files"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md ", which opens the full list in place;"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "goes back to five. The choice holds until the dialog is closed."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Subtitle while running:"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "N files upload in process"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "once any file has failed."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Each reason heading carries a mark:"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Not signed by all parties"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "→ the Terminated mark (red);"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Could not be read"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "→ a warning mark (amber). Reasons stay folded by default, as today."
  - pm:request-2026-11-24-repository-upload-qa-round-4.md "Only one failure group: open it by default. When Upload details has a single reason group"
  - pm:request-2026-11-24-repository-upload-qa-round-4.md "show its files straight away instead of folded. With two or more groups, keep them folded as today."
```

The rule keeps its id; until 2026-11-15 the summary sat on the card itself. Retrying in it is legal-repository-import.retry.

```example
id: legal-repository-import.x.the-summary-for-two-files
rules: [legal-repository-import.r.the-failed-files-summary-words]
case: figures
states: []
given:
  - Priya's upload of 5 files ended with "Draft NDA.docx" not signed by all parties and "Scan 0412.pdf" not read
when: she presses View details, then clicks the Could not be read heading
then:
  - the window reads "Upload details" and "2 of 5 files could not be added."
  - it shows "Not signed by all parties · 1 document failed" and "Could not be read · 1 document failed", both folded
  - after the click, "Scan 0412.pdf" shows greyed out under Could not be read and its chevron points up
proof: none
```

```example
id: legal-repository-import.x.one-reason-opens-by-itself
rules: [legal-repository-import.r.the-failed-files-summary-words]
case: figures
states: []
given:
  - Priya's upload of 4 files ended with "Draft NDA.docx", "Side letter.pdf" and "MSA v2.docx" not signed by all parties, and nothing else failed
when: she presses View details
then:
  - the window reads "Upload details" and "3 of 4 files could not be added."
  - the only heading, "Not signed by all parties · 3 documents failed", is open with its chevron up, and the three names show under it greyed out
  - one click on the heading folds it
proof: none
```

```example
id: legal-repository-import.x.details-while-it-runs
rules: [legal-repository-import.r.the-failed-files-summary-words]
case: loads-in-pieces
states: [legal-repository-import.s.in-process]
given:
  - Priya's upload of 9 files has checked 2, which passed and show in no list yet, and "Draft NDA.docx" has just failed as not signed by all parties
when: she presses Show progress on the card, then "View all 6 files"
then:
  - the window reads "Upload details" and "6 files upload in process · 1 failed"
  - "Not signed by all parties · 1 document failed", with its red mark, comes first, then the label "Uploading · 6 files" and the first five of the 6 files, each with a spinner, then "View all 6 files"
  - after the click all 6 show and the link reads "Show fewer"; the title and the footer stay put while the list scrolls, and Retry in the footer is off
  - read back: when the batch ends, the subtitle turns to "1 of 9 files could not be added.", "Uploading · 6 files" is gone, and the 8 added files show in the list together
proof: none
```

#### legal-repository-import.r.upload-details-closes-only-by-close-or-retry · Upload details closes only by Close or the footer's Retry
**While** Upload details is open, **the system shall** close it only by Close or the footer's Retry (until 2026-11-17 named Retry all), doing nothing on Escape or a click outside it; after Close the card stays in the corner with its updated summary until the uploader closes it.

```rule
id: legal-repository-import.r.upload-details-closes-only-by-close-or-retry
ears: state
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.x.escape-keeps-the-window]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "The Upload details window closes only through Close or Retry all."
  - pm:request-2026-11-15-repository-upload-corner.md "Pressing Escape or clicking outside the window does nothing."
  - pm:request-2026-11-15-repository-upload-corner.md "After Close, the progress card stays in the corner with its updated summary, until the person closes it."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "The button is called Retry and works as Retry all did."
```

The prototype closes it on Escape and on a click outside; the request decides, so it does not.

```example
id: legal-repository-import.x.escape-keeps-the-window
rules: [legal-repository-import.r.upload-details-closes-only-by-close-or-retry]
case: keyboard
states: []
given:
  - Priya has Upload details open
when: she presses Escape, clicks the dimmed page, then presses Close
then:
  - Escape and the click do nothing
  - Close closes it, and the card still reads "Processing completed" with its summary
proof: none
```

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
answer: none of the options as written — one group per reason, headed "X files couldn't be uploaded: <reason>", each with a dropdown of its files: decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip". It replaces his earlier answers on this question (a single heading and a line per file). dec.2026-11-15.upload-in-the-corner-with-upload-details carries it
```

```question
id: q.legal-repository-import-a-retried-file-in-the-list
blocks: [legal-repository-import.r.a-retried-file-shows-no-in-process-row]
ask: Retry closes the card, so a retried file has no line on it while it is checked again. Does its uploader see it as an In process row in the list meanwhile?
options: [yes, at the top of their list, the same as any upload; no, nothing shows until the message after the retry]
recommended: yes, at the top of their list, the same as any upload
default_if_no_answer: yes, at the top of their list, the same as any upload
door: two-way
level: edge
who: [product]
status: answered
answer: a file retried in Upload details shows its spinner on its row and no In process row; the files Retry all sends show as In process rows, as any upload — pm:request-2026-11-15-repository-upload-corner.md "Clicking it shows a short spinner, then a tick (“Added”) or a cross (“Failed again”)." (dec.2026-11-15.upload-in-the-corner-with-upload-details)
```

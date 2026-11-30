---
id: legal-document.add
kind: action
thing: legal-document
verb: create
title: Add a document to a request, or a new version to a document, and only a Word .docx
feature: feat.intake-documents.scope.first-draft
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.request-page.upload-document, screen.request-page.version-upload-dialog, screen.request-form.submit]
started_by: []
touches: [legal-document.l.request, legal-activity.l.request]
writes_fields: [legal-document.f.request-id, legal-document.f.title, legal-document.f.source, legal-document.f.shared, legal-document.f.current-version, legal-document.f.locked, legal-document.f.removed, legal-document.f.versions, legal-document.f.artifact-id]
writes_history: [kind.legal-activity-ev.version]
edits_kinds: []
reads: [legal-request]
status: draft
old_ids: []
---

# Add a document to a request, or a new version to a document, and only a Word .docx

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-add.md](../../answers/legal-document-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Document | Add` brings a document onto a request. Given a request, it makes a new document from an uploaded file or from a template's first draft; given a document, it puts the uploaded file on it as the next version. Three controls reach it: Upload a document at the bottom of the Documents tab, Upload in the Upload v<n> dialog that Upload a New Version opens from a document's ⋯ menu and from its version menu, and Submit Request on the New Request dialog. Submit Request calls it once per template picked and once per file put under Their paper.

Since 2026-10-30 the only file it takes is a Word .docx ([dec.2026-10-30.documents-are-docx-only](../../decisions/dec.2026-10-30.documents-are-docx-only.md), LB-192). That rule, its refusal and its words are what this page was written for. The rest of the action is written as the code does it today, at the depth the refusal needs; nothing about it is decided here beyond the .docx rule, and what is unsettled is asked in section 8.

## 2. Rules

#### legal-document.add.r.refuses-a-file-that-is-not-a-docx · A file that is not a .docx is refused, and nothing is written
**If** the file to add is not a Word .docx — its name does not end in `.docx`, in any case, or it carries a file type that is neither Word's .docx type nor the generic `application/octet-stream` — **then the system shall** refuse it before it reads, uploads or writes anything, saying `Only Word .docx files can be added. <file name> was not added.`, and **shall** do the same for a new version as for a new document. On the screen the refusal comes before the upload, so a refused file never reaches storage; in a pick of several files the .docx files are added and the refused ones are named in one message.

```rule
id: legal-document.add.r.refuses-a-file-that-is-not-a-docx
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.title]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-30.documents-are-docx-only
questions: []
examples: [legal-document.add.x.a-pdf-is-refused, legal-document.add.x.a-mixed-pick-adds-only-the-docx]
proofs: []
sources:
  - pm:answers.md "a request accepts only Word .docx documents, and .doc, .pdf, .rtf, .txt and .odt are refused"
  - pm:answers.md "a new version of an existing document must be a .docx too"
  - pm:answers.md "it is enforced on the screen and on the server, so the chat agent or a crafted call cannot get round it"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "LB-192: a request takes only Word .docx files, as a new document and as a new version"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "boolean badName = !name.toLowerCase().endsWith('.docx')"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "Only Word .docx files can be added."
  - fe:data/docxOnly.ts "export const DOCX_ACCEPT = `.docx,${DOCX_MIME}`"
  - fe:data/docxOnly.ts "export function splitDocx<T extends { name: string }>(picked: T[])"
  - fe:clavia/intake/RequestPage.tsx "accept={DOCX_ACCEPT}"
```

**Both halves are built.** `Legal Document | Add` refuses a file that is not a .docx as its first
step and writes nothing, so the chat agent and a call made without the screen are refused too. On the
screen (LB-192), every picker that adds a document or a version offers .docx only, and a file that is
not a .docx is named with the server's own words and never uploaded; when several are picked, the
.docx files are added and the rest are named in one message.

The refusal is the run's first step, so it wins over every other refusal below: a .pdf sent for a deleted document is refused as a .pdf. A template's draft carries no file, so the check has nothing to test there. A document already stored in another format is not touched (legal-document.r.a-stored-document-in-another-format-stays-as-it-is).

#### legal-document.add.r.a-file-becomes-a-document-or-the-next-version · A file becomes a new document, or the next version of the one it was put on
**When** a .docx is added to a request, **the system shall** make one document titled with the file's name less its extension, holding the file as version 1; **when** it is added to a document, **the system shall** put it on that document as the next version, named for whose paper it is; **and** in both cases it **shall** write one Version line on the request's thread.

```rule
id: legal-document.add.r.a-file-becomes-a-document-or-the-next-version
ears: event
uses: [legal-document.f.request-id, legal-document.f.title, legal-document.f.versions, legal-document.f.current-version]
cases: []
states: [legal-document.s.live]
status: today
decision: none
questions: []
examples: [legal-document.add.x.a-docx-is-the-next-version]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "title = doc.title ? str(doc.title) : fname.replaceAll"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "Our revision"
  - fe:clavia/intake/RequestPage.tsx "await addDocument({ documentId: d.id, file: toLegalFile(f), whose, name: v.name || undefined })"
```

#### legal-document.add.r.the-first-version-is-named-for-the-document · A document's first version reads "<document name> v1"
**When** a document's first version has no name a person gave it, **the system shall** name it for the document, "<document name> v1" — the document's title without its file extension, then v1 — wherever the request page names a version: the version list, the version button's tip, the line above an older version, and the Compare, Send for signature and Email pickers. **The system shall** show a name a person gave v1, by Rename v1 or on upload, as given, and **shall** leave every later version's name as it is.

```rule
id: legal-document.add.r.the-first-version-is-named-for-the-document
ears: event
uses: [legal-document.f.title, legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-the-first-version-is-named-for-the-document]
examples: [legal-document.add.x.each-first-version-is-named-for-its-document]
proofs: []
sources:
  - pm:answers.md "Still not changed, the first version name should be '[Document name] v1'"
  - pm:answers.md "a document's first version is named for the document"
  - fe:clavia/intake/versionName.ts "return doc ? `${doc} v1` : name || 'Version 1'"
```

**Built 2026-11-05 (LB-437), on the screen.** `Legal Document | Add` still stores the same automatic
name on every first version — "First draft" for a template, "Uploaded" or "<counterparty>’s draft"
for a file, "Clavia’s draft", "Our version" or "Their version" for a text — so the request page
reads a first version still carrying one of those as "<document name> v1"
(`fe:clavia/intake/versionName.ts "const AUTO_FIRST"`), which covers every document already stored.
A person who renames v1 to one of those exact words sees "<document name> v1" again; that is the
one cost of reading the stored name rather than a flag. The thread's Version line keeps the name the
automation wrote, under legal-document.r.a-version-line-keeps-the-name-it-quotes. Storing
"<document name> v1" in the first place is the developers' gap f.2026-11-05-first-version-stored-with-a-shared-name.

#### legal-document.add.r.refuses-a-deleted-document · No version goes on a deleted document
**If** the document a new version is put on has been deleted, its row gone or marked removed, **then the system shall** refuse with the reason "that document was deleted" and the code `document_deleted`, before any refusal that asks which request, and write nothing; **if** neither a request nor a document is named, **or** neither a template nor a file is given, **then it shall** refuse too.

```rule
id: legal-document.add.r.refuses-a-deleted-document
ears: unwanted
uses: [legal-document.f.removed, legal-document.f.request-id]
cases: [outside]
states: [legal-document.s.removed]
status: decided
decision: dec.2026-11-30.a-version-on-a-deleted-document-is-refused
questions: []
examples: [legal-document.add.x.a-docx-is-the-next-version, legal-document.add.x.a-version-on-a-document-deleted-in-another-tab]
proofs: [proof.add-a-version-on-a-document-deleted-in-another-tab-is-refused]
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "if (askedDoc && (!doc.id || doc.removed == true)) { out.error = 'that document was deleted'; out.code = 'document_deleted'; return out }"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "which request? give requestId (or the documentId of one of its documents)"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "nothing to add: give templateKey or file"
```

**Built 2026-12-01 (Atlas LB-1204), Legal Document | Add v55 on QA**, decided by engineering
(dec.2026-11-30.a-version-on-a-deleted-document-is-refused). A delete takes the document's row away, so
until then Add read no row, skipped the refusal (it fired only for a row still there and marked removed)
and answered "which request? give requestId (or the documentId of one of its documents)". Now a
`documentId` that reads no row, or a row marked removed, is refused with those words and `document_deleted`
before that fall-through; a .docx check and the who-may check still come first. The Upload v<n> dialog
shows the reason in its red step with Try again and Close, as legal-document.add.r.an-upload-shows-the-working-card
says. Removing the file the upload already stored is not part of this: it waits on a proven remove call
(dec.2026-11-11.a-failed-add-removes-what-it-made).

Until 2026-11-04 this rule also refused a comparison. That half was the code's own behaviour with no
PM decision behind it, and the PM ruled the other way: see the next rule.

#### legal-document.add.r.a-comparison-takes-new-versions · A comparison takes new versions like any document
**The system shall** take a new version on a comparison document exactly as on any other document — the same upload, the same naming, the same Version line — and **shall not** refuse one for its kind.

```rule
id: legal-document.add.r.a-comparison-takes-new-versions
ears: ubiquitous
uses: [legal-document.f.kind, legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.add.x.a-docx-is-the-next-version]
proofs: []
sources:
  - pm:request-2026-11-04-comparisons-stay-editable.md "keep comparisons editable"
  - pm:answers.md "a comparison takes new versions and is edited like any document"
```

**Built 2026-11-05 (LB-480).** The PM ruled with the code's refusal in front of her, and the refusal
is gone: `Legal Document | Add` takes a new version on a comparison like on any document, and
`Legal Document | Compare` gives a new comparison an editable doc of its own (a new document holds the
newer side's words; a new version names the document's own doc as that version) and compares a
comparison like any version once it has text (`be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "a comparison is compared like any version once it has text"`).
A comparison saved before that has no text to compare until its next version, and Compare refuses it
saying so. The backend half of `f.2026-11-04-comparison-still-refused-a-new-version` in
`prd-work/findings.md` is closed, and so is its app half (LB-480, 2026-11-05): the page offers Upload a New Version on a comparison, types into one, and lists one in Compare once it has text. What the ruling did not settle is in
q.legal-document-comparisons-stay-editable's answer: who may edit a comparison is the same as any
document, and the generated redline does not regenerate — a comparison's later versions are
whatever a person saves, the mechanics the developers'.

#### legal-document.add.r.an-upload-shows-the-working-card · An upload shows the working card where the document will open, red with Try again when it fails
**While** a file goes onto a request as a new document, **the system shall** show the working card in the document pane, when the pane is open: Reading <counterparty's first name>’s <file> (Reading <file> with no counterparty), with the file and its size under it, then Uploading ticked with the size, Reading the document ticked with DOCX, and Finding the parties, dates and governing law ticked with the counterparty; **while** a file goes on as a document's next version, **the system shall** show it in the Upload v<n> dialog: Adding v<n> of <document>, with the counterparty and replaces v<n-1> under it, then Uploading v<n> ticked with the size, Finding what changed from v<n-1> ticked with the version's name, and Checking approval rules ticked with none. **If** the upload or the Add fails, **then the system shall** turn that step red with the reason and offer Try again — the same upload, or the same Add of the file already uploaded — and Close.

```rule
id: legal-document.add.r.an-upload-shows-the-working-card
ears: complex
uses: [legal-document.f.versions, legal-document.f.title]
cases: [call-fails, part-done]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.working-card-which-waits, q.working-card-on-a-failure, q.working-card-still-working-line]
examples: [legal-document.add.x.a-new-version-is-refused-and-tried-again, legal-document.add.x.their-paper-goes-in-with-the-pane-open]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "2> a red step with Try again"
  - pm:answers.md "4> yes"
  - proto:src/modules-work.js "['Finding the parties, dates and governing law', law || r.counterparty || '']];"
  - proto:src/modules-work.js "['Checking approval rules', (typeof mxApprovalRules"
  - fe:clavia/shared/waitCards.ts "{ label: 'Finding the parties, dates and governing law', meta: law || counterparty || undefined },"
  - fe:clavia/shared/waitCards.ts "{ label: 'Checking approval rules', meta: 'none' },"
  - fe:clavia/intake/RequestPage.tsx "const addingHere = adding && adding.requestId === r.id && doc && !docHidden && !workHere ? adding : null"
  - fe:clavia/intake/UploadVersionDialog.tsx "onRetry={() => void go(run)}"
```

**Built 2026-11-11 (LB-559).** Uploading stays turning until the upload answers, and ticks then, because the app knows it
then; the Add answers once, so its two steps move on one every 0.95 s and the last keeps turning
until it answers. After 8 s on one step the card says Still working. Long contracts can take up to
a minute.: the prototype's upload says Scanned PDFs take longer to read.
(`proto:src/modules-work.js "slow: 'Scanned PDFs take longer to read.',"`), and a request takes
no PDF (legal-document.add.r.refuses-a-file-that-is-not-a-docx), so the upload uses the line the
PM said yes to. The app has no approval rules, so Checking approval rules ticks with none, as the
prototype's does when there are none.

A new document's card stands in the pane only while the pane is open, as the prototype's does.
With the pane shut, the Upload a document control says Uploading… and then Adding…, and a failure
is the toast it was before (`<file> could not be added to RQ-…`, with the reason). In a pick of
several files the card follows each file in turn, Uploading ticked for all once the upload
answers; a failure stops the run at that file, Try again goes on from it, and Close ends the run
there, so the files after it are not added, and a toast says how many. The version's card is in the Upload v<n> dialog,
which LB-342 keeps open until the version is in: Close on a failure brings back the form with the
typed name and comment, and a Try again after a refused Add adds the file already uploaded instead
of uploading it again. A refused .docx check comes before any card, as before.

#### legal-document.add.r.each-new-version-gets-its-own-editable-doc · Every version gets its own editable doc, the versions stored before included
**When** a version is added once every version is editable — a new document's first version, from a file or from a template's first draft, or the next version of a document — **the system shall** make that version its own editable doc from its words and keep the handle with that version, so it can still be typed into after newer versions come; the version before **shall** keep its own editable doc and its words as they are, and **shall not** have its text replaced by the new version's. A version stored before every version was editable **shall** get an editable doc of its own too, made from the words it was stored with, so it is typed into like any other (dec.2026-11-09.every-version-is-editable-the-stored-before-included); the newest of them keeps the document's live doc instead (legal-document.add.r.the-last-version-stored-before). A comparison kept as a new version is a version added like any other, so it gets its own editable doc, made from the comparison's marked words so its differences stay tracked changes (legal-document.r.a-comparison-is-born-as-tracked-changes). When a stored version's doc is made is the developers', and what happens when it cannot be is legal-document.add.r.a-stored-versions-doc-cannot-be-made. Not built yet: today a document has one editable doc, the newest version's, and an upload replaces its text.

```rule
id: legal-document.add.r.each-new-version-gets-its-own-editable-doc
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-09.every-version-is-editable-the-stored-before-included
questions: [q.every-version-editable-storage, q.legal-document-every-version-is-editable-independently]
examples: [legal-document.add.x.v4-keeps-its-own-doc-when-v5-comes, legal-document.add.x.v1-stored-before-is-made-editable]
proofs: []
sources:
  - pm:answers.md "only versions added from now on are editable; versions stored today stay read only and get no editable copy"
  - pm:answers.md "every version of a document is editable, the versions stored before included"
```

**Being built on LB-561 (PR #506, a draft, not merged; its backend is a saved draft on the QA
solution, not deployed).** A stored version with no doc of its own is given one the first time legal
opens it for editing, in the browser or in Word, through `Legal Document | Add` with
`op: "ownDoc"`, the document and the version's place; the call adds no version and changes no other
one, and a second call for the same version does nothing. The page shows "Making v<n> editable…"
meanwhile. A comparison kept with Compare's New version gets its own doc from the comparison's marked
words (`markedMarkdown`). Neither is in this repo's code yet, so neither is quoted as a source here;
see f.2026-11-12-stored-versions-get-their-doc-on-first-open in `prd-work/findings.md`.

#### legal-document.add.r.a-stored-versions-doc-cannot-be-made · A stored version's editable doc cannot be made
**If** a version stored before every version was editable is to be given its own editable doc and the doc cannot be made, **then the system shall** do what q.legal-document-add-a-stored-versions-doc-cannot-be-made decides. The recommended option, the way LB-561's build (PR #506) does it: the version stays read only, as stored, with the line "v<n> could not be made editable: <the reason>" and Try again; nothing is written to any version. Not built yet.

```rule
id: legal-document.add.r.a-stored-versions-doc-cannot-be-made
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails]
states: [legal-document.s.live]
level: edge
status: unknown
decision: none
questions: [q.legal-document-add-a-stored-versions-doc-cannot-be-made]
examples: [legal-document.add.x.v1-cannot-be-made-editable]
proofs: []
sources:
  - pm:answers.md "every version of a document is editable, the versions stored before included"
```

#### legal-document.add.r.a-new-version-is-the-next-after-the-newest · A new version is always the next after the newest, whichever version is on show
**When** a new version is uploaded to a document while an older version is on show, **the system shall** add it as the next number after the newest, exactly as when the newest is on show, and **shall** leave every older version, and the words typed into it, as they are. Not built yet as a case of its own: today only the newest can be typed into.

```rule
id: legal-document.add.r.a-new-version-is-the-next-after-the-newest
ears: event
uses: [legal-document.f.versions, legal-document.f.current-version]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.every-version-stays-editable-when-saved
questions: [q.every-version-editable-saving]
examples: [legal-document.add.x.an-upload-while-v2-is-on-show]
proofs: []
sources:
  - pm:answers.md "every version stays editable, and Save version still adds the next version from the newest"
```

#### legal-document.add.r.the-last-version-stored-before · The newest version stored before every version was editable keeps its live doc and stays editable
**When** the first version is added to a document after every version became editable, on top of a newest version that was stored before then and holds the document's one live doc, **the system shall** keep that live doc as that version's own editable doc, with the words typed into it in place, so the version stays editable like one added since, and **shall** give the new version an editable doc of its own (legal-document.add.r.each-new-version-gets-its-own-editable-doc); no snapshot is taken and nothing is read only. Every other version stored before gets an editable doc of its own as well (dec.2026-11-09.every-version-is-editable-the-stored-before-included). Not built yet.

```rule
id: legal-document.add.r.the-last-version-stored-before
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [changed-while-open]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
questions: [q.legal-document-add-the-last-version-stored-before]
examples: [legal-document.add.x.v3-was-the-newest-when-the-feature-came]
proofs: []
sources:
  - pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it"
  - pm:answers.md "only versions added from now on are editable; versions stored today stay read only and get no editable copy"
```

#### legal-document.add.r.a-versions-editable-doc-cannot-be-made · The new version's editable doc cannot be made
**If** the file of a new version, or of a new document's first version, is stored but its own editable doc cannot be made (the doc call fails, or the .docx has no words in it), **then the system shall** add nothing: an existing document **shall** get no new version and a new document **shall not** be made, no version **shall** name the stored file, and the person **shall** be told the version could not be added and why (for an empty file, that it has no text) and may try again; what the run already made is removed as legal-document.add.r.a-failed-add-removes-what-it-made says. A comparison, a PDF and the signed PDF DocuSign adds get no editable doc by design and are added as today. Not built yet: today the version is added with no editable doc and its text cut at 200,000 characters.

```rule
id: legal-document.add.r.a-versions-editable-doc-cannot-be-made
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails, part-done, empty-input]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made
questions: [q.legal-document-add-a-versions-editable-doc-cannot-be-made]
examples: [legal-document.add.x.the-editable-doc-fails]
proofs: []
sources:
  - pm:answers.md "nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again"
  - pm:answers.md "only versions added from now on are editable; versions stored today stay read only and get no editable copy"
```

#### legal-document.add.r.a-failed-add-removes-what-it-made · A failed add removes what it made and says it failed
**If** an add stops part way and adds no version (the editable doc cannot be made, or the doc is made but the version write fails or loses a race), **then the system shall** in the same run remove the uploaded file it stored, **shall** remove the editable doc it made once the platform's erase call is proven to exist (o.06), and **shall** tell the person the add failed. Until that erase call is proven, removing the doc is the one step that stays blocked: the build **shall not** ship an add that makes a per-version doc it cannot remove. Not built yet: today nothing is removed.

```rule
id: legal-document.add.r.a-failed-add-removes-what-it-made
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [part-done]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-failed-add-removes-what-it-made
questions: [q.legal-document-add-a-doc-left-when-the-version-write-fails]
examples: [legal-document.add.x.a-failed-write-leaves-nothing]
proofs: []
sources:
  - pm:answers.md "the same run removes what it made, the stored file and the editable doc"
  - pm:answers.md "2A, but give user the message that it failed"
```

Apoorva Ankit chose this on Atlas LB-561 on 2026-11-11, in his words "2A, but give user the message that it failed" (dec.2026-11-11.a-failed-add-removes-what-it-made).

#### legal-document.add.r.who-may-add · Only legal adds a document or a version, plus the person who asked while they submit
**When** `Legal Document | Add` is called, **the system shall** run it only for a person on the Legal side (the Legal access role, at any level; a Non-Legal Admin and a share role Admin do not count, dec.2026-11-19.side-and-level-roles-given-by-six-teams), and **shall** refuse every other caller, the deal team and the person who asked included, with the reason, adding nothing and making no editable doc. The person who asked adds papers only while they submit: Submit Request from the New Request dialog **shall** itself add their templates and Their paper in the same run that makes the request, with no new stored field, so a later Add by them is refused; a paper that fails in that run fails the whole submission, which is undone and the person told, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says. The check **shall** be made by the automation from the platform's caller, not from what the caller passes. Not built yet: today Add checks nothing about who calls it, and the dialog calls Add once per paper after the request is made.

```rule
id: legal-document.add.r.who-may-add
ears: event
uses: [legal-document.f.request-id, legal-document.f.versions]
cases: [who-may]
states: [legal-document.s.live]
level: main
status: decided
decision: dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting
questions: [q.legal-document-add-who-may, q.legal-document-add-who-is-still-submitting]
examples: [legal-document.add.x.only-legal-and-the-asker-at-submit-add]
proofs: []
sources:
  - pm:answers.md "legal only, plus the person who asked while they submit"
  - pm:answers.md "the submit call itself adds the asker's templates and files in the same run that makes the request"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

## 3. Examples

```example
id: legal-document.add.x.their-paper-goes-in-with-the-pane-open
rules: [legal-document.add.r.an-upload-shows-the-working-card]
case: part-done
states: [legal-document.s.live]
given:
  - RQ-1052 is with Acme Ltd, and its MSA is open in the document pane
when: Grace uploads Acme NDA.docx, 48 KB, with Upload a document
then:
  - the pane shows the working card, Reading Acme’s Acme NDA, with Acme NDA.docx · 48 KB under it
  - Uploading ticks with 48 KB when the upload answers; Reading the document ticks with DOCX; Finding the parties, dates and governing law turns until the Add answers, then ticks with Acme Ltd
  - every step stays ticked a moment, the card goes, and the toast says Acme NDA is on RQ-1052
  - with the pane shut, no card shows: the control says Uploading…, then Adding…, as before
  - read back: the Documents tab lists Acme NDA, and opening it shows its v1
proof: none
```

```example
id: legal-document.add.x.a-new-version-is-refused-and-tried-again
rules: [legal-document.add.r.an-upload-shows-the-working-card]
case: call-fails
states: [legal-document.s.live]
given:
  - RQ-1052's MSA is at v2, and Grace picks Acme Markup.docx, 2.4 MB, with Upload a New Version
when: Grace presses Upload, and `Legal Document | Add` refuses it
then:
  - the dialog shows the working card, Adding v3 of MSA, with Acme Ltd · replaces v2 under it
  - Uploading v3 ticks with 2.4 MB; the running step turns red with the automation's reason
  - Try again adds the same uploaded file again, from that step; Close brings back the form with Acme’s markup and the typed comment
  - read back: after a Try again that goes in, the version list shows v3, Acme’s markup, and its comment is on the thread
proof: none
```

```example
id: legal-document.add.x.a-pdf-is-refused
rules: [legal-document.add.r.refuses-a-file-that-is-not-a-docx]
case: outside
states: []
given:
  - RQ-1052 has one document, the Northwind NDA
when: Ana picks Northwind-MSA.pdf under Upload a document, and later Clavia, asked in the chat, calls the same automation with Northwind-SOW.rtf
then:
  - the screen says "Only Word .docx files can be added. Northwind-MSA.pdf was not added." and uploads nothing
  - the automation answers Clavia with "Only Word .docx files can be added. Northwind-SOW.rtf was not added." and writes nothing
  - RQ-1052 still has one document and no new thread line
proof: none
```

```example
id: legal-document.add.x.a-mixed-pick-adds-only-the-docx
rules: [legal-document.add.r.refuses-a-file-that-is-not-a-docx]
case: outside
states: []
given:
  - Roger is filling in New Request and picks three files under Their paper at once
when: the three are Northwind-NDA.DOCX, Northwind-NDA.pdf and Notes.txt
then:
  - one message says "Only Word .docx files can be added. Northwind-NDA.pdf and Notes.txt were not added."
  - Northwind-NDA.DOCX is uploaded and, on Submit Request, becomes the request's document
proof: none
```

```example
id: legal-document.add.x.a-docx-is-the-next-version
rules: [legal-document.add.r.a-file-becomes-a-document-or-the-next-version, legal-document.add.r.refuses-a-deleted-document, legal-document.add.r.a-comparison-takes-new-versions]
case: outside
states: [legal-document.s.live]
given:
  - the Northwind NDA on RQ-1052 has two versions, and a comparison of them sits beside it
when: Ana picks Upload a New Version on the NDA with Northwind-NDA-v3.docx and uploads it as Northwind's markup, then does the same on the comparison with Northwind-NDA-marked.docx
then:
  - the NDA gets version 3, named as Northwind's markup, and one Version line goes on the thread
  - the comparison gets its next version the same way, with its own Version line
  - today the deployed automation refuses the comparison and writes nothing, which is the gap and not the rule
  - read back: the NDA's version badge on the Documents tab, opened next, reads v3
proof: none
```

```example
id: legal-document.add.x.a-version-on-a-document-deleted-in-another-tab
rules: [legal-document.add.r.refuses-a-deleted-document]
case: deleted-link
states: [legal-document.s.removed]
given:
  - RQ-1052's MSA is at v2, and Grace has RQ-1052's Documents tab open in two tabs
when: Grace deletes the MSA in the second tab, then in the first tab, with no reload, picks Upload a New Version on it with Acme Markup.docx and presses Upload
then:
  - the Upload v3 dialog's running step turns red with "that document was deleted"
  - no version and no new document is written, and no Version line goes on the thread
  - read back: after a reload the Documents tab no longer lists the MSA, and the Activity tab's last line is the delete
proof: proof.add-a-version-on-a-document-deleted-in-another-tab-is-refused
```

```example
id: legal-document.add.x.each-first-version-is-named-for-its-document
rules: [legal-document.add.r.the-first-version-is-named-for-the-document]
case: none
states: [legal-document.s.live]
given:
  - RQ-1001 has Mutual NDA, drafted from the template, and acme-schedule, uploaded; each has one version, stored as "First draft" and "Uploaded"
when: Ana opens the version list of each, then uploads v2 of Mutual NDA as Our revision and renames acme-schedule's v1 to "Kim's schedule"
then:
  - Mutual NDA's list reads v1 Mutual NDA v1, and acme-schedule's reads v1 acme-schedule v1 · Latest; no two documents share a v1 name
  - with v2 on, Mutual NDA's list reads v2 Our revision · Latest and v1 Mutual NDA v1, and picking v1 says "You are looking at Mutual NDA v1."
  - acme-schedule's v1 then reads Kim's schedule
  - read back: after a reload of RQ-1001, the Compare and Send for signature pickers name the same versions Mutual NDA v1 and Kim's schedule
proof: none
```

```example
id: legal-document.add.x.v4-keeps-its-own-doc-when-v5-comes
rules: [legal-document.add.r.each-new-version-gets-its-own-editable-doc]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA's newest version is v4, added after every version became editable, and Ana changed "two years" to "three years" in it in place
when: Roger uploads Northwind-NDA-v5.docx with Upload a New Version
then:
  - the version menu ends at v5, and v5 shows the uploaded file's words, editable
  - v4 still shows "three years", and is still editable
  - read back: Ana reloads the request page, opens v4 and types "(mutual)" into its title, and it saves to v4; v5 is unchanged
proof: none
```

```example
id: legal-document.add.x.an-upload-while-v2-is-on-show
rules: [legal-document.add.r.a-new-version-is-the-next-after-the-newest]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1, v2 and v3, all added after every version became editable; Ana has v2 on show and has typed into it
when: Ana uploads Northwind-NDA-v4.docx with Upload a New Version from the version menu
then:
  - the new version is v4, after v3, not a v2.1 or a new v3
  - v2 keeps Ana's typed words
  - read back: after a reload the version menu reads v4, v3, v2, v1, and v2 still shows Ana's words
proof: none
```

```example
id: legal-document.add.x.v3-was-the-newest-when-the-feature-came
rules: [legal-document.add.r.the-last-version-stored-before]
case: changed-while-open
states: [legal-document.s.live]
given:
  - the Acme MSA's newest version is v3, stored before every version became editable; Ana typed into it in place since
when: Roger uploads v4, the first version added since every version became editable
then:
  - v3 keeps the document's live doc as its own, with Ana's words, and stays editable
  - v4 gets its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc)
  - read back: after a reload the version menu ends at v4, and v3 opens with Ana's words in it, editable; v2 and v1 open read only
proof: none
```

```example
id: legal-document.add.x.v1-stored-before-is-made-editable
rules: [legal-document.add.r.each-new-version-gets-its-own-editable-doc]
case: n/a: the stored-before path, not a case
states: [legal-document.s.live]
given:
  - the Acme MSA has v1 and v2, both stored before every version became editable, and v3, added since; v1 has no editable doc of its own
when: Ana, on the legal team, picks v1 in the version menu
then:
  - v1 is given its own editable doc, made from the words it was stored with, and Ana types into it like the newest
  - read back: v1 holds what Ana typed; v2 and v3 read as before, and the MSA still has 3 versions
proof: none
```

```example
id: legal-document.add.x.v1-cannot-be-made-editable
rules: [legal-document.add.r.a-stored-versions-doc-cannot-be-made]
case: call-fails
states: [legal-document.s.live]
given:
  - the Acme MSA's v1 was stored before every version became editable and has no editable doc of its own
when: Ana picks v1, and making v1's editable doc fails
then:
  - what v1 shows and whether Ana may try again is q.legal-document-add-a-stored-versions-doc-cannot-be-made; the recommended option keeps v1 read only with "v1 could not be made editable: <the reason>" and Try again
  - read back: v1's stored words and every other version are unchanged, and no version is added
proof: none
```

```example
id: legal-document.add.x.the-editable-doc-fails
rules: [legal-document.add.r.a-versions-editable-doc-cannot-be-made]
case: call-fails
states: [legal-document.s.live]
given:
  - the Northwind NDA's newest version is v4
when: Roger uploads v5, and making v5's editable doc fails after its file is stored
then:
  - v5 is not added: the Northwind NDA still has v1 to v4, and Roger is told the version could not be added and why, and may try again
  - read back: no version names the file Roger uploaded
proof: none
```

```example
id: legal-document.add.x.a-failed-write-leaves-nothing
rules: [legal-document.add.r.a-failed-add-removes-what-it-made]
case: part-done
states: [legal-document.s.live]
given:
  - the Northwind NDA's newest version is v4
when: Roger uploads v5, its editable doc is made, and the write of v5 onto the version list fails
then:
  - the Northwind NDA still has v1 to v4, and Roger is told the add failed
  - read back: the file Roger uploaded is gone from storage, and once the platform's erase call is proven (o.06) the doc made for v5 is gone too
proof: none
```

```example
id: legal-document.add.x.only-legal-and-the-asker-at-submit-add
rules: [legal-document.add.r.who-may-add]
case: who-may
states: [legal-document.s.live]
given:
  - RQ-1750 has Ana holding the Legal access role, Roger as the person who asked, and Dee on its deal team
when: Roger submits RQ-1750 with Their paper, then Ana, Dee and Roger each upload a .docx to it
then:
  - Roger's paper and Ana's file are added; Roger's paper is added by the submit itself, in the run that makes RQ-1750
  - Dee's upload and Roger's later upload are refused with the reason, and add nothing
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.add~legal-document.l.request | legal-document.l.request | keep | the request is not changed; it gains a document or one of its documents gains a version, and a refused file changes nothing | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | today | see legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.add~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused file writes no line | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | today | see legal-document.add.r.a-file-becomes-a-document-or-the-next-version |

## 5. People part way through
None: adding a document puts nobody into a wait and takes nobody out of one. Once every version is editable, a person typing into the version that was the newest when a new one is uploaded keeps typing into that version, which keeps its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc); someone with it open in Word keeps their own working file of it (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file). For the version that was the newest stored before every version was editable, see legal-document.add.r.the-last-version-stored-before.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.add.k.same-time | same-time | q.legal-document-add-same-time |
| legal-document.add.k.copy | copy | n/a: a document is never copied; a second draft is a second version on the same row |
| legal-document.add.k.outside | outside | legal-document.add.x.a-pdf-is-refused |
| legal-document.add.k.who-may | who-may | legal-document.add.r.who-may-add |
| legal-document.add.k.time | time | n/a: the document or version is written at once |
| legal-document.add.k.call-fails | call-fails | legal-document.add.r.a-versions-editable-doc-cannot-be-made |
| legal-document.add.k.deleted-link | deleted-link | legal-document.add.r.refuses-a-deleted-document |
| legal-document.add.k.empty-input | empty-input | legal-document.add.r.a-versions-editable-doc-cannot-be-made |
| legal-document.add.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| legal-document.add.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs; Upload a document is disabled while a file goes up and while it is added |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.add.t.only-docx | screen.request-page.upload-document | <name> could not be added to RQ-…, and under it Only Word .docx files can be added. <name> was not added. Upload a New Version says <name> could not be added, with the same words under it | true of the request: Legal Document \| Add refused the file and wrote nothing, and the words under the message are the server's own. On the screen the file is refused before it is uploaded, with the same words, so nothing reaches storage | legal-document.add.r.refuses-a-file-that-is-not-a-docx | yes |
| legal-document.add.t.first-version-name | screen.request-page.version-menu-item | <document name> v1, beside v1, on a first version nobody named | true on the screen: the stored name is still the automation's shared "First draft" or "Uploaded", which the page reads as the document's v1; a name a person gave is shown as given | legal-document.add.r.the-first-version-is-named-for-the-document | yes |
| legal-document.add.t.their-paper-hint | screen.request-form.upload-their-paper | Their paper, and under it Upload a Word .docx | true: the picker offers .docx only, and a file that is not a .docx is named and never uploaded (fe:clavia/intake/RequestForm.tsx "<span>Upload a Word .docx</span>"). A PDF stays refused here too: LB-473 asked, and the answer kept .docx only (pm:answers.md "keep .docx only, as decided") | legal-document.add.r.refuses-a-file-that-is-not-a-docx | yes |

## 8. Open questions

```question
id: q.legal-document-the-first-version-is-named-for-the-document
blocks: [legal-document.add.r.the-first-version-is-named-for-the-document]
ask: Every document on a request shows the same name on its first version — "First draft" for a template, "Uploaded" for a file — so the version lists read alike (LB-437). What should a first version be called?
options: [the document's name and v1, "<document name> v1", with a name a person gives v1 kept as given (recommended); keep the automatic names]
recommended: the document's name and v1, "<document name> v1", with a name a person gives v1 kept as given
default_if_no_answer: the document's name and v1, "<document name> v1", with a name a person gives v1 kept as given
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: "<document name> v1" — pm:answers.md "Still not changed, the first version name should be '[Document name] v1'", Hitansh Chandra for the PM on LB-437. Carried by legal-document.add.r.the-first-version-is-named-for-the-document
```

```question
id: q.legal-document-only-docx
blocks: [legal-document.add.r.refuses-a-file-that-is-not-a-docx]
ask: Which files may be added to a request as a document or as a new version of one? The pickers offered .docx, .doc, .pdf, .rtf, .txt and .odt, and the editing is built around a Word .docx.
options: [only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is (recommended); every format the pickers offered before; .docx and .pdf, the pdf as a read-only document]
recommended: only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is
default_if_no_answer: only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is
door: two-way
who: Sujal Aggarwal
status: answered
answer: only Word .docx, and nothing stored is changed (pm:answers.md "yes it is aligned with the docx we will only take that")
```

```question
id: q.legal-document-their-paper-stays-docx-only
blocks: [legal-document.add.r.refuses-a-file-that-is-not-a-docx]
ask: Counterparty paper often arrives as a PDF, and the reference's Their paper tile on the New Request form says Word or PDF (LB-473). Ours says Upload a Word .docx and takes nothing else, under q.legal-document-only-docx. Should Their paper take a PDF?
options: [keep .docx only, as decided: editing, version compare, Word comments and signing all work on a .docx (recommended); take a PDF for Their paper only, stored as a read-only document; take a PDF and convert it to .docx on upload]
recommended: keep .docx only, as decided: editing, version compare, Word comments and signing all work on a .docx
default_if_no_answer: keep .docx only, as decided: editing, version compare, Word comments and signing all work on a .docx
door: two-way
who: Aashima Chopra
status: answered
answer: keep .docx only (pm:answers.md "keep .docx only, as decided"); the tile and the server stay as they are
```

```question
id: q.legal-document-comparisons-stay-editable
blocks: [legal-document.add.r.a-comparison-takes-new-versions]
ask: The book carried "A comparison is read-only: it takes no new version" as a today rule, sourced from the backend alone — the code's own behaviour with no PM decision behind it. Is a comparison read-only, or does it take new versions like any document?
options: [keep comparisons editable: a comparison takes new versions and is edited like any document, and the code's refusal becomes a gap for the developers; keep comparisons read-only, and the code's refusal becomes the decided rule]
recommended: keep comparisons read-only, and the code's refusal becomes the decided rule
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep comparisons editable — pm:request-2026-11-04-comparisons-stay-editable.md "keep comparisons editable, make it my ruling" and pm:answers.md "a comparison takes new versions and is edited like any document". Not the recommended option, and ruled with the code's refusal in front of her, so the refusal is the developers' gap (f.2026-11-04-comparison-still-refused-a-new-version in prd-work/findings.md). She did not say who may edit one — the same people as any document, no special rule — or that the generated redline regenerates: it does not, a comparison's later versions are whatever a person saves, the mechanics the developers'. Carried by legal-document.add.r.a-comparison-takes-new-versions
```

```question
id: q.legal-document-add-who-may
blocks: [legal-document.add.k.who-may]
ask: `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request?
options: [the people on the request — legal, the person who asked and the deal team — and nobody else (recommended); legal only, plus the person who asked while they submit; anybody who may open the request]
recommended: the people on the request — legal, the person who asked and the deal team — and nobody else
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: legal only, plus the person who asked while they submit — pm:answers.md "legal only, plus the person who asked while they submit". Apoorva Ankit, Atlas LB-561, 2026-11-11 ("3B"); not the recommended option. Recorded as dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting, carried by legal-document.add.r.who-may-add
level: main
```

```question
id: q.legal-document-add-who-is-still-submitting
blocks: [legal-document.add.r.who-may-add]
ask: The PM chose that only legal adds a document or a version, plus the person who asked while they submit (dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting). The New Request dialog makes the request first and then calls Add once per template or file, so on the server the asker's Add during the submit looks the same as a later Add by the asker. How is "while they submit" told apart from later?
options: [the submit call itself adds the asker's templates and files in the same run that makes the request, so a later Add by the asker is refused, with no new stored field; a new "submitting until" mark on the request, set when the request is made and cleared when the submit finishes, read by Add; keep today: Add checks no caller, and nothing new is written]
recommended: the submit call itself adds the asker's templates and files in the same run that makes the request, so a later Add by the asker is refused, with no new stored field
default_if_no_answer: keep today: Add checks no caller, and nothing new is written
door: one-way
level: edge
who: Sujal Aggarwal
status: answered
answer: the recommended option — pm:answers.md "the submit call itself adds the asker's templates and files in the same run that makes the request". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.the-submit-run-adds-the-askers-papers, carried by legal-document.add.r.who-may-add
```

```question
id: q.legal-document-add-same-time
blocks: [legal-document.add.k.same-time]
ask: A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen?
options: [the second run reads the list again just before it writes and adds its one version there (recommended); the second run is refused and told the document changed; nothing: the last write wins]
recommended: the second run reads the list again just before it writes and adds its one version there
default_if_no_answer: the second run reads the list again just before it writes and adds its one version there
door: two-way
who: the developers who own the Legal Document automations (LB-68)
status: answered
answer: the second run reads the list again just before it writes and adds its one version there (dec.2026-11-11.a-version-write-reads-the-list-again-first)
level: edge
```

```question
id: q.legal-document-add-the-last-version-stored-before
blocks: [legal-document.add.r.the-last-version-stored-before]
ask: The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?
options: [it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own (recommended); it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)]
recommended: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option — pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.the-last-stored-version-keeps-its-live-doc.
```

```question
id: q.legal-document-add-a-stored-versions-doc-cannot-be-made
blocks: [legal-document.add.r.a-stored-versions-doc-cannot-be-made]
ask: Every version is editable now, the versions stored before included, so a stored version with no editable doc of its own is given one. If that doc cannot be made, what does the person see?
options: [the version stays read only as stored, with "v<n> could not be made editable: <the reason>" and Try again, and nothing is written (recommended); the version opens as a read-only copy with no reason, and the doc is made again at the next open]
recommended: the version stays read only as stored, with "v<n> could not be made editable: <the reason>" and Try again, and nothing is written
default_if_no_answer: the version stays read only as stored, with "v<n> could not be made editable: <the reason>" and Try again, and nothing is written
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-add-a-versions-editable-doc-cannot-be-made
blocks: [legal-document.add.r.a-versions-editable-doc-cannot-be-made]
ask: Once every version is editable, adding a version stores its file and then makes its own editable doc. If the file is stored and the editable doc cannot be made, what happens?
options: [nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again (recommended); the version is added read only, with a line saying it could not be made editable; keep today: the version is added with no editable doc, its stored file named on it and its text cut at 200,000 characters]
recommended: nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again
default_if_no_answer: keep today: the version is added with no editable doc, its stored file named on it and its text cut at 200,000 characters
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again". Apoorva Ankit, Atlas LB-561, 2026-11-11 ("1A"). Recorded as dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made; what the run already made is removed (dec.2026-11-11.a-failed-add-removes-what-it-made)
```

```question
id: q.legal-document-add-a-doc-left-when-the-version-write-fails
blocks: [legal-document.add.r.a-failed-add-removes-what-it-made]
ask: Once every version is editable, if an add stops part way, no version is added and the uploaded stored file, and the editable doc if it was made, are named by nothing. What should happen to them?
options: [the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06); both are recorded as made but unused on the document row, or on the request row for a new document, so that row's delete erases them later; keep today: write nothing and delete nothing]
recommended: the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06)
default_if_no_answer: keep today: write nothing and delete nothing
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, with the failure said — pm:answers.md "2A, but give user the message that it failed". Apoorva Ankit, Atlas LB-561, 2026-11-11. Recorded as dec.2026-11-11.a-failed-add-removes-what-it-made, carried by legal-document.add.r.a-failed-add-removes-what-it-made
```

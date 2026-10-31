---
id: legal-document.add
kind: action
thing: legal-document
verb: create
title: Add a document to a request, or a new version to a document, and only a Word .docx
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.request-page.upload-document, screen.request-page.upload-their-markup, screen.request-page.upload-our-revision, screen.request-form.submit]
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
`Legal Document | Add` brings a document onto a request. Given a request, it makes a new document from an uploaded file or from a template's first draft; given a document, it puts the uploaded file on it as the next version. Four controls reach it: Upload a document at the bottom of the Documents tab, Upload Their Markup and Upload Our Revision on a document's ⋯ menu, and Submit Request on the New Request dialog, which calls it once per template picked and once per file put under Their paper.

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
  - pm:answers.md:91 "a request accepts only Word .docx documents, and .doc, .pdf, .rtf, .txt and .odt are refused"
  - pm:answers.md:91 "a new version of an existing document must be a .docx too"
  - pm:answers.md:91 "it is enforced on the screen and on the server, so the chat agent or a crafted call cannot get round it"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:496 "LB-192: a request takes only Word .docx files, as a new document and as a new version"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:496 "boolean badName = !name.toLowerCase().endsWith('.docx')"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:496 "Only Word .docx files can be added."
```

**The server half is built; the screen half is not on main yet.** `Legal Document | Add` refuses a
file that is not a .docx as its first step and writes nothing, so the chat agent and a call made
without the screen are refused today. The pickers on main still offer six formats
(.docx, .doc, .pdf, .rtf, .txt and .odt), so a .pdf picked on the Documents tab is uploaded to
storage first and only then refused by the server, and the screen shows the server's words under
"could not be added". Refusing on the screen before the upload is LB-192's app change, which is an
open pull request (#122) and not on main; until it lands the "before it uploads" half of this rule
is a code gap.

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
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:1267 "title = doc.title ? str(doc.title) : fname.replaceAll"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:1267 "Our revision"
  - fe:clavia/intake/RequestPage.tsx:861 "await addDocument({ documentId: d.id, file: toLegalFile(f), whose })"
```

#### legal-document.add.r.refuses-a-deleted-document-or-a-comparison · No version goes on a deleted document or on a comparison
**If** the document a new version is put on has been deleted, or is a comparison, **then the system shall** refuse and write nothing; **if** neither a request nor a document is named, **or** neither a template nor a file is given, **then it shall** refuse too.

```rule
id: legal-document.add.r.refuses-a-deleted-document-or-a-comparison
ears: unwanted
uses: [legal-document.f.removed, legal-document.f.kind, legal-document.f.request-id]
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: none
questions: []
examples: [legal-document.add.x.a-docx-is-the-next-version]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:1267 "a comparison is read-only: it takes no new version"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:1267 "which request? give requestId (or the documentId of one of its documents)"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_6.json:1267 "nothing to add: give templateKey or file"
```

## 3. Examples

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
rules: [legal-document.add.r.a-file-becomes-a-document-or-the-next-version, legal-document.add.r.refuses-a-deleted-document-or-a-comparison]
case: outside
states: [legal-document.s.live]
given:
  - the Northwind NDA on RQ-1052 has two versions, and a comparison of them sits beside it
when: Ana picks Upload Their Markup on the NDA with Northwind-NDA-v3.docx, then tries the same on the comparison
then:
  - the NDA gets version 3, named as Northwind's markup, and one Version line goes on the thread
  - the comparison refuses: it takes no new version, and nothing is written
  - read back: the NDA's version badge on the Documents tab, opened next, reads v3, and the comparison still has no new version
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.add~legal-document.l.request | legal-document.l.request | keep | the request is not changed; it gains a document or one of its documents gains a version, and a refused file changes nothing | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | today | see legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.add~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused file writes no line | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | today | see legal-document.add.r.a-file-becomes-a-document-or-the-next-version |

## 5. People part way through
None: adding a document puts nobody into a wait and takes nobody out of one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.add.k.same-time | same-time | q.legal-document-add-same-time |
| legal-document.add.k.copy | copy | n/a: a document is never copied; a second draft is a second version on the same row |
| legal-document.add.k.outside | outside | legal-document.add.x.a-pdf-is-refused |
| legal-document.add.k.who-may | who-may | q.legal-document-add-who-may |
| legal-document.add.k.time | time | n/a: the document or version is written at once |
| legal-document.add.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| legal-document.add.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs; Upload a document is disabled while a file goes up and while it is added |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.add.t.only-docx | screen.request-page.upload-document | <name> could not be added to RQ-…, and under it Only Word .docx files can be added. <name> was not added. Upload Their Markup and Upload Our Revision say <name> could not be added, with the same words under it | true of the request: Legal Document \| Add refused the file and wrote nothing, and the words under the message are the server's own. The file was already uploaded to storage before the refusal, because on main the picker still offers six formats; refusing before the upload is LB-192's app change, an open pull request (#122) | legal-document.add.r.refuses-a-file-that-is-not-a-docx | yes |
| legal-document.add.t.their-paper-hint | screen.request-form.upload-their-paper | Their paper, and under it Drop or upload Word or PDF | not true: a PDF, or a .doc, is uploaded and then refused when Submit Request adds it, so the request is made without it and the file is named among those that could not be added. The hint promises a format the server refuses; LB-192's app change (#122) rewrites it | legal-document.add.r.refuses-a-file-that-is-not-a-docx | no |

## 8. Open questions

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
answer: only Word .docx, and nothing stored is changed (pm:answers.md:91 "yes it is aligned with the docx we will only take that")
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
status: open
answer: none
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
status: open
answer: none
```

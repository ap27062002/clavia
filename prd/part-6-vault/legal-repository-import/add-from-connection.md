---
id: legal-repository-import.add-from-connection
kind: action
thing: legal-repository-import
verb: create
title: Add signed files from SharePoint or Google Drive through the company connection
feature: feat.repository-add.scope.add-from-drive
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-sharepoint-picker.confirm, screen.repository-google-drive-picker.confirm]
started_by: []
touches: [legal-repository-import.l.started-by]
writes_fields: [legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.batch, legal-repository-import.f.state, legal-repository-import.f.file, legal-repository-import.f.started-by, legal-repository-import.f.created-on]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Add signed files from SharePoint or Google Drive through the company connection

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-add-from-connection.md](../../answers/legal-repository-import-add-from-connection.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user opens Upload and picks SharePoint or Google Drive under "Add from". Microsoft's or
Google's own file picker opens on the one company connection that the platform team set up. The
person picks files, or a folder, and confirms. Each accepted file is copied into the Repository as
one import, In process, from that source, all of one pick in one batch. From there it runs exactly
as an upload does: the same corner card, titled "Importing N files from <source>", the same checks
(legal-repository-import.check). Nothing of this is built yet.

See legal-repository-import.r.drive-files-are-copied-in-once and
legal-repository-import.r.only-single-pdf-doc-or-docx-files for what is brought in.

A picked file Not added because it could not be read can be copied in again from the progress
card, through the same company connection: legal-repository-import.retry.

## 2. Rules

#### legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection · Choosing a source opens its own picker, already signed in
**When** a Legal user picks SharePoint or Google Drive under "Add from", **the system shall** open that source's own file picker, Microsoft's or Google's, already signed in as the company account, with no sign-in step for the person; the person browses and picks there as that picker always works.

```rule
id: legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection
ears: event
uses: [legal-repository-import.f.source]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-11-12.one-company-connection
questions: []
examples: [legal-repository-import.add-from-connection.x.ravi-opens-sharepoint]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Clavia opens the source's"
  - pm:request-2026-11-12-repository.md "The person browses and selects there, the way that picker normally works."
  - pm:request-2026-11-12-repository.md "One company connection"
```

Which sources the menu offers, and whose account it is, is
legal-repository-import.r.files-come-through-the-one-company-connection
(dec.2026-11-12.one-company-connection).

#### legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in · Confirming copies each accepted file in as one import
**When** the person confirms in the picker, **the system shall** copy into the Repository each picked file, and each accepted file inside a picked folder, as one import, In process, with source SharePoint or Google Drive, the file's own name, the person as the one who started it, and one batch shared by the whole pick; it shall then show the same progress card as an upload, with no row in the list for a file until it is added (legal-repository-import.r.a-file-in-process-shows-in-no-row), and start legal-repository-import.check for each.

```rule
id: legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in
ears: event
uses: [legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.batch, legal-repository-import.f.file, legal-repository-import.f.started-by]
cases: [outside, same-time]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.add-from-connection.x.a-folder-of-three, legal-repository-import.add-from-connection.x.two-people-pick-one-file]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "confirming in the picker starts the transfer."
  - pm:request-2026-11-12-repository.md "if the person selects a folder, every file inside it is considered"
  - pm:request-2026-11-12-repository.md "From here it works exactly like an upload: message, progress,"
  - pm:request-2026-11-12-repository.md "Source is set to SharePoint or Google Drive."
```

The card is legal-repository-import.r.progress-is-one-card-per-batch; no separate message shows
(legal-repository-import.r.choosing-files-shows-the-card-at-once).

#### legal-repository-import.add-from-connection.r.cancel-adds-nothing · Cancelling the picker adds nothing
**If** the person cancels the picker, **then the system shall** close it and make no import.

```rule
id: legal-repository-import.add-from-connection.r.cancel-adds-nothing
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.add-from-connection.x.cancelled-picker]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Cancelling closes the picker and adds nothing."
```

#### legal-repository-import.add-from-connection.r.what-a-folders-other-files-show · Only a folder's PDF, DOC and DOCX files are counted, and a warning says the rest were skipped
**When** a picked folder holds files of other types or folders inside it, **the system shall** give them no import, count only the PDF, DOC and DOCX files in "Importing N files from <source>", and show a warning on the corner card that the remaining files were skipped because they were not PDF, DOC or DOCX.

```rule
id: legal-repository-import.add-from-connection.r.what-a-folders-other-files-show
ears: event
uses: [legal-repository-import.f.batch]
cases: [bad-input]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.add-from-connection.x.a-folder-of-three]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Just say uploading x files (and show warning remaining files skipped as they were not pdf, doc, docx) (x are the relevant files)"
  - pm:request-2026-11-12-repository.md "Folders themselves, unsigned files and other file types are not."
```

#### legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied · A file that cannot be copied in is Not added
**If** a picked file cannot be copied in (it was removed or moved at the source after it was picked, or the company connection refuses or does not answer), **then the system shall** make that file's line Not added with "Could not be read", keep nothing of it, and go on with the other files of the pick.

```rule
id: legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied
ears: unwanted
uses: [legal-repository-import.f.reason]
cases: [deleted-link, call-fails, outside]
states: [legal-repository-import.s.not-added]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.add-from-connection.x.a-file-removed-in-sharepoint]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Not added, Could not be read; the other files go on"
  - pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it."
```

## 3. Examples

```example
id: legal-repository-import.add-from-connection.x.ravi-opens-sharepoint
rules: [legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection]
case: outside
states: []
given:
  - the platform team has connected the company's SharePoint account; Ravi, a Legal Junior, has never signed in to SharePoint from the app
when: he picks Upload, then SharePoint
then:
  - Microsoft's own picker opens on the company account, with no sign-in step and no connect dialog
  - read back: Priya, another Legal user, picks SharePoint the next day and browses the same company account
proof: none
```

```example
id: legal-repository-import.add-from-connection.x.a-folder-of-three
rules: [legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in, legal-repository-import.add-from-connection.r.what-a-folders-other-files-show]
case: bad-input
states: [legal-repository-import.s.in-process]
given:
  - the SharePoint folder "Kestrel" holds "Kestrel MSA.pdf", "Kestrel DPA.docx", "Rates.xlsx" and a folder "Old"
when: Ravi picks the folder "Kestrel" and confirms
then:
  - two imports are made, source SharePoint, one batch; the corner card reads "Importing 2 files from SharePoint"
  - the card reads "Importing 2 files from SharePoint", with a warning that the other files were skipped because they were not PDF, DOC or DOCX
  - read back: once their checks pass, the list shows both documents with Source SharePoint
proof: none
```

```example
id: legal-repository-import.add-from-connection.x.two-people-pick-one-file
rules: [legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in]
case: same-time
states: [legal-repository-import.s.in-process]
given:
  - "Alpen MSA.pdf" sits in the company's Google Drive
when: Priya and Ravi each pick it and confirm in the same second
then:
  - two copies are brought in, one import each, in two batches
  - the one added second is named apart as a duplicate by legal-repository-document.add
  - read back: the list shows two documents, both with Source Google Drive
proof: none
```

```example
id: legal-repository-import.add-from-connection.x.cancelled-picker
rules: [legal-repository-import.add-from-connection.r.cancel-adds-nothing]
case: empty-input
states: []
given:
  - Priya has Google's picker open and has ticked two files
when: she presses Cancel in the picker
then:
  - the picker closes, no message shows and no In process row appears
proof: none
```

```example
id: legal-repository-import.add-from-connection.x.a-file-removed-in-sharepoint
rules: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied]
case: deleted-link
states: [legal-repository-import.s.not-added]
given:
  - Ravi picked "Lease.pdf" and "Kestrel MSA.pdf" in SharePoint, and someone deletes "Lease.pdf" there a moment later
when: the copy reaches "Lease.pdf"
then:
  - Upload details lists it under Could not be read, and nothing of it is kept
  - "Kestrel MSA.pdf" goes on through the checks
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.add-from-connection~legal-repository-import.l.started-by | legal-repository-import.l.started-by | keep | the person who picked the files is not changed; each new import names them, so only they see its progress, on their corner card and in Upload details; no one sees a row for it until it is added | legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in | decided | see legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in |

## 5. People part way through
None: no reach row names a part-way state of an import. Each new import enters
legal-repository-import.s.mid-check here, and legal-repository-import.check moves it on.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-import.add-from-connection.k.same-time | same-time | legal-repository-import.add-from-connection.x.two-people-pick-one-file |
| legal-repository-import.add-from-connection.k.copy | copy | n/a: an import is never copied; a file copied in from a source is a new import, not a copy of one |
| legal-repository-import.add-from-connection.k.outside | outside | legal-repository-import.add-from-connection.x.ravi-opens-sharepoint |
| legal-repository-import.add-from-connection.k.outside-value | outside-value | legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection |
| legal-repository-import.add-from-connection.k.who-may | who-may | legal-repository-document.r.only-legal-roles-use-the-repository |
| legal-repository-import.add-from-connection.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-import.add-from-connection.k.time | time | n/a: files are copied in once, when the pick is confirmed; there is no later sync (feat.repository-add.scope.ongoing-sync is out) |
| legal-repository-import.add-from-connection.k.part-done | part-done | n/a: the action writes only imports; a file that cannot be copied is its own Not added line and the others stand on their own |
| legal-repository-import.add-from-connection.k.call-fails | call-fails | legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied |
| legal-repository-import.add-from-connection.k.input-while-busy | input-while-busy | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs |
| legal-repository-import.add-from-connection.k.empty-input | empty-input | legal-repository-import.add-from-connection.r.cancel-adds-nothing |
| legal-repository-import.add-from-connection.k.deleted-link | deleted-link | legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.add-from-connection.t.sharepoint | screen.repository-upload-menu.sharepoint | SharePoint, under Add from | Microsoft's picker opens on the organization's one SharePoint connection; while it is not connected, Settings › Connectors opens on the SharePoint row instead | legal-repository-import.r.files-come-through-the-one-company-connection | yes |
| legal-repository-import.add-from-connection.t.google-drive | screen.repository-upload-menu.google-drive | Google Drive, under Add from | not built yet, so nothing shows today; once built, Google's picker opens on the company connection; shown only while the platform has Google Drive connected | legal-repository-import.r.files-come-through-the-one-company-connection | no |
| legal-repository-import.add-from-connection.t.started | screen.repository-sharepoint-picker.confirm | Importing N files from <source>, the corner card's title | not built yet, so nothing shows today; once built, N counts the accepted files copied in, not the folders or other files picked | legal-repository-import.add-from-connection.r.what-a-folders-other-files-show | no |

## 8. Open questions

```question
id: q.legal-repository-import-whose-connection
blocks: [legal-repository-import.r.files-come-through-the-one-company-connection]
ask: The request says both the company's SharePoint and Google Drive connection, and asking the person to connect. Whose connection is used when someone adds files?
options: [the person's own, as Add from SharePoint in Playbooks, so the picker shows what they can open; one company connection, set up once, that every Legal user picks through]
recommended: the person's own, as Add from SharePoint in Playbooks, so the picker shows what they can open
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: one company connection — pm:request-2026-11-12-repository.md "One company connection", and the platform team connects it, pm:request-2026-11-12-repository.md "This would be handled by us from the platform". dec.2026-11-12.one-company-connection carries it
```

```question
id: q.legal-repository-import-connection-folder-failures
blocks: [legal-repository-import.add-from-connection.r.what-a-folders-other-files-show]
ask: A Legal user picks a folder in SharePoint or Google Drive. What does the progress card show for its files that are folders or not PDF, DOC or DOCX?
options: [one line counting them, N skipped: not PDF, DOC or DOCX, and a line per accepted file; one line per file of any type, the others marked skipped; nothing for them at all]
recommended: one line counting them, N skipped: not PDF, DOC or DOCX, and a line per accepted file
default_if_no_answer: one line counting them, N skipped: not PDF, DOC or DOCX, and a line per accepted file
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: the start message counts only the PDF, DOC and DOCX files, and a warning says the remaining files were skipped because they were not PDF, DOC or DOCX — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Just say uploading x files (and show warning remaining files skipped as they were not pdf, doc, docx) (x are the relevant files)"
```

```question
id: q.legal-repository-import-connection-copy-fails
blocks: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied]
ask: A file picked in SharePoint or Google Drive cannot be copied in (removed at the source after the pick, or the company connection refuses or does not answer). What does its progress line say?
options: [Not added, Could not be read, and the other files go on; a new reason, Could not be copied in, and the other files go on; the whole pick stops and nothing is added]
recommended: Not added, Could not be read, and the other files go on
default_if_no_answer: Not added, Could not be read, and the other files go on
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: Not added, Could not be read, and the other files go on — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Not added, Could not be read; the other files go on"
```

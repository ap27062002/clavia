---
id: legal-repository-import.add-from-device
kind: action
thing: legal-repository-import
verb: create
title: Upload signed files from the computer into the Repository
feature: feat.repository-add.scope.upload-files
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-upload-menu.upload-files]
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

# Upload signed files from the computer into the Repository

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-add-from-device.md](../../answers/legal-repository-import-add-from-device.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user opens Upload, picks "Upload Files", and chooses one file or many in the computer's own
file chooser. Each chosen file becomes one import, In process, from the Device upload source, and
all the files of that one choice share a batch. Each import then goes through
legal-repository-import.check, which adds the files that pass. Nothing of this is built yet.

What a file must be (a single PDF, DOC or DOCX) is legal-repository-import.r.only-single-pdf-doc-or-docx-files,
that there is no limit is legal-repository-import.r.no-limit-on-files-or-size, and how progress
shows is legal-repository-import.r.progress-is-one-card-per-batch.

A file of the batch Not added because it could not be read can be sent again from Upload details,
from the copy the browser still holds while the card shows: legal-repository-import.retry. Choosing
files shows the corner card at once, with no separate message
(legal-repository-import.r.choosing-files-shows-the-card-at-once).

## 2. Rules

#### legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import · Each chosen file becomes one In process import
**When** a Legal user chooses one or more files in the computer's file chooser that "Upload Files" opened, **the system shall** make one import for each file, In process, with source Device upload, the file's own name, the person as the one who started it, and one batch shared by every file of that choice, and shall start legal-repository-import.check for each.

```rule
id: legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import
ears: event
uses: [legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.batch, legal-repository-import.f.started-by]
cases: [same-time]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.add-from-device.x.three-files-at-once, legal-repository-import.add-from-device.x.two-people-upload-one-file]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "opens the computer's own file chooser straight away."
  - pm:request-2026-11-12-repository.md "One file or many at once"
  - pm:request-2026-11-12-repository.md "uploaded from a computer."
  - pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added."
```

#### legal-repository-import.add-from-device.r.the-start-message · A message says the upload has started
**When** the files are chosen, **the system shall** show the message "Uploading N files. They show as In process until done.", N being the number of files chosen, through the app's one message area.

```rule
id: legal-repository-import.add-from-device.r.the-start-message
ears: event
uses: [legal-repository-import.f.batch]
cases: []
states: [legal-repository-import.s.in-process]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A message confirms the upload has started:"
  - pm:request-2026-11-12-repository.md "Uploading N files. They show as In process until done."
```

Removed on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details): no separate message shows; the corner card appears at once.

Where and how long the message shows is the one message area of the app
(pm:request-2026-11-12-repository.md "Messages and upload progress appear the same way as they do in the Intake section of the app"),
which the conventions page on messages holds. legal-repository-import.add-from-connection shows the
same message.

#### legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file · One file reads "Uploading 1 file"
**When** only one file is chosen or picked, **the system shall** title the corner card "Uploading 1 file", or "Importing 1 file from <source>", in the singular, and use the plural for any other number.

```rule
id: legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file
ears: event
uses: [legal-repository-import.f.batch]
cases: [bad-input]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.add-from-device.x.one-file-only]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "'Uploading 1 file…'"
  - pm:request-2026-11-12-repository.md "Uploading N files. They show as In process until done."
  - pm:request-2026-11-15-repository-upload-corner.md "Clavia icon and the title “Uploading N files” (from SharePoint or Google Drive: “Importing N files from <source>“)."
```

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · Upload is off while a batch is processing
**While** a batch is processing, **the system shall** turn Upload off for its uploader, for Upload Files, SharePoint and Google Drive alike, until the batch ends, so a second upload cannot start; Upload turns on again when the card reads "Processing completed" or Cancel stops the batch.

```rule
id: legal-repository-import.add-from-device.r.a-second-upload-while-one-runs
ears: complex
uses: [legal-repository-import.f.batch]
cases: [input-while-busy]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.add-from-device.x.a-second-batch]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Upload is blocked"
  - pm:request-2026-11-15-repository-upload-corner.md "Upload is off until the current one finishes."
```

#### legal-repository-import.add-from-device.r.leaving-while-files-are-sent · Leaving while files are still being sent
**If** the person leaves or reloads the page while some chosen files are still being sent from their computer, **then the system shall** first warn them in the browser; if they leave, the files already sent go on through the checks, as processing carries on when the person leaves the Repository (legal-repository-import.r.the-card-shows-on-the-list-only), and the files not yet sent are dropped with no import.

```rule
id: legal-repository-import.add-from-device.r.leaving-while-files-are-sent
ears: unwanted
uses: [legal-repository-import.f.file]
cases: [call-fails]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.add-from-device.x.leaves-at-file-six-of-ten]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The browser warns first; files already sent go on; files not yet sent are dropped"
  - pm:request-2026-11-12-repository.md "One file or many at once"
```

## 3. Examples

```example
id: legal-repository-import.add-from-device.x.three-files-at-once
rules: [legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import]
case: upload
states: [legal-repository-import.s.in-process]
given:
  - Priya, a Legal Senior, has the Repository list open
when: she picks Upload, then Upload Files, and chooses "Alpen MSA.pdf", "Birch DPA.docx" and "Kestrel NDA.doc"
then:
  - the corner card reads "Uploading 3 files", and no message shows
  - her list shows no row for the three files while they are checked
  - read back: after she reloads the page, the card is back and the list still shows none of them until each is added
proof: none
```

```example
id: legal-repository-import.add-from-device.x.one-file-only
rules: [legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file]
case: upload
states: [legal-repository-import.s.in-process]
given:
  - Ravi has the Repository list open
when: he picks Upload Files and chooses only "Orion SOW.pdf"
then:
  - the progress card's title reads "Uploading 1 file"
  - read back: after a reload, the card is back and his list shows no row for the file until it is added
proof: none
```

```example
id: legal-repository-import.add-from-device.x.two-people-upload-one-file
rules: [legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import]
case: same-time
states: [legal-repository-import.s.in-process]
given:
  - Priya and Ravi each have "Alpen MSA.pdf" on their computer
when: both upload it in the same second
then:
  - two imports are made, each in its own batch, and each person sees only their own corner card; neither list shows a row for the file until it is added
  - both files go through the checks; the one added second is named apart as a duplicate by legal-repository-document.add
  - read back: once both are checked, two documents are stored for the file, "Alpen MSA" and "Alpen MSA (1)"; each is owned by its uploader and Restricted, so Priya's list shows only hers and Ravi's only his, and Lena, a Legal Admin, sees both (legal-repository-document.r.access-by-source-and-share)
proof: none
```

```example
id: legal-repository-import.add-from-device.x.a-second-batch
rules: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs]
case: input-while-busy
states: [legal-repository-import.s.in-process]
given:
  - Priya's batch of 10 files is at Step 3 of 6
when: she tries to upload 2 more files
then:
  - Upload is off, so neither Upload Files nor SharePoint nor Google Drive can be picked
  - read back: once her card reads "Processing completed", Upload is on again
proof: none
```

```example
id: legal-repository-import.add-from-device.x.leaves-at-file-six-of-ten
rules: [legal-repository-import.add-from-device.r.leaving-while-files-are-sent]
case: call-fails
states: [legal-repository-import.s.in-process]
given:
  - Priya chose 10 large files, and 5 have been sent from her computer
when: she closes the tab and confirms the browser's warning
then:
  - the 5 files already sent go on through the checks
  - the other 5 make no import and leave nothing
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | legal-repository-import.l.started-by | keep | the person who chose the files is not changed; each new import names them, so only they see its progress, on their corner card and in Upload details; no one sees a row for it until it is added | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | decided | see legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import |

## 5. People part way through
None: no reach row names a part-way state of an import. Each new import enters
legal-repository-import.s.mid-check here, and legal-repository-import.check moves it on.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-import.add-from-device.k.same-time | same-time | legal-repository-import.add-from-device.x.two-people-upload-one-file |
| legal-repository-import.add-from-device.k.copy | copy | n/a: an import is never copied |
| legal-repository-import.add-from-device.k.outside | outside | n/a: the files come from the person's own computer into the app, and nothing is sent out of it here; the checks that call outside programs are legal-repository-import.check |
| legal-repository-import.add-from-device.k.who-may | who-may | legal-repository-document.r.only-legal-roles-use-the-repository |
| legal-repository-import.add-from-device.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-import.add-from-device.k.time | time | n/a: the imports are made the moment the files are chosen; how long their checks take is legal-repository-import.check |
| legal-repository-import.add-from-device.k.part-done | part-done | n/a: the action writes only imports; a file whose import cannot be made leaves no row, and the others stand on their own |
| legal-repository-import.add-from-device.k.call-fails | call-fails | legal-repository-import.add-from-device.r.leaving-while-files-are-sent |
| legal-repository-import.add-from-device.k.input-while-busy | input-while-busy | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs |
| legal-repository-import.add-from-device.k.empty-input | empty-input | n/a: the action starts only once at least one file is chosen; closing the computer's chooser with none chosen never starts it |
| legal-repository-import.add-from-device.k.deleted-link | deleted-link | n/a: the only record it links to is the person choosing the files, who is signed in at that moment; it reads no other record |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.add-from-device.t.upload-files | screen.repository-upload-menu.upload-files | Upload Files | not built yet, so nothing shows today; once built, the computer's own file chooser opens, and the files chosen each become an import | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | no |
| legal-repository-import.add-from-device.t.started-one | screen.repository-upload-menu.upload-files | Uploading 1 file, the corner card's title | one file reads in the singular; any other number in the plural | legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | no |

## 8. Open questions

```question
id: q.legal-repository-import-leaving-mid-upload
blocks: [legal-repository-import.add-from-device.r.leaving-while-files-are-sent]
ask: A Legal user leaves or reloads the page while some of the files they chose are still being sent from their computer. What happens?
options: [the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import; the browser warns first, and leaving drops every file of the batch, sent or not; no warning, and files not yet sent are dropped]
recommended: the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import
default_if_no_answer: the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import
door: two-way
level: edge
who: [product]
status: answered
answer: the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "The browser warns first; files already sent go on; files not yet sent are dropped"
```

```question
id: q.legal-repository-import-second-batch-while-one-runs
blocks: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs]
ask: While one batch is still being checked, the same person uploads or picks more files. What happens?
options: [the new files are a batch of their own with their own progress card, and the first batch goes on; the new files join the running batch and its card counts them too; Upload is off until the running batch finishes]
recommended: the new files are a batch of their own with their own progress card, and the first batch goes on
default_if_no_answer: the new files are a batch of their own with their own progress card, and the first batch goes on
door: two-way
level: edge
who: [product]
status: answered
answer: the new files are a batch of their own with their own progress card, and the first batch goes on — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Its own card"
```

```question
id: q.legal-repository-import-one-file-wording
blocks: [legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file]
ask: The request words the start message and the progress card "Uploading N files". With one file that reads "Uploading 1 files". How should one file read?
options: [in the singular: Uploading 1 file. It shows as In process until done; as the request has it, Uploading 1 files]
recommended: in the singular: Uploading 1 file. It shows as In process until done
default_if_no_answer: in the singular: Uploading 1 file. It shows as In process until done
door: two-way
level: edge
who: [product]
status: answered
answer: in the singular: Uploading 1 file. It shows as In process until done — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "'Uploading 1 file…'"
```

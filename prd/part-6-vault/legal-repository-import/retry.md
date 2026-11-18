---
id: legal-repository-import.retry
kind: action
thing: legal-repository-import
verb: domain
title: Retry a file that could not be read, in Upload details
feature: feat.repository-add.scope.failed-files-summary
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-upload-details.retry-file, screen.repository-upload-details.retry-all]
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

# Retry a file that could not be read, in Upload details

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-retry.md](../../answers/legal-repository-import-retry.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When an upload ends with files that failed, the corner card shows View details, which opens Upload
details (legal-repository-import.r.the-failed-files-summary-words). There a file that could not be
read can be retried on its own, from its row, or with every other one by the footer's Retry (named
Retry all until 2026-11-17); a file not signed by all parties never can. A retry from a row runs
inside the window and shows its result on the file's row; the footer's Retry closes the window and
runs the files through the corner card again from step 1. A reason's heading has no Retry since
2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one). Each retry brings the file in again and runs every check from the
start, so it is a second attempt, never a way past a check
(legal-repository-import.check.r.no-one-overrides-a-refusal). A file is retried once only. Nothing
of this is built yet.

Nothing of a file not added is kept on the server
(legal-repository-import.r.a-file-not-added-keeps-nothing), so the file comes from where it came
from the first time: a device upload's copy that the uploader's browser still holds while the card
shows (legal-repository-import.r.where-a-not-added-line-is-held), or a SharePoint or Google Drive
file copied in again through the company connection
(legal-repository-import.r.files-come-through-the-one-company-connection).

## 2. Rules

#### legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start · A retried file is brought in again and checked in full, from the first step
**When** a file that could not be read is retried, by either of the two ways, **the system shall** bring it in again from where the first try took it, as a new import, and run every check on it again from the first step, the signature check included; a retry from its row is counted on the first batch's card and window, while its file, a batch of one, shows in the list as soon as it passes; the footer Retry's files make a new batch of their own, with its own card, summary and notice, and show in the list together when it ends (legal-repository-import.r.passed-files-are-added-together-at-the-end).

```rule
id: legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start
ears: event
uses: [legal-repository-import.f.batch, legal-repository-import.f.state]
cases: []
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.retry.x.a-sharepoint-file-copied-again, legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "The file is damaged, empty or password-protected."
  - pm:request-2026-11-13-repository-failed-files.md "Every check again"
  - pm:request-2026-11-15-repository-upload-corner.md "It closes the window and runs those files through the progress card again, from step 1."
```

#### legal-repository-import.retry.r.one-file-in-the-window · A file's retry icon retries that file in the window and shows its result on its row
**When** the uploader clicks the retry icon at the end of a failed file's row in Upload details, **the system shall** retry that file, show a short spinner in place of the icon, then a tick, "Added", or a cross, "Failed again", which stays on the row, and keep the window open; the icon looks muted but works.

```rule
id: legal-repository-import.retry.r.one-file-in-the-window
ears: event
uses: [legal-repository-import.f.state]
cases: []
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.retry.x.unreadable-twice]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "One file: each retryable file has a retry icon at the end of its row. It looks muted but works."
  - pm:request-2026-11-15-repository-upload-corner.md "Clicking it shows a short spinner, then a tick (“Added”) or a cross (“Failed again”)."
  - pm:request-2026-11-15-repository-upload-corner.md "Results stay in the window."
```

Removed on 2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one): a reason's heading has no Retry; each file keeps its own.

#### legal-repository-import.retry.r.a-reason-retry · A reason's Retry opens its list and retries every file in it not yet retried
```rule
id: legal-repository-import.retry.r.a-reason-retry
ears: event
uses: [legal-repository-import.f.state]
cases: []
states: []
status: removed
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "One reason: a Retry button on the heading of a retryable reason."
```

#### legal-repository-import.retry.r.a-second-press-starts-nothing · A file is retried once
**When** a file has been retried, **the system shall** replace its retry icon with the result, so it cannot be retried again, and leave it out of the footer's Retry.

```rule
id: legal-repository-import.retry.r.a-second-press-starts-nothing
ears: event
uses: [legal-repository-import.f.state]
cases: [input-while-busy]
states: []
level: edge
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.retry.x.retry-pressed-twice]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "A file can be retried only once. The icon is replaced by the result."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Each file that could not be read keeps its own retry icon."
```

#### legal-repository-import.retry.r.a-retry-that-fails-again · A file that fails again keeps its cross and is dropped when the card closes
**When** a retried file fails a check again, **the system shall** show the cross, "Failed again", on its row and keep nothing of it on the server; it stays in the window as failed until the card is closed, and it cannot be retried again.

```rule
id: legal-repository-import.retry.r.a-retry-that-fails-again
ears: event
uses: [legal-repository-import.f.state]
cases: []
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.retry.x.unreadable-twice]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "a cross (“Failed again”)"
  - pm:request-2026-11-15-repository-upload-corner.md "A file can be retried only once."
  - pm:request-2026-11-13-repository-failed-files.md "Once only"
```

#### legal-repository-import.retry.r.the-summary-follows-the-retries · The card's summary and the window's subtitle follow every retry
**When** a retry in Upload details adds a file, **the system shall** show it in the Repository list as a normal row and update the card's summary line and the window's subtitle to match, so "3 of 5 files added · 2 failed" becomes "4 of 5 files added · 1 failed", and the subtitle reads "Every file that failed has now been added." once none is left; no message shows.

```rule
id: legal-repository-import.retry.r.the-summary-follows-the-retries
ears: event
uses: [legal-repository-import.f.state]
cases: [figures]
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "Live update: the summary updates while files are retried. For example, “3 of 5 added · 2 failed” becomes “4 of 5 added · 1 failed” after a successful retry."
  - pm:request-2026-11-15-repository-upload-corner.md "the card’s summary line updates to match"
  - pm:request-2026-11-15-repository-upload-corner.md "Once every failed file has been added it reads “Every file that failed has now been added.”"
  - pm:request-2026-11-15-repository-upload-corner.md "No message (Recommended)"
```

#### legal-repository-import.retry.r.retry-all · The footer's Retry retries every retryable file left, in the corner card, from step 1
**When** the uploader presses Retry in Upload details' footer (named Retry all until 2026-11-17), **the system shall** close the window and run every file that could not be read and was not yet retried through the corner card again, from step 1, as one new upload, and when that run ends show a new summary that counts only those files; files not signed by all parties are never retried and not carried into the new summary. Retry is off while the batch is still processing, and when nothing is left to retry, as when every failure is a signature failure; while any file failed as not signed by all parties, pointing at Retry shows "Documents with signing errors cannot be retried. Re-upload with all signs."

```rule
id: legal-repository-import.retry.r.retry-all
ears: event
uses: [legal-repository-import.f.state, legal-repository-import.f.batch]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.retry.x.two-scans-retried-together]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "It retries every retryable file not yet retried. Files not signed by all parties are always left out."
  - pm:request-2026-11-15-repository-upload-corner.md "It closes the window and runs those files through the progress card again, from step 1. When that run ends, the card shows a new summary covering only the retried files."
  - pm:request-2026-11-15-repository-upload-corner.md "Files that failed because they are not signed by all parties are not carried into that new summary. Their failure was already reported in the first run."
  - pm:request-2026-11-15-repository-upload-corner.md "It is disabled when there is nothing left to retry, including when every failure is a signature failure."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "The button is called Retry and works as Retry all did. It is also off while the upload is still running."
  - pm:request-2026-11-17-repository-upload-one-by-one.md "pointing at the button shows"
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Documents with signing errors cannot be retried. Re-upload with all signs."
```

#### legal-repository-import.retry.r.no-retry-for-a-file-not-signed · A file not signed by all parties has no retry of any kind
**If** a file failed because it is not signed by all parties, **then the system shall** show no retry icon on its row, leave it out of the footer's Retry, and say why when the person points at that Retry (legal-repository-import.retry.r.retry-all); a person who sends the same file again makes a new import, which is checked again from the start and refused again.

```rule
id: legal-repository-import.retry.r.no-retry-for-a-file-not-signed
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.retry.x.an-unsigned-file-has-no-retry]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "No. No retry on the section, no retry on its files, and it is never included in Retry all."
  - pm:request-2026-11-12-repository.md "and so no override option appears"
  - pm:request-2026-11-17-repository-upload-one-by-one.md "Documents with signing errors cannot be retried. Re-upload with all signs."
```

#### legal-repository-import.retry.r.only-the-uploader-retries · Only the uploader sees the card and Upload details, so only they retry
**While** a batch's card or its Upload details shows, **the system shall** show them only to the person who uploaded or picked the batch, so only they may retry; a retried file's new import names them as the one who started it.

```rule
id: legal-repository-import.retry.r.only-the-uploader-retries
ears: state
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.retry.x.a-colleague-sees-no-retry]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
  - pm:request-2026-11-15-repository-upload-corner.md "Where it shows: on the Repository list only."
```

#### legal-repository-import.retry.r.focus-after-a-retry · Keys in Upload details, and where focus goes when it closes
**While** Upload details is open, **the system shall** let Tab move through each reason's heading, each file's retry icon, then Close and Retry, with Enter or Space pressing the one in focus or opening and closing a reason; Escape and a click outside do nothing; **when** Close or Retry closes the window, it shall put focus back on the card's View details, or on the card.

```rule
id: legal-repository-import.retry.r.focus-after-a-retry
ears: state
uses: []
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.retry.x.retry-from-the-keyboard]
proofs: []
sources:
  - pm:request-2026-11-15-repository-upload-corner.md "The Upload details window closes only through Close or Retry all."
  - pm:request-2026-11-15-repository-upload-corner.md "Pressing Escape or clicking outside the window does nothing."
  - pm:request-2026-11-12-repository.md "Standard keys"
```

Ours (`ours: yes`): the Tab order and where focus goes when the window closes; the request
gives the standard keys and what Escape and a click outside do.

Removed on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details): files are now added
when the batch ends, so nothing passes ahead of a retry, and no message follows a retry.

#### legal-repository-import.retry.r.passed-files-do-not-wait · Files that pass are added as they pass, whatever the failed ones wait for
```rule
id: legal-repository-import.retry.r.passed-files-do-not-wait
ears: state
uses: []
cases: []
states: []
status: removed
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "Added as they pass"
```

#### legal-repository-import.retry.r.the-message-after-a-retry · One message reports how the retried files did
```rule
id: legal-repository-import.retry.r.the-message-after-a-retry
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "1st option but on success tell x files uploaded successfully in the message"
```

## 3. Examples

```example
id: legal-repository-import.retry.x.a-colleague-sees-no-retry
rules: [legal-repository-import.retry.r.only-the-uploader-retries]
case: who-may
states: []
given:
  - Priya's upload ended with "Scan 0412.pdf" not read
when: Ravi, a Legal Admin, opens the Repository list
then:
  - Ravi sees no corner card and no way to open Priya's Upload details
proof: none
```

```example
id: legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start]
case: time
states: []
given:
  - "Kestrel DPA.pdf" picked in SharePoint could not be read; before Priya retries, someone replaces it in SharePoint with a readable copy
when: Priya clicks its retry icon in Upload details
then:
  - the file is copied in again from SharePoint as it is now, and every check runs on that copy
  - read back: its row shows the tick, and the list shows "Kestrel DPA" as a document
proof: none
```

```example
id: legal-repository-import.retry.x.retry-from-the-keyboard
rules: [legal-repository-import.retry.r.focus-after-a-retry]
case: keyboard
states: []
given:
  - Upload details is open with one reason, Could not be read, and two files
when: Priya presses Tab to a file's retry icon and presses Enter, then presses Escape, then Tab to Close and Enter
then:
  - the list opens and both files are retried
  - Escape does nothing; the window stays open
  - after Close, focus is on the card's View details
  - read back: the card's summary counts the scans that passed as added
proof: none
```

```example
id: legal-repository-import.retry.x.a-scan-read-on-the-second-try
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.the-summary-follows-the-retries]
case: happy path
states: []
given:
  - Priya's upload of 5 files ended "3 of 5 files added · 2 failed": "Draft NDA.docx" not signed by all parties and "Scan 0412.pdf" could not be read
when: she presses View details, opens Could not be read and clicks the retry icon on "Scan 0412.pdf"
then:
  - a short spinner shows, then a tick, "Added"; the window stays open
  - the subtitle reads "1 of 5 files could not be added." and the card reads "4 of 5 files added · 1 failed"
  - no message shows
  - read back: the list shows "Scan 0412" as a document
proof: none
```

```example
id: legal-repository-import.retry.x.a-sharepoint-file-copied-again
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start]
case: outside
states: []
given:
  - "Alpen DPA.pdf" picked in SharePoint could not be read
when: Priya retries it from its row
then:
  - it is copied in again through the company connection and checked from the first step
proof: none
```

```example
id: legal-repository-import.retry.x.an-unsigned-file-has-no-retry
rules: [legal-repository-import.retry.r.no-retry-for-a-file-not-signed]
case: bad-input
states: []
given:
  - Priya's upload ended with "Draft NDA.docx" not signed by all parties and nothing else failed
when: she opens Upload details
then:
  - its row has no retry icon, the footer's Retry is off, and pointing at it shows "Documents with signing errors cannot be retried. Re-upload with all signs."
proof: none
```

```example
id: legal-repository-import.retry.x.unreadable-twice
rules: [legal-repository-import.retry.r.a-retry-that-fails-again, legal-repository-import.retry.r.one-file-in-the-window]
case: bad-input
states: []
given:
  - "Corrupt MSA.pdf" could not be read
when: Priya clicks its retry icon, and it fails again
then:
  - its row shows a cross, "Failed again", and no retry icon
  - the card still counts it as failed
  - read back: after Priya closes the card, nothing of the file is kept
proof: none
```

```example
id: legal-repository-import.retry.x.two-scans-retried-together
rules: [legal-repository-import.retry.r.retry-all]
case: happy path
states: []
given:
  - Priya's upload of 6 files ended with "Scan A.pdf" and "Scan B.pdf" not read and "Draft NDA.docx" not signed by all parties
when: she presses Retry in the footer
then:
  - the window closes and the corner card reads "Uploading 2 files", from the first step; when it ends its summary counts 2 files and leaves "Draft NDA.docx" out
  - read back: the scans that passed are rows in the Repository list
proof: none
```

```example
id: legal-repository-import.retry.x.retry-pressed-twice
rules: [legal-repository-import.retry.r.a-second-press-starts-nothing]
case: input-while-busy
states: []
given:
  - Could not be read holds "Scan A.pdf" and "Scan B.pdf"
when: Priya retries "Scan A.pdf" from its row, then "Scan B.pdf" from its row
then:
  - each row shows its result and no retry icon
  - the footer's Retry is now off, since nothing is left to retry
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.retry~legal-repository-import.l.started-by | legal-repository-import.l.started-by | keep | the uploader is not changed; the new import names them | legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | decided | see legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start |

## 5. People part way through
None: no reach row names a part-way state of an import. The new import enters
legal-repository-import.s.mid-check here, and legal-repository-import.check moves it on.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-import.retry.k.same-time | same-time | legal-repository-import.retry.r.a-second-press-starts-nothing |
| legal-repository-import.retry.k.copy | copy | n/a: an import is never copied; a retry is a new import of the same file |
| legal-repository-import.retry.k.outside | outside | legal-repository-import.retry.x.a-sharepoint-file-copied-again |
| legal-repository-import.retry.k.outside-value | outside-value | n/a: it sends out only what the first attempt sent: the file the person chose, or the SharePoint or Google Drive file picked in that source's own picker, through the company connection the platform set up |
| legal-repository-import.retry.k.outside-must-not-hold | outside-must-not-hold | legal-repository-import.check.r.what-the-outside-programs-may-keep |
| legal-repository-import.retry.k.who-may | who-may | legal-repository-import.retry.r.only-the-uploader-retries |
| legal-repository-import.retry.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-import.retry.k.time | time | legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry |
| legal-repository-import.retry.k.part-done | part-done | legal-repository-import.retry.r.the-summary-follows-the-retries |
| legal-repository-import.retry.k.call-fails | call-fails | legal-repository-import.retry.r.a-retry-that-fails-again |
| legal-repository-import.retry.k.changed-while-open | changed-while-open | n/a: the file it acts on was not added, and nothing of it is kept on the server for another action to change; the import it makes is new |
| legal-repository-import.retry.k.input-while-busy | input-while-busy | legal-repository-import.retry.r.a-second-press-starts-nothing |
| legal-repository-import.retry.k.empty-input | empty-input | legal-repository-import.retry.r.retry-all |
| legal-repository-import.retry.k.deleted-link | deleted-link | legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.retry.t.retry | screen.repository-upload-details.retry-reason | none: the reason's heading has no Retry since 2026-11-17 | gone with legal-repository-import.retry.r.a-reason-retry (dec.2026-11-17.upload-adds-files-one-by-one) | legal-repository-import.retry.r.a-reason-retry | n/a: no code yet |
| legal-repository-import.retry.t.retry-all | screen.repository-upload-details.retry-all | Retry; pointing at it while a file failed as not signed by all parties: Documents with signing errors cannot be retried. Re-upload with all signs. | the window closes and the files left to retry run through the corner card from step 1 | legal-repository-import.retry.r.retry-all | n/a: no code yet |
| legal-repository-import.retry.t.added | screen.repository-upload-details.retry-file | Added, a tick | the file passed and is a document in the list | legal-repository-import.retry.r.one-file-in-the-window | n/a: no code yet |
| legal-repository-import.retry.t.failed-again | screen.repository-upload-details.retry-file | Failed again, a cross | the file failed again; nothing of it is kept, and it cannot be retried again | legal-repository-import.retry.r.a-retry-that-fails-again | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-repository-import-retry-how-many-times
blocks: [legal-repository-import.retry.r.a-retry-that-fails-again]
ask: A file that could not be read is retried and fails again. How many times may it be retried?
options: [as many times as the person likes while the card shows, each failure showing the line again with Retry; once only, after which the line shows no Retry; up to three times]
recommended: as many times as the person likes while the card shows, each failure showing the line again with Retry
default_if_no_answer: as many times as the person likes while the card shows, each failure showing the line again with Retry
door: two-way
level: edge
who: [product]
status: answered
answer: once only, after which the line shows no Retry — decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "Once only", on the line pm:request-2026-11-13-repository-failed-files.md "How many times can a file that couldn't be read be retried?"
```

```question
id: q.legal-repository-import-retry-all
blocks: [legal-repository-import.retry.r.retry-all]
ask: When more than one file of a batch could not be read, does the summary offer one Retry all as well as a Retry on each line?
options: [yes: one Retry all button that retries every file of the batch that could not be read, never one that is not signed by all parties; no: a Retry on each line only]
recommended: yes: one Retry all button that retries every file of the batch that could not be read, never one that is not signed by all parties
default_if_no_answer: yes: one Retry all button that retries every file of the batch that could not be read, never one that is not signed by all parties
door: two-way
level: edge
who: [product]
status: answered
answer: yes: one Retry all, never for a file not signed by all parties — decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "Yes", on the line pm:request-2026-11-13-repository-failed-files.md "When more than one file couldn't be read, should the summary have a 'Retry all' button?"
```

```question
id: q.legal-repository-import-retry-pressed-twice
blocks: [legal-repository-import.retry.r.a-second-press-starts-nothing]
ask: The person presses Retry twice quickly, or Retry and then Retry all, before the first retry has started. What happens?
options: [the second press starts nothing, as Intake's controls drop a second press while their call runs (dec.2026-10-29.one-call-at-a-time-per-control); each press starts its own retry]
recommended: the second press starts nothing, as Intake's controls drop a second press while their call runs (dec.2026-10-29.one-call-at-a-time-per-control)
default_if_no_answer: the second press starts nothing, as Intake's controls drop a second press while their call runs (dec.2026-10-29.one-call-at-a-time-per-control)
door: two-way
level: edge
who: [engineering]
status: answered
answer: the card closes at the first press, so there is no second press — decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "Card closes, message after", on the line pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
```

```question
id: q.legal-repository-import-retry-keyboard
blocks: [legal-repository-import.retry.r.focus-after-a-retry]
ask: On the progress card, a person presses Retry from the keyboard, and the line turns In process, so its Retry goes. Where does focus go?
options: [to the next Retry on the card, then Retry all, then Close when no Retry is left; back to the top of the card]
recommended: to the next Retry on the card, then Retry all, then Close when no Retry is left
default_if_no_answer: to the next Retry on the card, then Retry all, then Close when no Retry is left
door: two-way
level: edge
who: [product]
status: answered
answer: to the next Retry, then Close — decided by Hitansh Chandra, pm:request-2026-11-13-repository-failed-files.md "Next Retry, then Close", on the line pm:request-2026-11-13-repository-failed-files.md "After someone presses Retry with the keyboard, where does the cursor go?"
```

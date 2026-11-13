---
id: legal-repository-import.retry
kind: action
thing: legal-repository-import
verb: domain
title: Retry a file that could not be read, from the progress card
feature: feat.repository-add.scope.failed-files-summary
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-upload-progress.retry-reason, screen.repository-upload-progress.retry-all]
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

# Retry a file that could not be read, from the progress card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-retry.md](../../answers/legal-repository-import-retry.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When a batch is done, its progress card sums up the files that could not be uploaded, one group per
reason, each with a dropdown of its files (legal-repository-import.r.progress-is-one-card-per-batch).
Retry sits on a group, never on one file, and only the Could not be read group has one
(legal-repository-import.retry.r.no-retry-for-a-file-not-signed); bottom right are Retry all and
Skip. Retry brings each file in again as a new import and runs every check from the start, so it
is a second attempt, never a way past a check
(legal-repository-import.check.r.no-one-overrides-a-refusal). Files that passed were already added
as they passed; nothing waited for this choice. What a Retry does to the card is
legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, and the message that follows
is legal-repository-import.retry.r.the-message-after-a-retry. Skip, or closing the card,
drops the failed files, and from then there is no way back to retry them. Nothing of this is built yet.

Nothing of a file not added is kept on the server
(legal-repository-import.r.a-file-not-added-keeps-nothing), so the file comes from where it came
from the first time: a device upload's copy that the uploader's browser still holds while the card
shows (legal-repository-import.r.where-a-not-added-line-is-held), or a SharePoint or Google Drive
file copied in again through the company connection
(legal-repository-import.r.files-come-through-the-one-company-connection).

## 2. Rules

#### legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start · A group Retry closes the card and checks its files again from the start
**When** the uploader presses the Retry of the group of files that could not be read, **the system shall** close the card for good, drop every failed file not being retried, and bring each file of that group not yet retried in again from where the first try took it, as a new import of the same batch, running every check on it again from the first step, the signature check included; the card does not open again for these files.

```rule
id: legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start
ears: event
uses: [legal-repository-import.f.state, legal-repository-import.f.batch, legal-repository-import.f.source, legal-repository-import.f.file]
cases: [outside]
states: [legal-repository-import.s.in-process, legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.retry.x.a-sharepoint-file-copied-again, legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip"
  - pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"
  - pm:request-2026-11-13-repository-failed-files.md "Every check again"
  - pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added."
  - pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
  - pm:request-2026-11-13-repository-failed-files.md "After retry it should not again open the cars, just tell these many files failed on retry again"
```

Where the first try took a device file from is the copy the uploader's browser holds while the card
shows (legal-repository-import.r.where-a-not-added-line-is-held, still open); a SharePoint or
Google Drive file is copied in again through the company connection
(legal-repository-import.r.files-come-through-the-one-company-connection), as it stands at its place
now.

#### legal-repository-import.retry.r.no-retry-for-a-file-not-signed · The group of files not signed by all parties has no Retry
**If** a group of the summary holds files Not added with the reason not-signed, **then the system shall** show no Retry on that group; a person who sends the same file again makes a new import, which is checked again from the start and refused again, since nothing of the first try is kept to tell the two apart.

```rule
id: legal-repository-import.retry.r.no-retry-for-a-file-not-signed
ears: unwanted
uses: [legal-repository-import.f.reason, legal-repository-import.c.signed-by-all]
cases: [bad-input]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.an-unsigned-file-has-no-retry]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "With failures grouped by reason, should the 'Not signed by all parties' group have a Retry?"
  - pm:request-2026-11-13-repository-failed-files.md "No Retry"
  - pm:request-2026-11-13-repository-failed-files.md "Every check again"
  - pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"
  - pm:request-2026-11-12-repository.md "and so no override option appears"
```

#### legal-repository-import.retry.r.only-the-uploader-retries · Only the uploader sees the card and its Retry, so only they retry
**While** a batch's card shows, **the system shall** show it, with its summary and its Retry, only to the person who uploaded or picked the batch, so only they may retry; the new import names whoever pressed Retry as the one who started it.

```rule
id: legal-repository-import.retry.r.only-the-uploader-retries
ears: state
uses: [legal-repository-import.f.started-by]
cases: [who-may]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.a-colleague-sees-no-retry]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "On the progress card"
  - pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top"
```

A Clavia import has no card and no uploader
(legal-repository-import.r.a-clavia-import-shows-no-in-process-row), so a Clavia document Not added
as unreadable offers no Retry: the next Connect event or fetch for its envelope brings it in again
(legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks).

#### legal-repository-import.retry.r.passed-files-do-not-wait · Files that pass are added as they pass, whatever the failed ones wait for
**While** a batch has failed files on its card, **the system shall** keep every file that passed added as it passed; a Retry, or closing the card, changes nothing about them.

```rule
id: legal-repository-import.retry.r.passed-files-do-not-wait
ears: state
uses: [legal-repository-import.f.state]
cases: [part-done]
states: [legal-repository-import.s.added, legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "Added as they pass"
```

#### legal-repository-import.retry.r.a-retry-that-fails-again · A file that fails again on its one retry is dropped and counted in the message
**When** a retried file fails a check again, **the system shall** drop it, keeping nothing of it, and count it in the message after the retry: a file may be retried once only.

```rule
id: legal-repository-import.retry.r.a-retry-that-fails-again
ears: event
uses: [legal-repository-import.f.reason]
cases: [call-fails]
states: [legal-repository-import.s.not-added]
level: edge
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.unreadable-twice]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "After retry it should not again open the cars, just tell these many files failed on retry again"
  - pm:request-2026-11-13-repository-failed-files.md "How many times can a file that couldn't be read be retried?"
  - pm:request-2026-11-13-repository-failed-files.md "Once only"
```

#### legal-repository-import.retry.r.retry-all · Retry all shows whenever a file can still be retried, and closes the card
**While** any file of the summary can still be retried, **the system shall** show Retry all at the bottom right of the card, and **when** the uploader presses it, close the card and retry every file that could not be read and was not yet retried, as legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start says, never a file not signed by all parties.

```rule
id: legal-repository-import.retry.r.retry-all
ears: complex
uses: [legal-repository-import.f.batch, legal-repository-import.f.reason]
cases: []
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.two-scans-retried-together]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
  - pm:request-2026-11-13-repository-failed-files.md "When should Retry all show?"
  - pm:request-2026-11-13-repository-failed-files.md "Always, if anything can retry"
  - pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip"
  - pm:request-2026-11-13-repository-failed-files.md "When more than one file couldn't be read, should the summary have a 'Retry all' button?"
  - pm:request-2026-11-13-repository-failed-files.md "Yes"
```

#### legal-repository-import.retry.r.a-second-press-starts-nothing · A second press cannot happen: the first closes the card
**If** the uploader presses Retry, or Retry all, **then the system shall** close the card at that first press, so no second press of either can start a second retry of a file.

```rule
id: legal-repository-import.retry.r.a-second-press-starts-nothing
ears: unwanted
uses: [legal-repository-import.f.state]
cases: [same-time, input-while-busy]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.retry-pressed-twice]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
```

#### legal-repository-import.retry.r.the-message-after-a-retry · One message reports how the retried files did
**When** every file of a retry has been checked again, **the system shall** show one short message, the same kind as Intake's (conv.messages.r.repository-messages-copy-intakes): "X files uploaded successfully" when any passed, "N files failed again on retry" when any failed, both in that order when both happened, with "1 file" for one.

```rule
id: legal-repository-import.retry.r.the-message-after-a-retry
ears: event
uses: [legal-repository-import.f.state, legal-repository-import.f.batch]
cases: []
states: [legal-repository-import.s.added, legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.retry.x.unreadable-twice, legal-repository-import.retry.x.two-scans-retried-together]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "What does the message after a retry say?"
  - pm:request-2026-11-13-repository-failed-files.md "1st option but on success tell x files uploaded successfully in the message"
  - pm:request-2026-11-13-repository-failed-files.md "After retry it should not again open the cars, just tell these many files failed on retry again"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
```

The words are our reading of the answer: "X files uploaded successfully" is its own, and "N files
failed again on retry" follows "these many files failed on retry again".

#### legal-repository-import.retry.r.focus-after-a-retry · Keys on the card move between its controls, and focus goes back to the list once Retry closes it
**While** the card's summary shows, **the system shall** let Tab move from one group's dropdown and Retry to the next group's Retry, then to Retry all, then to Skip, with Enter or Space pressing the one in focus or opening and closing a group's dropdown and Escape closing an open dropdown; **when** a Retry, Retry all or Skip closes the card, it shall put focus back where it was before the card took it, or on the list.

```rule
id: legal-repository-import.retry.r.focus-after-a-retry
ears: complex
uses: []
cases: [keyboard]
states: [legal-repository-import.s.in-process]
level: edge
status: decided
decision: dec.2026-11-13.failed-files-summary-and-retry
questions: []
examples: [legal-repository-import.retry.x.retry-from-the-keyboard]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "When someone presses Retry (or Retry all), what happens to the card?"
  - pm:request-2026-11-13-repository-failed-files.md "Card closes, message after"
  - pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip"
  - pm:request-2026-11-13-repository-failed-files.md "After someone presses Retry with the keyboard, where does the cursor go?"
  - pm:request-2026-11-13-repository-failed-files.md "Next Retry, then Close"
  - pm:request-2026-11-12-repository.md "Standard keys"
```

## 3. Examples

```example
id: legal-repository-import.retry.x.a-colleague-sees-no-retry
rules: [legal-repository-import.retry.r.only-the-uploader-retries]
case: who-may
states: [legal-repository-import.s.not-added]
given:
  - Priya's batch is done and its card lists "Scan 0412.pdf", "Could not be read"
when: Ravi, another Legal user, opens the Repository list
then:
  - Ravi sees no card, no summary and no Retry for Priya's batch
proof: none
```

```example
id: legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start]
case: time
states: [legal-repository-import.s.in-process]
given:
  - Ravi's copy of "Kestrel MSA.pdf" from SharePoint could not be read, and someone replaces the file at its place in SharePoint before he presses Retry
when: he presses Retry
then:
  - the file is copied in as it is now, and every check runs on it from the start
  - read back: if it passes, the list shows the new file's document, not the first file's
proof: none
```

```example
id: legal-repository-import.retry.x.retry-from-the-keyboard
rules: [legal-repository-import.retry.r.focus-after-a-retry]
case: keyboard
states: [legal-repository-import.s.in-process]
given:
  - Priya's card shows the group "2 files couldn't be uploaded: Could not be read" with its Retry, the group "1 file couldn't be uploaded: Not signed by all parties", then Retry all and Skip
when: she tabs to the first group's Retry, past the dropdown, and presses Enter
then:
  - the card closes, and focus goes back to the list
  - read back: the card is gone, and when the two files are checked again a message reports how they did
proof: none
```

```example
id: legal-repository-import.retry.x.a-scan-read-on-the-second-try
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.r.passed-files-do-not-wait, legal-repository-import.retry.r.the-message-after-a-retry]
case: retry
states: [legal-repository-import.s.not-added, legal-repository-import.s.in-process, legal-repository-import.s.added]
given:
  - Priya uploaded 3 files; "Alpen MSA.pdf" and "Birch DPA.docx" were added as they passed
  - "Scan 0412.pdf" was Not added with the reason unreadable, shown as "Could not be read", because the reading step timed out
when: the batch is done, the card shows "1 file couldn't be uploaded: Could not be read", and she presses that group's Retry
then:
  - the card closes, and "Scan 0412.pdf" goes through all six steps again in the background, and this time it is Added
  - the message reads "1 file uploaded successfully"
  - "Alpen MSA" and "Birch DPA" were already in the list and do not change
  - read back: after she reloads the page, the list shows "Scan 0412" as a document with Source Device upload
proof: none
```

```example
id: legal-repository-import.retry.x.a-sharepoint-file-copied-again
rules: [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start]
case: outside
states: [legal-repository-import.s.not-added, legal-repository-import.s.in-process]
given:
  - Ravi picked "Kestrel MSA.pdf" in SharePoint, and the copy failed, so its line reads Not added, "Could not be read"
when: he presses the Retry of the Could not be read group
then:
  - the file is copied in again through the company connection, as a new import of the same batch, and checked from the start
  - read back: once it passes, the list shows "Kestrel MSA" with Source SharePoint
proof: none
```

```example
id: legal-repository-import.retry.x.an-unsigned-file-has-no-retry
rules: [legal-repository-import.retry.r.no-retry-for-a-file-not-signed]
case: who-may
states: [legal-repository-import.s.not-added]
given:
  - Priya's batch is done; "Vendor MSA.docx" was Not added, "Not signed by all parties", and "Scan 0412.pdf" was Not added, "Could not be read"
when: she reads the card's summary
then:
  - each file is in its reason's group, each group with a dropdown of its files
  - only the Could not be read group, holding "Scan 0412.pdf", has Retry
proof: none
```

```example
id: legal-repository-import.retry.x.unreadable-twice
rules: [legal-repository-import.retry.r.a-retry-that-fails-again, legal-repository-import.retry.r.the-message-after-a-retry]
case: call-fails
states: [legal-repository-import.s.not-added]
given:
  - "Scan 0412.pdf" was retried once and fails the reading step again
when: the retry ends
then:
  - it is dropped, the card does not open again, and the message reads "1 file failed again on retry"
  - read back: nothing of "Scan 0412.pdf" can be found in the list
proof: none
```

```example
id: legal-repository-import.retry.x.two-scans-retried-together
rules: [legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.the-message-after-a-retry]
case: retry
states: [legal-repository-import.s.in-process]
given:
  - Priya's card lists "Scan 0412.pdf" and "Scan 0413.pdf", both "Could not be read", and "Vendor MSA.docx", "Not signed by all parties"
when: she presses Retry all
then:
  - the card closes; both scans are brought in again and checked from the start; "Vendor MSA.docx" is dropped
  - one scan passes and one fails again, so the message reads "1 file uploaded successfully" and "1 file failed again on retry"
  - read back: after a reload, each scan that passed shows in the list as a document
proof: none
```

```example
id: legal-repository-import.retry.x.retry-pressed-twice
rules: [legal-repository-import.retry.r.a-second-press-starts-nothing]
case: same-time
states: [legal-repository-import.s.in-process]
given:
  - Priya presses the Retry of the group holding "Scan 0412.pdf"
when: she tries to press it again in the same second
then:
  - the card closed at the first press, so the second press finds no Retry
  - one new import is made for the file, not two
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.retry~legal-repository-import.l.started-by | legal-repository-import.l.started-by | keep | the uploader is not changed; the new import names them, so only they see its In process row | legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | decided | see legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start |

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
| legal-repository-import.retry.k.part-done | part-done | legal-repository-import.retry.r.passed-files-do-not-wait |
| legal-repository-import.retry.k.call-fails | call-fails | legal-repository-import.retry.r.a-retry-that-fails-again |
| legal-repository-import.retry.k.changed-while-open | changed-while-open | n/a: the line it acts on was Not added, and nothing of that file is kept on the server for another action to change; the import it makes is new |
| legal-repository-import.retry.k.input-while-busy | input-while-busy | legal-repository-import.retry.r.a-second-press-starts-nothing |
| legal-repository-import.retry.k.empty-input | empty-input | n/a: Retry takes no input; it acts on the files of the group it sits on, and Retry all on every file that can still be retried |
| legal-repository-import.retry.k.deleted-link | deleted-link | legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.retry.t.retry | screen.repository-upload-progress.retry-reason | Retry, on the group "X files couldn't be uploaded: Could not be read" | not built yet, so nothing shows today; once built, the file is brought in again and every check runs from the start | legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | no |
| legal-repository-import.retry.t.retry-all | screen.repository-upload-progress.retry-all | Retry all | not built yet, so nothing shows today; once built, shown at the bottom right whenever a file can still be retried, it retries every file that could not be read and was not yet retried, never one not signed by all parties | legal-repository-import.retry.r.retry-all | no |
| legal-repository-import.retry.t.uploaded-successfully | screen.repository-upload-progress.retry-reason | X files uploaded successfully ("1 file" for one) | not built yet, so nothing shows today; once built, shown after a retry when any retried file passed | legal-repository-import.retry.r.the-message-after-a-retry | no |
| legal-repository-import.retry.t.failed-again | screen.repository-upload-progress.retry-reason | N files failed again on retry ("1 file" for one) | not built yet, so nothing shows today; once built, shown after a retry when any retried file failed again, after the success part when both happened; the failed files are dropped | legal-repository-import.retry.r.the-message-after-a-retry | no |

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

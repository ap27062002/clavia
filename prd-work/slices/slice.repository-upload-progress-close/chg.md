---
id: chg.2026-11-14.repository-upload-progress-close
kind: change
title: Close on the upload progress card
slice: slice.repository-upload-progress-close
status: open
---

# Close on the upload progress card

## 1. Why
The upload progress card (feat.repository-add.scope.progress) is built on branch feat/repository-upload. Its Close was a gap row; the book's rows are right and keep their text, and the code follows them, except that a card closed while checked whose files were all added does not come back (d.01), which the code must still meet. The code also does three things the book does not name (d.02, d.03, d.04).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it: a card closed while checked whose files were all added must come back with its result (d.01); where the cards show while the person is on another page (d.03) and a card whose status reads keep failing (d.04) are not in the book: open points o.03 and o.04, questions for the PM, not rows this slice adds; why: t.02, t.03, t.04, t.07, t.08, t.09, d.01, d.03, d.04 |
| screen.repository-upload-progress.close | changed | screens/part-6-vault.md | target text kept; the code must follow it; focus after Close (d.02) is not in the book: open point o.02, a question for the PM, not a row this slice adds; why: missing-screen-control:screen.repository-upload-progress.close, t.01, t.02, t.05, t.06, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-upload-progress-close
why: Close hides the progress card while its files are checked and drops the failed files once the batch is done, as the control and the progress rule say
decisions: []
added: []
changed: [legal-repository-import.r.progress-is-one-card-per-batch, screen.repository-upload-progress.close]
removed: []
```

### part-6-vault/legal-repository-import/00-about.md, 9. Always-true rules

#### legal-repository-import.r.progress-is-one-card-per-batch · Upload progress is one card per batch, a line per file, and a summary of the failed files by reason at the end
**When** files are chosen or picked, **the system shall** show one working card for the batch, titled "Uploading N files", with an overall progress bar, the six steps, and a line per file moving from In process to Added, or to Not added with its reason (files that pass do not wait: see legal-repository-import.retry.r.passed-files-do-not-wait). Only once every file of the batch has been checked shall it show the result ("12 added · 2 not added"), the message that the documents are ready, and, on the card itself and not in a dialog, a summary of the files not added, grouped by reason, each group with a dropdown of its files (legal-repository-import.r.the-failed-files-summary-words); Retry sits on the group, not on a file, and only the Could not be read group has it: it retries every file in the group not yet retried, each file once only (see legal-repository-import.retry.r.a-retry-that-fails-again, and legal-repository-import.retry.r.no-retry-for-a-file-not-signed for the Not signed by all parties group); at the bottom right, Retry all shows whenever any file can still be retried, and Skip drops the failed files and closes the card, the added files staying added and nothing kept. Close while files are still being checked hides the card and the imports go on, and the card with its summary comes back when the batch finishes, so no failure is missed. Close on a finished card drops the failed files, as Skip does, with no way back to retry them. Pressing a group's Retry or Retry all closes the card for good: the retried files are checked again in the background, the files not retried are dropped as with Skip, and the card never opens again for that batch; one short message then reports the retried files' result (legal-repository-import.retry), and a file that fails again is dropped.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-upload-progress.close | Close | ours: the card's corner | no action: while files are still being checked, a retried one included, it only hides the card, the imports go on, and the card and its summary come back once every file is checked; once the batch is done, closing drops the failed files, and nothing can be retried after | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Close hides it, imports go on" · pm:request-2026-11-13-repository-failed-files.md "Drops the failed files" · pm:request-2026-11-13-repository-failed-files.md "The card should appear only after all the files are processed and evaluated" |

---
id: dec.2026-11-15.upload-in-the-corner-with-upload-details
kind: decision
title: An upload runs in a corner card, adds nothing until it ends, and its failed files are retried in Upload details
status: agreed
---

# An upload runs in a corner card, adds nothing until it ends, and its failed files are retried in Upload details

## 1. Question
How does an upload show its progress and its end, what does Cancel do, and where are the files that
failed shown and retried?

## 2. Choice

```decision
id: dec.2026-11-15.upload-in-the-corner-with-upload-details
question: How does an upload show its progress and its end, what does Cancel do, and where are failed files shown and retried?
options: [a corner card with the current step and Cancel, which adds nothing; the files are added when the batch ends; failed files are retried one by one, by reason or all at once in an Upload details window; one upload at a time | the card above the table with a line per file and a summary of failed files on it, Retry closing the card for good]
chosen: a corner card with the current step and Cancel, which adds nothing; the files are added when the batch ends; failed files are retried one by one, by reason or all at once in an Upload details window; one upload at a time
reason: Hitansh Chandra wrote it in chat on 2026-11-15, pm:request-2026-11-15-repository-upload-corner.md "Cancel: stops processing, closes the card and shows “Upload cancelled. Nothing was added.” Nothing from that upload is added." and pm:request-2026-11-15-repository-upload-corner.md "Upload details window", with three cards after it.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-15
replaces: [dec.2026-11-13.failed-files-summary-and-retry]
answers: []
changes: [legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.files-are-added-when-the-batch-ends, legal-repository-import.r.the-finished-card, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.a-reason-retry, legal-repository-import.retry.r.a-second-press-starts-nothing, legal-repository-import.retry.r.a-retry-that-fails-again, legal-repository-import.retry.r.the-summary-follows-the-retries, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.no-retry-for-a-file-not-signed, legal-repository-import.retry.r.only-the-uploader-retries, legal-repository-import.retry.r.focus-after-a-retry, legal-repository-import.add-from-device.t.started-one, legal-repository-import.check.t.step-names, legal-repository-import.check~legal-repository-import.l.document, legal-repository-import.retry.t.added, legal-repository-import.retry.t.failed-again, legal-repository-import.retry.t.retry, legal-repository-import.retry.t.retry-all, legal-repository-import.retry~legal-repository-import.l.started-by]
may_change_if: the PM team wants several uploads at once, or the 7-year warning back
```

## 3. Why
Hitansh Chandra wrote the upload flow out in chat on 2026-11-15
(prd-work/pm/request-2026-11-15-repository-upload-corner.md) after updating the prototype to match,
and answered three cards. It is one-way: it changes when documents are added (only when a batch
ends, so Cancel adds nothing) and drops the 7-year warning shown after an upload.

In plain words:
- choosing files shows a card in the list's bottom-right corner at once, with no other message, and
  puts the list back in its default order;
- while processing, the card shows "Uploading N files" (or "Importing N files from <source>"),
  Cancel, a bar and the current step with "Step X of 6"; Cancel adds nothing;
- the card shows on the Repository list only; processing carries on elsewhere;
- when it ends: "Processing completed", "All N files added" or "X of N files added · Y failed",
  View details when something failed, and Close;
- Upload details lists the failed files by reason; a file that could not be read is retried from
  its row, its reason or Retry all, once only; one not signed by all parties never is;
- Upload is off while a batch is processing;
- no message after a retry, and no 7-year warning after an upload.

The prototype closes Upload details on Escape and a click outside, and shows a message after a
retry; the request and the cards say otherwise, and decide.

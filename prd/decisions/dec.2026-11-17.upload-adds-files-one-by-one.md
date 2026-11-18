---
id: dec.2026-11-17.upload-adds-files-one-by-one
kind: decision
title: An upload adds each file as it passes, shows no In process rows, and retries from the file or the footer's Retry
status: agreed
---

# An upload adds each file as it passes, shows no In process rows, and retries from the file or the footer's Retry

## 1. Question
How does an upload run on the PM's newest board: when is each file added, where does a file being
checked show, what does the card show while it runs, and how are failed files retried?

## 2. Choice

```decision
id: dec.2026-11-17.upload-adds-files-one-by-one
question: Are files added one by one, with no In process rows, a time-left card with Show progress, and retry only from each file or the footer's Retry?
options: [each file is added as it passes, a file being checked shows in no row, the card shows the time left and Show progress, Upload details opens while it runs, retry from each file or the footer's Retry, Cancel takes back what was added | the files are added together when the batch ends, each shows as an In process row meanwhile, the card shows Step n of 6, retry also from a reason's Retry]
chosen: each file is added as it passes, a file being checked shows in no row, the card shows the time left and Show progress, Upload details opens while it runs, retry from each file or the footer's Retry, Cancel takes back what was added
reason: Hitansh Chandra approved the brief written from the 16 Nov board, pm:request-2026-11-17-repository-upload-one-by-one.md "Okay understood, let it be 1 by 1 and write to PRD".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-17
answers: []
changes: [legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top, legal-repository-import.r.a-retried-file-shows-no-in-process-row, legal-repository-import.r.an-added-row-follows-the-filter-at-once, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.upload-details-closes-only-by-close-or-retry, legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.r.a-reason-retry, legal-repository-import.retry.r.a-second-press-starts-nothing, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.no-retry-for-a-file-not-signed, legal-repository-import.retry.r.focus-after-a-retry, legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.t.downloading-n, legal-repository-import.retry.t.retry, legal-repository-import.retry.t.retry-all, legal-repository-import.retry~legal-repository-import.l.started-by, feat.repository-list.scope.in-process-rows, legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in, feat.repository-add.scope.progress, legal-repository-import.add-from-connection~legal-repository-import.l.started-by, legal-repository-import.add-from-device~legal-repository-import.l.started-by, legal-repository-import.check.t.step-names, legal-repository-import.check~legal-repository-import.l.document]
may_change_if: the PM team wants the batch added together again, so that Cancel needs to take nothing back
```

## 3. Why
Hitansh Chandra asked on 16 Nov for the newest version of the Repository board to go into the
prototype and for a brief to update the book. He asked why the upload is one by one, read the answer
(each file is checked on its own and shows up as soon as it passes, so the first documents can be
used while the rest are still checked), and approved the brief on 2026-11-17
(prd-work/pm/request-2026-11-17-repository-upload-one-by-one.md).

It is one-way: it changes when documents are added, before the batch ends, so Cancel now takes back
documents that were already added, and no one sees a file in the list until it is a document.

In plain words:
- each file is added as soon as it passes; files finish a few at a time;
- a file being checked shows in no row of the list, to anyone; it shows on its uploader's card and
  in Upload details;
- while running, the card shows the time left with "We'll notify you when it's done", and Show
  progress, which opens Upload details, in place of "Step n of 6";
- Upload details, opened while running, lists the files still in process; failures appear as they
  happen;
- a reason's heading has no Retry; each file that could not be read keeps its retry icon; the
  footer's Retry (once Retry all) retries the rest, is off while the batch runs, and says why files
  with signing errors cannot be retried;
- Cancel takes back the documents the batch already added, so nothing of it stays.

It does not replace dec.2026-11-15.upload-in-the-corner-with-upload-details: the corner card, its
finished summary, Upload details' reasons and the one-retry-per-file rule stand.

On 2026-11-18 dec.2026-11-18.files-appear-together-at-the-end changed one part of this: when the
list shows the files an upload added. See that decision.

---
id: dec.2026-11-18.files-appear-together-at-the-end
kind: decision
title: Each uploaded file is added as it passes, but the list shows an upload's files together when it ends; a retry is a batch of its own
status: agreed
---

# Each uploaded file is added as it passes, but the list shows an upload's files together when it ends; a retry is a batch of its own

## 1. Question
On 17 Nov each file of an upload joined the list as soon as it passed
(dec.2026-11-17.upload-adds-files-one-by-one). When do the files that passed show in the list, what
does Cancel take back, and when do retried files show?

## 2. Choice

```decision
id: dec.2026-11-18.files-appear-together-at-the-end
question: When do an upload's passed files show in the list, what does Cancel take back, and when do retried files show?
options: [each file is added as it passes behind the scenes, and the list shows the batch's files together when it ends; Cancel takes back what was added, unseen; a retry is a batch of its own | each file shows in the list as it passes, as on 17 Nov | nothing is added until the batch ends]
chosen: each file is added as it passes behind the scenes, and the list shows the batch's files together when it ends; Cancel takes back what was added, unseen; a retry is a batch of its own
reason: Hitansh Chandra wrote it in chat on 2026-11-18, pm:request-2026-11-18-repository-upload-together-and-notice.md "We're keeping files appearing all together at the end: each file is checked in the background, and the passed files show in the list together once the whole upload is done, as today." and pm:request-2026-11-18-repository-upload-together-and-notice.md "basically one at a time addition would happen in the backend in the similar way, but in the list view they would only be shown once whole processing is ending" and pm:request-2026-11-18-repository-upload-together-and-notice.md "They would be treated as a separate batch, the first processing should the add the ones already done."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-18
answers: []
changes: [legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.x.nothing-in-the-list-until-added, legal-repository-import.x.added-under-an-expired-filter-leaves, legal-repository-import.x.cancel-at-step-four, legal-repository-import.x.fourteen-files-in-the-corner, legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.check~legal-repository-import.l.document, feat.repository-add.scope.progress, feat.repository-add.scope.failed-files-summary, feat.repository-list.scope.in-process-rows, word.in-process, legal-repository-import.check.x.alpen-msa-passes]
may_change_if: the PM team wants files to show one by one again
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-18
(prd-work/pm/request-2026-11-18-repository-upload-together-and-notice.md). It is two-way: it changes
when rows show, not what is stored, and the backend still adds each file as it passes.

In plain words:
- each file is checked, and added as a document as soon as it passes, behind the scenes;
- no list shows any of them, to anyone, until the whole upload ends; then they all show together;
- while it runs, the uploader sees the files only in Upload details, from Show progress;
- Cancel still takes back what was added, which nobody saw, and shows "Upload cancelled. Nothing was added.";
- a retry is a batch of its own: the first upload's files show when it ends, the retried ones when the retry ends.

It changes dec.2026-11-17.upload-adds-files-one-by-one only on when files show; the card, Show
progress and the footer's Retry of that decision stand. Vinay Khatri's three questions on LB-906
are not written into the book (pm:request-2026-11-18-repository-upload-together-and-notice.md
"So Vinay's three questions on LB-906 are not written into the book.").

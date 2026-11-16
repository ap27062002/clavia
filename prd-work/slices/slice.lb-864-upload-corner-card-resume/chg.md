---
slice: slice.lb-864-upload-corner-card-resume
title: LB-864: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.lb-864-upload-corner-card-resume
why: target text kept; the code must follow it (gap rows rule-differs:legal-repository-import.r.the-card-shows-on-the-list-only.no-status-read-on-open)
decisions: []
added: []
changed: [legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs]
removed: []
```

LB-864 (Pranshu, backend PR, Import automation 6af6f0e9f3a78544d06d173a v21 on QA): `status` with
no `batch` now also answers the caller's own upload still running (its batch id), and `add-files`'
refusal while that upload runs carries `busyBatch`, that upload's batch. `StatusAnswer.batch` and
`AddFilesRefusal.busyBatch` are answer-only values, read once and held in the page's own memory,
same as every other field `parseStatus` and `parseAddFiles` already read; both book rules above
already decided what the card does ("shows again, as it now stands" on a reload; "Upload is off
while a batch is processing") — the code now reaches that for a batch the person started
elsewhere too, not only one started on this tab, which is why the gap is `rule-differs` and not a
new rule.

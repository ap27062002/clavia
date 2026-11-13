---
id: dec.2026-11-13.an-old-upload-is-erased-after-a-day
kind: decision
title: A document already past its 7 years when added is erased 24 hours later, after a warning
status: agreed
---

# A document already past its 7 years when added is erased 24 hours later, after a warning

## 1. Question
A document is erased once 7 years have passed since its end. Someone may upload an old agreement
that ended more than 7 years ago, so the nightly retention erase would remove it the same night it
was added. What happens?

## 2. Choice

```decision
id: dec.2026-11-13.an-old-upload-is-erased-after-a-day
question: A document added when it is already past its 7 years would be erased the same night. What happens?
options: [the uploader is warned, and if they go on the document is erased 24 hours after it was added; the document is not added at all; it is erased at the next run, with no warning; it is kept until a person deletes it]
chosen: the uploader is warned, and if they go on the document is erased 24 hours after it was added
reason: Hitansh Chandra answered in chat on 2026-11-13: pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-document.s.past-retention, legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning, legal-repository-import.check.t.past-retention]
may_change_if: the 7-year keep rule changes length or becomes a setting (dec.2026-11-12.documents-are-kept-seven-years-after-expiry)
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-13, in the request's own answer
lines (pm:request-2026-11-12-repository.md). One-way: deleting data and law. The person who adds an
old document is told before it goes, and has a day to download it; the 24 hours count from when the
document was added, and the erase that runs after them removes it. On 2026-11-13 the warning was placed after adding, on the progress card, with nothing to confirm (pm:request-2026-11-12-repository.md "An uploaded file is already past its 7 years. When does the warning show?", answered After adding), and the 24 hours were made one rule for an upload and an edit alike by dec.2026-11-13.every-newly-due-document-waits-a-day, which now carries the erase's side.

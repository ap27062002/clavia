---
id: dec.2026-11-12.a-file-not-added-keeps-nothing
kind: decision
title: Nothing is kept of a file that was not added
status: agreed
---

# Nothing is kept of a file that was not added

## 1. Question
A file that fails a check is not added. Its upload progress line says which file and why. Is anything else kept of it: the file, a log row, its name?

## 2. Choice

```decision
id: dec.2026-11-12.a-file-not-added-keeps-nothing
question: What is kept of a file that was not added?
options: [nothing: only the upload progress shows which files were not added and why; a log row with the file name and the reason; the file, for a person to look at later]
chosen: nothing: only the upload progress shows which files were not added and why
reason: Hitansh Chandra answered in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-import-what-a-failed-file-keeps]
changes: [legal-repository-import.r.a-file-not-added-keeps-nothing, legal-repository-import.s.not-added, legal-repository-import.keep.until-checked-then-with-its-document, legal-repository-import.history.none]
may_change_if: people ask to see last week's refused files again
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: privacy. A refused file may be an unsigned contract with personal data in it. Keeping none of it means nothing has to be erased later.

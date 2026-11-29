---
id: dec.2026-11-29.the-zip-reads-the-whole-group
kind: decision
title: Download ZIP reads every matching document, keeps the list usable, and a second pick on the same group starts nothing
status: agreed
---

# Download ZIP reads every matching document, keeps the list usable, and a second pick on the same group starts nothing

## 1. Question
A group can hold hundreds of documents, and the list loads 25 at a time. How does Download ZIP read
the group, and what does the screen do while the .zip is built?

## 2. Choice

```decision
id: dec.2026-11-29.the-zip-reads-the-whole-group
slice: slice.legal-repository-document-download-group
question: A group can hold hundreds of documents, and the list loads 25 at a time. How does Download ZIP read the group, and what does the screen do while the .zip is built?
options: [the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing; only the rows loaded on screen go in the .zip; a limit of 200 documents per .zip, with a message when the group has more]
chosen: the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing
reason: engineering, Harshal Kotti, 2026-11-29, on Atlas LB-1396: the recommended option. LB-1398 already shows "Downloading N documents from <group> as one .zip file" for the whole matching group, not the loaded rows, so the .zip follows the same read; and the QA case qa.flow.repository-download-and-delete.a-second-zip-press-starts-nothing found that a second pick on the same group sent a second call and saved two files, which option A stops.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-29
answers: [q.legal-repository-document-zip-reads-the-whole-group]
changes: [legal-repository-document.download-group.r.the-zip-reads-the-whole-group]
may_change_if: a group's .zip proves too slow or too big to build in one server read, so a row limit with a message is wanted
```

## 3. Why
The question carried the recommended option because the list shows 25 rows at a time while the count
message (legal-repository-document.download-group.t.downloading-n) already names every document the
group holds, not the loaded rows.

It is two-way: a read that returns every matching document instead of the loaded 25 can be swapped
for a row limit by a code change with no loss, and nothing new is stored. Engineering decided it on
2026-11-29, so no PM answer is needed. The ticket is Atlas LB-1396, found by
prd-work/qa/findings.md:90 qa.flow.repository-download-and-delete.a-second-zip-press-starts-nothing:
with the first Legal Repository | Download call held, a second pick sent a second call and saved two
files with two "Downloading Mutual NDA.zip" messages.

The screen already says "Downloading <group>.zip" while the .zip is prepared
(legal-repository-document.download-group, LB-883), and the answer's message with the count keeps
that toast (legal-repository-document.download-group.t.downloading-n, LB-1398). This choice adds
only the guard: while a group's .zip is in flight, a second Download ZIP on that same group starts
nothing, and other groups and the list stay usable.

---
id: dec.2026-11-30.a-second-open-at-once-joins-the-first-file
kind: decision
title: A second open of the same version at the same moment reads the document again and joins the first open's file
status: agreed
---

# A second open of the same version at the same moment reads the document again and joins the first open's file

## 1. Question
legal-document.open-in-editor.r.a-documents-file-is-made-once says a second person opening the same document joins
the same file. The QA case `qa.api.intake-documents.two-opens-at-once-share-one-file` found the second of two opens at
the same moment refused: "SharePoint did not take the file" (Atlas LB-1142). Both opens read the document before
either had a file, and both tried to make it. What does the second open do?

## 2. Choice

```decision
id: dec.2026-11-30.a-second-open-at-once-joins-the-first-file
question: When a first open of a version finds the file name taken, or SharePoint did not take its upload, what does it do?
options: [wait a moment, read the document again, and when the other open kept its file on this version answer that file's link and add the person to it; refuse only when no file was made | refuse as before]
chosen: wait a moment, read the document again, and when the other open kept its file on this version answer that file's link and add the person to it; refuse only when no file was made
reason: engineering decided it on 2026-11-30 (Harshal Kotti, Atlas LB-1142): "In that case, read the document again and return the other open's editorFile link. Refuse only when no file was made." The rule already says the second person joins the same file; this decides only how a race is settled, so no PM answer is needed
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [legal-document.open-in-editor.r.a-documents-file-is-made-once, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-document.open-in-editor~kind.legal-document-editor.google]
may_change_if: SharePoint's own lock is used instead, or the 3 second wait proves too short (F-2026-11-30-142222)
```

## 3. Why
**Not a one-way door.** Nothing new is stored and nobody is told anything new: the second open gets the link the
first open made, and its name is added to the people on the file, as any later open does.

**Built on QA on 2026-11-30.** Legal Document | SharePoint (`6ae5fdc8bd879d1920878b09`) v73, deployment 40; the answer's
shape is unchanged and rebuilds are untouched. Two opens at once, runs 6b0c94dba101da58109e4f63 and
6b0c94db91f33f70ab7e96ce, both answered ok with the same file; run 6b0c9539a101da58109e5dbf joined the file of
6b0c9539a101da58109e5dbe after a failed upload; run 6b0c9523a101da58109e5a83, a failed upload with no other open, was
refused as before. The tests ran on a copy identical to v73 apart from an opened legal gate and a breakable upload folder.

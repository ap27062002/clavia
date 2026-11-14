---
id: dec.2026-11-14.the-latest-edits-show-on-their-own
kind: decision
title: The latest edits to a request's document show on their own, as soon as they reach the app
status: agreed
---

# The latest edits to a request's document show on their own, as soon as they reach the app

## 1. Question
Vinay Khatri asked on 2026-11-14 that "the user should be able to see whatever change is being made
in the doc inside the app". Under dec.2026-11-13.the-request-document-is-view-only the newest version
shows its stored file, and a Word file with the newer edits is made only on a click of Show with
latest edits. Apoorva Ankit was asked on Atlas LB-506 (q.legal-document-latest-edits-show-on-their-own):
show them on their own, made quickly with some page look lost, or the Word copy itself in about a day?

## 2. Choice

```decision
id: dec.2026-11-14.the-latest-edits-show-on-their-own
question: Should the latest edits to a request's document show in the app on their own, with no click?
options: [the Word copy itself, read from SharePoint, the page look kept, in about a day (recommended); made quickly from the app's words, some page look lost (headers, footers and fonts), shown on their own as soon as the edits reach the app; keep the click]
chosen: shown on their own as soon as the edits reach the app, made from the app's words (headers, footers and fonts lost) while the live doc has moved; the stored upload kept while it has not; the Word copy from SharePoint plugs in later as the source of the same file
reason: answered by Apoorva Ankit on Atlas LB-506 on 2026-11-14, pm:answers.md "show as soon as changes are done", which asks for the edits as soon as they are made rather than the Word copy a day later; the code keeps one seam (useWordCopySource) where the Word copy can replace the made file
door: one-way
decided_by: Apoorva Ankit (Atlas LB-506, her answer of 2026-11-14)
date: 2026-11-14
answers: [q.legal-document-latest-edits-show-on-their-own]
changes: [legal-document.edit-in-place.r.the-latest-edits-show-on-their-own, screen.request-page.version-docx-behind, screen.request-document-artifact.latest-edits-line]
may_change_if: the Word copy read from SharePoint is built (it becomes the source of the latest file and keeps the page look), or the made files cost too much to run on every change; a server-side dedupe of made files (one stored file per revision for everyone who may read the same threads) is a follow-up
```

## 3. Why
**One-way door.** It changes what every person sees in a request's document and starts an export run
for each change a person views, so a person decided it.

**What it ends, and what it keeps.** It ends one part of dec.2026-11-13.the-request-document-is-view-only:
that a Word file with the newer edits is made "only on that click" (q.legal-document-view-only-docx-preview).
The rest of that decision stands: the view is read only, every edit is made in Word, a file's own
Word comments are not drawn. Show with edits on "v<n> with edits", and Show with latest edits when the
live doc's revision cannot be read, stay clicks.

**Cost.** About 5 light reads a minute for each open pane (a `?sinceRev=` read, a few bytes when
nothing moved; none from a hidden tab; slower after failed reads, up to one each 2 minutes), and one
Word file made and stored per person per revision of the live doc, kept for the tab's session so a
reload makes none. While the version is open in Word the file waits for 10 quiet seconds.

---
slice: slice.repository-download-group-zip-feedback
title: "LB-883: Download ZIP on a group shows feedback while the .zip is prepared"
written_by: dev-loop LB-883 (short path)
---

# The code shows feedback while the group's .zip is built, matching a single document's download

## 1. Why
A group's .zip is built on the server and, for a large group, can take real time
(legal-repository-document.download-group.r.the-zip-reads-the-whole-group). The code showed
nothing on screen between the click and the server's answer, unlike a single document's own
Download, which shows "Downloading <name>.pdf" the moment it is picked
(legal-repository-document.download.r.the-stored-file-under-the-documents-name). The decided
message for the finished .zip ("Downloading N documents from <group> as one .zip file",
legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered) is kept exactly as
decided; this change only adds the feedback the ticket (Atlas LB-883, PM Hitansh Chandra) asks for
while the person waits, using the same toast mechanism the single-document download already uses
and the group's own display name (already read by the group header).

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-16.repository-download-group-zip-feedback
why: the decided rule's text is kept; the code now shows feedback while the .zip it names is still being built, matching the single document's own download (gap row rule-differs:legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered.group-zip-feedback-while-preparing)
decisions: []
added: []
changed: [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered]
removed: []
```

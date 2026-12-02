---
id: dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read
kind: decision
title: The OneDrive and Dropbox pickers show only what the person may read
status: agreed
---

# The OneDrive and Dropbox pickers show only what the person may read

## 1. Question
Do the OneDrive and Dropbox pickers in Add files show only the person's own files, as SharePoint and Google Drive do, or the organisation account's files, as the chat does?

## 2. Choice

```decision
id: dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read
question: Do the OneDrive and Dropbox pickers in Add files show only the person's own files, as SharePoint and Google Drive do, or the organisation account's files, as the chat does?
options: [only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive | the organisation account's files]
chosen: only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive
reason: Hitansh Chandra, for the PM team, on a question card, 2026-12-02 (round 2 of the request): pm:request-2026-12-02-review-tables-new-design.md "only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-review-row-onedrive-and-dropbox-whose-files]
changes: [legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files, actor.onedrive-picker, actor.dropbox-picker]
may_change_if: a team needs a shared account's files
```

## 3. Why
A privacy door: nobody sees a file through Review tables they could not open themselves (as dec.2026-11-30.the-picker-shows-only-the-persons-own-files). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).

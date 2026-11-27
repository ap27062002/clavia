---
id: dec.2026-11-25.another-sign-in-sees-no-upload-card
kind: decision
title: A browser now signed in as someone else shows no card for the upload
status: agreed
---

# A browser now signed in as someone else shows no card for the upload

## 1. Question
The upload card asks for its status, but the browser is now signed in as another person, and the
status answers that none of the files are theirs. The card said "Upload cancelled. Nothing was
added.", which is false. What should it do, Atlas LB-1019?

## 2. Choice

```decision
id: dec.2026-11-25.another-sign-in-sees-no-upload-card
question: What does the upload card do when its status answers that none of the batch's files are the signed-in person's?
options: [close and say "This upload belongs to another sign-in."; close with no message; something else]
chosen: close with no message
reason: Hitansh Chandra answered on Atlas LB-1019, 2026-11-25, that the card should not be visible to another user at all, only to the user who uploaded the files (pm:request-2026-11-25-repository-upload-another-sign-in.md). A message would show the other person that an upload exists, so the card goes with none.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-25
answers: []
changes: [legal-repository-import.r.another-sign-in-sees-no-card]
may_change_if: Hitansh Chandra wants the uploader told, when they sign in again, that the card went
```

## 3. Why
On QA on 23 Nov a tab watching an upload was signed in as another person, the status answered
with none of the files, and the page read that as a cancel. The backend now says so plainly
(`notYours`), so the page can tell it from a real cancel.

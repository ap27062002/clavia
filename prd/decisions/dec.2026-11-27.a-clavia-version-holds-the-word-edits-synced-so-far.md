---
id: dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far
kind: decision
title: A version Clavia saves while someone is in Word holds the Word edits synced so far
status: agreed
---

# A version Clavia saves while someone is in Word holds the Word edits synced so far

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
With live sync, a template open in Word follows Clavia's changes, and Clavia saves a version on each change. What does that version hold of the Word edits?

## 2. Choice

```decision
id: dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far
question: With live sync, a template open in Word follows Clavia's changes, and Clavia saves a version on each change. What does that version hold of the Word edits?
options: [all synced so far: the version holds the draft as it stands, including the Word edits synced so far; edits still in progress go into the draft for the next version | none: the Word edits wait until the session closes, and the version holds the draft without them]
chosen: all synced so far: the version holds the draft as it stands, including the Word edits synced so far; edits still in progress go into the draft for the next version
reason: Hitansh Chandra in chat on 2026-11-27, picking the recommended answer, pm:request-2026-11-26-templates.md "with live sync the version holds the draft as it stands, including the Word edits synced so far; edits still in progress go into the draft for the next version."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template-version.r.a-clavia-version-while-someone-is-in-word]
may_change_if: a Word edit synced part way makes a version that reads wrongly
```

## 3. Why
One-way: it decides what a template's stored history holds while a person is part way through a Word session.

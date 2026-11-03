---
id: dec.2026-11-03.each-edit-records-its-editor
kind: decision
title: Every in-place save records its editor, and editing adds one Activity line per burst
status: agreed
---

# Every in-place save records its editor, and editing adds one Activity line per burst

## 1. Question
Words typed in place save a moment after the typing stops. What history does a save leave: a line on
the request's Activity, and the document's last editor?

## 2. Choice

```decision
id: dec.2026-11-03.each-edit-records-its-editor
question: What history does an in-place save leave?
options: [every save records the last editor on the document, and editing adds one Activity line per person per document per 10 minutes (recommended) | an Activity line on literally every save, and the last editor on every save | the last editor on every save, and an Activity line only from Save as Version]
chosen: every save records the last editor on the document, and editing adds one Activity line per person per document per 10 minutes (recommended)
reason: answered by the PM and relayed by Vinay Khatri on 2026-11-03, pm:answers.md "Does each save add a line to the activity tab (yes)"; a save runs a moment after every pause in typing, so for "each save" Vinay Khatri chose pm:answers.md "one per editing burst: one Activity line per person per document per 10 minutes of editing"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-edit-history]
changes: [legal-document.edit-in-place.r.each-save-records-its-editor, legal-document.edit-in-place.r.typing-makes-no-version, legal-document.f.last-edited, legal-document.edit-in-place.t.save-line, legal-document.edit-in-place~legal-activity.l.request, legal-document.edit-in-place~legal-document.l.artifact]
may_change_if: the PM team wants a line on every save, or no line until a version is saved
```

## 3. Why
**One-way door.** It writes stored data on every save, and the last editor is a person's name.

**Who writes it.** A new automation, `Legal Document | Record Edit`, run by the app after each save
that wrote words; the rule is legal-document.edit-in-place.r.each-save-records-its-editor. Its Activity
line is of kind `event`, because the Activity list only takes its eleven kinds and no object schema was
changed for this. This also settles where `lastEdited` is written
(q.legal-document-last-edited-by): by every in-place save.

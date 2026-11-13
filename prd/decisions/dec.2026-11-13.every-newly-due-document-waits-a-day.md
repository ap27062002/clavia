---
id: dec.2026-11-13.every-newly-due-document-waits-a-day
kind: decision
title: A document that becomes due for the erase waits 24 hours, however it became due
status: agreed
---

# A document that becomes due for the erase waits 24 hours, however it became due

## 1. Question
A document can become past its 7 years at the moment it is added (an old agreement uploaded) or at a Legal user's edit (an End date mistyped, a termination set, Renewal switched off Auto). The old-upload answer gave an upload 24 hours. Does an edit wait too, or is it erased at the next run?

## 2. Choice

```decision
id: dec.2026-11-13.every-newly-due-document-waits-a-day
question: When an edit makes a document due for erasing and the person confirms the warning, when is it erased?
options: [24 hours after the moment it became due, as an old upload is, whether that moment was its add or a person's edit; at the next retention run after the edit]
chosen: 24 hours after the moment it became due, as an old upload is, whether that moment was its add or a person's edit
reason: Hitansh Chandra answered 24 hours, like uploads, on the question card pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?". It follows his upload answer, pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-document.r.a-newly-due-document-waits-a-day, legal-repository-document.f.erase-not-before, legal-repository-document.c.past-retention, legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day, legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first]
may_change_if: the 7-year keep becomes a setting, or the erase gains a grace period of its own
```

## 3. Why
Hitansh Chandra decided this for the PM team on a question card in chat on 2026-11-13. One-way: deleting data. One rule now holds for both ways in: the moment a document becomes due, legal-repository-document.f.erase-not-before is set 24 hours on, and the erase leaves it alone until then. The edit warning says the document will be erased in 24 hours. It sits beside dec.2026-11-13.an-old-upload-is-erased-after-a-day, which still holds for the upload's warning, and dec.2026-11-13.warn-before-an-edit-makes-it-due, which still holds for asking first; it changes the timing both of them described. It settles review findings r1.03 and r1.25.

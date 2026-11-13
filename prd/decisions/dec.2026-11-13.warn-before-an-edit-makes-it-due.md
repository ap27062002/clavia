---
id: dec.2026-11-13.warn-before-an-edit-makes-it-due
kind: decision
title: An edit that makes a document due for the retention erase warns before it saves
status: agreed
---

# An edit that makes a document due for the retention erase warns before it saves

## 1. Question
A Legal user sets an End date more than 7 years back, sets Renewal None on an agreement whose End date is that old, or undoes Terminated on one. The document is then past retention, and the nightly erase removes it for good that night. What should happen?

## 2. Choice

```decision
id: dec.2026-11-13.warn-before-an-edit-makes-it-due
question: An edit would make a document past its 7 years, so the next retention run erases it. What happens to the save?
options: [the save asks first, saying the document will be erased at the next retention run, and saves only on yes; the erase leaves alone any document whose Last updated is under 30 days old; nothing: it is erased at the next run like any document past retention]
chosen: the save asks first, saying the document will be erased at the next retention run, and saves only on yes
reason: Hitansh Chandra answered on a question card in chat on 2026-11-13: pm:request-2026-11-12-repository.md "Warn before saving".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: [q.legal-repository-document-a-hand-edit-puts-it-past-retention]
changes: [legal-repository-document.set-end-date.t.erase-warning, legal-repository-document.set-renewal.t.erase-warning, legal-repository-document.set-terminated.t.erase-warning]
may_change_if: the 7-year keep becomes a setting, or the erase gains a grace period
```

## 3. Why
Hitansh Chandra decided this for the PM team on a question card on 2026-11-13, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: it decides when stored documents are erased for good. Without it, a mistyped End date could take a signed document away for good overnight, unseen by the person who typed it. The warning shows in the erase warning dialog (screen.repository-retention-warning) before an End date, Renewal or Status change is saved; Cancel saves nothing. When the document is then erased was changed the same day: 24 hours after the save, not at the next run, by dec.2026-11-13.every-newly-due-document-waits-a-day, which now carries the rule legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first and its words.

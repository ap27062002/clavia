---
id: dec.2026-11-04.tracked-changes-are-saved-with-the-document
kind: decision
title: A document gets a toolbar and track changes; the marks are saved with it, everyone sees them, legal accepts or rejects them
status: agreed
---

# A document gets a toolbar and track changes; the marks are saved with it, everyone sees them, legal accepts or rejects them

## 1. Question
The request page's document is typed into in place (dec.2026-11-03.a-document-is-typed-into-in-place).
Should it have a toolbar and track changes, where are the marks kept, who sees them, and who may
accept or reject them?

## 2. Choice

```decision
id: dec.2026-11-04.tracked-changes-are-saved-with-the-document
question: Does the document get a toolbar and track changes, and who sees and settles the marks?
options: [a toolbar with track changes on by default; the marks are saved with the document, everyone who can open it sees them, and only the legal side accepts or rejects them (recommended) | the marks are kept in the browser of the person who typed them | everyone who can open the document may accept or reject]
chosen: a toolbar with track changes on by default; the marks are saved with the document, everyone who can open it sees them, and only the legal side accepts or rejects them (recommended)
reason: Vinay Khatri on 2026-11-04, pm:answers.md "we need this edit options in the up toolbar", pm:answers.md "track changes needed when we click on it every edit gets tracked" and pm:answers.md "Everyone sees, legal accepts"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-toolbar, q.legal-document-track-changes, q.legal-document-track-changes-who-sees, q.legal-document-show-changes]
changes: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy, legal-document.accept-reject-change.t.more, legal-document.accept-reject-change.t.show-changes, legal-document.accept-reject-change~legal-document.l.artifact]
may_change_if: the PM team wants the marks private to their author, or wants anyone on the request to settle them
```

## 3. Why
**Partly replaced** by dec.2026-11-04.only-clavias-edits-are-tracked: people's typing is no longer marked; only Clavia's edits are tracked changes.

**One-way door.** The marks are stored data: each tracked insert and delete is written into the
document's live doc, with who made it and when, and stays there until someone accepts or rejects it.
A reader of the document sees them; a Word copy made from it carries them.

**Everyone sees, legal settles.** Typing is for the legal side only
(dec.2026-11-03.only-legal-types-into-a-document), so settling a change is too. Everyone else who
can open the document reads the marks, so nobody reads a sentence that is not yet agreed as if it were.

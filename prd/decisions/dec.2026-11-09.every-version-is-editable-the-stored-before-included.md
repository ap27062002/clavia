---
id: dec.2026-11-09.every-version-is-editable-the-stored-before-included
kind: decision
title: Every version of a document is editable, the versions stored before included
status: agreed
---

# Every version of a document is editable, the versions stored before included

## 1. Question
dec.2026-11-10.only-new-versions-get-an-editable-copy ("1B") kept the versions stored before
feat.every-version-editable read only, with the line "This is an older version. Go back to the
latest to edit.". Is every version editable instead, the stored-before ones included, with each
action working on the version on show? It changes the stored data shape (every stored version owes
an editable doc of its own), so it is a one-way door for a person.

## 2. Choice

```decision
id: dec.2026-11-09.every-version-is-editable-the-stored-before-included
question: Is every version of a document editable, the versions stored before the feature included, and does a person act on each version on its own?
options: [only versions added once every version is editable keep an editable doc; the versions stored before stay read only | every version is editable, the stored-before ones included, and each action works on the version on show]
chosen: every version is editable, the stored-before ones included, and each action works on the version on show
reason: pm:answers.md "every version of a document is editable, the versions stored before included"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-09
answers: [q.legal-document-every-version-is-editable-independently]
changes: [feat.every-version-editable.scope.storage, legal-document.edit-in-place.r.every-version-added-since-is-typed-into, legal-document.edit-in-place.r.a-read-only-document-says-why, legal-document.add.r.each-new-version-gets-its-own-editable-doc, legal-document.add.r.the-last-version-stored-before, legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file, screen.request-page.read-only-reason, legal-document.edit-in-place.t.read-only]
may_change_if: the PM wants some stored versions kept read only again
```

## 3. Why
Apoorva Ankit ruled it in chat on 2026-11-09, as the second of his five versioning rulings in
prd-work/pm/request-2026-11-09-versioning-five-rulings.md, carried into the book by #496 on 2026-11-11 as the answer row of
q.legal-document-every-version-is-editable-independently. It overrules his own "1B" of 2026-11-10
(dec.2026-11-10.only-new-versions-get-an-editable-copy). #496 carried it into the field rows and
the edit-in-place prose; this page carries it into the rules that still said the stored-before
versions stay read only (LB-561 book write-back, 2026-11-12).

**When a stored version gets its doc** is not his ruling. The draft code for this ticket gives a
stored version its doc on legal's first open of it, and leaves it read only with the reason when
that fails; the failure path is
legal-document.add.r.a-stored-versions-doc-cannot-be-made, an open two-way question.

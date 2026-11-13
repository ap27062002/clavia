---
id: dec.2026-11-12.terminated-can-be-undone
kind: decision
title: Terminated can be undone, and both moves set Last updated
status: agreed
---

# Terminated can be undone, and both moves set Last updated

## 1. Question
Any Legal role may set a document's Status to Terminated on its details page. The request says picking the other choice undoes it. Can it be undone, and what does setting or undoing it do to Last updated?

## 2. Choice

```decision
id: dec.2026-11-12.terminated-can-be-undone
question: Can Terminated be undone, and what does that do to Last updated?
options: [yes, and setting or undoing it moves Last updated to the latest timestamp; yes, and Last updated does not move; no, Terminated is final]
chosen: yes, and setting or undoing it moves Last updated to the latest timestamp
reason: Hitansh Chandra answered in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-terminated-can-be-undone]
changes: [legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date, legal-repository-document.r.last-updated-moves-on-every-change, legal-repository-document.f.last-updated, legal-repository-document.f.terminated-on, legal-repository-document.s.terminated, legal-repository-document.set-terminated.t.set-to-terminated, legal-repository-document.set-terminated.t.set-back, legal-repository-field.history.none]
may_change_if: change history (feat.repository-details.scope.change-history) is built
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: law and history. Terminated ends a contract early, and undoing it leaves no record but Last updated in this version. Change history is planned for later.

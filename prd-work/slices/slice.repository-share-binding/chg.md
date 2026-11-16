---
slice: slice.repository-share-binding
title: "LB-864: Share is connected, so the Repository Share dialog loads who has access"
written_by: dev-loop LB-864 (short path)
---

# The Share dialog reaches its automation instead of a stand-in refusal

## 1. Why
`legal-repository-document.share` is already decided in the book: its owner/Legal-Admin scope, the
dialog's shape, Invite, Remove access, General access and Copy Link. It was marked `ours: no-code-yet`
until its automation (`Legal Repository | Share`, 6af9b6f1a8d78841dab06c2b) had a data source.
Backend dev Pranshu made that data source, e_6af9fb9a557699707ff640b5, on LB-864. This change adds
its generated callable to `callables.ts` and points `REPOSITORY_SHARE` at it, so `useRepositoryShare`
runs its live branch: the dialog's "read on open" and every write (invite, remove, access) now
reach the automation, instead of the stand-in's "Share is not connected yet." No decided rule's
words change.

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-16.repository-share-binding
why: the decided action (legal-repository-document.share) is kept exactly as decided; the code now has the data source its automation needed, closing the gap row (marked-not-built:legal-repository-document.share.repository-share-binding)
decisions: []
added: []
changed: []
removed: []
```

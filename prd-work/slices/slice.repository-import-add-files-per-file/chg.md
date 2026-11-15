---
id: chg.2026-11-15.repository-import-add-files-per-file
kind: change
title: One add-files call per file (Atlas LB-811)
slice: slice.repository-import-add-files-per-file
status: open
---

# One add-files call per file (Atlas LB-811)

## 1. Why
The backend's `Legal Repository | Import` automation changed shape on 14 Nov (Atlas LB-811,
backend PR unify-apps/uacode#61393): it now wants one `add-files` call per file, made as each
file finishes uploading, instead of a call per group of files. Legal Repository's own rule on
leaving mid-upload (legal-repository-import.add-from-device.r.leaving-while-files-are-sent) names
no group size — it only says a part is imported as soon as it is sent — so sending one file per
part still meets it. No screen, message or card changes; only the size of the group the app sends
through `add-files` changes, from 3 to 1.

## 2. Rows
No rows are added, changed or removed. This is a backend-contract fix inside what the book's
rule already allows, not a change to Legal Brain's behaviour.

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-import-add-files-per-file
why: the backend's add-files now wants one call per file (Atlas LB-811); the book's rule on leaving mid-upload names no group size, so this is within what it already allows
decisions: []
added: []
changed: []
removed: []
```

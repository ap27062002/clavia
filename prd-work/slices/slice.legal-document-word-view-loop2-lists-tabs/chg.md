---
id: chg.2026-11-14.legal-document-word-view-loop2-lists-tabs
kind: change
title: The Word view numbers lists as Word does, wraps words after a tab, and stops a false may-not-match line
slice: slice.legal-document-word-view-loop2-lists-tabs
status: open
---

# The Word view numbers lists as Word does, wraps words after a tab, and stops a false may-not-match line

## 1. Why
A bug hunt (loop round 2) drew crafted and public files in the view and found three ways it differs from Word
(today.md). Each is a code fix under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file ("drawn as Word draws it"); no rule changes. The fix touches app/src only:
the numbering part docx-preview reads is changed in memory, the drawn page's tab layout and the text check are fixed.
The stored file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-loop2-lists-tabs
why: the Word view warned "may not match" on files with text boxes it drew right, numbered legal, never-restarting and overridden list levels unlike Word, and let words after a tab run off the page
decisions: []
added: []
changed: []
removed: []
```

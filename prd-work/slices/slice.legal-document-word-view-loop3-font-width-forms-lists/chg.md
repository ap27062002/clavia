---
id: chg.2026-11-17.legal-document-word-view-loop3-font-width-forms-lists
kind: change
title: The Word view draws a file with no font size at 10pt, shows landscape pages whole, and draws form fields and numbering-style lists
slice: slice.legal-document-word-view-loop3-font-width-forms-lists
status: open
---

# The Word view draws a file with no font size at 10pt, shows landscape pages whole, and draws form fields and numbering-style lists

## 1. Why
A bug hunt (loop round 3) drew public and crafted files in the view against Word's own PDF and found four ways it
differs from Word (today.md). Each is a code fix under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file ("drawn as Word draws it"); no rule
changes. The fix touches app/src only: the styles, numbering and body parts docx-preview reads are changed in memory,
the frame is scaled from its most common page width with wider pages scrolled to sideways, and the text check counts form fields as drawn. The stored file, Download and
every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-17.legal-document-word-view-loop3-font-width-forms-lists
why: the Word view drew files with no font size at 16px, cut off landscape pages after a portrait one, drew no legacy check box or drop-down, and drew no number for a list taking its levels from a numbering style
decisions: []
added: []
changed: []
removed: []
```

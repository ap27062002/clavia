---
slice: slice.repository-list-loading-is-loading-only
title: LB-880: Repository filter menus show only a loading state until the counts arrive
written_by: dev-loop LB-880 (short path)
---

# The code follows the book's own loading-state rule

## 1. Why
The book already says the Repository list shows its loading and error states the way the Intake
list does (legal-repository-document.r.the-list-loads-as-the-intake-list-does;
feat.repository-list.scope.same-as-intake). The code did not: opened in the first second after the
page loads, four chip menus showed a loading note and the shared "Nothing matches" empty-menu
text at once, the End date menu showed fake 0 counts, and "All" read 0 before its first answer
had ever come back. The target words are kept; the code follows them (gap row
rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.chip-loading).

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-16.repository-list-loading-is-loading-only
why: target text kept; the code must follow it (gap rows rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.chip-loading)
decisions: []
added: []
changed: [legal-repository-document.r.the-list-loads-as-the-intake-list-does]
removed: []
```

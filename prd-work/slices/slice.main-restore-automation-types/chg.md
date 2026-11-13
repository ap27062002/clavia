---
id: chg.2026-11-13.main-restore-automation-types
kind: change
title: The app's call types are back as they were before the bot commit b072240d
slice: slice.main-restore-automation-types
status: open
skill_version: git:6b5b727b files:0eade814
---

# The app's call types are back as they were before the bot commit b072240d

## 1. Why
Sujal Aggarwal asked on 2026-11-13 to fix main after bot commit b072240d broke the build. The rule is in the book; the code follows it again once the two type files are restored.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | changed | part-4-requests/legal-activity/legal-intake-add-note.md | target text kept; the code must follow it; why: rule-differs:legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note.source-type-gone, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.main-restore-automation-types
why: the type file the rule quotes is restored
decisions: []
added: []
changed: [legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note]
removed: []
```

### part-4-requests/legal-activity/legal-intake-add-note.md, 2. Rules

#### legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note · A kind the run does not know is stored as a note and is not refused
**If** the kind asked for is anything other than the exact word reply — a mislabelled kind, a typo, a value of the old list, or no kind at all — **then the system shall** store the line as a note held inside legal and **shall not** refuse it or report that the kind was not understood.

---
id: chg.2026-11-16.lb-900-intake-unassigned-empty-name
kind: change
title: Unassigned lists a request whose assignee name is stored empty
slice: slice.lb-900-intake-unassigned-empty-name
status: open
---

# Unassigned lists a request whose assignee name is stored empty

## 1. Why
LB-900, QA follow-up: Route Request stores an empty assignee name when no rule fits, and the row
says Unassigned for it, but the Unassigned view and the Assigned to filter's Unassigned choice sent
`assigneeName` MISSING, which matches only a name never stored. The book already says empty means
nobody has it (legal-request.f.assignee). `fe:data/intakeRecords.ts` now sends
`assigneeName` NOT_REGEX '.+' (no name, or an empty one), an operator the gated read accepts. No
automation change and no book row change: a code error.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.f.assignee | unchanged | part-4-requests/legal-request/00-about.md | the code now reads empty as nobody, as the row says |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-900-intake-unassigned-empty-name
why: Unassigned matched only a name never stored, not the empty one Route Request writes
decisions: []
added: []
changed: []
removed: []
```

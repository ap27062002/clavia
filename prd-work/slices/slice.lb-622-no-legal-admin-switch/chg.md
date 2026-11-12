---
id: chg.2026-11-12.lb-622-no-legal-admin-switch
kind: change
title: The rail has no Legal admin switch
slice: slice.lb-622-no-legal-admin-switch
status: open
skill_version: git:24bf3033 files:c680f140
---

# The rail has no Legal admin switch

## 1. Why
LB-622. The rule is in the book (chg.2026-11-12.no-legal-admin-switch); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.the-screens-follow-the-persons-own-access | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it; why: rule-differs:chat-thread.r.the-screens-follow-the-persons-own-access.a-switch-widens-the-screens, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.lb-622-no-legal-admin-switch
why: the rail and the screens follow chat-thread.r.the-screens-follow-the-persons-own-access
decisions: []
added: []
changed: [chat-thread.r.the-screens-follow-the-persons-own-access]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.the-screens-follow-the-persons-own-access · The screens show a person only what their own account was given
**The system shall** draw every screen for the signed-in person from the teams and access their own platform account was given, and from nothing else; the rail **shall** have no switch that makes the screens treat a person as a legal admin, or as anybody they are not.

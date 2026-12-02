---
id: chg.2026-11-28.playbooks-chat-test-hooks-lint
kind: change
title: The playbook chat test's stand-in header gets a name, so the build passes
slice: slice.playbooks-chat-test-hooks-lint
status: open
---

# The playbook chat test's stand-in header gets a name, so the build passes

## 1. Why
The app build on QA stopped on a lint rule in a test file. The stand-in is now a named function, CaseChatHeader. Only the
test file changes. The app does the same, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.l.chat | n/a | the playbook object page | kept as written; only a test file changes |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbooks-chat-test-hooks-lint
why: the build stopped on a test file; the test's stand-in now has a name
decisions: []
added: []
changed: []
removed: []
```

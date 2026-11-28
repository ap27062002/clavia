---
id: chg.2026-11-28.slack-token-messages-under-own-box
kind: change
title: Each Slack token box shows its own wrong-start message under itself
slice: slice.slack-token-messages-under-own-box
status: open
---

# Each Slack token box shows its own wrong-start message under itself

## 1. Why
LB-1200 (QA run 2026-11-28): with both tokens wrong, Save tokens showed only the bot message, drawn under the User token
box. The book lists both messages. The fix is in app/src only, in `fe:clavia/settings/DeploymentsModal.tsx`.
No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.deployments.slack-tokens | n/a | screens/part-9-settings.md | kept as written; the code now follows it; why: rule-differs:screen.deployments.slack-tokens.each-message-under-its-box, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.slack-token-messages-under-own-box
why: the token check showed one message under the wrong box; the code now shows each box's own message, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

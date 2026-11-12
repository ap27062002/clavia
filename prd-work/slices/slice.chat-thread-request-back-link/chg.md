---
id: chg.2026-11-12.chat-thread-request-back-link
kind: change
title: A request's reopened conversation keeps its way back to the request
slice: slice.chat-thread-request-back-link
status: open
skill_version: git:none files:e3b0c442
---

# A request's reopened conversation keeps its way back to the request

## 1. Why
LB-604: a conversation started from a request's ask bar shows `← RQ-…` on the request's ask
screen, and showed no way back when reopened from History or the rail. The fix touches app/src only:
`fe:clavia/chat/RequestBackLink.tsx` (new), `fe:clavia/chat/CaseChatHeader.tsx`,
`fe:clavia/assistant/ClaviaCopilot.tsx`, `fe:clavia/assistant/AskAboutRequest.tsx` and
`fe:data/chatCase.ts`. No backend change. The home chat's header is otherwise unchanged, and a
playbook's conversation is unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.title.menu | changed | screens/part-1-chat.md | the code shows the way back before the name on a request's reopened conversation; the book row's words are left for write-prd (o.02); why: rule-differs:screen.title.menu.back-to-request, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.chat-thread-request-back-link
why: a request's conversation reopened from History showed no way back to the request
decisions: []
added: []
changed: [screen.title.menu]
removed: []
```

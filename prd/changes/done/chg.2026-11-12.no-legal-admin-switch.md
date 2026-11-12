---
id: chg.2026-11-12.no-legal-admin-switch
kind: change
title: The rail's Legal admin switch is removed; the screens follow the person's own access (LB-622)
status: done
---

# The rail's Legal admin switch is removed; the screens follow the person's own access (LB-622)

## 1. Why
Atlas LB-622 (QA, 12 Nov 2026, urgent): "Please remove this toggle and keep permissions according to assigned user role as was done before." The rail's foot had a Legal admin switch (screen.rail.legal-admin) that made the screens treat whoever turned it on as a legal admin in that tab. What a person may see is a one-way door, so the ticket's words are recorded as the answer to q.chat-thread-no-legal-admin-switch. The book had no rule saying the screens follow only the person's own roles and teams, so it is added, with an example, and the switch's row now says it is gone. The build is slice.lb-622-no-legal-admin-switch. No backend change: the server always checked the real session.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.the-screens-follow-the-persons-own-access | added | part-1-chat/chat-thread/00-about.md | every screen is drawn from the person's own teams and access, and the rail has no switch to act as a legal admin; why: request |
| chat-thread.x.a-lawyer-sees-no-legal-admin-switch | added | part-1-chat/chat-thread/00-about.md | the rule's example; why: request |
| q.chat-thread-no-legal-admin-switch | added | part-1-chat/chat-thread/00-about.md | the question, answered from the ticket; why: request |
| screen.rail.legal-admin | changed | screens/part-1-chat.md | the switch is gone; the row stays to say so; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.no-legal-admin-switch
why: LB-622, remove the rail's Legal admin switch
decisions: []
added: [chat-thread.r.the-screens-follow-the-persons-own-access, chat-thread.x.a-lawyer-sees-no-legal-admin-switch, q.chat-thread-no-legal-admin-switch]
changed: [screen.rail.legal-admin]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.the-screens-follow-the-persons-own-access · The screens show a person only what their own account was given
**The system shall** draw every screen for the signed-in person from the teams and access their own platform account was given, and from nothing else; the rail **shall** have no switch that makes the screens treat a person as a legal admin, or as anybody they are not.

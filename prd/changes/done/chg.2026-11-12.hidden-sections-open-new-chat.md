---
id: chg.2026-11-12.hidden-sections-open-new-chat
kind: change
title: An address in a section hidden this phase opens New Chat (LB-623)
status: done
---

# An address in a section hidden this phase opens New Chat (LB-623)

## 1. Why
LB-623: after signing in, a person landed on Contracts' New Request page (`/requests/new`) instead of New Chat. Sign-in returns to the address someone started from, and the five sections hidden this phase (LB-573) left the menu but still opened by address. Sujal Aggarwal chose "Hidden sections go to New Chat" in chat on 2026-11-12: an address in a hidden section opens New Chat, and the sections not hidden open as addressed, including after sign-in. The book had no rule for what such an address opens, so it is added, with an example. The build is slice.lb-623-hidden-sections-open-new-chat. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.start.r.a-hidden-section-address-opens-new-chat | added | part-1-chat/chat-thread/start.md | an address in a hidden section opens New Chat; the others open as addressed, including after sign-in; why: request |
| chat-thread.start.x.nishtha-signs-in-on-a-contracts-address | added | part-1-chat/chat-thread/start.md | the rule's example; why: request |
| q.chat-thread-start-hidden-section-address | added | part-1-chat/chat-thread/start.md | the question, answered with the recommended option; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.hidden-sections-open-new-chat
why: LB-623, an address in a section hidden this phase opens New Chat
decisions: []
added: [chat-thread.start.r.a-hidden-section-address-opens-new-chat, chat-thread.start.x.nishtha-signs-in-on-a-contracts-address, q.chat-thread-start-hidden-section-address]
changed: []
removed: []
```

### part-1-chat/chat-thread/start.md, 2. Rules

#### chat-thread.start.r.a-hidden-section-address-opens-new-chat · An address in a section hidden this phase opens New Chat
**When** the browser opens an address in a section hidden this phase (Templates, Agents, Vault, Contracts or Projects: the section's own page or any page under it), typed, bookmarked or returned to after sign-in, **the system shall** open New Chat at `/` in its place, so nobody lands on a page the menu hides; the sections not hidden (New Chat, a conversation, History, Playbooks, Intake and a request, Review, Settings) **shall** open as addressed, including after sign-in. Sign-in's return to the address someone started from is unchanged. A section that comes back into scope opens as addressed again.

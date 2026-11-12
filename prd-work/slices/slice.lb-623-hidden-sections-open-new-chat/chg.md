---
id: chg.2026-11-12.lb-623-hidden-sections-open-new-chat
kind: change
title: An address in a section hidden this phase opens New Chat
slice: slice.lb-623-hidden-sections-open-new-chat
status: open
skill_version: git:24bf3033 files:c680f140
---

# An address in a section hidden this phase opens New Chat

## 1. Why
LB-623, "Hidden sections go to New Chat". The rule is in the book (chg.2026-11-12.hidden-sections-open-new-chat); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.start.r.a-hidden-section-address-opens-new-chat | changed | part-1-chat/chat-thread/start.md | target text kept; the code must follow it; why: rule-differs:chat-thread.start.r.a-hidden-section-address-opens-new-chat.hidden-page-opens, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.lb-623-hidden-sections-open-new-chat
why: the router follows chat-thread.start.r.a-hidden-section-address-opens-new-chat
decisions: []
added: []
changed: [chat-thread.start.r.a-hidden-section-address-opens-new-chat]
removed: []
```

### part-1-chat/chat-thread/start.md, 2. Rules

#### chat-thread.start.r.a-hidden-section-address-opens-new-chat · An address in a section hidden this phase opens New Chat
**When** the browser opens an address in a section hidden this phase (Templates, Agents, Vault, Contracts or Projects: the section's own page or any page under it), typed, bookmarked or returned to after sign-in, **the system shall** open New Chat at `/` in its place, so nobody lands on a page the menu hides; the sections not hidden (New Chat, a conversation, History, Playbooks, Intake and a request, Review, Settings) **shall** open as addressed, including after sign-in. Sign-in's return to the address someone started from is unchanged. A section that comes back into scope opens as addressed again.

---
id: chg.2026-11-10.home-screen-ask-box
kind: change
title: New Chat's ask box is the reference's Home box
slice: slice.home-screen-ask-box
status: open
---

# New Chat's ask box is the reference's Home box

## 1. Why
LB-495: New Chat's ask box before the first message wore Build with AI's box, not the reference app's Home box
(clavia-psi.vercel.app/#home). The book row is right and keeps its text; the code must follow the screens source.
The fix touches app/src only: `fe:clavia/chat/CopilotDock.tsx`, `fe:clavia/chat/Composer.tsx`,
`fe:clavia/clavia.css` and `fe:clavia/playbooks/playbook-create.css`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.home-screen.send | changed | screens/part-1-chat.md | text kept; the box must follow the screens source; why: rule-differs:screen.home-screen.send.home-box-look, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.home-screen-ask-box
why: New Chat's opening box did not look like the reference's Home box
decisions: []
added: []
changed: [screen.home-screen.send]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.home-screen.send | no words of its own: this is what the ask box's send does on the greeting | screen.home-screen | no action: since 2026-10-31 the greeting's box is the platform copilot's, and what is typed in it goes to the Clavia agent, which is not this part's chat store. It starts no conversation here, so chat-thread.start no longer names it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot" |

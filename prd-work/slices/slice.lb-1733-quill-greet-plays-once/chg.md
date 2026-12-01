---
id: chg.2026-12-01.lb-1733-quill-greet-plays-once
kind: change
title: The quill greeting plays once and then sways
slice: slice.lb-1733-quill-greet-plays-once
status: open
---

# The quill greeting plays once and then sways

## 1. Why
On New Chat the quill greeting above "How can I help you today?" ran twice on page load: first cut
short, then again in full (Atlas LB-1733). The prototype draws one greet and then idle
(prototype/src/app.js "quillEl('greet', { cls: 'home-glyph', then: 'idle' })"), and the book has no
row for the greeting's animation, so this is a code error against the screens source.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.home-screen | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.home-screen.lb-1733, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1733-quill-greet-plays-once
why: the home quill restarted its greet on a re-render, so it played twice on page load
decisions: []
added: []
changed: [screen.home-screen]
removed: []
```

### screens/part-1-chat.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.home-screen | New Chat | route /. Since 2026-10-31 it is the Clavia agent through the platform's own copilot, which draws its own greeting and its own ask box (fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot"). The same screen at /chat/c/<case> is the copilot resumed on that conversation, which is where History opens a conversation about no playbook (fe:App.tsx "/chat/c/:caseId"). A conversation started here moves to that address as soon as its first message has made it, on the same copilot, so the reply coming in is kept and New Chat opens an empty chat again (Atlas LB-485; fe:clavia/home/HomeScreen.tsx "navigate(to, { replace: true })") | fe:App.tsx "element={<HomeScreen />}" |

The row's text is kept as it stands: the fix changes no book words, and the screens source (the
prototype) already shows one greet then idle.

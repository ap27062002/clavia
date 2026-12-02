---
id: chg.2026-12-01.lb-1734-new-chat-box-glow
kind: change
title: New Chat's opening ground carries the prototype's white patch layers
slice: slice.lb-1734-new-chat-box-glow
status: open
---

# New Chat's opening ground carries the prototype's white patch layers

## 1. Why
Atlas LB-1734. On New Chat (route /) the dotted background ran right up to the chat input box,
with no light effect: the opening drew the faint dot grid and the white-to-grey wash and nothing
over them. The prototype the book reads as a screens source
(prototype/chat-input-v1/chat-input.html) draws two more layers on the same ground — a second,
brighter dot layer glinting through three soft radial masks, and six soft white patches of the
ground colour floating over the dots — so the dots fade in and out and the box sits on a light
field. This is looks only, so the book's words do not change: screen.home-screen already names the
screen and keeps its text; the code must follow the screens source.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.home-screen | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: d.01, rule-differs:screen.home-screen.lb-1734 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1734-new-chat-box-glow
why: New Chat's opening ground drew only the dot grid and the wash, so the dots ran up to the ask box
decisions: []
added: []
changed: [screen.home-screen]
removed: []
```

### screens/part-1-chat.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.home-screen | New Chat | route /. Since 2026-10-31 it is the Clavia agent through the platform's own copilot, which draws its own greeting and its own ask box (fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot"). The same screen at /chat/c/<case> is the copilot resumed on that conversation, which is where History opens a conversation about no playbook (fe:App.tsx "/chat/c/:caseId"). A conversation started here moves to that address as soon as its first message has made it, on the same copilot, so the reply coming in is kept and New Chat opens an empty chat again (Atlas LB-485; fe:clavia/home/HomeScreen.tsx "navigate(to, { replace: true })") | fe:App.tsx "element={<HomeScreen />}" |

---
id: dec.2026-11-29.new-chat-frame-loader-says-opening-the-chat
kind: decision
title: New Chat's app frame says Opening the chat… while the platform reads the app's settings
status: agreed
---

# New Chat's app frame says Opening the chat… while the platform reads the app's settings

## 1. Question
LB-1363: "New Chat shows two loading marks and the menu while it opens." The app frame draws first, and its
loader said "Opening Clavia…" on every route, so New Chat showed that name and then the chat's own
"Opening the chat…" on the same load. Which words does the frame's loader say on New Chat?

## 2. Choice

```decision
id: dec.2026-11-29.new-chat-frame-loader-says-opening-the-chat
question: The app frame draws first and its loader said Opening Clavia… on every route, so New Chat showed two loader names in turn. Which words does the frame's loader say on New Chat?
options: [the frame's loader says Opening the chat… on New Chat's addresses and Opening Clavia… elsewhere; the frame's loader keeps Opening Clavia… everywhere and New Chat's own loader changes; the frame's loader draws nothing and only the page's loader shows]
chosen: the frame's loader says Opening the chat… on New Chat's addresses and Opening Clavia… elsewhere
reason: Engineering decided option A on LB-1363 on 2026-11-29, no PM needed: the menu frame keeps drawing first as the app frame, and only one loader name shows while New Chat opens. The row screen.home-screen.k.before-first-answer already says New Chat's wait is "one circular loader in its middle, labelled Opening the chat…", so the frame's words follow that row on New Chat's addresses (/, /chat and /chat/c/<caseId>) and keep their own words elsewhere.
door: two-way
decided_by: Harshal Kotti
date: 2026-11-29
answers: []
changes: [screen.home-screen.k.before-first-answer]
may_change_if: a person wants the frame's loader to keep its own words on New Chat, or the frame stops drawing first
```

## 3. Why
The frame's loader is the app's own (`app/src/main.tsx`, `interfaceFallback`), and it draws while the platform
reads the app's settings — before the app's router draws a page. New Chat's row
(`screen.home-screen.k.before-first-answer`) already names "Opening the chat…" as the words of its wait, so the
frame says the same words there, on New Chat's addresses (`/`, `/chat` and `/chat/c/<caseId>`), and New Chat
never shows two different loader names. On every other address the frame keeps "Opening Clavia…". The words
only choose what is drawn; nothing is kept, read or sent differently, so this is a two-way door. The logged
`getSnapshot` warning the ticket also names comes from the platform's chat helper in a local build only, and is
not this app's code.

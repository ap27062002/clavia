---
id: chg.2026-11-19.lb-920-chat-boxes-grow-taller
kind: change
title: A chat box with buttons grows to 384 pixels or 40% of the window before it scrolls; the Ask about boxes keep 168 pixels (LB-920)
status: done
---

# A chat box with buttons grows to 384 pixels or 40% of the window before it scrolls; the Ask about boxes keep 168 pixels (LB-920)

## 1. Why
Atlas LB-920, asked by Harshal Baban Kotti on 2026-11-19 in chat: the chat boxes should behave like Claude's chat box (claude.ai), and grow much taller before they scroll. Every chat box drawn by screen.composer.box (New Chat's greeting box, Projects, a new playbook, the box docked under a conversation) now grows with each line up to 384 pixels or 40% of the window's height, whichever is smaller, then scrolls. The request page's Ask about <request key> box and the ask screen's first box keep 168 pixels, and their row now says so on its own instead of pointing at screen.composer.box. Words on top and buttons in a row under them is look and feel and is not a book row. The build is slice.lb-920-chat-boxes-grow (its today.md section 10). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.box | changed | screens/part-1-chat.md | the box grows to 384 pixels or 40% of the window, whichever is smaller, then scrolls; why: request (Atlas LB-920) |
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | the two Ask about boxes state their own 168 pixel cap, no longer "as screen.composer.box does"; why: request (Atlas LB-920) |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-920-chat-boxes-grow-taller
why: LB-920, a chat box with buttons grows to 384 pixels or 40% of the window before it scrolls, as Claude's chat box; the Ask about boxes keep 168 pixels
decisions: []
added: []
changed: [screen.composer.box, screen.request-page.ask-clavia]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way. It starts at one line, or at the height its host gives it (New Chat's greeting box, Projects, a new playbook), and grows with each line up to 384 pixels or 40% of the window's height, whichever is smaller, then scrolls inside itself, in every place that draws it, as Claude's chat box does (Atlas LB-920). Until Atlas LB-920 only the box docked under a conversation grew; every other one kept its height and scrolled from the first extra line. For a while under Atlas LB-920 every box stopped at 168 pixels | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" · fe:clavia/chat/Composer.tsx "every box grows to fit what is typed, up to the stylesheet's cap" · fe:clavia/clavia.css "--ask-max: min(384px, 40vh);" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface). Shift+Enter starts a new line instead, and the box grows with each line up to 168 pixels, then scrolls inside itself; the ask screen's own first box, under What would you like to ask about <request key>?, does the same (Atlas LB-920). These two boxes keep 168 pixels; the chat boxes of screen.composer.box grow taller. Until Atlas LB-920 both were one line that never grew, and took no new line. While that screen's code loads it draws one circular loader in its middle. Then the typed words stand where the reply's thread will be, under the way back to the request, until the chat has started. The loader under the way back is for the address with no question and no conversation in it, while the request is read | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" · fe:clavia/intake/RequestPage.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "<PageLoader label=" · fe:App.tsx "<Suspense fallback={<PageLoader label=" · fe:clavia/clavia.css "line-height: 22px; min-height: 38px; max-height: 168px; overflow-y: auto;" |

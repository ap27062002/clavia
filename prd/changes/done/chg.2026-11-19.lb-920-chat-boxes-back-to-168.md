---
id: chg.2026-11-19.lb-920-chat-boxes-back-to-168
kind: change
title: A chat box with buttons grows to 168 pixels before it scrolls, the same as the request page's Ask about box (LB-920)
status: done
---

# A chat box with buttons grows to 168 pixels before it scrolls, the same as the request page's Ask about box (LB-920)

## 1. Why
Atlas LB-920, asked by Harshal Baban Kotti on 2026-11-19 in chat: 384 pixels or 40% of the window (chg.2026-11-19.lb-920-chat-boxes-grow-taller) is too tall; every chat box should stop where the request page's Ask bar does, at 168 pixels. Every chat box drawn by screen.composer.box (New Chat's greeting box, Projects, a new playbook, the box docked under a conversation) now grows with each line up to 168 pixels, then scrolls, the same as screen.request-page.ask-clavia. That row no longer says the chat boxes grow taller. The build is slice.lb-920-chat-boxes-grow (its today.md section 12). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.box | changed | screens/part-1-chat.md | the box grows to 168 pixels, then scrolls, the same as the Ask about box; source now fe:clavia/clavia.css "--ask-max: 168px;"; why: request (Atlas LB-920) |
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | the chat boxes of screen.composer.box stop at the same 168 pixels, no longer "grow taller"; why: request (Atlas LB-920) |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-920-chat-boxes-back-to-168
why: LB-920, a chat box with buttons grows to 168 pixels before it scrolls, the same as the request page's Ask about box; 384 pixels was too tall
decisions: []
added: []
changed: [screen.composer.box, screen.request-page.ask-clavia]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way. It starts at one line, or at the height its host gives it (New Chat's greeting box, Projects, a new playbook), and grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it, the same as the request page's Ask about box (screen.request-page.ask-clavia) (Atlas LB-920). Until Atlas LB-920 only the box docked under a conversation grew; every other one kept its height and scrolled from the first extra line. For a while under Atlas LB-920 every box grew to 384 pixels or 40% of the window, whichever was smaller, which the PM found too tall | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" · fe:clavia/chat/Composer.tsx "every box grows to fit what is typed, up to the stylesheet's cap" · fe:clavia/clavia.css "--ask-max: 168px;" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface). Shift+Enter starts a new line instead, and the box grows with each line up to 168 pixels, then scrolls inside itself; the ask screen's own first box, under What would you like to ask about <request key>?, does the same (Atlas LB-920). The chat boxes of screen.composer.box stop at the same 168 pixels. Until Atlas LB-920 both were one line that never grew, and took no new line. While that screen's code loads it draws one circular loader in its middle. Then the typed words stand where the reply's thread will be, under the way back to the request, until the chat has started. The loader under the way back is for the address with no question and no conversation in it, while the request is read | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" · fe:clavia/intake/RequestPage.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "<PageLoader label=" · fe:App.tsx "<Suspense fallback={<PageLoader label=" · fe:clavia/clavia.css "line-height: 22px; min-height: 38px; max-height: 168px; overflow-y: auto;" |

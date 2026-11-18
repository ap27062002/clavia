---
id: chg.2026-11-19.lb-920-chat-boxes-grow
kind: change
title: Every chat box grows with each line to 168 pixels, and the Comments tab's document list stays on screen (LB-920)
status: done
---

# Every chat box grows with each line to 168 pixels, and the Comments tab's document list stays on screen (LB-920)

## 1. Why
Atlas LB-920, raised by Harshal Baban Kotti on 2026-11-19: every chat box should behave like the chat box of the PM's prototype, starting at one line and growing with each line up to 168 pixels, then scrolling; and the Comments tab's document list, on a request with many documents, ran off the window. Until now only the box docked under a conversation grew; New Chat's greeting box, Projects and a new playbook kept their height, and the request page's Ask about <request key> box and the ask screen's first box were one line that took no new line. The book said nothing of a box's height or of where a menu opens, so these rows now say it. Corner sizes are look and feel and are not book rows. The build is slice.lb-920-chat-boxes-grow. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.box | changed | screens/part-1-chat.md | the box starts at one line or its host's height and grows to 168 pixels, then scrolls, in every place that draws it; why: request (Atlas LB-920) |
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | Shift+Enter is a new line and the box grows to 168 pixels, then scrolls; the ask screen's first box too; why: request (Atlas LB-920) |
| screen.request-page.tab-comments | changed | screens/part-4-requests.md | the document switcher's list opens on the side with more room, never leaves the window, and scrolls past 320 pixels; why: request (Atlas LB-920) |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-920-chat-boxes-grow
why: LB-920, every chat box grows with each line to 168 pixels, and the Comments tab's document list stays on screen
decisions: []
added: []
changed: [screen.composer.box, screen.request-page.ask-clavia, screen.request-page.tab-comments]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way. It starts at one line, or at the height its host gives it (New Chat's greeting box, Projects, a new playbook), and grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it (Atlas LB-920). Until Atlas LB-920 only the box docked under a conversation grew; every other one kept its height and scrolled from the first extra line | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" · fe:clavia/chat/Composer.tsx "every box grows to fit what is typed, up to the stylesheet's cap" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface). Shift+Enter starts a new line instead, and the box grows with each line up to 168 pixels, then scrolls, as screen.composer.box does; the ask screen's own first box, under What would you like to ask about <request key>?, does the same (Atlas LB-920). Until Atlas LB-920 both were one line that never grew, and took no new line. While that screen's code loads it draws one circular loader in its middle. Then the typed words stand where the reply's thread will be, under the way back to the request, until the chat has started. The loader under the way back is for the address with no question and no conversation in it, while the request is read | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" · fe:clavia/intake/RequestPage.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "<PageLoader label=" · fe:App.tsx "<Suspense fallback={<PageLoader label=" |
| screen.request-page.tab-comments | Comments | the tab strip on the left pane, shown once the request has a comment (legal-comment.r.the-request-page-carries-a-comments-tab). In Phase 1 the one place comments show (legal-comment.r.phase-1-the-side-pane-is-off): a document switcher, a status filter with counts and an assignee filter over the threads this person may read, each thread with its replies nested and its mentions as names, read only (legal-comment.r.phase-1-comments-are-read-only). While it is on screen and the browser tab is in view the comments are read again once a minute, and at once when the window comes back. With no thread it says Comments on this document show here. The document switcher's list opens below its button, or above it when it does not fit below and there is more room above; it never runs past the edge of the window, and past 320 pixels, or past the room it has, it scrolls inside itself, so a request with many documents keeps every one in reach (Atlas LB-920). Until Atlas LB-920 a list that did not fit below opened above whatever the room there, so a long one ran off the top of the window. | no action: switches the left-hand tab; reads through `Legal Intake \| List Comments (gated)` | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "['comments', 'Comments']," · fe:clavia/intake/RequestPage.tsx "const commentsTab = tab === 'comments'" · fe:clavia/intake/CommentsPane.tsx "export const COMMENTS_READ_ONLY_EMPTY = 'Comments on this document show here.'" · fe:clavia/chat/PopMenu.tsx "never past the window's edge — a menu taller than its side scrolls inside it" · fe:clavia/intake/RequestPage.tsx "maxHeight={320}" |

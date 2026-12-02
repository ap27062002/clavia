---
id: chg.2026-11-29.lb-1409-new-chat-box-one-line
kind: change
title: The empty New Chat box is one text line, with the buttons row under it (LB-1409)
status: done
---

# The empty New Chat box is one text line, with the buttons row under it (LB-1409)

## 1. Why
Atlas LB-1409, "Ask PM: New Chat's empty box is two text rows tall at 768 px", raised by Harshal
Baban Kotti on 2026-11-28. The code drew the New Chat greeting box two text rows tall before
anything was typed, while screen.composer.box already said "It starts at one line" and the agreed
proof row proof.new-chat-composer-stays-one-row-at-two-widths fails a build whose empty box draws as
two rows at 1280 px or at 1024 px. Engineering decided the book's way on 2026-11-29 (option A, by
Harshal Kotti): one text line with the buttons row under it, growing as the person types, as Claude's
chat box does (dec.2026-11-29.new-chat-box-holds-one-line). The row is made unambiguous: it no longer
reads as if New Chat's greeting box takes a taller starting height from its host. The code follows in
app/src/clavia/chat/Composer.tsx (rows 1, not 2, when the host gives none) and
app/src/clavia/clavia.css (the shared 88px floor is taken off every box, and New Chat's greeting
box alone carries a one-line floor, about 53px). The build is
slice.lb-920-chat-boxes-grow (its today.md). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.box | changed | screens/part-1-chat.md | target text tightened: New Chat's greeting box starts at one line too; the host's own height is the other boxes' (Projects, a new playbook); why: dec.2026-11-29.new-chat-box-holds-one-line (Atlas LB-1409) |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1409-new-chat-box-one-line
why: LB-1409, the empty New Chat box is one text line with the buttons row under it, and the book's row said so while the code drew two
decisions: [dec.2026-11-29.new-chat-box-holds-one-line]
added: []
changed: [screen.composer.box]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way. It starts at one line, or at the height its host gives it (Projects, a new playbook; New Chat's greeting box starts at one line too, dec.2026-11-29.new-chat-box-holds-one-line), and grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it, the same as the request page's Ask about box (screen.request-page.ask-clavia) (Atlas LB-920; Atlas LB-1409: the empty box is one text line with the buttons row under it, as Claude's chat box). Until Atlas LB-920 only the box docked under a conversation grew; every other one kept its height and scrolled from the first extra line. For a while under Atlas LB-920 every box grew to 384 pixels or 40% of the window, whichever was smaller, which the PM found too tall | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" · fe:clavia/chat/Composer.tsx "every box grows to fit what is typed, up to the stylesheet's cap" · fe:clavia/clavia.css "--ask-max: 168px;" |

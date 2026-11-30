---
id: chg.2026-11-30.lb-1562-chat-input
kind: change
title: The New Chat chat input follows the chat input prototype where Harshal Kotti, for the PM team, said so
status: done
---

# The New Chat chat input follows the chat input prototype where Harshal Kotti, for the PM team, said so

## 1. Why
Atlas LB-1562 matches New Chat's box to the chat input prototype (proto:chat-input-v1/chat-input.html "Save as prompt"). Each place where
the prototype behaves differently from the PM's PRD of 2026-11-28 became a question on feature-chat-composer.md, and Harshal Kotti,
acting for the PM team, answered all sixteen in chat on 2026-11-30. His words are rows of prd-work/pm/answers.md. Later the same day he answered three more (q.chat-composer-at-menu-people-in-other-boxes, q.chat-composer-write-with-ai-fills-the-name, q.chat-composer-items-newest-first), and asked that what is built be in the book, which added the Backspace and Escape rows.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | changed | part-1-chat/chat-thread/tag-in-an-ask.md | the @ menu lists no people and no Web |
| chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words | added | part-1-chat/chat-thread/tag-in-an-ask.md | a tag is a pill in the words; files are chips above |
| chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window | added | part-1-chat/chat-thread/tag-in-an-ask.md | Add context opens the window, not the @ menu |
| chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked | added | part-1-chat/chat-thread/tag-in-an-ask.md | five tabs, three newest per kind on All, search in the open tab, Add to chat / Add n to chat / n selected |
| chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag | added | part-1-chat/chat-thread/tag-in-an-ask.md | no Web in the @ menu or the window |
| chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned | added | part-1-chat/chat-thread/improve-an-ask.md | the rewrite lands as returned; files stay |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | changed | part-1-chat/chat-thread/attach-context.md | Add files, Add context, Improve Prompt, Save as prompt; no Dictate, no model picker |
| chat-thread.attach-context.r.every-attachment-is-the-same-chip | changed | part-1-chat/chat-thread/attach-context.md | files only, above the box |
| chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | changed | part-1-chat/chat-thread/attach-context.md | All in the Add context window is the three newest |
| chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words | added | part-1-chat/chat-thread/use-the-prompt-library.md | Save as prompt |
| chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | added | part-1-chat/chat-thread/use-the-prompt-library.md | Create/Save greyed until a name |
| chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | added | part-1-chat/chat-thread/use-the-prompt-library.md | the prompt window and its sharing screens |
| chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | added | part-1-chat/chat-thread/use-the-prompt-library.md | the six toasts |
| chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | changed | part-1-chat/chat-thread/use-the-prompt-library.md | no first-sentence name |
| chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | changed | part-1-chat/chat-thread/use-the-prompt-library.md | name and email, no Can use |
| chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the prototype's delete words |
| chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | changed | part-1-chat/chat-thread/use-the-prompt-library.md | Save as prompt is the one save control while typing |
| screen.composer.save-as-prompt, .at-menu, .source-window, .source-confirm, .prompt-row, .prompt-save, .prompt-share, .prompt-people, .prompt-delete | added | screens/part-1-chat.md | the new controls |
| dec.2026-11-30.a-rewrite-lands-as-it-is-returned | added | decisions/ | ends the every-chip-stays clause of dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask |
| chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | changed again | part-1-chat/chat-thread/tag-in-an-ask.md | no people only in the New Chat box; every other box keeps the thread's people first (q.chat-composer-at-menu-people-in-other-boxes) |
| chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | changed again | part-1-chat/chat-thread/use-the-prompt-library.md | Write with AI never fills the Name (q.chat-composer-write-with-ai-fills-the-name) |
| chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first | added | part-1-chat/chat-thread/tag-in-an-ask.md | every kind newest first on every tab and in the @ menu (q.chat-composer-items-newest-first) |
| chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill | added | part-1-chat/chat-thread/tag-in-an-ask.md | Backspace next to a pill takes the whole pill, as built |
| chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked | changed again | part-1-chat/chat-thread/tag-in-an-ask.md | Escape clears the search first, then closes, as built |
| chat-thread.attach-context.r.every-attachment-is-the-same-chip | changed again | part-1-chat/chat-thread/attach-context.md | Backspace at the start, an empty box included, takes off the chip added last, as dec.2026-11-29.backspace-takes-off-the-chip-added-last chose and the build does |
| screen.composer.at-menu | changed | screens/part-1-chat.md | people by box, newest first |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1562-chat-input
why: Atlas LB-1562 matches the New Chat box to the chat input prototype, and the PM team's answers of 2026-11-30 say which of its behaviours stand
decisions: [dec.2026-11-30.a-rewrite-lands-as-it-is-returned]
added: [chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first, chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill, chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words, chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window, chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked, chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag, chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned, chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words, chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name, chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing, chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast, screen.composer.save-as-prompt, screen.composer.at-menu, screen.composer.source-window, screen.composer.source-confirm, screen.composer.prompt-row, screen.composer.prompt-save, screen.composer.prompt-share, screen.composer.prompt-people, screen.composer.prompt-delete]
changed: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy, chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit, chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete, chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once]
removed: []
```

The rows are on their pages. Proof rows for every added and changed rule are in proofs.md as draft; they need a fresh review and `feature_proofs.py agree`.

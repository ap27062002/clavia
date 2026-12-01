---
id: chg.2026-12-01.repository-picker-filters-and-dictate
kind: change
title: The composer's Repository picker is the prototype's filter window, and Dictate comes back working
status: done
---

# The composer's Repository picker is the prototype's filter window, and Dictate comes back working

## 1. Why
Two things Harshal Kotti, acting for the PM team, decided on 2026-12-01. His words are the last two rows of prd-work/pm/answers.md.
- The Add from Repository picker is the chat input prototype's window: a search, five filters with counts, one flat list newest first; no tabs and no group headings (q.chat-composer-repository-picker-is-the-prototype-window, two-way, dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window).
- Dictate comes back just before Send and works through the browser's own speech service, so the audio goes to the browser's speech provider (q.chat-composer-dictate-comes-back, one-way privacy door, dec.2026-12-01.dictate-comes-back-and-works).

Both are built and live on QA (fe:clavia/chat/RepositoryPicker.tsx, fe:clavia/chat/Composer.tsx). The agreed proof rows that test the old behaviour are listed for write-proofs in prd-work/findings/part-1-chat.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list | added | part-1-chat/chat-thread/attach-context.md | the search, the five filters, the flat list, the confirm, the two empty lines and the keys |
| chat-thread.attach-context.x.grace-narrows-the-repository-to-acme-and-ticks-from-one-list | added | part-1-chat/chat-thread/attach-context.md | its example |
| chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | changed | part-1-chat/chat-thread/attach-context.md | status removed; kept as the record |
| chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | changed | part-1-chat/chat-thread/attach-context.md | tabs and All-first only for the Add context window; the Repository picker filters |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | changed | part-1-chat/chat-thread/attach-context.md | Dictate just before Send, first turn and docked |
| chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | changed | part-1-chat/chat-thread/attach-context.md | the mic is drawn |
| chat-thread.attach-context.k.empty-input | changed | part-1-chat/chat-thread/attach-context.md | names the new picker rule |
| chat-thread.dictate-an-ask | added | part-1-chat/chat-thread/dictate-an-ask.md | the new action page |
| chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear | added | part-1-chat/chat-thread/dictate-an-ask.md | where the mic is drawn |
| chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept | added | part-1-chat/chat-thread/dictate-an-ask.md | Listening..., the caret, Cancel and Done, where the audio goes |
| chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why | added | part-1-chat/chat-thread/dictate-an-ask.md | the four popovers |
| screen.composer.dictate | changed | screens/part-1-chat.md | drawn, starts chat-thread.dictate-an-ask |
| screen.composer.dictate-cancel, screen.composer.dictate-accept | added | screens/part-1-chat.md | ✕ and ✓ while it listens |
| feat.chat-composer.scope.dictation | changed | part-1-chat/feature-chat-composer.md | out to in, with the privacy note |
| feat.chat-composer.scope.one-bar, feat.chat-composer.scope.repository-picker, feat.chat-composer.scope.menus-and-keys, feat.chat-composer.step.pick-from-repository | changed | part-1-chat/feature-chat-composer.md | the filter window and the mic |
| feat.chat-composer.step.dictate | added | part-1-chat/feature-chat-composer.md | press Dictate, speak, Done |
| q.chat-composer-repository-picker-is-the-prototype-window, q.chat-composer-dictate-comes-back | added | part-1-chat/feature-chat-composer.md | answered |
| q.chat-composer-dictate-and-model-picker | changed | part-1-chat/feature-chat-composer.md | overtaken for Dictate |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.repository-picker-filters-and-dictate
why: Harshal Kotti, for the PM team, on 2026-12-01: the composer's Repository picker is the prototype's filter window, and Dictate comes back working
decisions: [dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window, dec.2026-12-01.dictate-comes-back-and-works]
added: [chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list, chat-thread.attach-context.x.grace-narrows-the-repository-to-acme-and-ticks-from-one-list, chat-thread.dictate-an-ask, chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear, chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept, chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why, screen.composer.dictate-cancel, screen.composer.dictate-accept, feat.chat-composer.step.dictate, q.chat-composer-repository-picker-is-the-prototype-window, q.chat-composer-dictate-comes-back]
changed: [chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts, chat-thread.attach-context.k.empty-input, screen.composer.dictate, feat.chat-composer.scope.dictation, feat.chat-composer.scope.one-bar, feat.chat-composer.scope.repository-picker, feat.chat-composer.scope.menus-and-keys, feat.chat-composer.step.pick-from-repository, q.chat-composer-dictate-and-model-picker]
removed: []
```

The rows are on their pages.

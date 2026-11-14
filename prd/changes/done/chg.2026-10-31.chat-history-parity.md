---
id: chg.2026-10-31.chat-history-parity
kind: change
title: The chat History rail and the History page, in parity with the enterprise chat
status: done
---

# The chat History rail and the History page, in parity with the enterprise chat

## 1. Why

The PM asked that History list the newest chat first, that a click anywhere on its header fold it,
that See All open a History page, and for complete parity with the enterprise chat
(`prd-work/pm/request-2026-10-31-chat-history-chargepoint-parity.md`). The app was changed to match,
and the book quoted code that is gone: 28 stale quotes on the chat-thread pages and the part-1
screens index. The four things the PM's words state plainly are now `decided` under
dec.2026-10-27.pm-is-the-reference; everything else the code chose is `today`, with findings and two
questions (one a one-way door: a chat's delete is for good).

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.newest-first | changed | part-1-chat/chat-thread/00-about.md | decided: newest last message first, rail and History page |
| chat-thread.r.history-puts-the-agents-conversations-first | changed | part-1-chat/chat-thread/00-about.md | status removed: the two lists no longer meet |
| chat-thread.r.history-lists-only-the-agents-conversations | added | part-1-chat/chat-thread/00-about.md | one list of the agent's conversations; no chat-store rows |
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | added | part-1-chat/chat-thread/00-about.md | beside its playbook, or in the home chat at /chat/c/<case> |
| chat-thread.r.the-history-head-folds-the-list | added | part-1-chat/chat-thread/00-about.md | decided: the whole header row toggles the fold |
| chat-thread.r.history-opens-expanded-every-load | added | part-1-chat/chat-thread/00-about.md | the fold is not remembered |
| chat-thread.r.see-all-opens-the-history-page | added | part-1-chat/chat-thread/00-about.md | decided |
| chat-thread.r.the-history-page-lists-every-conversation | added | part-1-chat/chat-thread/00-about.md | Pinned and Recents tables |
| chat-thread.r.the-history-page-reads-thirty-at-a-time | added | part-1-chat/chat-thread/00-about.md | 30 per read, next read on scroll |
| chat-thread.r.the-history-page-sorts-four-ways | added | part-1-chat/chat-thread/00-about.md | Most Recent, Oldest First, A to Z, Z to A |
| chat-thread.r.the-history-page-search | added | part-1-chat/chat-thread/00-about.md | search, matched words under the title |
| chat-thread.r.a-chats-age-is-said-short | added | part-1-chat/chat-thread/00-about.md | Just now, 21m ago; no time in the rail |
| chat-thread.r.the-history-page-says-what-it-is-waiting-for | added | part-1-chat/chat-thread/00-about.md | loading, unavailable, failed, empty |
| chat-thread.r.a-row-menu-pins-renames-and-deletes | added | part-1-chat/chat-thread/00-about.md | the rows' ⋯ and ⋮ menus |
| chat-thread.r.deleting-a-listed-chat-is-for-ever | added | part-1-chat/chat-thread/00-about.md | Delete chat; waits on q.chat-history-delete-is-permanent |
| chat-thread.r.the-lists-are-read-again | added | part-1-chat/chat-thread/00-about.md | focus, the agent answering, an unlisted open conversation, a write |
| chat-thread.r.meta-is-the-word-now-for-ever | changed | part-1-chat/chat-thread/00-about.md | nothing draws the line now |
| q.chat-history-leaves-out-the-chat-store | added | part-1-chat/chat-thread/00-about.md | two-way, open |
| q.chat-history-delete-is-permanent | added | part-1-chat/chat-thread/00-about.md | one-way, open |
| chat-thread.start.r.the-same-vault-question-reopens-its-conversation | added | part-1-chat/chat-thread/start.md | the vault's way back |
| chat-thread.rename.r.the-menu-item-only-opens-the-box | changed | part-1-chat/chat-thread/rename.md | decided: Rename opens the Rename Chat dialog |
| chat-thread.rename.r.sets-the-name | changed | part-1-chat/chat-thread/rename.md | Update or Enter saves |
| chat-thread.rename.r.a-blank-name-is-not-saved | changed | part-1-chat/chat-thread/rename.md | Update is off while the field is empty |
| chat-thread.rename.r.enter-or-clicking-away-saves | changed | part-1-chat/chat-thread/rename.md | status removed: a click away saves nothing |
| chat-thread.rename.r.escape-leaves-the-name-alone | changed | part-1-chat/chat-thread/rename.md | Escape, Cancel, × and a click outside |
| chat-thread.rename.r.update-waits-for-the-save | added | part-1-chat/chat-thread/rename.md | the dialog waits for the save |
| screen.history-screen | added | screens/part-1-chat.md | the History page, with eight controls and five screen cases |
| screen.rename-chat | added | screens/part-1-chat.md | the dialog, with six controls and three screen cases |
| screen.delete-chat | added | screens/part-1-chat.md | the question, with two controls and three screen cases |
| screen.rail.row-more | added | screens/part-1-chat.md | with row-pin, row-rename, row-delete and view-all |
| screen.rail.history-see-all | changed | screens/part-1-chat.md | opens the History page |
| screen.rail.history-chevron | changed | screens/part-1-chat.md | a mouse target only |
| screen.rail.pinned-item | changed | screens/part-1-chat.md | no time; opens where the conversation lives |
| screen.rail.recent-item | changed | screens/part-1-chat.md | no time; opens where the conversation lives |
| screen.rail.history-item | removed | screens/part-1-chat.md | the chat store's rows are gone from the rail |
| screen.thread-rename | removed | screens/part-1-chat.md | the name box gave way to screen.rename-chat |
| screen.thread-rename.commit | removed | screens/part-1-chat.md | now screen.rename-chat.update and .enter |
| screen.thread-rename.escape | removed | screens/part-1-chat.md | now screen.rename-chat.escape |
| conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three | changed | conventions/not-built-yet.md | its one instance, See All, has a handler now |
| feat.chat-threads.scope.see-all | changed | part-1-chat/feature-chat-threads.md | built |
| feat.chat-threads.step.find | changed | part-1-chat/feature-chat-threads.md | screen.rail.recent-item |
| feat.chat-threads.step.rename | changed | part-1-chat/feature-chat-threads.md | screen.rename-chat.update |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The findings are in the new
section of `prd-work/findings.md`, "From the chat History parity pass (2026-10-31)", and
`f.new-chat-has-no-rail-row` is marked fixed.

```change
id: chg.2026-10-31.chat-history-parity
why: the PM asked for the enterprise chat's History, newest first, a header that folds, and a History page behind See All
decisions: [dec.2026-10-27.pm-is-the-reference]
added: [chat-thread.r.history-lists-only-the-agents-conversations, chat-thread.r.a-history-row-opens-where-its-conversation-lives, chat-thread.r.the-history-head-folds-the-list, chat-thread.r.history-opens-expanded-every-load, chat-thread.r.see-all-opens-the-history-page, chat-thread.r.the-history-page-lists-every-conversation, chat-thread.r.the-history-page-reads-thirty-at-a-time, chat-thread.r.the-history-page-sorts-four-ways, chat-thread.r.the-history-page-search, chat-thread.r.a-chats-age-is-said-short, chat-thread.r.the-history-page-says-what-it-is-waiting-for, chat-thread.r.a-row-menu-pins-renames-and-deletes, chat-thread.r.deleting-a-listed-chat-is-for-ever, chat-thread.r.the-lists-are-read-again, q.chat-history-leaves-out-the-chat-store, q.chat-history-delete-is-permanent, chat-thread.rename.r.update-waits-for-the-save, screen.history-screen, screen.rename-chat, screen.delete-chat, screen.rail.row-more, screen.rail.row-pin, screen.rail.row-rename, screen.rail.row-delete, screen.rail.view-all]
changed: [chat-thread.r.newest-first, chat-thread.r.history-puts-the-agents-conversations-first, chat-thread.r.meta-is-the-word-now-for-ever, chat-thread.rename.r.the-menu-item-only-opens-the-box, chat-thread.rename.r.sets-the-name, chat-thread.rename.r.a-blank-name-is-not-saved, chat-thread.rename.r.enter-or-clicking-away-saves, chat-thread.rename.r.escape-leaves-the-name-alone, screen.rail.history-see-all, screen.rail.history-chevron, screen.rail.pinned-item, screen.rail.recent-item, conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three, feat.chat-threads.scope.see-all, feat.chat-threads.step.find, feat.chat-threads.step.rename]
removed: [screen.rail.history-item, screen.thread-rename, screen.thread-rename.commit, screen.thread-rename.escape]
```

chat-thread.start.r.the-same-vault-question-reopens-its-conversation, the vault's way back, was added here and removed
by chg.2026-11-14.vault-ask-goes-with-the-vault, so it leaves this note's `added` list.


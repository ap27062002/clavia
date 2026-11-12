---
id: chg.2026-11-12.no-sample-chats
kind: change
title: History lists only the person's own conversations, no sample ones (LB-625)
status: done
---

# History lists only the person's own conversations, no sample ones (LB-625)

## 1. Why
LB-625 (QA, 12 Nov): the rail's History listed five sample conversations left from the prototype, which nobody had held: "These are placeholder chats, not created by user. Please remove this." The book described them as today's behaviour (the store's list built from five written seeds) and had no rule against made-up conversations, so the rule is added, with an example, the rules and rows that described the seeds are changed, and the rule that a deleted seed comes back is marked removed. The build is slice.lb-625-no-sample-chats. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.history-shows-no-sample-conversations | added | part-1-chat/chat-thread/00-about.md | History (rail and History page) lists only the person's own conversations, and the chat store starts empty; why: request |
| chat-thread.x.history-shows-no-sample-conversations | added | part-1-chat/chat-thread/00-about.md | the rule's example; why: request |
| q.chat-thread-no-sample-conversations | added | part-1-chat/chat-thread/00-about.md | the question, answered from the ticket; why: request |
| chat-thread.r.nothing-is-stored | changed | part-1-chat/chat-thread/00-about.md | the list starts empty on every load, not with five written seeds; why: request |
| chat-thread.x.nothing-is-stored | changed | part-1-chat/chat-thread/00-about.md | no seeds come back after a reload; why: request |
| chat-thread.f.id | changed | part-1-chat/chat-thread/00-about.md | the `ses-<slug>` handle of the seeds is gone, five shapes left; why: request |
| chat-thread.f.meta | changed | part-1-chat/chat-thread/00-about.md | no seed carries a written age any more; why: request |
| chat-thread.keep.until-the-page-reloads | changed | part-1-chat/chat-thread/00-about.md | the list starts empty again after a reload; why: request |
| chat-turn.keep.with-its-conversation | changed | part-1-chat/chat-turn/00-about.md | no turn comes back after a reload; why: request |
| chat-thread.remove.r.a-seeded-conversation-comes-back | changed | part-1-chat/chat-thread/remove.md | marked removed, kept as history: there is no written conversation for a delete to bring back; why: request |
| chat-thread.remove.t.deleted | changed | part-1-chat/chat-thread/remove.md | "Conversation deleted." is now true for every conversation; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.no-sample-chats
why: LB-625, History shows no sample conversations
decisions: []
added: [chat-thread.r.history-shows-no-sample-conversations, chat-thread.x.history-shows-no-sample-conversations, q.chat-thread-no-sample-conversations]
changed: [chat-thread.r.nothing-is-stored, chat-thread.x.nothing-is-stored, chat-thread.f.id, chat-thread.f.meta, chat-thread.keep.until-the-page-reloads, chat-turn.keep.with-its-conversation, chat-thread.remove.t.deleted, chat-thread.remove.r.a-seeded-conversation-comes-back]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.history-shows-no-sample-conversations · History lists only the person's own conversations, never sample ones
**The system shall** list in the rail's History, and on the History page, only conversations the person has held themselves — with the Clavia agent, or started in this visit — and **shall not** list any sample or made-up conversation that nobody held: the chat store **shall** start empty on every load.

#### chat-thread.r.nothing-is-stored · Every conversation lives in the browser and nowhere else
**The system shall** keep the whole list of conversations in one store in the page, with nothing behind it and nothing written down, and **shall** start that list empty every time the app loads — so a conversation started, renamed or deleted in one visit leaves no trace in the next.

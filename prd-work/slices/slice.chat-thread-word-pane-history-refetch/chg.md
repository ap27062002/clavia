---
id: chg.2026-11-10.chat-thread-word-pane-history-refetch
kind: change
title: The Word pane's Chat History lists the chat just had
slice: slice.chat-thread-word-pane-history-refetch
status: open
skill_version: git:none files:e3b0c442
---

# The Word pane's Chat History lists the chat just had

## 1. Why
QA's LB-415 (TC23): a chat just had in the Word add-in's Ask pane was missing from its Chat History drawer. The
book has no page for the Word Ask pane, so this is a book error. The fix touches app/src/word only: each open
of the drawer marks the SDK's history queries stale and mounts the list again (`fe:word/ask/AskScreen.tsx`,
`fe:word/ask/historyRefresh.ts`). The rule below is a draft for write-prd, which must add it with the Word Ask
pane's page; nothing in prd/ is edited by hand.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.the-word-pane-history-lists-the-chat-just-had | added | part-1-chat/chat-thread/00-about.md | opening the Word Ask pane's Chat History reads the list again, so the chat just had is the first row; why: rule-differs:chat-thread.r.newest-first.word-ask-pane-history, d.01, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.chat-thread-word-pane-history-refetch
why: the Word pane's Chat History was read once and missed the chat just had
decisions: []
added: [chat-thread.r.the-word-pane-history-lists-the-chat-just-had]
changed: []
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.the-word-pane-history-lists-the-chat-just-had · The Word pane's Chat History lists the chat just had
**When** somebody opens Chat History in the Word add-in's Ask pane, **the system shall** read the person's conversations with the add-in's agent again and list them with the one whose last message is newest at the top, so a chat just had in the pane is the first row.

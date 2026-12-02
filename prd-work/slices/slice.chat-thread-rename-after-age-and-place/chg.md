---
id: chg.2026-11-29.chat-thread-rename-after-age-and-place
kind: change
title: A chat given a new name reads Just now on the History page, and keeps its place
slice: slice.chat-thread-rename-after-age-and-place
status: open
skill_version: git:37cdd11a files:882d9a07
---

# A chat given a new name reads Just now on the History page, and keeps its place

## 1. Why
LB-1191 (QA run 2026-11-29, case qa.flow.chat-threads.rename-after-age-and-place): a lawyer renamed a
chat and its History row still showed the age of its last message, where the book says a row's age is
how long ago the conversation last moved, and its own prose says a conversation renamed this minute
reads `Just now` in a list that still puts it where its last message was (t.04, t.05, d.01, d.02). The
code read the last message's time alone (`caseAt`), and a rename moves only the case's last change, so
the later of the two times never reached the age. This is a code error: the rule's sentence is kept,
the code follows it, and the rule's sources and prose are corrected to the two times the code really
reads. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.a-chats-age-is-said-short | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it: a row's age is the later of the conversation's last message and its last change, so a chat renamed this minute reads Just now while the list still puts it where its last message was; its sources and prose are corrected (the list does carry the last message's time); why: rule-differs:chat-thread.r.a-chats-age-is-said-short.rename-keeps-the-old-age, t.02, t.04, t.05, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.chat-thread-rename-after-age-and-place
why: a renamed chat kept its old age on the History page; the rule's sentence is kept, and the code now gives the row the later of its last message and its last change
decisions: []
added: []
changed: [chat-thread.r.a-chats-age-is-said-short]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.a-chats-age-is-said-short · A row's age is short: Just now, then 5m ago, 2h ago, 3d ago
**The system shall** show in the History page's TIME & DATE column how long ago the conversation last moved: `Just now` under a whole minute, and after that the distance in whole units with one letter or two and `ago` — `21m ago`, `2h ago`, `3d ago`, `2mo ago`, `1y ago` — and nothing when the list gives no time. The rail's rows show no time at all.

```rule
id: chat-thread.r.a-chats-age-is-said-short
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.x.a-chats-age-is-said-short]
proofs: []
sources:
  - fe:clavia/history/chatAge.ts "const UNITS: Record<string, string> = { xSeconds: 's', xMinutes: 'm', xHours: 'h', xDays: 'd', xWeeks: 'w', xMonths: 'mo', xYears: 'y' }"
  - fe:clavia/history/chatAge.ts "return isJustNow(at, now) ? 'Just now' : `${chatAgeDistance(at, now)} ago`"
  - fe:data/chatCase.ts "export const caseMovedAt = (c: ChatCase) => Math.max(c.lastFanMessageTime ?? 0, c.modifiedTime ?? 0) || c.createdTime"
  - fe:data/chatCase.ts "the last message's time, which the list carries and the order sorts on"
```

**The age and the order are taken from two different times.** The list is sorted by each
conversation's last message, and a row's age is the later of that time and the case's last change, so
a conversation renamed this minute reads `Just now` in a list that still puts it where its last
message was (`f.chat-age-is-not-the-sort-time`). Until 2026-10-31 the rail printed a time today or a
date before beside each agent row; it prints nothing now.

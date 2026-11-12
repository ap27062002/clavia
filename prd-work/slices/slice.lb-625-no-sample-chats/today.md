---
slice: slice.lb-625-no-sample-chats
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-625
made_at: 2026-11-12T18:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.no-sample-chats
skill_version: git:24bf3033 files:c680f140
---

# Today: History lists only the person's own conversations, no sample ones

Read on branch fix/lb-625-no-placeholder-chats. On main the chat store started with five written sample
conversations (app/src/clavia/chat/sessions.ts, SEED_THREADS), and the rail's History listed the store's
conversations under the agent's, so the five showed as if the person had held them. The History page reads
only the platform's cases and never showed them. On this branch the store starts empty and sessions.ts is gone.

## 1. The ask
> These are placeholder chats, not created by user. Please remove this.

(Atlas LB-625 (QA), 12 Nov 2026. The screenshot shows the rail's History with Acme's liability cap, Brightline, Northwind, Harbor Retail's DPA and SLA credits under German law.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.history-shows-no-sample-conversations.lists-sample-chats | rule-differs | chat-thread.r.history-shows-no-sample-conversations | the chat store starts with five sample conversations, and the rail lists them |

Seeds given to find_touched.py: chat-thread.r.history-shows-no-sample-conversations (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing the rule is on; the change takes the written conversations out of its store and stores nothing new | t.01 |
| chat-thread.r.history-shows-no-sample-conversations | part-1-chat/chat-thread/00-about.md | changes | the gap row's rule: History lists only the person's own conversations; target text kept | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/chatStore.ts | n/a | n/a | yes | the store now starts with no conversations; start, seed, requestThread and playbookThread add the person's own |
| fe:clavia/Shell.tsx | n/a | n/a | yes | the rail's History lists the agent's conversations, then this store's, and says Your chats will appear here when both are empty |
| fe:clavia/history/HistoryScreen.tsx | n/a | n/a | yes | the History page lists the platform's pinned and recent cases only, never this store |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | an address of a conversation the store does not hold says there is no conversation there |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat store starts with no conversations on every load; nothing written is put in it. | chat-thread.r.history-shows-no-sample-conversations | fe:clavia/chat/chatStore.ts "threads: []," | yes |
| t.02 | The rail lists this store's conversations after the agent's, so only ones the person started this visit can be there. | chat-thread.r.history-shows-no-sample-conversations | fe:clavia/Shell.tsx "{threads.map((t) => (" | yes |
| t.03 | The History page lists the platform's recent cases, none of this store's. | chat-thread.r.history-shows-no-sample-conversations | fe:clavia/history/HistoryScreen.tsx "const recentRows = useRows(recent.cases, false)" | yes |
| t.04 | With no conversation of either kind, the rail says its chats will appear there. | chat-thread.r.history-shows-no-sample-conversations | fe:clavia/Shell.tsx "conversations.recent.length === 0 && threads.length === 0" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the sample conversations were held in the page only, in no field or filter | 0 |
| used-by | grep -rn for SEED_THREADS, chat/sessions and the five ids (ses-acme-cap, ses-brightline, ses-northwind, ses-harbor-dpa, ses-sla-germany) in app/src, tests included: chatStore.ts was the only reader | 0 |
| history | the store writes no history row, and the sample conversations had none | 0 |
| timer | none: nothing scheduled reads the chat store | 0 |
| shared-code | the chat store also holds the conversations of a project, a template draft, Submit with AI and a playbook; each is added by its own maker and still is | 0 |
| copy | planner.ts's written answers name the same sample companies, but they are the reply to a typed question, not a listed conversation, and are not copied into History | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the store starts with the five written conversations and the rail lists them; t.01 holds only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

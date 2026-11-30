---
slice: slice.chat-thread-rename-after-age-and-place
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1191
made_at: 2026-11-29T01:52:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a files:882d9a07
---

# Today: a chat given a new name keeps its old age on the History page

The code was read on origin/main (2d2eb96d), at the highest saved version of every file below.

## 1. The ask
> A chat given a new name keeps its old age on the History page.

(Atlas LB-1191, from the automated QA run of 2026-11-29, case
qa.flow.chat-threads.rename-after-age-and-place, actor.lawyer.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.a-chats-age-is-said-short.rename-keeps-the-old-age | rule-differs | chat-thread.r.a-chats-age-is-said-short | the History page's age is the last message's time alone, and a rename moves only the case's last change, so a renamed chat keeps its old age instead of reading Just now |

Seeds given to find_touched.py: chat-thread.r.a-chats-age-is-said-short (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.a-chats-age-is-said-short | part-1-chat/chat-thread/00-about.md | changes | seed and gap row; its sentence is kept (the age is how long ago the conversation last moved) and its sources and prose are corrected: the list does carry the last message's time, and the age must be the later of the two times | t.01, t.02, t.03, t.05 |
| chat-thread.r.newest-first | part-1-chat/chat-thread/00-about.md | reads | added by reader: the order rule the done-when's "the newer chat still sits above it" is; it stays on the last message's time, so this fix must not touch it | t.04 |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing of the seed rule; no field or state of it changes | n/a: no field or state of the conversation is changed |
| feat.chat-threads.scope.age | part-1-chat/feature-chat-threads.md | reads | added by reader: the home feature of the age row; the feature row is not changed | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/chatCase.ts | n/a | n/a | yes | the case list's own rules: `caseAt`, the order the lists are merged in, `railRowsOf`, and the case actions the row menu calls; the change is made here |
| fe:clavia/history/HistoryScreen.tsx | n/a | n/a | yes | added by reader: the History page's TIME & DATE cell draws each row's age from the row's `at` |
| fe:clavia/history/chatAge.ts | n/a | n/a | yes | added by reader: `chatAge` turns a time into `Just now`, `<distance> ago` or nothing |
| fe:clavia/history/chatRowActions.tsx | n/a | n/a | yes | added by reader: the row menu's Rename opens the Rename Chat dialog and calls `actions.rename` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The History page's TIME & DATE cell draws the age from the row's `at`, and `railRowsOf` is the only place a row's `at` is set (before the fix it took `caseAt(c)` there). | chat-thread.r.a-chats-age-is-said-short | fe:clavia/history/HistoryScreen.tsx "<span className=\"hx-when\">{chatAge(r.at)}</span>" | yes |
| t.02 | Before the fix the row's age came from `caseAt`, which takes the last message's time first and falls back to the case's last change only when the list gives none, so a case whose only recent move is a rename kept its last message's age. | chat-thread.r.a-chats-age-is-said-short | fe:data/chatCase.ts "c.lastFanMessageTime ?? c.modifiedTime ?? c.createdTime" | no |
| t.03 | A rename sets `properties.subject` on the case, and nothing else about the conversation's times. | chat-thread.r.a-chats-age-is-said-short | fe:data/chatCase.ts "{ fieldName: 'properties.subject', actionType: 'SET', setValue: name }," | yes |
| t.04 | The list's order compares the same `caseAt`, so the place of a renamed chat is already the last message's time and this fix must leave it alone. | chat-thread.r.newest-first | fe:data/chatCase.ts "(caseAt(b) ?? 0) - (caseAt(a) ?? 0)" | yes |
| t.05 | The field's own comment used to say the list carries the last message's time only "when the list carries it (it does not today)", and the age rule's prose said the same, so both rested on a fallback that never fires; the comment now names it as the time the list carries and the order sorts on. | chat-thread.r.a-chats-age-is-said-short | fe:data/chatCase.ts "the last message's time, which the list carries and the order sorts on" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the change reads two times off a case the list already read and stores nothing | 0 |
| used-by | grep app/src for `caseAt` and `railRowsOf`: `newestFirst` (the order) and `railRowsOf` only; `railRowsOf`'s callers are the rail and the History page, and only the History page reads `at` | 0 |
| history | the change writes no history row: a rename's own write is the platform case, unchanged by this slice | 0 |
| timer | nothing runs on a timer; the age is worked out when a row is drawn | 0 |
| shared-code | `caseAt` is shared by the order and the age; the change leaves the order's use as it is and gives the age its own helper | 0 |
| copy | grep app/src for "it does not today": chatCase.ts holds the words, and no other file copies them | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change reads two times the case list already carries, and stores nothing.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | chat-thread.r.a-chats-age-is-said-short | the age is how long ago the conversation last moved, and its prose says a conversation renamed this minute reads Just now | the age is the last message's time alone, so a renamed conversation keeps its old age | wrong-fact |
| d.02 | t.05 | chat-thread.r.a-chats-age-is-said-short | its source quotes the comment "the last message's time, when the list carries it (it does not today)", and its prose says the list does not carry that time | the list's rows do carry `lastFanMessageTime`, so the fallback the age was said to use never fires | source-stale |

d.01 and d.02 are a code error: the book's sentence is right and is kept; the code follows it, and
the rule's sources and prose are corrected to the times the code really reads.

## 7. Already true?
Answer: no
- t.02: today a renamed conversation's age stays at its last message's time instead of reading Just now.
- t.05: the book's own sources still rest on the list lacking the last message's time.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the book settles it (the age is how long ago the conversation last moved, and the place stays
where the last message was), and nothing stored, sent or deleted changes.

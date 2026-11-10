---
slice: slice.chat-thread-word-pane-history-refetch
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb415
made_at: 2026-11-10T06:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Word pane's Chat History did not show the chat just had

The code below is the Word add-in's Ask pane. Before PR #431 (origin/main 25d4e90b) the pane mounted the
SDK's `<CopilotHistory>` once, when the pane opened, and the Chat History button only slid the drawer in.
The claims quote the code as it stands on the PR branch; each says what main did.

## 1. The ask
> TC23: a chat just finished in the Word add-in's Ask pane does not show in its Chat History list

(QA on LB-415. The finding is `f.2026-11-10-the-word-ask-pane-history-has-no-page` in prd-work/findings.md.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.newest-first.word-ask-pane-history | rule-differs | chat-thread.r.newest-first | the Word pane's history list was read once, when the pane opened, and never again, so the chat just had was missing |

Seeds given to find_touched.py: chat-thread.r.newest-first.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seed; the Word pane lists the same agent conversations through the SDK | t.01 |
| chat-thread.r.newest-first | part-1-chat/chat-thread/00-about.md | reads | seed; the nearest rule: a conversation just written to is the first row, but it names the web rail and the History page only, not the Word pane | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/ask/AskScreen.tsx | n/a | n/a | yes | the Ask pane: header buttons, the history drawer and its `<CopilotHistory>` list |
| fe:word/ask/historyRefresh.ts | n/a | n/a | yes | added by reader: new in this PR, marks the SDK's history queries stale on each open |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Chat History button opens a drawer whose list is the SDK's `<CopilotHistory>`. On main the list was mounted once with the pane and the button only set the drawer open, so the list was never read again. Now each open mounts the list again. | chat-thread.r.newest-first | fe:word/ask/AskScreen.tsx "<CopilotHistory key={historyMount} className=\"h-full\" />" | not-in-book |
| t.02 | Each open marks the SDK's case-list and starred-cases queries of this agent and chat source stale without fetching, so the remounted list makes the one read. | chat-thread.r.newest-first | fe:word/ask/historyRefresh.ts "invalidateQueries({ predicate, refetchType: 'none' })" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the pane stores no id; the history list is read from the platform by the SDK | 0 |
| used-by | grep for CopilotHistory and refreshCopilotHistory in app/src: only word/ask/AskScreen.tsx | 0 |
| history | the drawer reads the list; it writes no history row | 0 |
| timer | none: the list is read on mount, and with this fix on each open | 0 |
| shared-code | historyRefresh.ts is used by the Word pane only; the web rail reads its own list (fe:data/chatCase.ts) | 0 |
| copy | nothing copies a conversation | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | chat-thread.r.newest-first | the newest conversation comes first in the web rail's History and the History page; nothing about the Word pane, which has no page in the book | the Word pane's history list was not read again after the pane opened, so the newest chat was missing | missing-in-book |

## 7. Already true?
Answer: no
- On main the Word pane's history list was read once and never again (t.01). The fix makes each open read it (t.01, t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Book error: the book has no page for the Word add-in's Ask pane. write-prd must add it (its screen rows, the Chat History drawer's normal, empty and error states, and the rule that it lists the person's Word chats newest first, the one just had included). The open PM questions live in prd-work/word-addin/scope.md. This PR does not edit prd/. | no | t.01 |
| o.02 | Similar misses: other Word Ask pane behaviours with no page either: the selected-text chip (LB-534), the first message of a new chat (LB-533), the flag-issues cards (LB-532), and the header's New Chat. Each needs a row on the same page. The hunt (3 finders: by screen, by code, by thing; one judge) confirmed 34 places and rejected 29: similar/bug.word-pane-history-misses-the-chat-just-had/similar-misses.md. | no | t.01 |

**Book or code wrong, and which step should have caught it.** Book error. The book is silent: `chat-thread.r.newest-first` covers only the web rail's History and the History
page, and no page, screen row or rule names the Word add-in's Ask pane. write-prd's front-pages-writer (the screens rows) should have
caught it: it lists screens from the prototype and app/src/clavia, and the Word add-in (app/src/word) was built
from prd-work/word-addin/scope.md without a book page. write-prd must add the Word Ask pane page (chg.md names
the first row); this slice does not edit prd/ by hand.

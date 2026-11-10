---
slice: slice.composer-box-new-chat-placeholder
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb563
made_at: 2026-11-11T02:30:00Z
status: draft
slice_kind: bug
---

# Today: a New Chat conversation's box asks "Ask anything, or hand over a piece of work…"

The code was read on origin/main f8cdcd4b; the quotes are on the PR branch.

## 1. The ask
> Chat box should say write a message

(Atlas LB-563, Apoorva Ankit. The description is two screenshots, "Current" and "expected", which could not be
opened here; the box was found by comparing every chat box of the app with the prototype, below.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.composer.box.new-chat-conversation-placeholder | rule-differs | screen.composer.box | a New Chat conversation, once sent or reopened from History (/chat/c/<case>), keeps the greeting's placeholder "Ask anything, or hand over a piece of work…" in its docked box |

Seeds given to find_touched.py: screen.composer.box, screen.home-screen, and the gap row's book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.composer.box | screens/part-1-chat.md | changes | seed; the row now names the greeting's own question and the conversation's Write a message…, with the prototype quotes | t.01, t.02, t.03 |
| screen.home-screen | screens/part-1-chat.md | reads | seed; the screen whose conversation shows the box | n/a: the row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/home/HomeScreen.tsx | n/a | n/a | yes | passes one placeholder, the greeting's, to ClaviaCopilot |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | hands that placeholder to CopilotDock with `home` |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | draws the greeting (opening) or the docked box, with the same placeholder |
| fe:clavia/chat/chatStart.ts | n/a | n/a | yes | the new pure seam `dockPlaceholder` |

Every other chat box was read and compared with the prototype (prototype/src):

| box | app text | prototype text | changed |
|---|---|---|---|
| New Chat greeting (HomeScreen) | Ask anything, or hand over a piece of work… | Ask anything, or hand over a piece of work… (app.js, register('home')) | no |
| New Chat conversation (CopilotDock, home, not opening) | Ask anything, or hand over a piece of work… | Write a message… (app.js, register('thread')) | **yes** |
| Submit with AI (AssistantScreen) | Write a message… | Write a message… | no |
| old thread (ThreadScreen) | Write a message… | Write a message… | no |
| request Ask chat (AskAboutRequest) | Ask about RQ-…… | Ask about RQ-… (modules-work.js) | no |
| request page ask bar (RequestPage) | Ask about RQ-… | Ask about RQ-… | no |
| playbook chat (PlaybookAgentThread) | Describe the playbook you need… / Ask Clavia to change this playbook… | no playbook chat in the prototype | no |
| project ask (ProjectPage) | Ask about this project | Ask about this project | no |
| Word add-in (data/wordAsk.ts) | Ask, or tell Clavia what to do | Ask, or type / for skills (review.js) | no: not Write a message… |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | New Chat hands the greeting's question to the copilot as its one placeholder. | screen.composer.box | fe:clavia/home/HomeScreen.tsx "placeholder="Ask anything, or hand over a piece of work…"" | yes |
| t.02 | On origin/main the dock drew that placeholder in both the opening and the docked conversation box. On the PR branch the dock asks `dockPlaceholder`. | screen.composer.box | fe:clavia/chat/CopilotDock.tsx "placeholder={dockPlaceholder({ home, opening, placeholder })}" | yes |
| t.03 | New Chat's box, once it is not the opening, says Write a message…; any other chat keeps its host's placeholder. | screen.composer.box | fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the box stores nothing | 0 |
| used-by | grep for `<CopilotDock` in app/src | 3 |
| history | the placeholder writes no history row | 0 |
| timer | none | 0 |
| shared-code | grep for `placeholder=` in app/src/clavia | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

The two other docks (ThreadScreen's and PlaybookAgentThread's) pass no `home`, so they keep their own text.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main a New Chat conversation's box asked the greeting's question (the gap row). The book is right: a conversation's box says Write a message…. A code bug; the row is made explicit about the greeting's own question.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

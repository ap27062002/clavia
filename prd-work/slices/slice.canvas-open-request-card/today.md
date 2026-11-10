---
slice: slice.canvas-open-request-card
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb497
made_at: 2026-11-10T06:00:00Z
status: draft
slice_kind: bug
---

# Today: the request card in chat does not look like the design

The card was read on `main` before PR #430 (origin/main 25d4e90b, 2026-11-10). The quotes are on the PR branch,
where the shared card rules are unchanged and the request card's own look is scoped to `.lb-rq-chat`.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.open-request.t.card | rule-differs | canvas.open-request.t.card | RequestChatCard drew the generic chat artifact card (60px, 11px padding, #F2F0EE border, 13px 500 title, 12px #6A6662 label, 24px document glyph in a grey box), not the prototype's request artifact card |

Seeds given to find_touched.py: canvas.open-request.t.card, screen.bot-turn.artifact-card, kind.chat-artifact.request.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.c.kind-opens-beside | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.c.on-its-own-page | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.history.none | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.keep.lives-in-the-browser | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.l.request-draft | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.changed-while-open | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.copy | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.input-while-busy | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.outside | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.same-time | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.time | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.k.who-may | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.r.a-request-conversation-opens-its-own-draft | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.r.never-full-screen-and-never-from-a-list | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.t.card | part-1-chat/canvas/open-request.md | changes | seed and gap row; its target text is kept and the card must follow the screens source | t.01, t.02, t.03 |
| canvas.open-request.t.empty | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request.t.gone | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.open-request~canvas.l.request-draft | part-1-chat/canvas/open-request.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.s.beside | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.s.closed | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.s.full-screen | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| canvas.s.older-version | part-1-chat/canvas/00-about.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| kind.canvas.request | part-1-chat/kinds-canvas.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| kind.chat-artifact.request | part-1-chat/kinds-chat-artifact.md | reads | seed: the card the row names; the book holds no look for it | t.04 |
| screen.bot-turn.artifact-card | screens/part-1-chat.md | reads | seed: the card the row names; the book holds no look for it | t.02 |
| screen.thread-screen.artifact-shortcut | screens/part-1-chat.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |
| screen.thread-screen.request-canvas | screens/part-1-chat.md | not touched | a row of the action or thing; the fix changes only how the card looks | n/a: the fix changes only the card look |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/assistant/RequestChatCard.tsx | n/a | n/a | yes | added by reader: the request card under a Submit with AI reply, drawn into the copilot's thread |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the shared `.artifact` card rules and the request card's own `.lb-rq-chat` rules |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the chat thread's own artifact card, which already drew the request tray |
| fe:clavia/artifact/components/icons.tsx | n/a | n/a | yes | added by reader: the card marks, where the request tray now lives once |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The request card shows the request's name, or New request, over the word Request. | canvas.open-request.t.card | fe:clavia/assistant/RequestChatCard.tsx "<span className=\"artifact-sub\">Request</span>" | yes |
| t.02 | The card is the shared `.artifact` button, whose own rule is the enterprise chat's 60px card with 11px 11px 11px 15px padding and a grey thumbnail box; on main nothing in `.lb-rq-chat` changed that look. | screen.bot-turn.artifact-card | fe:clavia/clavia.css "padding: 11px 11px 11px 15px;" | yes |
| t.03 | On the PR branch the request card takes the prototype's look, scoped to `.lb-rq-chat`: 70px, 13px 14px padding, a 30px icon with no box. | canvas.open-request.t.card | fe:clavia/clavia.css ".lb-rq-chat .artifact-ico { width: 30px; height: 30px;" | yes |
| t.04 | The chat thread's own card draws a request as the tray mark, the same mark the request card now uses. | kind.chat-artifact.request | fe:clavia/chat/ThreadScreen.tsx "a.kind === 'request' ? (" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the card reads the draft's title from the chat draft hook; it keeps no ids of its own | 0 |
| used-by | grep for lb-rq-chat, lb-rq-ico and CHAT_REQUEST_D in app/src: only RequestChatCard and clavia.css | 0 |
| history | the card writes nothing; opening the canvas writes no history row (canvas.history.none) | 0 |
| timer | none: the card draws when the copilot's thread does | 0 |
| shared-code | the `.artifact` rules are shared with the playbook card and the chat thread's cards; the new rules are scoped to `.lb-rq-chat`, and the tray mark moved to icons.tsx for both cards | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the request card | the shared artifact card rules | clavia.css | a change to `.artifact` itself would move the playbook card and the thread's cards too, so the fix is scoped to `.lb-rq-chat` | screen.bot-turn.artifact-card | fe:clavia/clavia.css ".lb-rq-chat { margin-top: 12px; }" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- The card's words follow the book (t.01). Its look did not follow the screens source on main (t.02), which is the gap row; the PR branch fixes it (t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

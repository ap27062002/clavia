---
slice: slice.home-screen-ask-box
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb495
made_at: 2026-11-10T13:00:00Z
status: draft
slice_kind: bug
---

# Today: New Chat's opening box is Build with AI's box, not the reference's Home box

The box was read on `main` before PR #377 (origin/main 598bb9b2, 2026-11-10). The quotes are on the PR branch,
where New Chat's opening uses the base `.ask` box with the model picker and a send arrow that stays.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.home-screen.send.home-box-look | rule-differs | screen.home-screen.send | New Chat's opening wore Build with AI's box (.pb-create-ask): 24px corners, a shadow, 15px text, no model picker and no send arrow (LB-495) |

Seeds given to find_touched.py: the gap row's screen.home-screen.send.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.home-screen.send | screens/part-1-chat.md | changes | seed and gap row; its text is kept and the box must follow the screens source | t.01, t.02, t.03 |
| screen.composer.send | screens/part-1-chat.md | reads | added by reader: the composer's Send, off until there is something to send; the opening keeps it in the box | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's opening over the copilot, and the box it draws |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the shared composer and its new keepSend |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the base `.ask` box and the opening's 660px |
| fe:clavia/playbooks/playbook-create.css | n/a | n/a | yes | added by reader: Build with AI's `.pb-create-ask`, scoped back to `.pb-create` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | New Chat's opening draws the shared composer full size, not the mini one, over Clavia's greeting. | screen.home-screen.send | fe:clavia/chat/CopilotDock.tsx "the opening's box is the reference's Home box (LB-495): the full box, + on the left," | yes |
| t.02 | On the opening the send arrow stays in the box, off until there is something to send. | screen.home-screen.send | fe:clavia/chat/CopilotDock.tsx "the model picker and a send arrow that stays on the right" | yes |
| t.03 | The opening box is the base `.ask`, 660px wide, as the reference's Home box. | screen.home-screen.send | fe:clavia/clavia.css ".thread-dock.lb-copilot-dock.is-opening > .ask { grid-row: 2; width: 100%; max-width: 660px;" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the box keeps nothing; what is typed goes to the Clavia agent | 0 |
| used-by | grep for keepSend and pb-create-ask in app/src: Composer, CopilotDock, PlaybookCreateScreen and playbook-create.css | 0 |
| history | the box writes no history row | 0 |
| timer | none | 0 |
| shared-code | Composer is shared by every copilot chat, AssistantScreen, ThreadScreen, ProjectPage and PlaybookCreateScreen; keepSend defaults off | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | New Chat's opening box | every other composer | Composer.tsx | a change to the shared composer would move Build with AI's box and every docked chat box; keepSend is off unless the opening turns it on | screen.home-screen.send | fe:clavia/chat/CopilotDock.tsx "the model picker and a send arrow that stays on the right" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- What the box does is as the book says (it sends to the Clavia agent); its look did not follow the screens source on main, which is the gap row; the PR branch fixes it (t.01 to t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

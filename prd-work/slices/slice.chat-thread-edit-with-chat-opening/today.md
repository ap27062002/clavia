---
slice: slice.chat-thread-edit-with-chat-opening
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb576
made_at: 2026-11-11T22:30:00Z
status: draft
slice_kind: bug
---

# Today: Edit with chat opens with no quill, and with the rail as the person left it

The code was read on origin/main 15a4b3e3, before the LB-576 PR.

## 1. The ask
> On opening edit with chat, the animation of leaf didnt appear and side nav bar should be closed be default and not open, also the ratio between agent display and playbook display not correct in terms of UX and UI

(Atlas LB-576, Aashima Chopra, under LB-200. Title: "Animation (Ask Clavia with leaf didnt appear)". Its
screenshot could not be opened. "Leaf" is read as the Clavia quill: the one mark drawn over "Ask Clavia", in the
Word pane and the prototype's review pane.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.playbook-thread.r.a-new-chat-greets | rule-differs | chat-thread.playbook-thread.r.a-new-chat-greets | an empty playbook chat draws the copilot's default empty screen, with no quill |
| rule-differs:screen.rail.collapse.folds-beside-a-playbook | rule-differs | screen.rail.collapse | only Submit with AI asks for the fold, so an unfolded rail stays open beside a playbook and its chat |

Seeds given to find_touched.py: none run; the rows were read by hand from the two gap rows.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | changes | gains the rule of what a new chat shows | t.01, t.02 |
| screen.rail.collapse | screens/part-1-chat.md | changes | names who asks for the fold | t.03 |
| canvas.f.width | part-1-chat/canvas/00-about.md | reads | the ratio the ticket doubts; left as LB-525 set it | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | the playbook's chat; which conversation it mounts on |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | Clavia's home, New Chat only |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | docks the playbook beside its chat |
| fe:clavia/railStore.ts | n/a | n/a | yes | the fold a screen asks for |
| fe:clavia/clavia.css | n/a | n/a | yes | the canvas's default width |
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | the one screen that asks for the fold |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The playbook's chat does not pass `home` to its dock and passes the copilot no `slots`, so with no message it draws the copilot's default empty screen, with no quill. | chat-thread.playbook-thread.r.a-new-chat-greets | fe:clavia/chat/CopilotDock.tsx "New Chat only: before its first message the dock is Clavia's home." | no |
| t.02 | While the look for an earlier chat runs, the copilot is mounted with no chat id, so anything drawn on an empty chat would show first on a playbook that has one. | chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "Shown at once, never a blank page while the lookup runs" | yes |
| t.03 | Only Submit with AI asks for the fold. | screen.rail.collapse | fe:clavia/assistant/AssistantScreen.tsx "the chat shares the width with the request, so the rail folds while it is open (LB-351)" | no |
| t.04 | The canvas opens at 70% because the PM asked for it on LB-525, with a playbook beside its chat in her screenshot; the prototype's 54% is older. | canvas.f.width | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | yes |

## 5. Bug class
Book error: the book said nothing of what a playbook's new chat shows before its first message, and
screen.rail.collapse named Submit with AI alone. check-today's read of the screen should have asked what the empty
state is (CLAUDE.md, Ready, point 6). Brothers looked for: Ask about a request also opens with no quill, and a request
draft's chat (`rq-ses-`) also docks a panel with the rail as it was; no ticket asks about either, so they are left as they are.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.playbook-thread.r.a-new-chat-greets | a new chat opens on the quill and Ask Clavia (added for LB-576) | draws the copilot's default empty screen | missing-in-book |
| d.02 | t.03 | screen.rail.collapse | a playbook's chat folds the rail while docked (added for LB-576) | only Submit with AI folds it | missing-in-book |

## 7. Already true?
Answer: no
- A chat with messages already opens on them, and stays so (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | the split between a playbook and its chat: q.canvas-playbook-beside-its-chat-width, left out of this slice | no | t.04 |

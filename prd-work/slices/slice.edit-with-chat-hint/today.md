---
slice: slice.edit-with-chat-hint
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1224
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: Edit with chat has no hint text

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> The Edit with chat button has no hint. Pointing at it for a moment showed nothing.

(Atlas LB-1224, from the automated QA run of 2026-11-28, case qa.ui.chat-flows.edit-with-chat-button-words.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.playbook-thread.t.edit-with-chat.hint-text | rule-differs | chat-thread.playbook-thread.t.edit-with-chat | the Edit with chat button has no title and no hint |

Seeds: chat-thread.playbook-thread.t.edit-with-chat (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.playbook-thread.t.edit-with-chat | part-1-chat/chat-thread/playbook-thread.md | reads | seed: "Open the conversation and change this" | t.01 |
| screen.canvas.edit-with-chat | screens/part-1-chat.md | reads | the control the text belongs to | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | main | main | yes | draws Edit with chat in the full-screen playbook header |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Edit with chat button carries no title, so pointing at it shows nothing. | chat-thread.playbook-thread.t.edit-with-chat | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={editWithChat}>" | no |

## 5. Bug class
Code error: the book (and the prototype, src/artifacts.js) give the hint; the code left it out. Fix: the button gets title="Open the conversation and change this".

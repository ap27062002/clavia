# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 2
- One-way doors (cannot be undone): 0
- Two-way doors (can change later): 2
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

None.

## Choices we can change later (two-way doors)

### Part 1: chat

#### canvas

1. A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? (q.canvas-a-list-canvas-can-never-leave-full-screen)

   Options:
   - it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended)
   - the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together
   - the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control

   If you say nothing: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
   This decides: A playbook opened from a list has no way back to sitting beside anything; canvas.set-expanded.t.missing-on-a-list-canvas (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-a-list-canvas-can-never-leave-full-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

2. A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? (q.chat-three-card-kinds-leave-the-chat)

   Options:
   - all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended)
   - the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise
   - the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over
   - as today, and the book says plainly that the canvas follows the flow for two kinds out of five

   If you say nothing: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
   This decides: The canvas shows whatever the running flow is working on; A turn can card five kinds of thing; the canvas takes two of them; canvas.conflict.five-card-kinds-two-canvas-kinds; canvas.f.kind; kind.canvas.playbook; kind.canvas.request (canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-three-card-kinds-leave-the-chat | <your name> | <yyyy-mm-dd> | <your answer> |`

## Answered, not yet carried into the book

None.

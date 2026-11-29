---
slice: slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/slices/slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs/inventory/inventory.json
reader: lb-1173-reader
made_at: 2026-11-29T18:20:00Z
status: done
slice_kind: bug
---

# Today: the box under a chat refuses a busy press and says nothing

## 1. The ask

The engineering decision on Atlas LB-1173 and LB-1149, written into the book as
dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why:

> "pressing Enter or Send while a reply runs keeps the words in the box" and shows "Clavia is still
> answering — send that once it lands." The box also refuses when the question card is up or the
> input panel is not drawn, so the box is not emptied with nothing sent.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.ask.r.one-typed-message-at-a-time.lb-1173 | rule-differs | chat-thread.ask.r.one-typed-message-at-a-time | the docked composer's onSend returns false while isGenerating without a toast, so the press gives no word; it also sends when the question card is up or the input panel is not drawn (Atlas LB-1173) |
| rule-differs:chat-thread.ask.r.one-typed-message-at-a-time.lb-1149 | rule-differs | chat-thread.ask.r.one-typed-message-at-a-time | a second message during a reply gives no word, and the box is emptied when the question card is up or the input panel is not drawn (Atlas LB-1149) |

Seeds given to find_touched.py: chat-thread.ask.r.one-typed-message-at-a-time.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.open-request.k.input-while-busy | part-1-chat/canvas/open-request.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing the seed rule belongs to | t.01 |
| chat-thread.ask | part-1-chat/chat-thread/ask.md | reads | the action page that holds the seed rule | t.01 |
| chat-thread.ask.r.one-typed-message-at-a-time | part-1-chat/chat-thread/ask.md | changes | the row this slice changes; the book's text stays and the code follows it | t.01, t.04, d.01, d.02 |
| chat-thread.ask.x.one-typed-message-at-a-time | part-1-chat/chat-thread/ask.md | reads | the rule's example: a press during a reply leaves the words and says the line | t.02 |
| chat-thread.build-a-deal-review-pack.k.input-while-busy | part-1-chat/chat-thread/build-a-deal-review-pack.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.build-a-deal-review-pack.k.same-time | part-1-chat/chat-thread/build-a-deal-review-pack.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.build-a-deal-review-pack~chat-turn.s.running | part-1-chat/chat-thread/build-a-deal-review-pack.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.build-a-renewal-calendar.k.input-while-busy | part-1-chat/chat-thread/build-a-renewal-calendar.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.build-a-renewal-calendar.k.same-time | part-1-chat/chat-thread/build-a-renewal-calendar.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.build-a-renewal-calendar~chat-turn.s.running | part-1-chat/chat-thread/build-a-renewal-calendar.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.compare-two-versions.k.same-time | part-1-chat/chat-thread/compare-two-versions.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.compare-two-versions~chat-turn.s.running | part-1-chat/chat-thread/compare-two-versions.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.edit-a-document.k.same-time | part-1-chat/chat-thread/edit-a-document.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.edit-a-document~chat-turn.s.running | part-1-chat/chat-thread/edit-a-document.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.gather-my-actionables.k.input-while-busy | part-1-chat/chat-thread/gather-my-actionables.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.gather-my-actionables~chat-turn.s.running | part-1-chat/chat-thread/gather-my-actionables.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.pull-an-issues-list.k.input-while-busy | part-1-chat/chat-thread/pull-an-issues-list.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.pull-an-issues-list.k.same-time | part-1-chat/chat-thread/pull-an-issues-list.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.pull-an-issues-list~chat-turn.s.running | part-1-chat/chat-thread/pull-an-issues-list.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.redline-against-a-playbook.k.same-time | part-1-chat/chat-thread/redline-against-a-playbook.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.redline-against-a-playbook~chat-turn.s.running | part-1-chat/chat-thread/redline-against-a-playbook.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.summarise-a-contract.k.input-while-busy | part-1-chat/chat-thread/summarise-a-contract.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.summarise-a-contract.k.same-time | part-1-chat/chat-thread/summarise-a-contract.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.summarise-a-contract~chat-turn.s.running | part-1-chat/chat-thread/summarise-a-contract.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-thread.write-a-memo-on-a-document.k.same-time | part-1-chat/chat-thread/write-a-memo-on-a-document.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-thread.write-a-memo-on-a-document~chat-turn.s.running | part-1-chat/chat-thread/write-a-memo-on-a-document.md | not touched | n/a: another chat job's part-way row; this change is in the box, not in the job | n/a: see the rule's own row |
| chat-turn.build-a-calendar.k.same-time | part-1-chat/chat-turn/build-a-calendar.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.build-a-deck.k.same-time | part-1-chat/chat-turn/build-a-deck.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.build-a-table.k.same-time | part-1-chat/chat-turn/build-a-table.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.draft-an-email.k.same-time | part-1-chat/chat-turn/draft-an-email.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.draw-a-reply.k.same-time | part-1-chat/chat-turn/draw-a-reply.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.f.thinking | part-1-chat/chat-turn/00-about.md | reads | the field the seed rule uses | t.01 |
| chat-turn.hand-the-playbook-to-the-agent.k.same-time | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.hand-the-review-state-to-the-agent.k.same-time | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.instruct-the-document-tool.k.same-time | part-1-chat/chat-turn/instruct-the-document-tool.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.press-a-suggestion.k.input-while-busy | part-1-chat/chat-turn/press-a-suggestion.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.press-a-suggestion.k.same-time | part-1-chat/chat-turn/press-a-suggestion.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the state the seed rule holds in | t.01 |
| chat-turn.show-proposals-on-a-document.k.same-time | part-1-chat/chat-turn/show-proposals-on-a-document.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.show-tracked-changes-on-a-document.k.same-time | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.switch-on-the-deck-tool.k.same-time | part-1-chat/chat-turn/switch-on-the-deck-tool.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.switch-on-the-email-tool.k.same-time | part-1-chat/chat-turn/switch-on-the-email-tool.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.switch-on-the-table-tool.k.same-time | part-1-chat/chat-turn/switch-on-the-table-tool.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| chat-turn.write-a-document.k.same-time | part-1-chat/chat-turn/write-a-document.md | not touched | n/a: names the seed rule; this change is in the box's onSend and changes no other row | n/a: see the rule's own row |
| dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why | decisions/dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why.md | reads | the decision this slice writes into the book | t.01, t.02 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: an unrelated table name matched the seed rule; this change touches no backend |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: the inventory's automation index lists it; no book row for this change reaches it |
| fe:data/bindings.ts | n/a | n/a | no | skipped: the inventory's automation index lists it; no book row for this change reaches it |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: the inventory's automation index lists it; no book row for this change reaches it |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: the docked box this slice changes; its onSend returns false while isGenerating with no toast, and sends while the card is up or the panel is not drawn |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the chat screen's own box, which already shows the line and returns false |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: it keeps the typed words when onSend answers false |
| fe:clavia/chat/busySend.ts | n/a | n/a | yes | added by reader: the new helper that says why the box refuses a send |
| fe:clavia/chat/busySend.test.ts | n/a | n/a | yes | added by reader: the new vitest for the helper |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The docked box's onSend returns false while the reply runs and shows nothing. | chat-thread.ask.r.one-typed-message-at-a-time | fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" | no |
| t.02 | The chat screen's own box shows the line on a busy press and returns false. | chat-thread.ask.t.still-answering | fe:clavia/chat/ThreadScreen.tsx "toast('Clavia is still answering — send that once it lands.')" | no |
| t.03 | A false answer from the box's onSend keeps the typed words in the box. | chat-thread.ask.r.one-typed-message-at-a-time | fe:clavia/chat/Composer.tsx "if (sent === false) return" | yes |
| t.04 | The docked box sends while the question card stands in the box's place and before the input panel is drawn. | chat-thread.ask.r.one-typed-message-at-a-time | fe:clavia/chat/CopilotDock.tsx "if (chatOf(dock.current)?.querySelector(PANEL)) setStarted(true)" | no |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no json id paths; the refusal lives in memory only | 0 |
| used-by | grep for the new helper's importers: CopilotDock only; the chat screen's own box keeps its own copy | 0 |
| history | the refusal writes no history row | 0 |
| timer | no timer runs in the refusal | 0 |
| shared-code | the chat screen's own box shows the same line; the helper is used by the dock only | 0 |
| copy | no copy or clone carries the box's state | 0 |

### Found

| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change is what the box does on a press and keeps nothing.

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.ask.r.one-typed-message-at-a-time | the box shall refuse the press and say that Clavia is still answering | the docked box refuses in silence | wrong-fact |
| d.02 | t.04 | chat-thread.ask.r.one-typed-message-at-a-time | the box shall refuse the press and leave the words | the docked box sends while the card is up and before the panel is drawn | wrong-fact |
| d.03 | t.02 | chat-thread.ask.t.still-answering | its rule cell names the suggestion rule and its match cell says no | the line is shown by the box's own rule, in both boxes | wrong-fact |

## 7. Already true?

Answer: part — the chat screen's own box already shows the line and keeps the words (t.02, t.03); the
box docked under a chat does neither (t.01, t.04).

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The refusal is in memory only: no message is sent and nothing is stored. | no | t.01, t.04 |

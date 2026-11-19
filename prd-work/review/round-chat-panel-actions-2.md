# Review round 2: chg.2026-11-19.chat-panel-actions (fixes in commit 51ec4ca8)

Same reviewer as round 1. Read only; no book page edited. Compared 601a9752 with 51ec4ca8.

- action pages checked: 11 of 11 (the ones the fix touched read in full: export, chip, copy, settle-a-change, settle-every-change, draw-a-reply, layout)
- `started_from` sources opened: 0 new (no control changed)
- automations checked for version: 0 of 0
- today rows sampled: 0 of 0
- cases tried: 0 new
- `pm:` quotes opened: 3 of 3 new (the View playbook clause rule's added quotes), each found in prd-work/pm/request-2026-11-18-chat-prd.md
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0
- blocks compared by script: every rule, example and question in prd/ at 601a9752 against 51ec4ca8. None gone, none new beyond the two moved ids. The footnote rule and its example are word for word the same under their new ids. Only 4 blocks changed, each as the fix intended.
- `check.py prd`: 0 blocking

## Round 1 findings re-checked

| id | state | evidence |
|---|---|---|
| r1.01 | fixed | canvas/00-about.md q.canvas-a-redline-tag-writes-to-intake "canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request" |
| r1.02 | fixed | lay-out-the-chat-and-the-panel.md "the chat narrows to 520 pixels, the most it may keep" |
| r1.03 | fixed | copy-or-show-a-clean-copy.md "put on their clipboard the clean draft, or a summary of the issues" |
| r1.04 | fixed | journeys.md step 9 is now the export, and step 10 says "whether it also takes her own sentence waits on q.canvas-accept-all-also-takes-the-persons-own-edits" |
| r1.05 | fixed | the note now has 25 "moved from" rows, the same 25 blocks the script found moved. Each names a real old id (row for the export rule now "moved from canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request"). The new rows are `added`, "new on this action". Section 1 says "15 rules and 10 examples moved whole". `old_ids` on the 11 pages list only real moves. |
| r1.06 | mostly fixed | three quotes added: "With Show changes on, a card per change shows the edit", "View playbook clause", "Use fallback". Still left: the rule's "when the position has one" is in no quote. Not blocking. |
| r1.07 | answered | settle-every-change.md "its `questions` list stays empty: check K51 refuses a decided rule that lists an open one-way door". Accepted. |
| r1.08 | fixed | q.chat-turn-draw-a-reply-with-no-result "whether it still has follow-ups is q.chat-turn-every-reply-offers-follow-ups" |
| r1.10 | fixed | settle-a-change.md "Each press changes the state of one change, which chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept keeps. It writes no history row, like every canvas action (canvas.history.none)." |
| r1.11 | fixed for the chip | the footnote rule and example are now canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves and canvas.export-a-document.x.a-cited-memo-is-exported, and the chip page's outside row is `n/a` with a reason. The six-surfaces half of r1.11 was not moved. Not blocking. |
| r1.13 | mostly fixed | the "stays on the canvas page" words are gone from all 8 pages. Still left: show-tracked-changes-on-a-document.md and show-proposals-on-a-document.md "It leaves only by the editor's Export or Tag", and redline-against-a-playbook.md "Export and Tag to an Intake request", each cite only canvas.export-a-document.r.a-document-leaves-as-word-or-pdf and not the tag rule. Not blocking. |
| r1.14 | open, by plan | not fixed this round, as the caller said |
| r1.09, r1.12, r1.15 to r1.18 | open | not in this round's scope, unchanged |

## New findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r2.01 | prd/part-1-chat/canvas/export-a-document.md | unclear | The moved footnote rule covers more than this action's controls: "When a document, a table, a deck or an email that carries clause chips is exported to Word, PDF or .pptx, or sent as an email". canvas.export-a-document starts only from the document editor's Word and PDF controls. No table, deck or email page names the rule (`grep a-chip-is-kept-as-a-footnote` finds only export-a-document.md and canvas/00-about.md). A ticket for the table's CSV/Excel export, the deck's .pptx or the email's send would not build the footnote. The rule is `unknown`, so nothing is built from it yet. Fix: point at it from chat-turn.build-a-table, chat-turn.build-a-deck and chat-turn.draft-an-email, or say on export-a-document that the other outputs' exports read it. | no |

## Counts

Blocking: 0. Not blocking: 1 new (r2.01), plus round 1 items still open and not blocking: r1.06 (part left), r1.09, r1.11 (six-surfaces part), r1.12, r1.13 (part left), r1.14, r1.15, r1.16, r1.17, r1.18.

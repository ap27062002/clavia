---
id: chg.2026-11-19.chat-panel-actions
kind: change
title: Every control of the panel beside the chat, and every part of a reply in the chat, gets its own action and ticket
status: done
---

# Every control of the panel beside the chat, and every part of a reply in the chat, gets its own action and ticket

## 1. Why
The Chat PRD's panel and reply were written as rules on two thing pages, canvas/00-about.md and
chat-turn/00-about.md. plan-feature makes tickets only from action pages, so almost no frontend work had a
ticket. Each control or part a person sees now has its own action page, homed on feat.chat-canvas (the panel)
or feat.chat-ask (the reply).

- 11 new actions: 9 on canvas (clause chip, output card, layout, one change, every change, copy or show,
  export, tag, the two toggles) and 2 on chat-turn (draw a reply, press a follow-up).
- 15 rules and 10 examples moved whole, under their old id first, then `rename_ids.py` gave them the new id on every page.
  Two moved rules were narrowed, because each held two tickets: the More menu rule (settle versus copy) and
  the export rule (Word and PDF versus tag). Their other halves are new rules from the same PRD line.
- New rules come only from the PRD's words. What the PRD does not say stays `unknown` with a question:
  three new two-way questions (Use fallback, a reply that fails, a reply with no result). Every other
  question is reused.
- The layout's 38% is decided from the PRD's Layout line, which the user confirmed on 2026-11-19 through the
  lead. The playbook canvas keeps its own question, q.canvas-playbook-beside-its-chat-width.
- The proposals bar was already on chat-turn.show-proposals-on-a-document; it now names its controls.
- Shared always-true rules stay on the canvas page and are pointed at: what the panel shows is what leaves,
  nothing changes without a press, and a derived thing says when it was built.
- **Review round 1** (prd-work/review/round-chat-panel-actions-1.md, 5 blocking): the tag question named the export rule; the layout example broke the 520-pixel ceiling; the copy rule said more than R-1.7; the journey pressed Accept all before the export and so picked an answer to a one-way door; this note listed new rows as moved. All five are fixed. The chip's export footnote rule moved on to canvas.export-a-document, so the chip action fits one junior.
- **Not done here, a finding:** the seven template rules on canvas/00-about.md (R-3.1 to R-3.6 and the
  redline-to-template rule) belong to two jobs that have no action page, template from precedents and draft from
  a template (prd-work/findings/part-1-chat.md).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-the-clause-a-chip-cites | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | a new action, `ours: no-code-yet` |
| canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | new on this action |
| canvas.open-the-clause-a-chip-cites.x.a-chip-in-a-reply-opens-its-clause | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | new on this action |
| canvas.open-the-clause-a-chip-cites.x.the-playbook-clause-behind-a-change-is-read | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | new on this action |
| canvas.open-the-clause-a-chip-cites.k.same-time | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.copy | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.outside | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.who-may | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.time | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.empty-input | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.deleted-link | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.server-check | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-the-clause-a-chip-cites.k.input-while-busy | added | part-1-chat/canvas/open-the-clause-a-chip-cites.md | case row of the new action |
| canvas.open-an-output-from-its-card | added | part-1-chat/canvas/open-an-output-from-its-card.md | a new action, `ours: no-code-yet` |
| canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output | added | part-1-chat/canvas/open-an-output-from-its-card.md | new on this action |
| canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own | added | part-1-chat/canvas/open-an-output-from-its-card.md | new on this action |
| canvas.open-an-output-from-its-card.k.same-time | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.copy | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.outside | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.who-may | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.time | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.empty-input | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.deleted-link | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.server-check | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.open-an-output-from-its-card.k.input-while-busy | added | part-1-chat/canvas/open-an-output-from-its-card.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | a new action, `ours: no-code-yet` |
| canvas.lay-out-the-chat-and-the-panel.k.same-time | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.copy | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.outside | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.who-may | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.time | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.empty-input | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.deleted-link | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.server-check | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.lay-out-the-chat-and-the-panel.k.input-while-busy | added | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | case row of the new action |
| canvas.settle-a-change | added | part-1-chat/canvas/settle-a-change.md | a new action, `ours: no-code-yet` |
| canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in | added | part-1-chat/canvas/settle-a-change.md | new on this action |
| canvas.settle-a-change.x.one-change-is-accepted-and-undone | added | part-1-chat/canvas/settle-a-change.md | new on this action |
| canvas.settle-a-change.x.a-change-takes-its-fallback | added | part-1-chat/canvas/settle-a-change.md | new on this action |
| canvas.settle-a-change.k.same-time | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.copy | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.outside | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.who-may | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.time | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.empty-input | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.deleted-link | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.server-check | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.changed-while-open | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-a-change.k.input-while-busy | added | part-1-chat/canvas/settle-a-change.md | case row of the new action |
| canvas.settle-every-change | added | part-1-chat/canvas/settle-every-change.md | a new action, `ours: no-code-yet` |
| canvas.settle-every-change.x.nine-changes-are-accepted-in-one-press | added | part-1-chat/canvas/settle-every-change.md | new on this action |
| canvas.settle-every-change.k.same-time | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.copy | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.outside | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.who-may | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.time | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.empty-input | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.deleted-link | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.server-check | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.settle-every-change.k.changed-while-open | added | part-1-chat/canvas/settle-every-change.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | a new action, `ours: no-code-yet` |
| canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | new on this action |
| canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | new on this action |
| canvas.copy-or-show-a-clean-copy.x.the-clean-draft-is-copied | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | new on this action |
| canvas.copy-or-show-a-clean-copy.x.the-clean-copy-is-shown | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | new on this action |
| canvas.copy-or-show-a-clean-copy.k.same-time | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.copy | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.outside | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.who-may | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.time | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.empty-input | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.deleted-link | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.copy-or-show-a-clean-copy.k.server-check | added | part-1-chat/canvas/copy-or-show-a-clean-copy.md | case row of the new action |
| canvas.export-a-document | added | part-1-chat/canvas/export-a-document.md | a new action, `ours: no-code-yet` |
| canvas.export-a-document.x.a-clean-word-file-and-a-pdf | added | part-1-chat/canvas/export-a-document.md | new on this action |
| canvas.export-a-document.k.same-time | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.copy | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.outside | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.who-may | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.time | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.empty-input | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.deleted-link | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.server-check | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.outside-value | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.outside-must-not-hold | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.export-a-document.k.input-while-busy | added | part-1-chat/canvas/export-a-document.md | case row of the new action |
| canvas.tag-a-document-to-a-request | added | part-1-chat/canvas/tag-a-document-to-a-request.md | a new action, `ours: no-code-yet` |
| canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request | added | part-1-chat/canvas/tag-a-document-to-a-request.md | new on this action |
| canvas.tag-a-document-to-a-request.x.a-redline-is-tagged-to-a-request | added | part-1-chat/canvas/tag-a-document-to-a-request.md | new on this action |
| canvas.tag-a-document-to-a-request.k.same-time | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.copy | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.outside | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.who-may | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.time | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.empty-input | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.deleted-link | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.server-check | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.outside-value | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.outside-must-not-hold | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.input-while-busy | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.tag-a-document-to-a-request.k.read-cap | added | part-1-chat/canvas/tag-a-document-to-a-request.md | case row of the new action |
| canvas.switch-show-or-track-changes | added | part-1-chat/canvas/switch-show-or-track-changes.md | a new action, `ours: no-code-yet` |
| canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards | added | part-1-chat/canvas/switch-show-or-track-changes.md | new on this action |
| canvas.switch-show-or-track-changes.x.show-changes-hides-and-shows-the-cards | added | part-1-chat/canvas/switch-show-or-track-changes.md | new on this action |
| canvas.switch-show-or-track-changes.x.her-own-edits-show-in-a-second-colour | added | part-1-chat/canvas/switch-show-or-track-changes.md | new on this action |
| canvas.switch-show-or-track-changes.k.same-time | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.copy | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.outside | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.who-may | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.time | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.empty-input | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.deleted-link | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.server-check | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| canvas.switch-show-or-track-changes.k.input-while-busy | added | part-1-chat/canvas/switch-show-or-track-changes.md | case row of the new action |
| chat-turn.draw-a-reply | added | part-1-chat/chat-turn/draw-a-reply.md | a new action, `ours: no-code-yet` |
| chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run | added | part-1-chat/chat-turn/draw-a-reply.md | new on this action |
| chat-turn.draw-a-reply.r.a-reply-that-fails-says-so | added | part-1-chat/chat-turn/draw-a-reply.md | new on this action |
| chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs | added | part-1-chat/chat-turn/draw-a-reply.md | new on this action |
| chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails | added | part-1-chat/chat-turn/draw-a-reply.md | new on this action |
| chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show | added | part-1-chat/chat-turn/draw-a-reply.md | new on this action |
| chat-turn.draw-a-reply.k.same-time | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.copy | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.outside | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.who-may | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.time | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.empty-input | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.deleted-link | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.draw-a-reply.k.server-check | added | part-1-chat/chat-turn/draw-a-reply.md | case row of the new action |
| chat-turn.press-a-suggestion | added | part-1-chat/chat-turn/press-a-suggestion.md | a new action, `ours: no-code-yet` |
| chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message | added | part-1-chat/chat-turn/press-a-suggestion.md | new on this action |
| chat-turn.press-a-suggestion.x.a-follow-up-is-sent | added | part-1-chat/chat-turn/press-a-suggestion.md | new on this action |
| chat-turn.press-a-suggestion.k.same-time | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.copy | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.outside | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.who-may | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.time | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.empty-input | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.deleted-link | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.server-check | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| chat-turn.press-a-suggestion.k.input-while-busy | added | part-1-chat/chat-turn/press-a-suggestion.md | case row of the new action |
| q.canvas-what-use-fallback-does | added | the page of the rule it blocks | a new two-way question; the PRD does not say it |
| q.chat-turn-draw-a-reply-when-it-fails | added | the page of the rule it blocks | a new two-way question; the PRD does not say it |
| q.chat-turn-draw-a-reply-with-no-result | added | the page of the rule it blocks | a new two-way question; the PRD does not say it |
| canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | moved from canvas.r.every-claim-names-the-clause-it-rests-on |
| canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | moved from canvas.r.a-chip-the-reader-may-not-open-shows-no-access |
| canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | moved from canvas.x.a-shared-chat-cites-a-contract-the-reader-may-not-open |
| canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made | changed | part-1-chat/canvas/open-an-output-from-its-card.md | moved from canvas.r.a-card-never-names-a-thing-that-was-not-made |
| canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces | changed | part-1-chat/canvas/open-an-output-from-its-card.md | moved from canvas.r.the-panel-is-one-of-six-surfaces |
| canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline | changed | part-1-chat/canvas/open-an-output-from-its-card.md | moved from chat-turn.r.a-memo-or-an-issues-list-carries-its-redline |
| canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made | changed | part-1-chat/canvas/open-an-output-from-its-card.md | moved from canvas.x.no-card-for-a-doc-that-was-never-made |
| canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change | changed | part-1-chat/canvas/open-an-output-from-its-card.md | moved from chat-turn.x.an-issue-is-traced-back-to-its-change |
| canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | moved from canvas.r.the-chat-narrows-and-the-panel-takes-the-rest |
| canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | moved from canvas.r.below-960-pixels-the-panel-takes-the-screen |
| canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | moved from canvas.x.a-redline-opens-in-the-document-editor |
| canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | moved from canvas.x.a-narrow-window-takes-the-whole-screen |
| canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card | changed | part-1-chat/canvas/settle-a-change.md | moved from canvas.r.every-redline-change-is-tracked-and-has-a-card |
| canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole | changed | part-1-chat/canvas/settle-every-change.md | moved from canvas.r.the-review-can-be-taken-whole-or-undone-whole |
| canvas.export-a-document.r.a-document-leaves-as-word-or-pdf | changed | part-1-chat/canvas/export-a-document.md | moved from canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request |
| canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves | changed | part-1-chat/canvas/export-a-document.md | moved from canvas.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves |
| canvas.export-a-document.x.a-redline-leaves-the-app | changed | part-1-chat/canvas/export-a-document.md | moved from canvas.x.a-redline-leaves-the-app |
| canvas.export-a-document.x.a-cited-memo-is-exported | changed | part-1-chat/canvas/export-a-document.md | moved from canvas.x.a-cited-memo-is-exported |
| canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author | changed | part-1-chat/canvas/switch-show-or-track-changes.md | moved from canvas.r.the-persons-own-edits-are-a-second-author |
| canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes | changed | part-1-chat/canvas/switch-show-or-track-changes.md | moved from canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes |
| canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review | changed | part-1-chat/canvas/switch-show-or-track-changes.md | moved from canvas.x.a-summary-does-not-claim-a-review |
| chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts | changed | part-1-chat/chat-turn/draw-a-reply.md | moved from chat-turn.r.every-reply-has-the-same-five-parts |
| chat-turn.draw-a-reply.x.a-redline-reply-end-to-end | changed | part-1-chat/chat-turn/draw-a-reply.md | moved from chat-turn.x.a-redline-reply-end-to-end |
| chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about | changed | part-1-chat/chat-turn/press-a-suggestion.md | moved from chat-turn.r.a-suggestion-carries-the-thing-it-is-about |
| chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened | changed | part-1-chat/chat-turn/press-a-suggestion.md | moved from chat-turn.x.a-memo-suggestion-after-the-redline-was-opened |
| feat.chat-canvas.scope.clause-chip, .output-card, .layout, .settle-a-change, .settle-every-change, .copy-or-show-a-clean-copy, .export, .tag, .show-or-track-changes | added | part-1-chat/feature-chat-canvas.md | the nine scope rows the canvas actions name, with nine step rows |
| feat.chat-ask.scope.reply-parts, feat.chat-ask.scope.follow-ups | added | part-1-chat/feature-chat-ask.md | the two scope rows the chat-view actions name, with a step row and a work row |
| screen.output-panel, screen.document-editor | added | screens/part-1-chat.md | two target screens, with their screen case rows |
| screen.bot-turn.clause-chip, screen.bot-turn.output-card, screen.bot-turn.follow-up | added | screens/part-1-chat.md | three target controls in a reply |
| screen.output-panel.expand, screen.output-panel.close, and 25 screen.document-editor.* controls | added | screens/part-1-chat.md | the panel's controls, from the PRD's words; four open a menu or a list and call nothing |
| chat-turn.show-proposals-on-a-document | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | started_from now names its four controls (Apply, Skip, Apply all, Skip all), and who_may adds the lawyer and the legal admin |
| chat-turn.show-an-output-beside-the-chat | changed | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | four new examples, one check per viewer: document, table, deck, email |
| canvas.export-a-document.r.a-document-leaves-as-word-or-pdf | changed | part-1-chat/canvas/export-a-document.md | narrowed to Word and PDF, status conflict to decided; the tag half is the new tag rule, which keeps the conflict and its one-way question |
| canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole | changed | part-1-chat/canvas/settle-every-change.md | narrowed to Accept all, Reject all and Reset review; the copy half is the two new rules of canvas.copy-or-show-a-clean-copy |
| canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake | changed | part-1-chat/canvas/00-about.md | now names the tag rule |
| journey.ana-works-the-redline-in-the-panel | added | journeys.md | not a book row: a new 12-step story that runs every new action |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-panel-actions
why: the panel's controls and the reply's parts were rules on two thing pages, which give no ticket, so each gets its own action
decisions: []
added: [canvas.open-the-clause-a-chip-cites, canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback, canvas.open-the-clause-a-chip-cites.x.a-chip-in-a-reply-opens-its-clause, canvas.open-the-clause-a-chip-cites.x.the-playbook-clause-behind-a-change-is-read, canvas.open-the-clause-a-chip-cites.k.same-time, canvas.open-the-clause-a-chip-cites.k.copy, canvas.open-the-clause-a-chip-cites.k.outside, canvas.open-the-clause-a-chip-cites.k.who-may, canvas.open-the-clause-a-chip-cites.k.time, canvas.open-the-clause-a-chip-cites.k.empty-input, canvas.open-the-clause-a-chip-cites.k.deleted-link, canvas.open-the-clause-a-chip-cites.k.server-check, canvas.open-the-clause-a-chip-cites.k.input-while-busy, canvas.open-an-output-from-its-card, canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output, canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own, canvas.open-an-output-from-its-card.k.same-time, canvas.open-an-output-from-its-card.k.copy, canvas.open-an-output-from-its-card.k.outside, canvas.open-an-output-from-its-card.k.who-may, canvas.open-an-output-from-its-card.k.time, canvas.open-an-output-from-its-card.k.empty-input, canvas.open-an-output-from-its-card.k.deleted-link, canvas.open-an-output-from-its-card.k.server-check, canvas.open-an-output-from-its-card.k.input-while-busy, canvas.lay-out-the-chat-and-the-panel, canvas.lay-out-the-chat-and-the-panel.k.same-time, canvas.lay-out-the-chat-and-the-panel.k.copy, canvas.lay-out-the-chat-and-the-panel.k.outside, canvas.lay-out-the-chat-and-the-panel.k.who-may, canvas.lay-out-the-chat-and-the-panel.k.time, canvas.lay-out-the-chat-and-the-panel.k.empty-input, canvas.lay-out-the-chat-and-the-panel.k.deleted-link, canvas.lay-out-the-chat-and-the-panel.k.server-check, canvas.lay-out-the-chat-and-the-panel.k.input-while-busy, canvas.settle-a-change, canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in, canvas.settle-a-change.x.one-change-is-accepted-and-undone, canvas.settle-a-change.x.a-change-takes-its-fallback, canvas.settle-a-change.k.same-time, canvas.settle-a-change.k.copy, canvas.settle-a-change.k.outside, canvas.settle-a-change.k.who-may, canvas.settle-a-change.k.time, canvas.settle-a-change.k.empty-input, canvas.settle-a-change.k.deleted-link, canvas.settle-a-change.k.server-check, canvas.settle-a-change.k.changed-while-open, canvas.settle-a-change.k.input-while-busy, canvas.settle-every-change, canvas.settle-every-change.x.nine-changes-are-accepted-in-one-press, canvas.settle-every-change.k.same-time, canvas.settle-every-change.k.copy, canvas.settle-every-change.k.outside, canvas.settle-every-change.k.who-may, canvas.settle-every-change.k.time, canvas.settle-every-change.k.empty-input, canvas.settle-every-change.k.deleted-link, canvas.settle-every-change.k.server-check, canvas.settle-every-change.k.changed-while-open, canvas.copy-or-show-a-clean-copy, canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary, canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown, canvas.copy-or-show-a-clean-copy.x.the-clean-draft-is-copied, canvas.copy-or-show-a-clean-copy.x.the-clean-copy-is-shown, canvas.copy-or-show-a-clean-copy.k.same-time, canvas.copy-or-show-a-clean-copy.k.copy, canvas.copy-or-show-a-clean-copy.k.outside, canvas.copy-or-show-a-clean-copy.k.who-may, canvas.copy-or-show-a-clean-copy.k.time, canvas.copy-or-show-a-clean-copy.k.empty-input, canvas.copy-or-show-a-clean-copy.k.deleted-link, canvas.copy-or-show-a-clean-copy.k.server-check, canvas.export-a-document, canvas.export-a-document.x.a-clean-word-file-and-a-pdf, canvas.export-a-document.k.same-time, canvas.export-a-document.k.copy, canvas.export-a-document.k.outside, canvas.export-a-document.k.who-may, canvas.export-a-document.k.time, canvas.export-a-document.k.empty-input, canvas.export-a-document.k.deleted-link, canvas.export-a-document.k.server-check, canvas.export-a-document.k.outside-value, canvas.export-a-document.k.outside-must-not-hold, canvas.export-a-document.k.input-while-busy, canvas.tag-a-document-to-a-request, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request, canvas.tag-a-document-to-a-request.x.a-redline-is-tagged-to-a-request, canvas.tag-a-document-to-a-request.k.same-time, canvas.tag-a-document-to-a-request.k.copy, canvas.tag-a-document-to-a-request.k.outside, canvas.tag-a-document-to-a-request.k.who-may, canvas.tag-a-document-to-a-request.k.time, canvas.tag-a-document-to-a-request.k.empty-input, canvas.tag-a-document-to-a-request.k.deleted-link, canvas.tag-a-document-to-a-request.k.server-check, canvas.tag-a-document-to-a-request.k.outside-value, canvas.tag-a-document-to-a-request.k.outside-must-not-hold, canvas.tag-a-document-to-a-request.k.input-while-busy, canvas.tag-a-document-to-a-request.k.read-cap, canvas.switch-show-or-track-changes, canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards, canvas.switch-show-or-track-changes.x.show-changes-hides-and-shows-the-cards, canvas.switch-show-or-track-changes.x.her-own-edits-show-in-a-second-colour, canvas.switch-show-or-track-changes.k.same-time, canvas.switch-show-or-track-changes.k.copy, canvas.switch-show-or-track-changes.k.outside, canvas.switch-show-or-track-changes.k.who-may, canvas.switch-show-or-track-changes.k.time, canvas.switch-show-or-track-changes.k.empty-input, canvas.switch-show-or-track-changes.k.deleted-link, canvas.switch-show-or-track-changes.k.server-check, canvas.switch-show-or-track-changes.k.input-while-busy, chat-turn.draw-a-reply, chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run, chat-turn.draw-a-reply.r.a-reply-that-fails-says-so, chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs, chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails, chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show, chat-turn.draw-a-reply.k.same-time, chat-turn.draw-a-reply.k.copy, chat-turn.draw-a-reply.k.outside, chat-turn.draw-a-reply.k.who-may, chat-turn.draw-a-reply.k.time, chat-turn.draw-a-reply.k.empty-input, chat-turn.draw-a-reply.k.deleted-link, chat-turn.draw-a-reply.k.server-check, chat-turn.press-a-suggestion, chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message, chat-turn.press-a-suggestion.x.a-follow-up-is-sent, chat-turn.press-a-suggestion.k.same-time, chat-turn.press-a-suggestion.k.copy, chat-turn.press-a-suggestion.k.outside, chat-turn.press-a-suggestion.k.who-may, chat-turn.press-a-suggestion.k.time, chat-turn.press-a-suggestion.k.empty-input, chat-turn.press-a-suggestion.k.deleted-link, chat-turn.press-a-suggestion.k.server-check, chat-turn.press-a-suggestion.k.input-while-busy, q.canvas-what-use-fallback-does, q.chat-turn-draw-a-reply-when-it-fails, q.chat-turn-draw-a-reply-with-no-result, feat.chat-canvas.scope.clause-chip, feat.chat-canvas.scope.output-card, feat.chat-canvas.scope.layout, feat.chat-canvas.scope.settle-a-change, feat.chat-canvas.scope.settle-every-change, feat.chat-canvas.scope.copy-or-show-a-clean-copy, feat.chat-canvas.scope.export, feat.chat-canvas.scope.tag, feat.chat-canvas.scope.show-or-track-changes, feat.chat-ask.scope.reply-parts, feat.chat-ask.scope.follow-ups, screen.output-panel, screen.document-editor, screen.bot-turn.clause-chip, screen.bot-turn.output-card, screen.bot-turn.follow-up, screen.document-editor.change-accept, screen.document-editor.change-reject, screen.document-editor.change-undo, screen.document-editor.change-use-fallback, screen.document-editor.export-pdf, screen.document-editor.export-word-clean, screen.document-editor.export-word-tracked, screen.document-editor.more-accept-all, screen.document-editor.more-copy-clean-draft, screen.document-editor.more-copy-issues-summary, screen.document-editor.more-reject-all, screen.document-editor.more-reset-review, screen.document-editor.more-show-clean-copy, screen.document-editor.proposals-apply, screen.document-editor.proposals-apply-all, screen.document-editor.proposals-skip, screen.document-editor.proposals-skip-all, screen.document-editor.show-changes, screen.document-editor.tag-pick, screen.document-editor.track-changes, screen.document-editor.view-playbook-clause, screen.output-panel.close, screen.output-panel.expand, screen.document-editor.context, screen.document-editor.more, screen.document-editor.export, screen.document-editor.tag, screen.output-panel.k.figures, screen.output-panel.k.before-first-answer, screen.output-panel.k.loads-in-pieces, screen.document-editor.k.figures, screen.document-editor.k.before-first-answer, screen.document-editor.k.loads-in-pieces, screen.output-panel.k.speed, screen.output-panel.k.how-records-open, screen.output-panel.k.where-items-show, screen.output-panel.k.keyboard, screen.output-panel.k.dialogs, screen.document-editor.k.speed, screen.document-editor.k.how-records-open, screen.document-editor.k.where-items-show, screen.document-editor.k.keyboard, screen.document-editor.k.dialogs]
changed: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access, canvas.open-the-clause-a-chip-cites.x.a-shared-chat-cites-a-contract-the-reader-may-not-open, canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made, canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made, canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change, canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest, canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen, canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor, canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen, canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card, canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole, canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves, canvas.export-a-document.x.a-redline-leaves-the-app, canvas.export-a-document.x.a-cited-memo-is-exported, canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author, canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes, canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review, chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, chat-turn.draw-a-reply.x.a-redline-reply-end-to-end, chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about, chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened, chat-turn.show-proposals-on-a-document, chat-turn.show-an-output-beside-the-chat, canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake, q.canvas-a-redline-tag-writes-to-intake]
removed: []
```

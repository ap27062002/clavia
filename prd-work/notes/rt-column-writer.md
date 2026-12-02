# rt-column-writer (Review tables run, wave 2)

I wrote 19 action pages from the request only. There is no `proto:` and no code quote, and every page is
`ours: no-code-yet`. Every id that plan §16.1 gives these pages is defined (a script checked it: 0 missing).
The kinds pages kinds-legal-review-answer-type.md and kinds-legal-review-option-colour.md are wave 3, so
they are not written yet.

## Pages written
part-10-review-tables/legal-review-column/: add, preview, run-preview, discard-preview, preview-again,
generate-drafts, add-several, add-from-templates, edit, rename, move, remove, add-first-columns,
add-from-chat, offer-from-a-question, change-from-chat.
part-10-review-tables/legal-review-instruction/: save, change, remove.
I also changed legal-review-column/00-about.md: I dropped the reach row legal-review-column.reach.readings
(see below).

## Rules by status
94 rules are decided, under dec.2026-10-27.pm-is-the-reference, each quoting the request. 3 are unknown:
- legal-review-column.rename.r.a-taken-or-empty-name
- legal-review-instruction.change.r.an-instruction-it-cannot-find
- legal-review-instruction.save.r.a-rule-it-cannot-follow

No rule is today, and none is a conflict. The decisions log's D4 (a re-run skips verified answers) is
older than S7, and S7 wins: see legal-review-column.edit.r.reread-the-verified-answers-too.

## Reading states (the coordinator's instruction, done)
legal-review-reading has no part-way states, so I wrote no part-way rows on any column page. Each page's
section 5 is "None" and points to its ripple row on legal-review-reading.l.columns, and I dropped the reach
row from 00-about. The answer on each page:
- keep (legal-review-reading.start.r.one-reading-at-a-time-per-table) on add, preview, add-several,
  add-from-templates, add-first-columns, add-from-chat, offer-from-a-question and run-preview.
- unknown, with q.legal-review-column-changed-while-read, on edit, preview-again, rename and move.
- unknown, with q.legal-review-reading-a-column-or-row-goes-while-read, on remove and discard-preview.

## Ids added beyond the plan
Rules:
- legal-review-column.add.r.a-mention-loop-is-refused
- legal-review-column.edit.r.a-mention-loop-is-refused-on-save
- legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns
- legal-review-column.add-from-templates.r.who-adds-a-template
- legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first
- legal-review-column.add-from-chat.r.only-who-may-change-columns
- legal-review-column.add-from-chat.r.already-there-goes-to-the-column
- legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat
- legal-review-column.move.r.move-left-and-right-from-the-menu
- legal-review-column.remove.r.undo-puts-the-column-back
- legal-review-column.rename.r.a-taken-or-empty-name
- legal-review-instruction.save.r.a-rule-it-cannot-follow
- legal-review-instruction.change.r.an-instruction-it-cannot-find
- legal-review-instruction.remove.r.an-instruction-it-cannot-find

Text rows:
- legal-review-column.preview.t.reading-the-first-5, .t.not-run-yet and .t.in-preview-box
- legal-review-column.preview-again.t.updating
- legal-review-column.run-preview.t.read-the-other-n and .t.filled-in
- legal-review-column.edit.t.reread-tick, .t.uses-this-column and .t.add-an-option
- legal-review-column.add-several.t.name-in-the-list and .t.discard-ask
- legal-review-column.add-from-templates.t.already-added
- legal-review-column.add-first-columns.t.you-can-also-add and .t.the-card
- legal-review-column.add-from-chat.t.not-allowed
- legal-review-column.change-from-chat.t.which-column-to-rename, .t.remove-card and .t.change-card
- legal-review-column.remove.t.remove-ask and .t.mention-note
- legal-review-column.generate-drafts.t.box-hint
- legal-review-instruction.save.t.not-allowed

Case kinds that CASES.md does not list: `locked`, `bad-input`, `removed-option` (on edit) and
`fewer-than-5-rows` (on preview).

## Questions opened (all two-way and edge)
I wrote q.legal-review-table-two-people-change-columns on move.md, as plan §7.2 homes it there.

Questions on the column pages:
- q.legal-review-column-a-lost-or-half-saved-change (engineering; one question for part-done, call-fails
  and lost-answer on every column page)
- q.legal-review-column-how-names-are-compared
- q.legal-review-column-do-preview-columns-count
- q.legal-review-column-first-colours-and-after-violet
- q.legal-review-column-a-preview-of-a-small-table
- q.legal-review-column-a-discard-asks-first
- q.legal-review-column-discard-while-the-5-are-read
- q.legal-review-column-the-same-5-after-a-sort
- q.legal-review-column-more-than-6-drafts
- q.legal-review-column-generate-fails
- q.legal-review-column-several-past-100
- q.legal-review-column-a-draft-named-as-a-table-column
- q.legal-review-column-a-templates-instructions-in-the-table
- q.legal-review-column-one-template-added-twice-at-once (engineering)
- q.legal-review-column-how-many-templates-the-picker-lists
- q.legal-review-column-a-type-change-and-views
- q.legal-review-column-changed-while-read
- q.legal-review-column-rename-to-nothing
- q.legal-review-column-undo-and-the-mentions
- q.legal-review-column-what-mostly-means
- q.legal-review-column-which-suggestion-is-recommended
- q.legal-review-column-skip-after-a-pick (the request's "No columns yet" after a pick reads wrong)
- q.legal-review-column-an-offer-card-taken-twice
- q.legal-review-column-a-confirm-card-gone-stale

Questions on the instruction pages:
- q.legal-review-instruction-a-rule-it-cannot-follow
- q.legal-review-instruction-a-rule-that-affects-no-column
- q.legal-review-instruction-change-one-it-cannot-find

## Starts that differ from plan §4.1 (K12)
1. offer-from-a-question starts from screen.question-card.next, not .option. add-first-columns also has
   .option, and K12 refuses two create actions with the same start. Add column is also the card's main
   footer button.
2. rename starts from screen.review-column-card.name, the name box whose change Save saves. K12 needs a
   start of its own, and Save is edit's.
3. "Use my NDA renewal template" said in a table's chat has no start on add-from-templates. Adding
   screen.composer.send would clash with add-from-chat under K12. The integrator should decide (a
   started_by from a chat page, perhaps).

## Requests to other owners
**rt-screens-writer (wave 3).** Define every screen.review-* control these pages name, with these action
cells:
- screen.review-column-card.name → legal-review-column.rename
- screen.question-card.next → also legal-review-column.offer-from-a-question
- screen.review-column-menu.remove on a preview column → legal-review-column.discard-preview
- screen.review-column-card.close on a preview → legal-review-column.discard-preview

The text rows also name these controls: screen.review-table.cell, screen.review-table.add-column,
screen.review-table.add-columns, screen.review-template-picker.tick,
screen.review-add-columns-dialog.generate-box, .add-to-list, .discard-keep-editing and .discard-discard,
screen.review-column-card.reread-verified-tick, .prompt and .option-add, and
screen.review-column-menu.edit-column.

**rt-chat-writer.**
- K42: kinds-review-column-topic.md line 15 retyped
  legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used. I reworded mine. Please
  write `see <id>` instead of copying it.
- K42: conventions/review-table-chat.md line 107 was near my add-from-chat prose. I reworded mine.
- K109 warns on every column action: legal-review-chat.answer-from-the-table.r.the-tables-answers-first has
  `who-may` in its cases and names legal-review-column.f.name and .f.prompt in its uses. Drop `who-may`
  there, or name the gate condition instead.
- These pages cite ids you own; please keep them:
  - conv.review-table-chat.r.beside-table-clavia-acts-asker-role
  - .r.someone-asks-something-role-doesnt-allow
  - .r.archived-owner-legal-admins-clavia-still
  - .r.one-message-is-answered-at-a-time
  - .r.deleted-chat-stays-table-replaced-review
  - .r.never-person-own-words-back-suggestion
  - .r.clavia-never-hangs-limit-100-columns
  - .x.archived-restore-it-to-change-it
  - legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message
  - legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column
  - legal-review-chat.list-instructions

**rt-reading-writer.**
- legal-review-reading.start's started_by should list legal-review-column.add, .preview, .run-preview,
  .preview-again, .add-several, .add-from-templates, .edit, .add-first-columns, .add-from-chat and
  .offer-from-a-question (J4 lists them).
- These pages cite legal-review-reading.start.r.one-reading-at-a-time-per-table,
  .start.r.the-reading-row-with-stop, .start.r.a-filling-column-shows-its-progress,
  legal-review-reading.rerun-after-an-instruction, .rerun-from-chat.r.re-read-verified-ones-too-said and
  conv.review-reading.r.every-reading-follows-the-tables-instructions.

**rt-answer-writer.** These pages cite legal-review-answer.reread,
.reread.r.a-changed-verified-or-edited-answer-waits, .reread.r.a-flag-survives-a-rerun,
.reread.r.a-new-reading-only-comes-from-a-rerun, .mark-a-mentioning-answer, .verify and
q.legal-review-answer-a-renamed-option.

**rt-front-pages.** The feature rows these pages name:
- feat.review-table-columns.scope.add-column, .preview, .generate, .add-columns-dialog, .edit-column,
  .reorder and .remove
- feat.review-table-templates.scope.pick-in-the-table
- feat.review-table-start.scope.first-columns
- feat.review-table-chat-changes.scope.column-changes and .instructions
- feat.review-table-chat-answers.scope.offer-card

**Journey writer (wave 4).** J3, J4 and J9 block until a journey runs these actions. The pairs J4 asks for
are listed in check.py's output.

**rt-thing-writer-b's request, done.** The remove ripple rows are `~legal-review-answer.l.column` cascade,
naming .remove.r.asks-first-and-says-what-goes, and `~legal-review-reading.l.columns` unknown. Change by
number names legal-review-instruction.f.number.

**rt-thing-writer-a's request, done.** These ids are defined: .add.t.column-limit,
.remove.r.a-mention-becomes-plain-text and .add-from-templates.r.a-template-already-used-shows-added.
The remove and discard ripple rows are written, with K53 words matching each link cell. Rename has its
ripple row on l.mentions, and edit and preview-again have theirs on the view's sort and filter links.

## Check state
`check.py prd --changed` on the 21 pages blocks only on ids that later waves define: K03, K44, K13 and
K78 (screens, features, decisions and the two kinds pages) and J3, J4 and J9 (journeys). K109 warns from
the chat writer's rule. Nothing else blocks on these pages.

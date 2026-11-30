# rt-fixer-1: fix round 1 of the Review tables book run (2026-11-30)

What was fixed, finding by finding: `prd-work/review/fix-round-review-tables-1.md`.
Check: `prd-work/check/round-review-tables-5.txt`, full `check.py prd`, exit 0, 0 blocking. Nothing committed.

## Pages changed
part-10: legal-review-table/{start-from-sent-documents,start-from-a-search,start-from-a-template,share,archive}.md,
legal-review-row/{add,add-from-a-folder-service,add-from-chat,assign,unassign,assign-from-chat}.md,
legal-review-answer/{00-about,reread,accept-rerun}.md, legal-review-column/{add,add-from-templates}.md,
legal-review-reading/update-changed-files.md, legal-review-watched-folder/{00-about,notice-changes}.md,
legal-review-chat/sum-up-after-reading.md, legal-review-view/{resize-column,show-column}.md,
kinds-review-home-message.md, kinds-review-table-message.md, kinds-legal-review-option-colour.md,
feature-review-table-screen.md, feature-review-table-documents.md.
Others: conventions/review-table-chat.md, conventions/review-reading.md, screens/part-10-review-tables.md,
screens/part-1-chat.md (rename only), part-1-chat/canvas/00-about.md, part-1-chat/chat-thread/ask.md,
part-4-requests/legal-request/send-daily-digest.md, journeys.md (two rows), the change note.
rename_ids.py (r1.15) also rewrote the canvas id in part-1 pages, decisions/dec.2026-11-26.part-b-lives-in-two-parts.md,
changes/open/chg.2026-11-20.chat-rules-no-proof-can-test.md, changes/open/chg.2026-11-26.templates-feature.md and
two prd-work/gaps JSON files (id only; I undid its reindenting of the JSON).

## Requests to other owners
- Planner (`prd-work/plan-review-tables.md`): rows cov.736 (line ~1906) and the page row (line ~2988) still
  name `legal-review-table.start-from-a-template.r.a-template-named-in-the-words-is-used`; it is now
  `legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added` (moved to add-from-templates).
- Coordinator: the two other open change notes now carry the new canvas id
  (`canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card`), written by rename_ids.py.

## Doubts
- r1.14: `screen.composer.send` cannot start add-from-templates (K12: two create actions of legal-review-column
  may not share a start), so its chat start is `kind.review-table-message.column-change`.
- r1.06: a Review person's progress line now counts only their rows. The request settles it in my reading
  (the line "always agrees" with the queue, which is own rows, and the chat uses "the same counts", which count
  only their rows), so it is decided, not asked. A reviewer may want it put to the person.

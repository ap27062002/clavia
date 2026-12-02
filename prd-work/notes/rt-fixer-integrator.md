# rt-fixer-integrator (Review tables run, 2026-11-30)

Owned every page of the run after the writers finished. No fact invented: where a request did not settle a
fact, a question with a recommended option was opened. Nothing committed.

## 1. Requests applied

| from | request | done |
|---|---|---|
| rt-crosspart, rt-front-pages, journey writer | ripple rows `legal-review-table.delete~canvas.l.review-table` (keep, .delete.r.name-deleted-no-undo-table-leaves) and `.archive~canvas.l.review-table` (keep, .archive.r.leaves-everyone-else-list-link-place); `canvas.l.review-table` in both `touches` | yes; also the delete row in `changes` of dec.2026-11-30.a-review-table-delete-is-for-good (K68) |
| journey writer 2 | reads on archive / restore / delete | archive and restore: `reads: [legal-review-watched-folder]` (they read the table's folders to pause or resume them); delete stays `[]` (it reads only its own table; `reads` is "besides its own"); both got a `read-cap` case row (K82) |
| journey writer 3 | notice-changes reads the table | refused: its rule decides from the folder's own `watching` flag (Paused while the table is archived), its own thing; `legal-review-row` stays |
| journey writer 4 | open-a-table for a Non-legal person | case row `legal-review-chat.open-a-table.k.non-legal` → legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line; `who_may` stays Legal only (the line replaces the card, so there is nothing to open) |
| rt-column-writer, rt-row-writer | started_by lists on legal-review-reading.start | already done (column, row, table, reading and answer actions all listed) |
| rt-reading-writer, rt-column-writer, rt-row-writer | who-may marks on legal-review-chat rules | kept: answer-from-the-table (.the-tables-answers-first, .answer-column-still-being-read-some, .reading-stopped-answer-adds-ve-read, .review-person-answers-count-only-rows) and say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents each answer differently by role, and their `uses` now name conditions (c.may-change-columns, c.may-change-documents, row.c.is-assigned-to-them), not fields; K109 no longer fires on part-10 |
| rt-front-pages, rt-reading-writer | repoint legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email to dec.2026-11-30.review-table-notices | yes |
| rt-kinds-writer | questions lists | q.legal-review-option-colour-the-turn on legal-review-column.add.r.each-option-has-a-colour; q.legal-review-cell-status-of-a-reviewed-empty-answer on legal-review-view.filter.r.cell-status-matches-row-shown-cell and legal-review-table.export.r.excel-csv-document-column-answer-column (and in the question's `blocks`) |
| rt-chat-writer | start-from-a-search's near-copy | the prose now says `see legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never` |
| coordinator | legal-review-reading.start.t.table-is-ready control | screen.review-toast.open |
| coordinator, rt-table-writer, rt-reading-writer | reading part-way consistency | Waiting and Reading stay part-way states (reading 00-about §4). Row, column and table 00-about §5 and the 16 column action pages' §5 no longer say "a reading has no part-way states"; they say the reading's part-way states hold no person and each action answers them in its ripple row on legal-review-reading.l.*; the reading page no longer names the dropped legal-review-row.reach.readings. K19 0 |
| journey writer 5 | comment-mention share contradiction | q.legal-review-comment-who-may-share-by-mention's `ask` and the rule's prose now name legal-review-table.share.r.who-shares. Not decided |
| rt-crosspart (optional) | blocks lists | q.legal-review-row-repository-document-gone blocks the two part-6 ripple rows; q.legal-review-table-the-chat-is-deleted blocks chat-thread.remove~legal-review-chat.l.chat-thread |
| rt-reading-writer | q.legal-review-notices-and-the-switches blocks legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it | yes |

Not done (left for the person or a later pass):
- rt-column-writer 3: "Use my NDA renewal template" said in a table's chat has no start on
  legal-review-column.add-from-templates (screen.composer.send would clash with add-from-chat under K12).
- journey writer 6: no rule on legal-review-comment.delete says it is refused on an archived table (the archive
  rule covers it).
- rt-crosspart: rename canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card (its words say six and four).
- Two questions ask the same thing with different recommendations: q.legal-review-column-first-colours-and-after-violet
  (Yes Green, No Terracotta) and q.legal-review-option-colour-the-turn (Blue, Green, ...). Both now on
  legal-review-column.add.r.each-option-has-a-colour; one should be dropped when answered.

## 2. Blocking fixes of check round 1 (all caused by this run)
- K26 7: `legal-review-chat.send-from-the-create-page.k.part-done` / `.k.call-fails` → new question
  q.legal-review-chat-create-page-send-stops-part-way (two-way, edge; recommended: the chat stays, Clavia says it
  couldn't set up the table with Try again; the draft is cleared). `.k.input-while-busy` on reading.rerun,
  .rerun-after-an-instruction, .update-changed-files, .read-the-rest → legal-review-reading.start.r.one-reading-at-a-time-per-table;
  on .rerun-from-chat → conv.review-table-chat.r.one-message-is-answered-at-a-time.
- K96 (27 > 25 known): `legal-review-column.remove.k.numeric-range` → .remove.r.undo-puts-the-column-back;
  `legal-review-table.duplicate.k.numeric-range` → .duplicate.r.what-is-copied-and-what-is-not.
- K54 2: the canvas ripple rows above.
- K43 2: kinds-legal-review-share-role and -source said "three roles (A3, S6)" / "four sources (N2, C3)";
  reworded to name the sections.

## 3. Change note
chg.2026-11-30.review-tables-feature: `later:` dropped (every row landed); added 5056 (1902 planned + 3154 beyond
the plan, each in the table with its page); changed 41 (19 more from rt-crosspart); removed 3
(conv.review-reading.r.reasoning-says-what-where-and-how and the two digit-led answer-which-ones ids). The ids were
computed against the merge base (origin/main, ea9db939d): every id defined now and not then. K65 0.

## 4. Check
round-review-tables-1.txt: K26 7, K96 2 over known, K54 2, K43 2. round-2/3: fixes' knock-ons (K05, K42, K68, K82).
round-review-tables-4.txt: every block 0, exit 0. journeys.py check: J1–J9 0.

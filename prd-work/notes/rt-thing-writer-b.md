# rt-thing-writer-b (Review tables run, wave 1)

Wrote five thing pages in `prd/part-10-review-tables/`, from the request only (no `proto:` source):
`legal-review-answer/00-about.md`, `legal-review-comment/00-about.md`, `legal-review-instruction/00-about.md`,
`legal-review-reading/00-about.md`, `legal-review-chat/00-about.md`. Every quote was checked against the request file
(one line each, no `"` inside, no ` · ` inside a table-cell source, since K24 splits cells on it).

Every id of plan §16.1 and §2.2 for these five pages is defined. Rules: answer 68 (all decided), comment 14
(13 decided, 1 unknown), instruction 4 (decided), reading 3 (1 decided, 2 unknown), chat 7 (5 decided, 2 unknown).
Decided rules name dec.2026-10-27.pm-is-the-reference (the 30 Nov decision pages are wave 3 and do not exist yet).

## Ids added beyond the plan
- legal-review-answer: `.r.unreadable-cells-are-not-reviewed`, `.r.who-acted-is-seen-by-everyone-on-the-table` (who-may of
  `.f.verified-by`, `.f.flagged-by`), `.l.flagged-by`, `.c.is-counted`, `.c.is-in-the-queue`, `.c.verify-all-takes-it`,
  `.history.events` (one row; the plan's `legal-review-answer.history.*` reads as one row per event kind; one row whose
  record is "of a kind from kinds-legal-review-answer-event" covers it; the integrator may split it),
  `.keep.with-its-row-and-column`, `.conflict.history-names-people`, examples `.x.*`.
- legal-review-comment: `.f.state`, `.f.deleted`, `.l.mentions`, `.l.reply-author`, `.l.reply-mentions`,
  `.r.what-the-author-may-do`, `.r.a-mentioned-person-may-read-the-thread`, `.r.the-comments-tab-counts-open-threads`.
- legal-review-reading: `.f.state`, `.l.table`, `.l.columns`, `.l.rows`, `.l.started-by`, `.c.another-runs-on-the-table`,
  `.r.what-a-reading-reads`, `.r.progress-counts-documents`, `.r.who-started-it-has-no-hold-on-it`.
- legal-review-instruction: `.l.table`, `.l.made-by`, `.r.the-maker-has-no-rights-of-their-own`.
- legal-review-chat: `.r.leaving-the-table-leaves-the-chat`, `.r.the-open-table-is-each-persons-own`.

## Questions opened (new; all two-way)
q.legal-review-answer-a-renamed-option (edge), q.legal-review-answer-use-counts-as-an-edit (edge),
q.legal-review-comment-a-reply-on-its-own (edge), q.legal-review-comment-which-count (edge),
q.legal-review-instruction-numbers-after-a-remove (edge), q.legal-review-instruction-who-reads-who-saved-it (edge),
q.legal-review-reading-what-n-of-m-counts (main), q.legal-review-reading-when-the-table-is-archived (edge),
q.legal-review-reading-a-column-or-row-goes-while-read (edge), q.legal-review-reading-how-long-kept (edge),
q.legal-review-chat-open-table-per-person (edge).
Plan questions homed here and written: q.legal-review-answer-history-store-and-keep (one-way, main),
q.legal-review-comment-store (one-way, edge), q.legal-review-row-download-is-recorded (edge),
q.legal-review-table-chat-share-and-table-people (main).

## Conflict
- `legal-review-answer.conflict.history-names-people`: History lines keep a person's id (Edited by <name>, assigned the row
  to <name>), a personal field copied into history (F2). Settled by q.legal-review-answer-history-store-and-keep.
- Not conflicts (the description is the later word): E3 "Flag is not available on a verified answer" vs S8; E10 vs S9
  (‹ › only in review mode); E6 limits Reply to author/owner/Edit/Legal Admin vs 20.2 "Reply — anyone who may comment".
  Each is said in a note under its rule.

## What still blocks on my pages, and why (resolves in later waves)
- K03 / K08b: ids of wave-2 and wave-3 pages (every action of my five things, their `.r.` rules I name in end-of-life
  cells, conv.review-reading, feat.review-table-*, kinds-legal-review-*, q.legal-review-table-store,
  q.legal-review-table-delete-erases-added-files, q.legal-review-table-the-chat-is-deleted, q.legal-review-reading-who-may-stop).
- K23: legal-review-reading.r.who-started-it-has-no-hold-on-it names q.legal-review-reading-who-may-stop, which the plan
  homes on legal-review-reading/stop.md (rt-reading-writer, wave 2).
- K54: chat-thread.remove~legal-review-chat.l.chat-thread (rt-crosspart, below).
- K110 warns: the states my rules name enter by actions not written yet.
- K62 `legal-review-table-store)`: from rt-thing-writer-a's table and row pages, whose `stored as` cells all read
  "planned (q.legal-review-table-store)" (K62 keys on the text after the last dot). Mine now say `planned \`<thing>_<field>\``.

## Requests to other owners
| to | request |
|---|---|
| rt-crosspart | part-1-chat/chat-thread/remove.md: a ripple row `chat-thread.remove~legal-review-chat.l.chat-thread`, answer `unknown q.legal-review-table-the-chat-is-deleted` (K54, K53). canvas.l.review-table holds `legal-review-chat.f.open-table` (its stored-at cell names it) |
| rt-answer-writer | K12 will refuse two pairs of update actions that plan §4.1 starts from one control: legal-review-answer.verify and .unverify (`screen.review-cell-card.verify`), .flag and .remove-flag (`screen.review-cell-card.flag`); give the pressed states their own control ids (for example `.verified`, `.flagged`) with the screens writer. legal-review-answer.reread and .mark-a-mentioning-answer have only `started_by`, and K12 asks every one of several same-verb actions for a `started_from` to tell it apart: check K12 on them. Define the rules I name: legal-review-answer.reread.r.a-flag-survives-a-rerun, .reread.r.the-outcome-line-stays-until-another-answer-is-opened, .edit.r.the-reasoning-stays-after-an-edit, .flag.r.shown-on-a-verified-answer-too; kinds-legal-review-answer-event, kinds-legal-review-rerun-outcome (`kind.legal-review-rerun-outcome`: same, updated, different, as `legal-review-answer.f.rerun-outcome` lists) |
| rt-reading-writer | write q.legal-review-reading-who-may-stop on stop.md (my rule names it). legal-review-reading has six create actions; .start has only `started_by`, so K12 will ask it for a `started_from`. kinds-legal-review-reading must hold exactly the 14 values of `legal-review-reading.f.kind`. Define legal-review-reading.start.t.still-reading, conv.review-reading.r.reasoning-few-sentences-document-says-clavia, legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, .add.r.a-non-legal-person-cant-be-mentioned, legal-review-comment.reply.r.anyone-who-may-comment-replies. The comment page keeps its 00-about; the thread delete must say what a first comment with no replies leaves (q.legal-review-comment-a-reply-on-its-own) |
| rt-row-writer | legal-review-row.remove ripple rows: `~legal-review-answer.l.row` = cascade, naming legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from (the link row says so, K53); `~legal-review-reading.l.rows` = unknown q.legal-review-reading-a-column-or-row-goes-while-read. legal-review-row.upload-a-better-copy sets `legal-review-answer.f.unreadable` false through its reading. legal-review-row.assign and .unassign write a line in `legal-review-answer.history.events` on every answer of the row |
| rt-column-writer | legal-review-column.remove ripple rows: `~legal-review-answer.l.column` = cascade, naming legal-review-column.remove.r.asks-first-and-says-what-goes; `~legal-review-reading.l.columns` = unknown q.legal-review-reading-a-column-or-row-goes-while-read. The instruction pages: change by number or words names `legal-review-instruction.f.number` (q.legal-review-instruction-numbers-after-a-remove) |
| rt-table-writer (and rt-thing-writer-a) | legal-review-table.delete ripple rows: `~legal-review-instruction.l.table` and `~legal-review-reading.l.table` = unknown q.legal-review-table-delete-erases-added-files; `~legal-review-chat.l.open-table` = keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves. legal-review-table.archive: `~legal-review-instruction.l.table` = keep legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it; `~legal-review-reading.l.table` = unknown q.legal-review-reading-when-the-table-is-archived; `~legal-review-chat.l.open-table` = keep legal-review-table.archive.r.leaves-everyone-else-list-link-place. legal-review-table.duplicate: `~legal-review-instruction.l.table` = copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not. K62: the table and row pages' `stored as` cells all read the same text; give each field its own stored name |
| rt-chat-writer | takes over legal-review-chat/00-about.md from wave 2. Its actions table lists the 19 pages with the verbs of plan §4.1 (18 domain, open-a-table update) |
| integrator | two near-twin ids the plan kept apart: legal-review-comment.r.document-view-no-comments and .r.the-document-view-has-no-comments (lines 741 and E7); the second now carries E7's whole design (card + panel, never the document view). legal-review-answer.r.the-review-queue and .r.every-answer-shown-column-needs-review likewise (E9/Q6 and 22.2) |

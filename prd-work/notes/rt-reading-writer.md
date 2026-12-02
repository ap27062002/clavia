# rt-reading-writer (Review tables run, wave 2)

Wrote from the request only (no `proto:`); every action page is `ours: no-code-yet`; every decided rule is under
dec.2026-10-27.pm-is-the-reference with a `pm:request-2026-11-30-review-tables.md` quote, each quote checked to be
on one line of the request.

## Pages written
- `prd/conventions/review-reading.md` (conv.review-reading): B8 in full, list by list, and A17.3. 37 rules, all
  decided: the 36 ids of plan §16.1 plus `conv.review-reading.r.reads-only-that-file` (plan §4.3, the change note).
  8 examples (`.x.`) hold Clavia's exact words.
- `legal-review-reading/`: start, rerun, rerun-from-chat, rerun-after-an-instruction, update-changed-files, stop,
  read-the-rest (7 pages).
- `legal-review-comment/`: add, reply, resolve, reopen, edit, delete, tell-the-mentioned (7 pages).
- Changed the two thing pages I own from wave 2:
  - `legal-review-reading/00-about.md`: Waiting and Reading moved from "3. States" to "4. Part-way states" (same ids),
    because legal-review-row.reach.readings names them as part-way states and K19 refused it; a state cannot be in both
    tables (K02). Stopped and Done stay in section 3.
  - `legal-review-comment/00-about.md`: q.legal-review-comment-a-reply-on-its-own now also blocks
    legal-review-comment.delete.r.a-first-comment-with-no-replies and legal-review-comment.reply.r.a-reply-to-a-thread-gone.

## Rules by status (action pages and the conventions page)
- decided 91 (conv 37; reading 33; comment 21), unknown 24, conflict 0. Every §16.1 id for my 16 pages is defined.

## Ids added beyond the plan (for the change note)
- conv: `conv.review-reading.r.reads-only-that-file` (named by the plan's §4.3 and the note, not §16.1); 8 examples
  `conv.review-reading.x.*`. `old_ids: [conv.review-reading.r.reasoning-says-what-where-and-how -> conv.review-reading.r.reasoning-few-sentences-document-says-clavia]`:
  the integrator added that id from plan cov.533, but it is the same behaviour as reasoning-few-sentences, which the
  answer page already cites. **Integrator: drop it from `added` in the change note.**
- start: `.r.makes-a-reading-for-what-started-it`, `.r.ready-when-the-person-is-elsewhere`, `.r.each-cell-is-read-by-the-model`,
  `.r.a-cell-that-fails-is-tried-again`, `.r.a-reading-with-nothing-to-read`, `.r.the-sum-up-after-reading`, `.t.column-progress`.
- rerun: `.r.rerun-column-reads-every-answer-of-the-column`, `.r.show-changed-shows-only-the-changed-rows`,
  `.r.only-owner-edit-and-legal-admin`, `.r.unreadable-rows-are-left-out`, `.t.no-changes`, `.t.showing-rerun-rows`,
  `.t.rerun-column`, `.t.rerun-row`.
- rerun-from-chat: `.r.who-may-rerun-from-chat`.
- rerun-after-an-instruction: `.r.the-card-names-the-columns-the-rule-affects`, `.r.clavia-picks-only-the-affected-columns`,
  `.r.re-run-n-columns-reads-them-again`, `.r.not-now-reads-nothing`, `.r.the-box-names-the-columns`, `.r.no-column-is-affected`,
  `.r.only-who-may-change-columns`, `.t.rerun-the-columns`, `.t.rerun-n-columns`, `.t.not-now`.
- update-changed-files: `.r.ends-with-the-updated-box`, `.r.only-who-may-change-documents`, `.r.a-changed-file-gone-before-update`, `.t.update`.
- stop: `.r.who-may-stop`, `.r.stop-after-the-end-changes-nothing`, `.r.a-waiting-reading-is-dropped`, `.t.reading-stopped-message`.
- read-the-rest: `.r.reads-what-the-stopped-reading-left`, `.r.leaves-out-what-is-gone-or-read-since`,
  `.r.for-those-who-may-run-a-reading`, `.r.a-second-press-reads-nothing-twice`, `.t.read-the-other-n`.
- comment add: `.r.a-comment-starts-an-open-thread`, `.r.cancel-on-the-share-ask`, `.r.a-comment-sent-from-the-flag-box-is-tagged`,
  `.r.an-empty-comment-is-not-sent`, `.r.a-lost-answer`, `.t.share-with`, `.t.flag-reason-box`.
- reply: `.r.a-reply-joins-the-thread`, `.r.a-reply-on-a-resolved-thread`, `.r.a-reply-to-a-thread-gone`, `.t.reply-box`.
- resolve: `.r.resolving-settles-the-thread`, `.r.undo-puts-it-back-to-open`. reopen: `.r.reopening-opens-the-thread-again`,
  `.r.undo-resolves-it-again`, `.t.resolved-mark`. edit: `.r.saving-an-edit-changes-the-words`, `.r.a-mention-added-by-an-edit`,
  `.r.an-empty-edit-is-not-saved`, `.t.edited`. delete: `.r.cancel-leaves-it`, `.r.undo-brings-it-back`,
  `.r.a-first-comment-with-no-replies`, `.t.ask`. tell-the-mentioned: `.r.what-the-notice-says`, `.r.the-author-is-not-told`,
  `.r.the-switches-may-cover-it`, `.t.is-notified`.
- Every page also has its `.x.` examples, `~` ripple rows and `.k.` case rows.

## Choices made alone (reviewer, please check)
- **legal-review-reading.start's start.** Six create actions share one verb on the reading thing, so K12 wants each to
  have its own `started_from`. start has none in the plan; I gave it the 14 kinds `kind.legal-review-reading.<value>`
  (the list I write in wave 3; each row will call legal-review-reading.start and the action that starts it). Until then
  K44 lists them.
- **rerun-from-chat vs rerun-after-an-instruction** would share `screen.question-card.option` (K12). rerun-from-chat
  starts from `screen.composer.send` only (the card is a step after the message); rerun-after-an-instruction from
  `screen.question-card.option` (no message asks for it), with `started_by` instruction.save and .change.
- **legal-review-answer.rerun-one added to start's `started_by`**: the thing's kind list has rerun-answer, and one reading
  runs at a time per table. **rt-answer-writer:** say on rerun-one that it starts a reading of kind rerun-answer, or tell
  the integrator to drop it from start's `started_by`.
- tell-the-mentioned's main rule is `decided` under dec.2026-10-27.pm-is-the-reference for now, so it does not block on a
  decision page that does not exist yet (K08). **rt-front-pages:** list
  `legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email` in the `changes` of
  dec.2026-11-30.review-table-notices, and repoint its `decision:` to it then (K68).

## Questions opened (all with a recommended option)
One-way, default `wait`:
- q.legal-review-reading-model-and-cost (start; main; engineering, product) — the plan's.
- q.legal-review-comment-who-may-share-by-mention (add; main; permissions): everyone comments, but only owner, Edit and
  Legal Admins share — may a View or Review person's @mention share the table with View? Recommended: no.
- q.legal-review-comment-mention-notice-words (tell-the-mentioned; main; messages and privacy): the notice's words,
  and whether the email holds the comment's words. Recommended: who, where and a link, never the words.
- q.legal-review-comment-a-mention-added-by-an-edit (edit; edge; messages to people).
Two-way: q.legal-review-reading-who-may-stop (stop; the plan's, asked by rt-thing-writer-b), -waiting-order,
-a-cell-fails, -nothing-to-read (start), -rerun-an-unreadable-row (rerun), -box-after-an-instruction,
-no-column-is-affected (rerun-after-an-instruction), -a-changed-file-is-gone-at-update (update-changed-files),
-stop-a-waiting-reading (stop), -the-rest-after-changes (read-the-rest); q.legal-review-comment-cancel-the-share-ask,
-empty-and-long, -lost-answer (add), -reply-to-a-resolved-thread (reply), -mention-yourself (tell-the-mentioned).
Named, homed elsewhere: q.legal-review-notices-and-the-switches (rt-row-writer, tell-the-assignee),
q.legal-review-comment-a-reply-on-its-own, q.legal-review-reading-what-n-of-m-counts, -a-column-or-row-goes-while-read,
-when-the-table-is-archived, -how-long-kept (thing pages).

## Ids needed and not found yet (later waves)
- Screens (rt-screens-writer, wave 3): screen.review-chat-reading-row.stop, .read-the-rest; screen.review-column-menu.rerun-column;
  screen.review-table.row-rerun, .rerun-box-show-changed, .rerun-box-dismiss, .show-all-rerun-rows, .watched-bar-update,
  .header-cell, .cell; screen.review-selection-bar.rerun; screen.review-cell-card.send, .mention, .comment-box;
  screen.review-side-panel.send, .reply-send, .reply-box, .resolve, .reopen, .edit; screen.review-delete-comment-dialog.delete;
  screen.review-share-mention-dialog.share-and-send; screen.review-toast.undo (I name it for <table> is ready.).
- Feature rows (rt-front-pages): feat.review-table-reading.scope.one-reading-at-a-time, .rerun, .stop;
  feat.review-table-chat-changes.scope.rerun, .instructions; feat.review-table-documents.scope.watched-folders, .limits;
  feat.review-table-columns.scope.limits; feat.review-table-comments.scope.comments, .thread-actions, .notices.
- Kinds: kind.legal-review-reading.* (mine, wave 3); kind.legal-review-answer-event.commented, .replied, .resolved-a-comment,
  .reopened-a-comment, .deleted-a-comment (rt-answer-writer, wave 3; F1 lists them until then);
  kind.review-table-card.rerun-the-columns-this-affects, kind.review-thoughts-step.following-n-instructions (rt-chat-writer).
- Rules on other wave-2 pages I cite: legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called,
  legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read,
  legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons,
  legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large, legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message,
  legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits, legal-review-instruction.save.r.owner-edit-and-legal-admin-only,
  legal-review-column.edit.r.reread-the-verified-answers-too, legal-review-table.r.undo-stays-10-seconds,
  legal-review-table.archive.r.keeps-answers-comments-history-sharing, legal-review-answer.r.the-reasoning-on-the-card (all ids of §16.1).

## Requests to other owners
| to | request |
|---|---|
| rt-row-writer | legal-review-row.reach.readings now names part-way states that exist (Waiting, Reading, ids unchanged), so your part-way rows pass K19. Add `legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it` to the `blocks` of q.legal-review-notices-and-the-switches (it covers mentions too). |
| rt-answer-writer | rerun-one and the reading: see "Choices made alone". kinds-legal-review-answer-event needs `commented`, `replied`, `resolved-a-comment`, `reopened-a-comment`, `deleted-a-comment` exactly (my `writes_history`). Edit of a comment writes no History line (my reading of the request's event list). |
| rt-chat-writer | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some names legal-review-reading.f.read and .f.total as who-may fields; that made K109 ask every reading create for them (done). If it is not a who-may rule, take `who-may` out of its cases. |
| rt-screens-writer | the controls above, each with my action in its action cell: `screen.review-chat-reading-row.stop` → legal-review-reading.stop; `.read-the-rest` → legal-review-reading.read-the-rest; comment controls as plan §5.1. |
| rt-front-pages | dec.2026-11-30.review-table-notices: see "Choices made alone". |
| integrator | drop `conv.review-reading.r.reasoning-says-what-where-and-how` from the change note's `added` (now an old id of reasoning-few-sentences). Add the ids above. |

## Wave 3 still mine
`kinds-legal-review-reading.md`: exactly the 14 values of legal-review-reading.f.kind; each row calls
legal-review-reading.start and the action that starts it (this makes them start's starters, K13, and defines start's
`started_from`, K44).

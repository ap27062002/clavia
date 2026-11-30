# rt-answer-writer (Review tables run, wave 2)

Wrote the 15 action pages of `prd/part-10-review-tables/legal-review-answer/` the plan gives this owner, from the
request only (no `proto:`, no code; every page `ours: no-code-yet`), and took over `legal-review-answer/00-about.md`
from rt-thing-writer-b (wave 2 owner). Kinds pages (kinds-legal-review-cell-status, -answer-event, -rerun-outcome)
are wave 3 and not written yet. Every quote was checked to be one line of the request, with no `"` inside; table
rows are quoted from the plain-line copy at the foot of the request (K47).

## 1. Pages and rules

| page | verb | rules | decided | unknown | questions opened |
|---|---|---|---|---|---|
| read.md | create | 7 | 6 | 1 | q.legal-review-answer-read-call-fails |
| reread.md | domain ("read an answer again") | 10 | 9 | 1 | q.legal-review-answer-whose-outcome-line |
| rerun-one.md | update | 2 | 2 | 0 | |
| accept-rerun.md | update | 2 | 2 | 0 | |
| reject-rerun.md | update | 2 | 1 | 1 | q.legal-review-answer-reject-message |
| verify.md | update | 6 | 6 | 0 | |
| unverify.md | update | 4 | 3 | 1 | q.legal-review-answer-unverify-and-needs-review |
| flag.md | update | 5 | 5 | 0 | |
| remove-flag.md | update | 2 | 1 | 1 | q.legal-review-answer-remove-flag-message |
| edit.md | update | 20 | 19 | 1 | q.legal-review-answer-edit-while-choices-wait |
| choose-an-answer.md | update | 3 | 2 | 1 | (names q.legal-review-answer-use-counts-as-an-edit, on 00-about) |
| restore.md | update | 4 | 4 | 0 | |
| verify-all.md | update | 5 | 3 | 2 | q.legal-review-answer-many-answers-land-together, q.legal-review-answer-verify-all-hidden-columns, q.legal-review-answer-verify-all-message-words |
| change-from-chat.md | update | 10 | 9 | 1 | q.legal-review-answer-bulk-edit-changed-before-confirm |
| mark-a-mentioning-answer.md | domain ("mark a mentioning answer Needs review") | 2 | 2 | 0 | |

Added to 00-about.md (section 9, "What every review act on an answer shares"): `legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer`
(decided; the who-may and server-check row of every review act), `.r.two-review-acts-at-once`, `.r.an-act-on-a-removed-answer-changes-nothing`,
`.r.what-an-undo-writes-in-history` (each unknown), with q.legal-review-answer-two-review-acts-at-once,
q.legal-review-answer-an-act-on-a-removed-answer, q.legal-review-answer-what-undo-writes-in-history (all two-way, edge).
Every decided rule is under dec.2026-10-27.pm-is-the-reference. All 17 questions on these pages are two-way and
edge; none is a one-way door.

## 2. Choices made, for the reviewer

- **K12.** legal-review-answer had 14 update actions, and K12 asks each of several same-verb actions for its own
  `started_from`. `.reread` and `.mark-a-mentioning-answer` have only `started_by`, so both are `verb: domain` with
  rows of their own in 00-about's actions table (as Templates' flow steps), not `update` as plan §4.1 says.
  `.unverify` and `.remove-flag` start from new control ids for the pressed states (below), as rt-thing-writer-b asked.
- **started_from:** `.edit` also starts from `screen.review-cell-card.not-found` and `.not-applicable` (plan §5.1
  maps them to edit). `screen.review-toast.undo` is in no `started_from` (it would be shared by 9 update actions and
  break K12); its action cell on the screens page names them.
- **K109.** Seven who-may rules on 00-about name answer fields (verified-by, verified-on, flagged-by, review-state,
  unreadable, needs-review, citations, value, reasoning). Each create/update action's main rule names them in `uses`
  and says it sets or leaves each.
- **Mentions.** One rule (on mark-a-mentioning-answer) says what a change does to mentioning answers; the starting
  pages say so in prose and list it in `started_by`, so no near copy is written five times (K42).
- **Undo.** Each act with a message and Undo has its own undo rule (plan §0 choice 11); what History shows after an
  Undo is one open question. Flag, Remove the flag and Reject have no message in the request: flag is decided (19.3
  "No message"), the other two are questions.
- **Re-runs (S7 over D4/P9).** Verified and hand-edited answers are read too and wait for Accept or Reject; noted on reread.md.
- **Accept's Undo** brings the waiting reading back under the old answer (my reading of "puts the old answer back").

## 3. Ids needed but not found (forward ids; K03, K13, K44, K78, F1 block until they exist)

- feature rows of §1.2 (front-pages, wave 3): feat.review-table-review.scope.{verify, unverify, flag, edit,
  two-possible-answers, restore, verify-all}, feat.review-table-reading.scope.{what-clavia-reads, rerun,
  accept-and-reject}, feat.review-table-columns.scope.mentions, feat.review-table-chat-changes.scope.bulk-edit.
- every screen control in my `started_from` and text rows (screens writer, wave 3).
- kind.legal-review-answer-event.* (mine, wave 3) and kind.legal-review-rerun-outcome.{same, updated, different}.
- legal-review-comment.delete, .reopen, .resolve (named on 00-about's history row); legal-review-row.upload-a-better-copy.

## 4. Requests to other owners

| to | request |
|---|---|
| rt-screens-writer | add 4 control ids for pressed states, so K12 can tell the actions apart: `screen.review-cell-card.verified` → legal-review-answer.unverify; `screen.review-cell-card.flagged` → legal-review-answer.remove-flag; `screen.review-document-view.entry-verified` → .unverify; `screen.review-document-view.entry-flagged` → .remove-flag. Then `screen.review-cell-card.verify` → .verify only, `.flag` → .flag only, `entry-verify` → .verify, `entry-flag` → .flag (plan §5.1 had "verify or unverify"). `screen.review-cell-card.not-found` and `.not-applicable` → legal-review-answer.edit. `screen.review-toast.undo`'s action cell: legal-review-answer.verify or .unverify or .edit or .choose-an-answer or .restore or .verify-all or .change-from-chat or .reread or .accept-rerun (and the other parts' actions). Text rows also name `screen.review-side-panel.tab-history` and `screen.review-cell-card.comment-box` |
| rt-front-pages | the 12 scope rows above must be `in` rows on their feature pages (all are in plan §1.2). The 17 questions here are edge, two-way: none needs a decision page |
| rt-reading-writer | legal-review-answer.rerun-one starts legal-review-answer.reread for one cell as a reading of its own that waits its turn (rule rerun-one.r.reads-again-in-place-with-no-message cites legal-review-reading.start.r.one-reading-at-a-time-per-table, and reading kind rerun-answer): if legal-review-reading.start should list legal-review-answer.rerun-one in its `started_by`, add it. My pages cite conv.review-reading.r.{cell-clavia-reads-whole-file-row, follows-column-prompt-answer-type-options, every-reading-follows-the-tables-instructions, reasoning-few-sentences-document-says-clavia, citations-every-fact-ends-number-before, clavia-marks-answer-needs-review-confidence, no-separate-reason-written-next-mark, needs-review-when-two-possible-answers, not-found-document-doesnt-say-contract, not-applicable-question-doesnt-apply-doesnt, empty-answer-cites-clavia-looked, scanned-pdfs-read-text-recognition-file, needs-review-when-a-mentioned-answer-changed, worked-answer-asked-prompt-mentions-depends, mentioned-answer-empty-answer-not-applicable, reviewed-like-other-answer-nothing-verified, how-a-date-answer-is-written}, legal-review-reading.f.{kind, read, to-choose, reread-verified}, and q.legal-review-reading-a-column-or-row-goes-while-read (deleted-link of read, reread, rerun-one). legal-review-comment.add should say a thread sent from the box Flag opened sets legal-review-comment.f.flag-reason (flag.r.flag-opens-the-comment-box) |
| rt-column-writer | cited: legal-review-column.f.{answer-type, options, mentions, name}, legal-review-column.edit.r.ticked-verified-answers-read-again-replaced, .edit.r.unticked-re-run-reads-every-answer, legal-review-column.remove.r.a-mention-becomes-plain-text, legal-review-column.change-from-chat (an unknown column in a bulk edit) |
| rt-row-writer | legal-review-row.upload-a-better-copy: its reading reads the row's Unreadable cells as new ones through legal-review-answer.read, which clears legal-review-answer.f.unreadable (read.r.a-file-with-no-text-makes-the-row-unreadable). Cited legal-review-row.f.{assignee, name} |
| rt-chat-writer | cited conv.review-table-chat.r.{a-review-person-acts-only-on-their-rows, archived-owner-legal-admins-clavia-still, view-no-chat, chat-forgiving-typos-home-table-chats, every-choice-uses-the-existing-question-card, clavia-never-verifies-unverifies-flags-removes, one-message-is-answered-at-a-time} |
| integrator | ids added beyond §16.1: on 00-about the 4 rules and 3 questions above, examples .x.lena-is-refused-on-brightline, .x.an-archived-table-refuses-a-verify, .x.matt-and-lena-at-once, .x.the-row-goes-under-matt, .x.grace-undoes-a-verify-history; on action pages every `.k.` row, every `.x.` example, the rules and text rows not in §16.1 (read.md all 7 rules and 5 text rows; verify.t.history-verified, .t.history-verified-and-removed-the-flag, .t.pick-one-of-the-two-first; unverify.r.undo-verifies-it-again, .r.the-needs-review-mark-after-an-unverify, .t.click-to-unverify, .t.history-removed-the-verification; flag.t.say-why, .t.history-flagged, .t.history-flagged-and-removed-the-verification; remove-flag.r.no-message-and-no-undo, .t.click-to-remove-the-flag, .t.history-removed-the-flag; edit.r.an-edit-while-choices-wait, .t.history-edited; choose-an-answer.r.a-chosen-answer-and-edited-by-hand, .t.history-chose; restore.t.history-restored; verify-all.r.undo-puts-back-the-answers-it-verified, .r.all-the-answers-land-or-none, .r.hidden-columns-and-verify-all, .t.all-verified; reread.r.re-read-the-verified-ones-too-replaces-them, .r.undo-puts-the-old-answer-back, .t.history-reran-same, .t.history-reran-now-reads, .t.history-undid-rerun; accept-rerun.r.undo-goes-back-to-the-old-answer, .t.history-accepted; reject-rerun.r.no-message-after-a-reject, .t.history-kept; change-from-chat.r.undo-puts-the-old-answers-back, .r.all-the-changes-land-or-none, .t.which-documents, .t.not-one-of-the-options, .t.verified-left-as-they-are, .t.confirm-note, .t.mentioning-marked; mark-a-mentioning-answer.t.history-column-changed). Changed on 00-about: the verb rows of .reread and .mark-a-mentioning-answer (domain). Two near-twin ids the plan kept (rt-thing-writer-b's note) stay apart: restore.r.history-restore-answer-sits-under-every says where Restore sits, .r.restore-sits-under-every-earlier-different-value says who sees it |

## 5. Wave 3 (mine)
kinds-legal-review-answer-event.md (the 27 kinds; my pages write: found-a-value, found-nothing, marked-not-applicable,
could-not-read, marked-needs-review, marked-needs-review-column-changed, verified, verified-and-removed-the-flag,
removed-the-verification, edited, chose-one-of-two, flagged, flagged-and-removed-the-verification, removed-the-flag,
restored, reran-now-reads, reran-same, accepted-rerun, kept-over-rerun, undid-rerun; the comment and assignment kinds
are written by legal-review-comment.* and legal-review-row.assign/.unassign), kinds-legal-review-rerun-outcome.md,
kinds-legal-review-cell-status.md.

## 6. Check state
`check.py prd --changed prd/part-10-review-tables/legal-review-answer`: K12, K15, K21, K22, K26, K42, K47, K76, K77,
K82, K109 at 0 on these pages. Blocking now only on forward ids: K03, K13, K44 (screens, wave 3), K78 (feature pages,
wave 3), F1 (kinds, wave 3), J9 (journeys, wave 4).

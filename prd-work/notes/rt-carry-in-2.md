# rt-carry-in-2: Hitansh Chandra's 22 one-way answers of 2026-11-30, carried in

Source: `prd-work/pm/request-2026-11-30-review-tables.md`, "## One-way answers in chat, 2026-11-30".
Quoted as pm:request-2026-11-30-review-tables.md "<his answer words>".
Check: `prd-work/check/round-review-tables-answers-1.txt` (full check.py prd). journeys.py check prd exit 0.
Change note: `prd/changes/open/chg.2026-11-30.review-tables-one-way-answers.md` (K65 0). Nothing committed.

## Settled: 19 decision pages (decided_by: Hitansh Chandra, door one-way)
Chosen differs from the recommended option (rules rewritten):
- q.legal-review-row-assigning-yourself "Yes, as anyone" -> dec.2026-11-30.assigning-yourself-tells-you-as-anyone.
  Rule renamed r.assigning-yourself-tells-no-one -> legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone (old_ids); example grace-takes-rows-herself rewritten.
- q.legal-review-row-unassign-tells-the-person "App and email" -> dec.2026-11-30.unassigning-tells-the-person-in-the-app-and-by-email.
  Rule renamed r.the-person-is-not-told -> legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email; new t row
  legal-review-row.unassign.t.unassigned-n-of-your-rows ("<name> unassigned N of your rows in <table>." + link; words ours);
  k rows outside-value, outside-must-not-hold; example matt-takes-back-nina-rows, ripple ~l.assignee, section 1, journey step
  (review-table journey, step 13), tell-new-people section 1 (a removed Review person is told of the rows taken back).
- q.legal-review-reading-citations-into-a-replaced-version "Re-check citations" -> dec.2026-11-30.update-re-checks-kept-citations.
  Rule renamed r.a-kept-answer-cites-the-version-it-was-read-from -> legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version; example pylon-v2-rejected rewritten (v2 opens at page 7).
  NEW question q.legal-review-reading-a-kept-citation-not-found-again (two-way, edge): what a kept answer shows when a quote is not in the newest version.
- q.legal-review-view-when-a-person-leaves-the-table "Erase both" -> dec.2026-11-30.a-person-who-leaves-a-table-takes-their-view-and-the-filters-naming-them.
  NEW rule legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them + example legal-review-view.x.omar-is-removed;
  l.person, l.filter-people, keep row, actions table; share.md touches + 2 ripple rows (share~legal-review-view.l.person cascade, ~l.filter-people clear) and a prose line after the removal rule.
- q.legal-review-comment-who-may-share-by-mention "Your recommendation, but legal people without access should not be shown in the list"
  -> dec.2026-11-30.only-those-who-may-share-share-by-mention (its options list the recommended one, his version, and yes; chosen = his version).
  add.md: share rule (only owner, Edit, Legal Admins; server refuses a View/Review mention of a person without access; cases + who-may, server-check),
  at-lists rule (Legal people without access listed only to those who may share; was pm-is-the-reference, now names the new decision),
  example lena-mentions-nadia rewritten, ripple ~l.mentions keep/decided, t.share-with. Neighbours: reply.md t row, tell-the-mentioned section 1,
  comment 00-about example, kinds-legal-review-share-role prose, edit.md, feat.review-table-comments.scope.mentions, screens rows review-cell-card.mention and review-side-panel.mention.

Recommended option chosen:
- q.legal-review-row-assign-notices-at-once -> dec.2026-11-30.each-assign-tells-once (rule each-assign-tells-once).
- q.legal-review-table-team-members-told -> dec.2026-11-30.a-team-added-tells-each-new-member.
- q.legal-review-table-share-notice-holds -> dec.2026-11-30.the-share-notice-holds-just-a-link.
- q.legal-review-comment-mention-notice-words -> dec.2026-11-30.a-mention-notice-holds-no-comment-words.
- q.legal-review-comment-a-mention-added-by-an-edit -> dec.2026-11-30.a-mention-added-by-an-edit-is-a-new-mention (rule + ripple edit~l.mentions keep).
- q.legal-review-table-delete-erases-added-files -> dec.2026-11-30.a-deleted-table-takes-all-its-own-at-once. Rule what-else-goes-with-the-table;
  4 delete ripple rows cascade; 5 link rows (watched-folder, view, instruction, reading .l.table, on holder pages and table 00-about) cascade;
  keep rows of table, watched folder, instruction, view; delete dialog t row; k rows erase and call-fails; example.
- q.legal-review-chat-who-reads-a-deleted-tables-chat -> dec.2026-11-30.a-deleted-tables-chat-stays-with-everyone-who-had-it.
- q.legal-review-row-repository-document-gone -> dec.2026-11-30.a-gone-repository-document-leaves-its-row-marked. NEW rule
  legal-review-row.r.a-gone-repository-document-leaves-the-row-marked + example x.a-repository-document-is-deleted ("No longer in the Repository",
  words ours; nothing stored, shown while the document is gone). l.repository-document keep; part-6 delete and erase-after-retention ripple rows keep;
  k deleted-link rows of duplicate, start-from-a-search, start-from-sent-documents point at the rule.
  NEW question q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading (two-way, edge).
- q.legal-review-row-better-copy-of-a-repository-or-folder-document -> dec.2026-11-30.a-better-copy-stays-in-the-table.
- q.legal-review-row-folder-service-whose-access -> dec.2026-11-30.the-picker-shows-only-the-persons-own-files. Rule renamed
  r.only-what-the-connection-may-read -> legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read (it named the option not chosen).
- q.legal-review-answer-history-store-and-keep -> dec.2026-11-30.answer-history-lives-as-long-as-the-answer. history.events names the decision
  (F2 now passes by the decision, R31 lists it), keep row, conflict row settled, kinds-legal-review-answer-event prose, assign.md prose.
  Where the lines are stored stays the developers'.
- q.legal-review-table-export-file -> dec.2026-11-30.an-emailed-export-is-a-private-link-for-7-days. Rule adds the failure email + Try again;
  new example x.the-file-cannot-be-made; k.fails; t.well-email-you; feature scope row; journey step 16.
- q.legal-review-table-email-export-access-lost -> dec.2026-11-30.an-emailed-export-checks-access-again.
- q.legal-review-template-keep-and-erase -> dec.2026-11-30.review-table-templates-are-kept-and-a-gone-owners-private-one-hides. NEW rule
  legal-review-template.r.a-gone-owners-template-is-kept-and-a-private-one-hides + example x.roger-leaves; keep row, l.owner, f.made-on.

## Still open
- q.legal-request-digest-what-the-review-table-section-shows: deferred by the PM ("Its yet to be decided how would the daily digest feature
  work, so we can skip that and keep it for later"). `seen:` on the question; rule unknown; prose on send-daily-digest says so.
- q.legal-review-notices-and-the-switches: deferred by the PM ("This part we would cover later"). `seen:` on the question; prose on
  tell-the-assignee, tell-the-mentioned, set-digest-time.
- q.legal-review-reading-model-and-cost: "Dev team to decide". `seen:` on the question, who: [engineering]; prose on reading/start.
- New: q.legal-review-reading-a-kept-citation-not-found-again, q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading.
R45 now lists the three `seen:` questions (6 -> 9), as the skill means it to.

## Edits outside part-10
- `prd/changes/open/chg.2026-11-30.review-tables-feature.md`: the 4 renamed ids swapped to their new ids (K65 blocked the half-applied note
  otherwise) and a paragraph saying so.
- part-6 repository document delete / erase-after-retention ripple rows; part-4 send-daily-digest prose and `seen:`; part-9 set-digest-time prose;
  screens index rows; journeys.md steps.

## Checks
Every blocking count is 0 except K24 = 1, which was already 1 before any edit here (baseline run at the start): code quotes on part-2, part-3,
part-4, part-9 and one decision drifted with main's recent backend/app commits (repoint_quotes.py --fix for the be: ones; the Templates list
'Clone' quote needs a hand fix). Not in this run's pages; left for its owners.
R20 283 -> 268. R38 166 -> 171 (rows two same-day decisions name: email-export t row and scope row with review-table-notices, view keep row
with the delete and view decisions, delete~l.chat with the delete decisions). R17, R18, R26, R27 unchanged.

## For the person
- Unassign notice: words are ours ("<name> unassigned N of your rows in <table>."), app + email, no digest line; a Review person removed
  from a table gets it for the rows the removal unassigns. Whether Undo takes the notice back follows q.legal-review-row-assign-undo.
- A Repository document erased after its seven years still leaves its rows' answers (which quote it) in review tables: that is what
  "Row stays, marked" says; flagging it since it touches the keeping rule.
- "Leaves the company" (view, template): the book has no action that deletes a platform user, so how the app learns of it is the platform's.

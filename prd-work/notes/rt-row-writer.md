# rt-row-writer (Review tables run, wave 2)

Wrote the 18 action pages the plan gives this owner, from the request only (no `proto:`, no code;
every page `ours: no-code-yet`). Every id plan §16.1 names for these pages is defined (checked by
script). Every `pm:` quote was checked to be one line of the request, with no `"` and no edge spaces.
Kinds pages (kinds-legal-review-source, kinds-legal-review-filter-condition) are wave 3: not written.

## Pages
legal-review-row/: add, add-from-a-folder-service, add-from-watched-folders, add-from-chat, remove,
remove-from-chat, assign, unassign, assign-from-chat, tell-the-assignee, upload-a-better-copy.
legal-review-view/: sort, filter, hide-column, show-column, set-wrap, resize-column, change-from-chat.
Changed (owned from wave 2): legal-review-row/00-about.md (reach row dropped, see below),
legal-review-view/00-about.md (added legal-review-view.r.the-latest-change-of-a-setting-holds, its
example legal-review-view.x.two-tabs and q.legal-review-view-two-places-at-once).

Rules on the 18 pages plus the new view rule: 108 decided, 27 unknown, 0 today, 0 conflict.

## Coordinator's request: no part-way rows on reading states (done)
legal-review-reading has no part-way states, so K19 blocked rows on legal-review-reading.s.waiting /
.s.running. Removed legal-review-row.reach.readings from legal-review-row/00-about.md (section 5 now
"None", saying the effect is a ripple row on legal-review-reading.l.rows), dropped every part-way row on
those two states from the row pages, added `legal-review-reading.l.rows` to `touches` and a ripple row
on it to add, add-from-a-folder-service, add-from-watched-folders, add-from-chat, upload-a-better-copy
(keep), assign, assign-from-chat, unassign, tell-the-assignee (keep). remove and remove-from-chat
already had it (unknown, q.legal-review-reading-a-column-or-row-goes-while-read, K53 word). Part-way
rows left: legal-review-row.s.assigned on every row page.

## Ids added beyond the plan (for the change note)
Rules: legal-review-row.add.r.owner-edit-and-legal-admins-add-documents, .a-mixed-pick-adds-the-rest,
.two-adds-at-once-both-land, .a-document-gone-before-the-add-is-left-out, .a-lost-answer-looks-again-once;
add-from-a-folder-service.r.picks-through-the-providers-own-picker, .only-the-owner-edit-and-legal-admins-pick,
.a-folders-other-files-are-left-out, .what-a-folder-holds, .only-what-the-connection-may-read,
.a-fetch-that-fails-adds-none; add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar,
.a-new-file-gone-is-left-out, .two-presses-add-each-file-once; add-from-chat.r.add-n-documents-adds-them-and-reads-them,
.cancel-adds-nothing, .the-offer-adds-a-counterpartys-documents, .a-named-folder-is-checked-and-read-once;
remove.r.only-the-owner-edit-and-legal-admins-remove, .undo-puts-the-rows-back, .a-removed-watched-file-is-not-new-again,
.a-row-removed-while-someone-works-on-it; remove-from-chat.r.remove-takes-them-out-with-undo,
.only-who-may-remove-asks, .no-row-matches-is-said; assign.r.undo-gives-the-rows-back, .two-assigns-at-once,
.an-assignee-who-leaves-the-legal-side; unassign.r.only-who-may-assign-unassigns, .undo-gives-the-rows-back-to-them,
.the-person-is-not-told; assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does, .a-name-that-fits-several;
tell-the-assignee.r.the-link-opens-the-table-at-their-rows, .the-notice-holds-who-how-many-and-the-table,
.the-switches-may-turn-it-off, .assigning-yourself-tells-no-one, .each-assign-tells-once;
upload-a-better-copy.r.only-who-may-add-documents-uploads, .another-type-is-refused,
.a-copy-still-with-no-text-stays-unreadable, .a-better-copy-of-a-repository-or-folder-document, .two-copies-at-once;
view: sort.r.a-sort-is-the-persons-own; filter.r.clear-all-empties-the-builder, .how-values-compare;
hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters, .anyone-on-the-table-hides-for-themselves;
show-column.r.the-hidden-columns-menu-shows-one-or-all, .show-hidden-columns-in-the-column-menu,
.each-person-shows-their-own; set-wrap.r.on-shows-answers-in-full-off-cuts-them, .wrap-is-each-persons-own;
resize-column.r.widths-are-each-persons-own; change-from-chat.r.an-unknown-column-is-said;
legal-review-view.r.the-latest-change-of-a-setting-holds.
Text rows beyond the plan: add.t.picker-lead, .picker-empty; add-from-a-folder-service.t.connect-in-settings,
.the-platform-team-connects-it; add-from-watched-folders.t.add-and-read-them; add-from-chat.t.add-n-documents-card,
.added-n-documents-to-table, .couldnt-find-any, .not-allowed; remove.t.remove-this-document, .remove-n-documents;
remove-from-chat.t.remove-n-documents-card; assign.t.give-review, .no-one-matches; assign-from-chat.t.assign-n-rows-card,
.unassign-n-rows-card, .isnt-on-the-legal-team; upload-a-better-copy.t.dialog; sort.t.sort-ascending, .sort-descending,
.clear-sort; filter.t.title, .no-filters-yet, .nothing-matches, .filter-count; show-column.t.n-hidden-columns,
.show-hidden-columns; set-wrap.t.wrap-text; resize-column.t.resize-edge.
New case kinds used (not in CASES.md): bad-input, too-many, read-only, who-receives (asked by the card).

## Questions opened (all open)
One-way: q.legal-review-row-folder-service-whose-access (main), q.legal-review-notices-and-the-switches (main, plan),
q.legal-review-row-assigning-yourself, q.legal-review-row-assign-notices-at-once, q.legal-review-row-unassign-tells-the-person,
q.legal-review-row-better-copy-of-a-repository-or-folder-document.
Two-way (edge): q.legal-review-row-folder-service-off-words, -folder-other-files, -folder-subfolders,
-folder-fetch-fails-part-way, -add-from-chat-cancel-words, -add-from-chat-a-named-folder-is-watched,
-a-new-file-gone-before-the-add, -add-and-read-them-twice, -add-a-mixed-pick, -add-lost-answer,
-add-a-document-gone-before-the-add, -assign-from-chat-which-person, -assignee-loses-access (plan), -assign-undo,
-two-assigns-at-once, -remove-from-chat-none-match, -a-removed-watched-file, -removed-while-open, -two-better-copies;
q.legal-review-view-two-places-at-once, -chat-filter-replaces, -clear-all-applies-at-once,
-progress-buttons-and-other-rules, -narrowest-and-widest, -show-hidden-columns-from-the-column-menu,
-sort-several-currencies.

## Things to know
- §A Q6 vs the request's 13.2 line: the request's item reads "Connect SharePoint in Settings" with a hover
  naming a Legal Admin; the plan check made it the platform team. The label points to a Settings control
  that does not exist: text row add-from-a-folder-service.t.connect-in-settings is `match: no`, words open
  in q.legal-review-row-folder-service-off-words.
- filter: Clear all is in `started_from` as the plan says, but the request says changes apply only on
  Apply; rule clear-all-empties-the-builder is unknown (q.legal-review-view-clear-all-applies-at-once).
- legal-review-row.add keeps `screen.review-create-page.send` in `started_from` as §4.1 says, though
  that control's action is legal-review-chat.send-from-the-create-page (which starts the table start,
  which starts this). Screens writer: the cell may say both, or the integrator may drop it here.
- K109: rt-chat-writer's legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents
  is a who-may rule naming legal-review-row.f.name, which makes every row create and update name f.name.
  I added f.name to a rule on each row page; please drop f.name from that rule's `uses` if it is not a gate.

## Requests to other owners
| to | request |
|---|---|
| rt-screens-writer | every control my `started_from` names (§5.1 ids), plus action cells: screen.review-create-page.send (see above); screen.question-card.option also starts legal-review-row.add-from-chat, .remove-from-chat, .assign-from-chat and legal-review-view.change-from-chat; the Show all link inside a chat filter message has no control id (it runs legal-review-view.change-from-chat); screen.review-filter-builder.new-filter is named in a text row |
| rt-answer-writer | kinds-legal-review-answer-event must hold `assigned` and `removed-the-assignment` (F1 now); kinds-legal-review-cell-status is named by legal-review-view.filter.r.cell-status-matches-row-shown-cell |
| rt-reading-writer | legal-review-reading.start's started_by must list legal-review-row.add, .add-from-a-folder-service, .add-from-watched-folders, .add-from-chat, .upload-a-better-copy (plan §4.1 does); q.legal-review-reading-a-column-or-row-goes-while-read is named by remove and remove-from-chat ripple rows |
| rt-table-writer | define legal-review-table.share.r.removing-a-review-person-unassigns-their-rows (named on unassign.md) and the link-cell rules legal-review-table.delete.r.delete-name-deletes-table-answers-comments, .archive.r.keeps-answers-comments-history-sharing, .duplicate.r.what-is-copied-and-what-is-not, .duplicate.r.not-copied-verifications-edits-flags-comments; legal-review-table.start-from-a-search holds how a chat search is read (named by add-from-chat); share is started by legal-review-row.assign and .assign-from-chat |
| rt-chat-writer | legal-review-chat.answer-which-ones and .answer-dates-and-order start legal-review-view.change-from-chat (its started_by); say-who-is-not-in-the-table's offer card's Add N documents runs legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents; conv ids I name: conv.review-table-chat.r.every-choice-uses-the-existing-question-card, .r.one-message-is-answered-at-a-time, .r.clavia-reads-only-table-documents-repository, .r.every-answer-cell-chat-comes-table, .x.not-allowed-by-role, .x.archived-restore-it-to-change-it, .x.review-beyond-own-rows; and the K109 f.name note above |
| rt-crosspart | legal-request.send-daily-digest.r.a-section-for-review-table-rows (named by tell-the-assignee, K03 now) |
| rt-front-pages | decisions named: dec.2026-11-30.review-table-roles, .files-added-to-a-table-stay-in-the-table, .only-pdf-doc-and-docx-become-rows, .an-unconnected-folder-source-shows-off, .the-daily-digest-has-a-review-table-section (its `changes` should list legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email); scope rows named in `feature:` (§1.2); actor rows for actor.sharepoint-picker / google-drive-picker starting legal-review-row.add-from-a-folder-service |
| integrator | the ids above go in the change note; K13 on my pages waits only on the screens page |

## Check state
`check.py prd --full --changed <my 20 pages>`: nothing blocks on my pages but forward ids of later
waves: K03/K08/K44/K78 (decisions, features, screen controls), K13 (screens page), F1 (answer-event
kinds), K54 (part-6 ripple rows, rt-crosspart), J4/J9 (journeys), K110 warns (reading's enters-by
names actions not yet written). K42, K05, K19, K20, K26, K76 and K109 were hit and fixed.

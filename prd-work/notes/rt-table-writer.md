# rt-table-writer notes (Review tables run, wave 2, 2026-11-30)

Sources: the request only (`pm:request-2026-11-30-review-tables.md`), no `proto:`, no code. Every page is
`ours: no-code-yet`; every screen text row is `match: n/a: no code yet`. Kinds pages
(kinds-legal-review-export-format.md, kinds-legal-review-share-role.md) are wave 3 per plan §12.2 and are
NOT written yet.

## 1. Pages written (14)

| page | rules (decided / unknown) | questions defined |
|---|---|---|
| legal-review-table/start-from-sent-documents.md | 8 / 0 | q.legal-review-table-files-left-out-words, q.legal-review-table-start-stops-part-way, q.legal-review-table-start-answer-lost |
| legal-review-table/start-from-a-search.md | 16 / 0 | q.legal-review-table-search-folder-is-watched, q.legal-review-table-search-window-day |
| legal-review-table/start-from-a-template.md | 4 / 1 | q.legal-review-table-template-start-with-no-documents, q.legal-review-table-template-named-not-found |
| legal-review-table/rename.md | 4 / 0 | q.legal-review-table-two-saves-at-once, q.legal-review-table-rename-and-the-chat-title-apart |
| legal-review-table/duplicate.md | 5 / 0 | q.legal-review-table-duplicate-twice, q.legal-review-table-duplicate-stops-part-way |
| legal-review-table/archive.md | 12 / 0 | q.legal-review-table-status-and-folders-apart |
| legal-review-table/restore.md | 3 / 0 | none |
| legal-review-table/delete.md | 7 / 1 | q.legal-review-table-delete-erases-added-files (one-way) |
| legal-review-table/share.md | 11 / 0 | q.legal-review-table-legal-teams, q.legal-review-table-share-closed-without-done, q.legal-review-table-review-role-changed, q.legal-review-table-share-box-while-saving |
| legal-review-table/tell-new-people.md | 1 / 2 | q.legal-review-table-team-members-told (one-way), q.legal-review-table-share-notice-holds (one-way) |
| legal-review-table/export.md | 11 / 0 | q.legal-review-table-export-while-reading, q.legal-review-table-export-with-no-rows |
| legal-review-table/email-export.md | 1 / 2 | q.legal-review-table-export-file (one-way), q.legal-review-table-email-export-access-lost (one-way, privacy, main) |
| legal-review-template/create.md | 4 / 0 | q.legal-review-template-saved-twice-or-lost, q.legal-review-template-a-name-taken-already, q.legal-review-template-a-preview-column |
| legal-review-watched-folder/notice-changes.md | 4 / 1 | q.legal-review-watched-folder-how-noticed (one-way), q.legal-review-watched-folder-a-new-file-of-another-type |

Totals: 91 decided, 7 unknown (98 rules); 0 today, 0 conflict. 28 questions, 6 one-way.
Every plan §16.1 id homed on these 14 pages is defined (104 ids, checked by script).

## 2. Ids added beyond the plan (for the change note)
- start-from-a-search: .t.folder-files-left-out, .t.added-n-other-documents
- start-from-a-template: .r.with-no-documents-clavia-asks-for-them, .t.which-documents-should-i-use
- archive: .r.only-an-active-table-is-archived, .t.archived-note
- restore: .r.only-an-archived-table-is-restored
- delete: .r.what-else-goes-with-the-table (unknown), .r.a-gone-table-refuses-what-an-open-page-sends, .t.delete-dialog
- duplicate: .r.the-copy-points-at-its-own-columns
- share: .t.role-notes
- tell-new-people: .r.a-team-added-tells-each-member (unknown), .r.what-the-notice-holds (unknown)
- export: .r.what-the-file-never-holds, .r.up-to-10000-cells-the-file-is-handed-over, .t.exports-the-selected-rows
- email-export: .r.how-the-file-reaches-the-person (unknown), .r.access-is-checked-when-the-file-is-made (unknown)
- legal-review-template.create: .r.undo-takes-the-template-back
- notice-changes: .r.only-while-watching, .r.how-changes-are-noticed (unknown), .t.n-new, .t.m-changed
- the 23 questions above not in plan §7.2; every example, ripple, part-way and `.k.` row.
- New case kinds (no CASES.md kind asks them): empty-files, too-many, non-legal, only-what-they-may-open,
  search-folder-watched, too-many-columns, locked, archived, erase, role-changed, switches, fails, name-taken, file-back.

## 3. Changes to the plan's starts (K12) and to wave-1 pages
- **K12** refuses two create actions of one thing that share a `started_from`. The plan gave all three
  starts `screen.composer.send`. Now: start-from-sent-documents `[screen.composer.send]`; start-from-a-search
  `[screen.question-card.option]` (Use these documents makes the table); start-from-a-template
  `[screen.review-create-page.send]`. All three keep `started_by: [legal-review-chat.send-from-the-create-page]`.
  The card's "Start a new table" answer is said in a rule of start-from-sent-documents, not as a start.
- **legal-review-table/00-about.md** (mine from wave 2): removed the reach row `legal-review-table.reach.readings`
  and rewrote section 4. legal-review-reading has no part-way states (its section 4 says None), so K19 blocked
  every part-way row on `legal-review-reading.s.waiting/.running`. What each table action does to a reading is
  now its ripple row on `legal-review-reading.l.table`. Kept `legal-review-table.reach.assigned-rows`.
- **legal-review-watched-folder/00-about.md** section 5: no longer names `legal-review-row.reach.readings`.

## 4. Requests to other owners
| to | request |
|---|---|
| rt-row-writer, rt-column-writer, rt-reading-writer | `legal-review-row.reach.readings` and `legal-review-column.reach.readings` name reading.s.waiting/.running, which the reading page does not define as part-way states: K19 blocks each part-way row on them (it already blocks `legal-review-row.add-from-watched-folders~legal-review-reading.s.*`). Either drop those reach rows (as I did for the table) or rt-reading-writer makes them part-way states. |
| rt-row-writer | `legal-review-row.unassign` has `started_by: [legal-review-table.share]`; `legal-review-row.add` started_by the three starts and duplicate. I cite legal-review-row.add.r.files-stay-in-the-table-only, .r.the-picker-lists-only-what-the-person-may-open, .r.pdf-doc-docx-only-anything-else, legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off. |
| rt-column-writer | I cite legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice; add-from-templates and add-first-columns are started_by legal-review-table.start-from-a-template (and the other two starts). |
| rt-chat-writer | ids I cite: conv.review-table-chat.r.one-message-is-answered-at-a-time, .r.never-for-a-non-legal-person, .r.every-choice-uses-the-existing-question-card, .r.a-review-person-acts-only-on-their-rows, .r.cant-add-columns-documents-instructions-rename, .r.share-change-roles-export-save-template, .r.archived-owner-legal-admins-clavia-still, .r.deleted-chat-stays-table-replaced-review, .x.archived-restore-it-to-change-it; legal-review-chat.open-a-table.t.archived, .t.deleted, .t.no-access; legal-review-chat.ask-for-documents.t.which-documents; legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen; kind.review-table-card.add-these-or-start-a-new-table, .put-these-documents-in-a-review-table; kind.review-home-message.search-across-documents; kind.review-chat-change. |
| rt-answer-writer | I cite `kind.legal-review-cell-status` (the list id) for the export Status. |
| rt-screens-writer (wave 3) | action cells: `screen.review-create-page.send` → `legal-review-chat.send-from-the-create-page, legal-review-table.start-from-a-template`; `screen.review-tables-list.row-mark-new`/`.row-mark-changed` carry the text rows of notice-changes. Controls I name, all in plan §5.1: screen.review-share-box.{done,export,export-format,tab-export,role,chip,add-more,share,general-access,copy-link}, screen.review-delete-dialog.{cancel,delete}, screen.review-rename-dialog.rename, screen.review-save-template-dialog.save, screen.review-table.{archived-note,archived-restore}, screen.review-tables-list.{row-duplicate,row-archive,row-restore}, screen.review-selection-bar.export. |
| rt-crosspart (wave 3) | part-1 action cells: `screen.composer.send` should add `legal-review-table.start-from-sent-documents` and `legal-review-table.rename` (rename by chat); `screen.question-card.option` should add `legal-review-table.start-from-a-search` (today it says `no action`). `canvas.l.review-table` (new): if its end-of-life cells are not n/a, my delete and archive pages need ripple rows for it; please make them `n/a: the canvas follows legal-review-chat.l.open-table` or tell me the answers. |
| rt-front-pages (wave 3) | decisions and their `changes` (K68): **dec.2026-11-30.review-table-roles**: archive.r.owner-and-legal-admins-only, archive.r.read-only-owner-legal-admins-only, delete.r.list-row-active-archived-owner-legal, delete.r.owner-and-legal-admins-only, duplicate.r.list-row-owner-edit-legal-admin, export.r.who-exports-what, export.r.owner-edit-legal-admins-export-whole, rename.r.pencil-beside-table-name-chat-owner, restore.r.list-row-archived-note-restore-table, share.r.who-shares, share.r.only-legal-people-legal-teams-can, share.r.add-people-teams-role-new-people, share.r.people-with-access-and-their-roles, share.r.general-access, start-from-a-search.r.a-legal-person-is-asked-with-the-card, legal-review-template.create.r.save-save-template-owner-edit-legal (all prefixed legal-review-table. unless named). **dec.2026-11-30.a-review-table-delete-is-for-good**: delete.r.asks-first-and-says-what-goes, .r.delete-name-deletes-table-answers-comments, .r.there-is-no-undo, .r.name-deleted-no-undo-table-leaves. **dec.2026-11-30.review-table-notices**: tell-new-people.r.only-people-newly-added-are-told, email-export.r.over-10000-cells-the-file-is-emailed. **dec.2026-11-30.only-pdf-doc-and-docx-become-rows**: start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows. Feature scope rows I name: the 14 homes of plan §4.1, plus out rows feat.review-table-share-and-export.scope.comments-and-history-in-exports and .scope.document-source (prose on export.md). actor.folder-watcher. The share-and-export feature's load/cost question should give the "usually within 10 minutes" target for the emailed export. |
| integrator | change note: add the ids of section 2; `legal-review-table.reach.readings` is gone (it was never in the plan). |

## 5. What still blocks on my pages (all forward ids or later waves)
- K03 / K08 / K78: decisions, feature scope rows, kinds and screen controls that wave 3 writes.
- K13 / K44: starts are screen controls the screens page (wave 3) defines; `actor.folder-watcher` (front pages).
- J3 / J4 / J9: journeys (wave 4).
- K54 chat-thread.remove~legal-review-chat.l.chat-thread: rt-crosspart (not my page).
- None of K12, K19, K21-K24, K26, K42, K43, K76, K93, K109 blocks on my pages now.

## 6. Ids I needed and did not find
- `legal-review-view.r.settings-kept-per-person-per-table` (named by the view page's link cell; I cite it on archive's ripple) — check it is defined on the view page.
- No code, no prototype in this worktree: no `today` row and no `proto:` quote anywhere.

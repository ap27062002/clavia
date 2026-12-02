# rt-thing-writer-a

Wave 1 of the Review tables run. Wrote the six thing pages the plan gives this owner, and this file.
Sources: the request only (`pm:request-2026-11-30-review-tables.md`); no `proto:` and no code quote
(no code does Review tables). Every rule is `decided` under dec.2026-10-27.pm-is-the-reference unless
named below, or a question is open. Every quote was checked to be one line of the request, with no `"`
and no ` · ` inside it.

## 1. Pages written

| page | rules | fields | states | links | conditions | questions opened |
|---|---|---|---|---|---|---|
| prd/part-10-review-tables/legal-review-table/00-about.md | 69 | 10 | 2 (active, archived) | 4 | 19 | 4 |
| prd/part-10-review-tables/legal-review-row/00-about.md | 13 | 15 | 0 (+1 part-way: s.assigned) | 5 | 1 | 4 |
| prd/part-10-review-tables/legal-review-column/00-about.md | 8 | 10 | 2 (preview, on-every-document) | 3 | 1 | 2 |
| prd/part-10-review-tables/legal-review-template/00-about.md | 5 | 6 | 0 | 1 | 1 | 1 |
| prd/part-10-review-tables/legal-review-watched-folder/00-about.md | 11 | 6 | 2 (watching, paused) | 1 | 0 | 3 |
| prd/part-10-review-tables/legal-review-view/00-about.md | 1 | 7 | 0 | 7 | 0 | 6 |

Every id plan §16.1 lists for these six pages is defined (checked by script). Ids added beyond the
plan: legal-review-table.f.created-on/.f.last-updated/.f.templates-used rows were in §2.2;
new: legal-review-row.c.is-assigned-to-them, legal-review-row.s.assigned, legal-review-row.l.added-by,
legal-review-column.c.may-mention, legal-review-column.s.preview, legal-review-column.s.on-every-document,
legal-review-template.c.may-see, legal-review-template.f.made-on, legal-review-view.l.width-columns,
.l.hidden-columns, .l.sort-column, .l.filter-columns, .l.filter-people, the reach rows
(legal-review-table.reach.readings, .reach.assigned-rows, legal-review-row.reach.readings,
legal-review-column.reach.readings), and the `.history.none` and `.keep.*` rows.

## 2. Rules by status

- decided: 107 (all). Under dec.2026-10-27.pm-is-the-reference except:
  - dec.2026-11-30.review-table-roles (plan §7.3, front-pages writes it): legal-review-table.r.for-the-legal-team-only,
    .two-things-decide-what-a-person-can-do, .the-owner-never-changes, .a-legal-admin-is-on-every-table,
    .what-each-role-can-do, .every-control-shows-only-to-who-may, .the-server-checks-every-action,
    .non-legal-people-never-see-a-table, .only-legal-people-and-teams-can-be-added,
    .archived-tables-only-for-owner-and-legal-admins; legal-review-row.r.a-review-person-works-only-on-their-rows.
  - dec.2026-11-30.vault-reads-as-the-repository: legal-review-table.r.vault-reads-as-the-repository.
- unknown: 0 rules. Open doors sit on fields and link cells instead (questions below).
- today / conflict: 0. No conflict rows: the decisions log is older and the description wins (noted in each page's section 13).

## 3. Questions opened (all `status: open`)

| id | page | door | level |
|---|---|---|---|
| q.legal-review-table-store | table | one-way (stored data), engineering | main |
| q.legal-review-table-the-chat-is-deleted | table | two-way | edge |
| q.legal-review-table-duplicate-keeps-templates-used | table | two-way | edge |
| q.legal-review-table-duplicate-an-archived-table | table | two-way | edge |
| q.legal-review-row-file-store | row | one-way (stored data, privacy), engineering | main |
| q.legal-review-row-repository-document-gone | row | one-way (deleting data) | edge |
| q.legal-review-row-added-by-and-on | row | two-way | edge |
| q.legal-review-row-a-removed-file-comes-back | row | two-way | edge |
| q.legal-review-column-who-reads-made-by-and-from-template | column | two-way | edge |
| q.legal-review-column-a-preview-column-in-a-duplicate | column | two-way | edge |
| q.legal-review-template-keep-and-erase | template | one-way (privacy, keep) | main |
| q.legal-review-watched-folder-on-duplicate | watched folder | two-way | edge |
| q.legal-review-watched-folder-the-folder-is-gone | watched folder | two-way | edge |
| q.legal-review-watched-folder-picked-twice | watched folder | two-way | edge |
| q.legal-review-view-where-kept | view | two-way, engineering (plan §7.2) | edge |
| q.legal-review-view-defaults | view | two-way | edge |
| q.legal-review-view-a-removed-column | view | two-way | edge |
| q.legal-review-view-on-duplicate | view | two-way | edge |
| q.legal-review-view-on-an-archived-table | view | two-way | edge |
| q.legal-review-view-when-a-person-leaves-the-table | view | one-way (privacy) | main |

## 4. Ids these pages name that other owners must define (K03 / K08 / K08b block until they exist)

- **front-pages (wave 3):** dec.2026-11-30.review-table-roles, dec.2026-11-30.vault-reads-as-the-repository,
  dec.2026-11-30.only-pdf-doc-and-docx-become-rows (named in legal-review-row.f.file-kind's meaning);
  the feature pages feat.review-tables-list, feat.review-table-start, feat.review-table-access,
  feat.review-table-screen, feat.review-table-share-and-export, feat.review-table-lifecycle,
  feat.review-table-documents, feat.review-table-assign, feat.review-table-columns,
  feat.review-table-templates, feat.review-table-filters; actor.folder-watcher.
  The review-table-roles decision's `changes` should list the rules above and every legal-review-table.c.may-* (K68).
- **rt-table-writer:** every legal-review-table.* action page of plan §4.1, plus these rule ids my link
  cells name (plan §16.1 fixes them): legal-review-table.duplicate.r.what-is-copied-and-what-is-not,
  .duplicate.r.not-copied-verifications-edits-flags-comments, .duplicate.r.named-name-copy-person-duplicates-owns,
  legal-review-table.delete.r.delete-name-deletes-table-answers-comments,
  legal-review-table.archive.r.keeps-answers-comments-history-sharing, .archive.r.stops-watching-folders,
  legal-review-table.share.r.general-access; and q.legal-review-table-delete-erases-added-files on delete.md
  (two of my link cells answer `unknown` with it); legal-review-template.create;
  legal-review-watched-folder.notice-changes; kinds-legal-review-share-role.md (kind.legal-review-share-role).
- **rt-row-writer:** every legal-review-row.* and legal-review-view.* action page; legal-review-row.add.t.over-the-document-limit,
  legal-review-row.add.r.documents-become-rows-end-table; q.legal-review-row-assignee-loses-access on assign.md;
  kinds-legal-review-source.md and kinds-legal-review-filter-condition.md (named in meanings).
- **rt-column-writer:** every legal-review-column.* action page; legal-review-column.add.t.column-limit,
  legal-review-column.remove.r.a-mention-becomes-plain-text, legal-review-column.add-from-templates.r.a-template-already-used-shows-added;
  kinds-legal-review-answer-type.md, kinds-legal-review-option-colour.md.
- **rt-crosspart:** kind.chat-artifact.review-table (named by legal-review-table.r.the-chat-shows-the-table-card);
  the two part-6 ripple rows legal-repository-document.delete~legal-review-row.l.repository-document and
  .erase-after-retention~legal-review-row.l.repository-document, answer `unknown q.legal-review-row-repository-document-gone` (K54 blocks now).
- **rt-thing-writer-b / rt-reading-writer:** already defined, and used here: legal-review-reading.l.table,
  .l.rows, .l.columns, .s.waiting, .s.running, legal-review-instruction.f.table, legal-review-chat.f.tables,
  legal-review-reading.update-changed-files (keep these ids).

## 5. Requests to the wave-2 owners of these pages and their action pages

- **K53 (ripple word = link cell word).** delete.md (legal-review-table.delete) ripple rows: `~legal-review-row.l.table` cascade,
  `~legal-review-column.l.table` cascade, `~legal-review-watched-folder.l.table` unknown q.legal-review-table-delete-erases-added-files,
  `~legal-review-view.l.table` unknown q.legal-review-table-delete-erases-added-files. archive.md: those four `keep`
  (folder: legal-review-table.archive.r.stops-watching-folders). legal-review-column.remove and .discard-preview:
  `~legal-review-column.l.mentions` clear, and `~legal-review-view.l.width-columns`, `.l.hidden-columns`, `.l.sort-column`,
  `.l.filter-columns` unknown q.legal-review-view-a-removed-column.
- **K18 (part-way rows).** The reach rows add part-way rows to every action of the table, the row and the column:
  one each for legal-review-reading.s.waiting and .s.running, and on table and row actions one for legal-review-row.s.assigned.
- **K109 (who-may fields).** Who-may rules name legal-review-table.f.people, .f.owner, .f.general-access, .f.status,
  legal-review-row.f.assignee, legal-review-template.f.owner, .f.all-legal and legal-review-view.f.person in `uses`:
  every action that writes these fields, or creates, updates or copies their thing, needs a rule naming the field.
- **depends on a field.** legal-review-column.l.mentions depends on legal-review-column.f.name (rename.md needs its ripple row);
  legal-review-view.l.sort-column and .l.filter-columns depend on legal-review-column.f.answer-type (edit.md and preview-again.md need ripple rows).
- **K110.** The states' `enters by` cells name action ids that are not pages yet (start-from-*, duplicate, archive, restore,
  preview, run-preview, assign, add-from-a-folder-service); K110 warns until they exist.

## 6. Things I could not settle from the request (each is a question above)

- Where a table, a row's file and a view are stored; how long a template is kept and what happens to a person's view
  and template when they leave (privacy).
- What Duplicate does with templates used, watched folders, views and a preview column; whether Duplicate is offered on an archived table.
- What a row's added-by and added-on, and a column's made-by and from-template, are read by (no screen shows them).
- A Repository document deleted under a row; a watched folder gone at the provider, picked twice, or a removed file put back.
- The view's defaults, whether a view may change on an archived table, and what a removed column does to views.

## 7. Check state

`check.py prd --changed` on the six pages: the only blocking items on them are forward ids (K03, K08,
K08b for the plan's decision, feature, action and rule ids above) and K54's two part-6 ripple rows owed
by rt-crosspart. K21, K24, K42, K43, K62 and K93 were hit and fixed on these pages. Report only:
R22 (5 rules whose sentence numbers, like "14:05", are inside a quoted message no quote can hold), R28
(template's owner has no erase path yet: q.legal-review-template-keep-and-erase).

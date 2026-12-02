---
id: chg.2026-12-02.review-tables-new-design
kind: change
title: Review tables brought in line with the new design of 2 Dec 2026, item by item as the PM decided
status: open
---

# Review tables brought in line with the new design of 2 Dec 2026, item by item as the PM decided

## 1. Why
Hitansh Chandra, for the PM team, asked on 2 Dec 2026 for every part of the Review tables book to be checked against
the new design (the review-tables part of the Clavia prototype of 2 Dec 2026), and decided each difference one by one.
His decisions are saved word for word in `prd-work/pm/request-2026-12-02-review-tables-new-design.md`. Where that
request and the 30 Nov request disagree, the 2 Dec request wins; where the design and the request disagree, the
request wins and the design will be updated. Every row below quotes it, and each change of behaviour names one of
the twenty `dec.2026-12-02.*` decision pages, all `decided_by: Hitansh Chandra`.

- **Kept as the book had it** (dec.2026-12-02.review-tables-follow-the-new-design): the Edit, Review and View roles;
  General access Restricted or Everyone in Legal; Archive and Restore in the list's row ⋯, an archived table read
  only; Preview on 5 and every preview rule, until the preview design of 3 Dec 2026 (a preview screen row with no
  home in the new Add columns menu is kept and marked waiting for it); the re-run Accept ✓ / Reject ✕; the Save as
  template dialog; the list's status counts and Last updated filter; the full filter; Clear sort; Show hidden
  columns and the toolbar's N hidden columns; the role note; the Archived · read only band with Restore; Full
  screen and × Close table; Say why you flagged it; @ mentions of a column. Deleting a table still asks first and is
  for good (dec.2026-11-30.a-review-table-delete-is-for-good stands).
- **Removed:** Start from the Repository as a way to start (the Repository stays in Add files and in Start in
  chat's search); Move left and Move right (columns move by dragging); the table switcher (a chat's tables open from
  their cards in the chat, and a chat may still hold several); the document view's Previous, Next and Done; Export
  of the ticked rows from the selection bar; the Remove column and Remove from table dialogs (both now act at once,
  with Undo for 10 seconds); Clause text; the Pick list names; the six option colours; the watched-folder bar; N
  assigned to you in the footer (the Assigned to filter stays); the Add template toolbar button; the Add columns
  dialog's Generate and Write tabs. A removed control keeps its screen row with `no action: gone: <decision>`.
- **Added:** the question-first Start in chat page (legal-review-chat.send-from-the-question-page) and Clavia's steps
  after it (legal-review-table.start-from-a-question: search, the ticked found list, the proposed column cards with
  ×); field-by-field template picking in both places; Verify all in this column
  (legal-review-answer.verify-all-in-a-column); the footer's progress and clickable count filters; Upload folder,
  OneDrive and Dropbox in Add files; the Not run cell status; the Yes / No type and Single select / Multi-select;
  the 12 option colours in order with Change colour; the list's Source column; Sync, which runs
  legal-review-row.add-from-watched-folders and legal-review-reading.update-changed-files together.
- **Re-worded where behaviour is unchanged** (request item 17): the toolbar, the column menu, the cell card, the
  document view's top line, the answers panel and the Share box.
- **No table versions** (dec.2026-12-02.no-table-versions): a change by chat is not saved as a new version.
- **Vault** is later work: Review a Vault and Save to Vault stay hidden until the Vault exists, and nothing is saved
  to the Repository (dec.2026-12-02.repository-is-import-only-and-the-vault-is-later).

The 30 Nov note chg.2026-11-30.review-tables-feature named ten rows that never shipped and are now gone (the two
remove dialogs' texts, the selection bar's export text and step, the Start from the Repository step, a Move left
example, a Create page example and a watched-folder bar example); they are taken out of it, and the rows it and the
two-way note named under ids since renamed are named by their new ids (each page's `old_ids` keeps the old one).
The prototype quote in q.legal-review-option-colour-the-turn named a 30 Nov source file the prototype swap deletes;
the question is answered by item 16 and no longer names it.

**Round 2 (2 Dec 2026).** Hitansh Chandra then answered, on question cards, every question the first write left
open ("Answers in chat (2 Dec 2026, round 2)" in the request), and each is carried in. Six are one-way doors and
decision pages: All sources is the Repository (the Vault once it exists), and an outside folder only when the
question names it (dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named); the OneDrive and
Dropbox pickers show only what the person may read (dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read);
their folders are watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched); columns have no conditions, so
a cell is Not run only where Clavia has not read it (dec.2026-12-02.no-column-conditions-in-this-version); the ways in
are stored on the table and a duplicate copies them (dec.2026-12-02.the-ways-in-are-kept-on-the-table); and a remove
asked of Clavia in the chat still asks on its confirm card, only the on-screen controls acting at once with Undo
(dec.2026-12-02.removing-by-chat-still-asks-first). The two-way answers take the recommended option under
dec.2026-10-27.pm-is-the-reference: Build table and answer makes the table; one proposed column holds the question;
Send opens a new chat; nothing found or too many as on Home; an example question sends at once; the export follows the
person's filters; the list shows N new only (its changed mark goes); ticks are kept per template, and the two
questions on it are merged; a mention of a field not picked becomes plain text; With AI and Manually are one dialog;
a new select starts with no options; the Yes / No details; Auto-renews and Signed by both take Yes / No; a 13th
option starts the colours again; the footer counts what the person sees and answers with open threads; Verify all in
this column shows off when nothing is left; the card shows every thread and View comments goes; OneDrive and Dropbox
show off with no connection; an uploaded folder takes the PDF, DOC and DOCX directly in it; Sync reads Sync N changed
documents with only changed files and is not shown with nothing new or changed.

Nothing here is built.


## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.review-reading.r.how-a-clause-text-answer-is-written | changed | conventions/review-reading.md | status removed |
| conv.review-reading.r.how-a-pick-list-answer-is-written | changed | conventions/review-reading.md | carried |
| conv.review-reading.r.how-a-yes-no-answer-is-written | added | conventions/review-reading.md | new |
| conv.review-reading.x.one-answer-of-each-type | changed | conventions/review-reading.md | carried |
| conv.review-table-chat.r.can-ask-whole-table-clavia-may | changed | conventions/review-table-chat.md | carried |
| actor.dropbox-picker | changed | part-0-front/actors.md | carried |
| actor.folder-watcher | changed | part-0-front/actors.md | carried |
| actor.onedrive-picker | changed | part-0-front/actors.md | carried |
| feat.review-table-documents | changed | part-0-front/features.md | carried |
| feat.review-table-start | changed | part-0-front/features.md | carried |
| word.not-run | added | part-0-front/glossary.md | new |
| word.review-column | changed | part-0-front/glossary.md | carried |
| word.sync | added | part-0-front/glossary.md | new |
| word.vault | changed | part-0-front/glossary.md | carried |
| word.watched-folder | changed | part-0-front/glossary.md | carried |
| feat.review-table-documents | changed | part-0-front/overview.md | carried |
| feat.review-table-start | changed | part-0-front/overview.md | carried |
| canvas.x.a-review-table-card-opens-beside | changed | part-1-chat/canvas/00-about.md | carried |
| feat.review-table-chat-answers.scope.which-ones | changed | part-10-review-tables/feature-review-table-chat-answers.md | carried |
| feat.review-table-chat.step.switch-table | changed | part-10-review-tables/feature-review-table-chat.md | carried |
| feat.review-table-columns.scope.add-column | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.add-columns-dialog | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.answer-types | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.column-menu | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.edit-column | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.generate | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.remove | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.reorder | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.scope.yes-no-type | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.step.generate | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.step.manually | added | part-10-review-tables/feature-review-table-columns.md | new |
| feat.review-table-columns.step.move | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.step.remove | changed | part-10-review-tables/feature-review-table-columns.md | carried |
| feat.review-table-columns.step.with-ai | added | part-10-review-tables/feature-review-table-columns.md | new |
| feat.review-table-comments.scope.comments-in-the-card | changed | part-10-review-tables/feature-review-table-comments.md | carried |
| feat.review-table-comments.scope.panel | changed | part-10-review-tables/feature-review-table-comments.md | carried |
| feat.review-table-documents | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.scope.add-files-menu | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.scope.intake-documents-and-more-sources | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.scope.pickers | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.scope.remove-rows | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.scope.sync | added | part-10-review-tables/feature-review-table-documents.md | new |
| feat.review-table-documents.scope.watched-folders | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.step.add-new-files | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.step.from-dropbox | added | part-10-review-tables/feature-review-table-documents.md | new |
| feat.review-table-documents.step.from-onedrive | added | part-10-review-tables/feature-review-table-documents.md | new |
| feat.review-table-documents.step.remove | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.step.remove-ticked | added | part-10-review-tables/feature-review-table-documents.md | new |
| feat.review-table-documents.step.update-changed-files | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-documents.step.upload-folder | added | part-10-review-tables/feature-review-table-documents.md | new |
| feat.review-table-documents.work.folder-changes | changed | part-10-review-tables/feature-review-table-documents.md | carried |
| feat.review-table-filters.scope.apply | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.scope.fields-and-conditions | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.scope.filter-builder | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.scope.hide | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.scope.sort | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.scope.wrap | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-filters.step.assigned-to-you | removed | part-10-review-tables/feature-review-table-filters.md | taken out |
| feat.review-table-filters.step.need-review | added | part-10-review-tables/feature-review-table-filters.md | new |
| feat.review-table-filters.step.wrap | changed | part-10-review-tables/feature-review-table-filters.md | carried |
| feat.review-table-lifecycle.scope.archive | changed | part-10-review-tables/feature-review-table-lifecycle.md | carried |
| feat.review-table-lifecycle.scope.delete | changed | part-10-review-tables/feature-review-table-lifecycle.md | carried |
| feat.review-table-lifecycle.scope.draft-and-publish | changed | part-10-review-tables/feature-review-table-lifecycle.md | carried |
| feat.review-table-lifecycle.scope.save-to-vault | changed | part-10-review-tables/feature-review-table-lifecycle.md | carried |
| feat.review-table-review.scope.answers-panel | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.document-switcher | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.document-view | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.edit | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.progress-line | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.review-mode | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.review-states | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.typed-answers | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.scope.verify-all-in-a-column | added | part-10-review-tables/feature-review-table-review.md | new |
| feat.review-table-review.step.filter-to-need-review | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-review.step.verify-all-in-a-column | added | part-10-review-tables/feature-review-table-review.md | new |
| q.feat-review-table-review-load-and-cost | changed | part-10-review-tables/feature-review-table-review.md | carried |
| feat.review-table-screen.scope.cell-card | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.cells | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.full-screen-and-close | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.header | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.layout | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.selection-bar | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.several-tables-in-one-chat | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.scope.table-switcher | added | part-10-review-tables/feature-review-table-screen.md | new |
| feat.review-table-screen.scope.toolbar | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-screen.step.switch-table | changed | part-10-review-tables/feature-review-table-screen.md | carried |
| feat.review-table-share-and-export.scope.export-who | changed | part-10-review-tables/feature-review-table-share-and-export.md | carried |
| feat.review-table-share-and-export.scope.general-access | changed | part-10-review-tables/feature-review-table-share-and-export.md | carried |
| feat.review-table-share-and-export.scope.share-tab | changed | part-10-review-tables/feature-review-table-share-and-export.md | carried |
| feat.review-table-share-and-export.scope.what-goes-in | changed | part-10-review-tables/feature-review-table-share-and-export.md | carried |
| feat.review-table-share-and-export.step.export-ticked | removed | part-10-review-tables/feature-review-table-share-and-export.md | taken out |
| feat.review-table-start.scope.create-page | changed | part-10-review-tables/feature-review-table-start.md | carried |
| feat.review-table-start.scope.from-the-create-page | changed | part-10-review-tables/feature-review-table-start.md | carried |
| feat.review-table-start.scope.from-the-repository-way | added | part-10-review-tables/feature-review-table-start.md | new |
| feat.review-table-start.scope.question-first | added | part-10-review-tables/feature-review-table-start.md | new |
| feat.review-table-start.scope.review-a-vault | changed | part-10-review-tables/feature-review-table-start.md | carried |
| feat.review-table-start.step.ask-a-question | added | part-10-review-tables/feature-review-table-start.md | new |
| feat.review-table-start.step.remove-a-proposed-column | added | part-10-review-tables/feature-review-table-start.md | new |
| feat.review-table-start.step.start-from-a-template | changed | part-10-review-tables/feature-review-table-start.md | carried |
| feat.review-table-start.step.start-from-the-repository | removed | part-10-review-tables/feature-review-table-start.md | taken out |
| feat.review-table-start.step.start-in-chat | changed | part-10-review-tables/feature-review-table-start.md | carried |
| feat.review-table-start.step.untick-a-document | added | part-10-review-tables/feature-review-table-start.md | new |
| feat.review-table-templates.scope.pick-at-start | changed | part-10-review-tables/feature-review-table-templates.md | carried |
| feat.review-table-templates.scope.pick-in-the-table | changed | part-10-review-tables/feature-review-table-templates.md | carried |
| feat.review-table-templates.scope.save-as-template | changed | part-10-review-tables/feature-review-table-templates.md | carried |
| feat.review-table-templates.step.add-in-the-table | changed | part-10-review-tables/feature-review-table-templates.md | carried |
| feat.review-table-templates.step.open-from-a-template | added | part-10-review-tables/feature-review-table-templates.md | new |
| feat.review-table-templates.step.pick-at-start | changed | part-10-review-tables/feature-review-table-templates.md | carried |
| feat.review-tables-list.scope.add-filter | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.scope.new-review-table-menu | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.scope.open-a-table | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.scope.source-column | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.scope.status-view | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.scope.table | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.step.new-review-table | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| feat.review-tables-list.step.open-at-new-files | changed | part-10-review-tables/feature-review-tables-list.md | carried |
| kind.legal-review-answer-event.verified | changed | part-10-review-tables/kinds-legal-review-answer-event.md | carried |
| kind.legal-review-answer-type.clause-text | changed | part-10-review-tables/kinds-legal-review-answer-type.md | carried |
| kind.legal-review-answer-type.free-text | changed | part-10-review-tables/kinds-legal-review-answer-type.md | carried |
| kind.legal-review-answer-type.pick-many | changed | part-10-review-tables/kinds-legal-review-answer-type.md | carried |
| kind.legal-review-answer-type.pick-one | changed | part-10-review-tables/kinds-legal-review-answer-type.md | carried |
| kind.legal-review-answer-type.yes-no | added | part-10-review-tables/kinds-legal-review-answer-type.md | new |
| q.legal-review-answer-type-yes-no-details | added | part-10-review-tables/kinds-legal-review-answer-type.md | new |
| kind.legal-review-cell-status | changed | part-10-review-tables/kinds-legal-review-cell-status.md | carried |
| kind.legal-review-cell-status.not-run | added | part-10-review-tables/kinds-legal-review-cell-status.md | new |
| kind.legal-review-cell-status.verified | changed | part-10-review-tables/kinds-legal-review-cell-status.md | carried |
| kind.legal-review-export-format | changed | part-10-review-tables/kinds-legal-review-export-format.md | carried |
| kind.legal-review-filter-condition.pick-conditions | changed | part-10-review-tables/kinds-legal-review-filter-condition.md | carried |
| kind.legal-review-filter-condition.state-conditions | changed | part-10-review-tables/kinds-legal-review-filter-condition.md | carried |
| kind.legal-review-filter-condition.text-conditions | changed | part-10-review-tables/kinds-legal-review-filter-condition.md | carried |
| kind.legal-review-option-colour | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.amber | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.blue | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.brown | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.green | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.grey | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.olive | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.purple | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.red | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.rose | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.sky | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.slate | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.teal | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| kind.legal-review-option-colour.terracotta | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-option-colour.violet | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| q.legal-review-option-colour-after-the-twelfth | added | part-10-review-tables/kinds-legal-review-option-colour.md | new |
| q.legal-review-option-colour-the-turn | changed | part-10-review-tables/kinds-legal-review-option-colour.md | carried |
| kind.legal-review-reading.new-rows | changed | part-10-review-tables/kinds-legal-review-reading.md | carried |
| kind.legal-review-reading.rerun-column | changed | part-10-review-tables/kinds-legal-review-reading.md | carried |
| kind.legal-review-reading.update-changed-files | changed | part-10-review-tables/kinds-legal-review-reading.md | carried |
| kind.legal-review-source.dropbox | added | part-10-review-tables/kinds-legal-review-source.md | new |
| kind.legal-review-source.google-drive | changed | part-10-review-tables/kinds-legal-review-source.md | carried |
| kind.legal-review-source.onedrive | added | part-10-review-tables/kinds-legal-review-source.md | new |
| kind.legal-review-source.repository | changed | part-10-review-tables/kinds-legal-review-source.md | carried |
| kind.legal-review-source.sharepoint | changed | part-10-review-tables/kinds-legal-review-source.md | carried |
| kind.legal-review-source.upload | changed | part-10-review-tables/kinds-legal-review-source.md | carried |
| kind.review-column-topic.auto-renews | changed | part-10-review-tables/kinds-review-column-topic.md | carried |
| kind.review-column-topic.change-of-control | changed | part-10-review-tables/kinds-review-column-topic.md | carried |
| kind.review-column-topic.our-side | changed | part-10-review-tables/kinds-review-column-topic.md | carried |
| kind.review-column-topic.signed-by-both | changed | part-10-review-tables/kinds-review-column-topic.md | carried |
| kind.review-column-topic.termination | changed | part-10-review-tables/kinds-review-column-topic.md | carried |
| q.review-column-topic-yes-no-columns | added | part-10-review-tables/kinds-review-column-topic.md | new |
| legal-review-answer | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.c.is-counted | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.f.verified-by | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.history.events | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.l.column | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.l.row | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.r.a-table-is-done-when-its-answers-are-verified | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.back-escape-returns-table-brings-back | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.counts-every-answer-columns-shown-person | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.each-card-tool-shows-only-to-who-may | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.escape-leaves-review-mode | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.one-entry-per-shown-column | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.pick-list-answer-tag-option-colour | removed | part-10-review-tables/legal-review-answer/00-about.md | taken out |
| legal-review-answer.r.previous-and-next-step-through-the-queue | changed | part-10-review-tables/legal-review-answer/00-about.md | status removed |
| legal-review-answer.r.review-mode-moves-by-the-documents-list | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.r.review-mode-toolbar-hover-review-answers | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.same-counts-used-chat-export-message | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.the-answer-head | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.the-answers-panel-head | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.the-document-switcher | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.the-document-views-top-line | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.r.the-footer-documents-columns-and-comments | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.r.under-grid-everyone-least-column-shown | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.what-a-cell-shows | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.r.when-no-answer-is-counted | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.s.not-yet-verified | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.s.verified | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.a-row-of-cells | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.a-stopped-column-is-not-run | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.x.grace-opens-the-document | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.lena-in-review-mode | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.lena-reviews-her-rows | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.ninas-counts-are-her-rows | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.no-answer-is-counted | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.supplier-renewals-is-done | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| legal-review-answer.x.the-counts-agree | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| q.legal-review-answer-a-renamed-option | changed | part-10-review-tables/legal-review-answer/00-about.md | carried |
| q.legal-review-answer-footer-comments-count | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| q.legal-review-answer-footer-documents-and-columns | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| q.legal-review-answer-not-run-for-a-column-condition | added | part-10-review-tables/legal-review-answer/00-about.md | new |
| legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer | changed | part-10-review-tables/legal-review-answer/accept-rerun.md | carried |
| legal-review-answer.accept-rerun.x.grace-accepts-1-apr | changed | part-10-review-tables/legal-review-answer/accept-rerun.md | carried |
| legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter | changed | part-10-review-tables/legal-review-answer/change-from-chat.md | carried |
| legal-review-answer.change-from-chat.t.not-one-of-the-options | changed | part-10-review-tables/legal-review-answer/change-from-chat.md | carried |
| legal-review-answer.change-from-chat.x.grace-asks-for-maybe | changed | part-10-review-tables/legal-review-answer/change-from-chat.md | carried |
| legal-review-answer.edit | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options | added | part-10-review-tables/legal-review-answer/edit.md | new |
| legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no | added | part-10-review-tables/legal-review-answer/edit.md | new |
| legal-review-answer.edit.r.double-click-edits-in-place | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.r.edit-turns-the-answer-into-its-field | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.r.free-text-clause-text-text | removed | part-10-review-tables/legal-review-answer/edit.md | taken out |
| legal-review-answer.edit.r.free-text-takes-any-text | added | part-10-review-tables/legal-review-answer/edit.md | new |
| legal-review-answer.edit.r.pick-list-options-ticks-many-new | removed | part-10-review-tables/legal-review-answer/edit.md | taken out |
| legal-review-answer.edit.x.grace-edits-the-notice-period | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.x.lena-edits-in-review-mode | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.x.matt-marks-not-applicable | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.edit.x.typed-answers-that-save | changed | part-10-review-tables/legal-review-answer/edit.md | carried |
| legal-review-answer.flag.r.flag-opens-the-comment-box | changed | part-10-review-tables/legal-review-answer/flag.md | carried |
| legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue | changed | part-10-review-tables/legal-review-answer/flag.md | carried |
| legal-review-answer.flag.x.lena-flags-in-review-mode | changed | part-10-review-tables/legal-review-answer/flag.md | carried |
| legal-review-answer.flag.x.matt-flags-brightline | changed | part-10-review-tables/legal-review-answer/flag.md | carried |
| legal-review-answer.read.x.clavia-reads-supplier-renewals | changed | part-10-review-tables/legal-review-answer/read.md | carried |
| legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading | changed | part-10-review-tables/legal-review-answer/reject-rerun.md | carried |
| legal-review-answer.remove-flag.x.grace-removes-matts-flag | changed | part-10-review-tables/legal-review-answer/remove-flag.md | carried |
| legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them | changed | part-10-review-tables/legal-review-answer/reread.md | carried |
| legal-review-answer.reread.x.grace-ticks-reread-verified | changed | part-10-review-tables/legal-review-answer/reread.md | carried |
| legal-review-answer.reread.x.matt-reruns-renewal-date | changed | part-10-review-tables/legal-review-answer/reread.md | carried |
| legal-review-answer.reread.x.ticked-and-it-reads-the-same | changed | part-10-review-tables/legal-review-answer/reread.md | carried |
| legal-review-answer.unverify.x.matt-unverifies-pylon | changed | part-10-review-tables/legal-review-answer/unverify.md | carried |
| legal-review-answer.verify-all-in-a-column | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.call-fails | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.changed-while-open | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.copy | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.deleted-link | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.empty-input | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.input-while-busy | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.outside | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.part-done | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.read-cap | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.read-only | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.same-time | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.server-check | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.time | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.k.who-may | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.t.n-answers-verified | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.x.nothing-left | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all-in-a-column.x.one-write-fails | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| q.legal-review-answer-verify-all-in-a-column-with-nothing-left | added | part-10-review-tables/legal-review-answer/verify-all-in-a-column.md | new |
| legal-review-answer.verify-all.r.hidden-columns-and-verify-all | changed | part-10-review-tables/legal-review-answer/verify-all.md | carried |
| q.legal-review-answer-many-answers-land-together | changed | part-10-review-tables/legal-review-answer/verify-all.md | carried |
| legal-review-answer.verify.r.in-review-mode-verify-moves-on | changed | part-10-review-tables/legal-review-answer/verify.md | carried |
| legal-review-answer.verify.t.everything-has-been-reviewed | changed | part-10-review-tables/legal-review-answer/verify.md | carried |
| legal-review-answer.verify.x.grace-verifies-pylon | changed | part-10-review-tables/legal-review-answer/verify.md | carried |
| legal-review-answer.verify.x.lena-clears-her-queue | changed | part-10-review-tables/legal-review-answer/verify.md | carried |
| legal-review-chat.f.chat-thread | changed | part-10-review-tables/legal-review-chat/00-about.md | carried |
| legal-review-chat.f.open-table | changed | part-10-review-tables/legal-review-chat/00-about.md | carried |
| legal-review-chat.f.tables | changed | part-10-review-tables/legal-review-chat/00-about.md | carried |
| legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | carried |
| legal-review-chat.open-a-table | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync | added | part-10-review-tables/legal-review-chat/open-a-table.md | new |
| legal-review-chat.open-a-table.r.a-new-or-changed-mark-opens-at-the-folder-bar | removed | part-10-review-tables/legal-review-chat/open-a-table.md | taken out |
| legal-review-chat.open-a-table.r.a-switch-mid-answer | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.naming-another-table-switches-to-it | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.r.one-chat-holds-several-tables | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.t.a-review-table-you-dont-have-access-to | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.t.deleted | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.back-from-history | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.closed-then-asked | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.lena-and-the-dpa-table | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.matt-opens-from-the-list | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.start-a-new-table-in-the-chat | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.switch-to-dpa-review | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.switch-while-clavia-answers | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.open-a-table.x.three-new-files | changed | part-10-review-tables/legal-review-chat/open-a-table.md | carried |
| legal-review-chat.point-to-the-control.r.export-use-share-export-top-table | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | carried |
| legal-review-chat.point-to-the-control.t.use-export | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | carried |
| legal-review-chat.point-to-the-control.x.share-export-and-save | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | carried |
| legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | carried |
| legal-review-chat.send-from-the-create-page.x.words-and-files | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | carried |
| legal-review-chat.send-from-the-create-page.x.words-only | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | carried |
| legal-review-chat.send-from-the-question-page | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.call-fails | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.changed-while-open | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.copy | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.deleted-link | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.empty-input | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.input-while-busy | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.lands-where | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.outside | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.outside-must-not-hold | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.outside-value | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.part-done | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.read-cap | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.same-time | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.server-check | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.time | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.k.who-may | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.r.where-the-question-goes | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.t.all-sources | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.t.ask-a-question | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-chat.send-from-the-question-page.x.only-spaces | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| q.legal-review-chat-question-page-examples-and-draft | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| q.legal-review-chat-question-page-opens-a-chat | added | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | new |
| legal-review-column.f.answer-type | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.f.from-template | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.f.made-by | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.f.options | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.f.position | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.keep.until-removed | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.l.mentions | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.r.made-by-people-or-by-clavia | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.r.typing-prompt-5-clavia-writes-lists | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.s.preview | changed | part-10-review-tables/legal-review-column/00-about.md | carried |
| legal-review-column.add-first-columns-from-the-request | changed | part-10-review-tables/legal-review-column/add-first-columns-from-the-request.md | carried |
| legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked | changed | part-10-review-tables/legal-review-column/add-first-columns-from-the-request.md | carried |
| legal-review-column.add-from-chat.x.a-most-favoured-nation-column | changed | part-10-review-tables/legal-review-column/add-from-chat.md | carried |
| legal-review-column.add-from-chat.x.a-notice-deadline | changed | part-10-review-tables/legal-review-column/add-from-chat.md | carried |
| legal-review-column.add-from-templates | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.k.bad-input | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.k.empty-input | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.k.time | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| legal-review-column.add-from-templates.r.a-template-already-used-shows-added | removed | part-10-review-tables/legal-review-column/add-from-templates.md | taken out |
| legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.r.who-adds-a-template | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.t.added | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.t.already-added | removed | part-10-review-tables/legal-review-column/add-from-templates.md | taken out |
| legal-review-column.add-from-templates.t.already-added-in-the-chat | removed | part-10-review-tables/legal-review-column/add-from-templates.md | taken out |
| legal-review-column.add-from-templates.t.already-in-the-table | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| legal-review-column.add-from-templates.t.already-in-the-table-in-the-chat | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| legal-review-column.add-from-templates.t.n-of-m-fields | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| legal-review-column.add-from-templates.t.template-not-found | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.grace-adds-nda-renewals | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.lena-has-no-add-template | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.nda-renewals-is-added | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.someone-elses-template | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.started-from-nda-renewals | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.the-template-is-already-added | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| legal-review-column.add-from-templates~legal-review-table.l.templates-used | changed | part-10-review-tables/legal-review-column/add-from-templates.md | carried |
| q.legal-review-template-a-picked-field-mentions-one-not-picked | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| q.legal-review-template-fields-from-several-templates | added | part-10-review-tables/legal-review-column/add-from-templates.md | new |
| legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns | changed | part-10-review-tables/legal-review-column/add-several.md | carried |
| legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added | changed | part-10-review-tables/legal-review-column/add-several.md | carried |
| legal-review-column.add-several.r.write-it-yourself-adds-to-the-list | changed | part-10-review-tables/legal-review-column/add-several.md | carried |
| legal-review-column.add-several.x.matt-adds-four | changed | part-10-review-tables/legal-review-column/add-several.md | carried |
| q.legal-review-column-with-ai-and-manually-in-one-dialog | added | part-10-review-tables/legal-review-column/add-several.md | new |
| legal-review-column.add | changed | part-10-review-tables/legal-review-column/add.md | carried |
| legal-review-column.add.r.a-new-select-starts-with-no-options | added | part-10-review-tables/legal-review-column/add.md | new |
| legal-review-column.add.r.each-option-has-a-colour | changed | part-10-review-tables/legal-review-column/add.md | carried |
| legal-review-column.add.r.pick-list-options-start-yes-and-no | removed | part-10-review-tables/legal-review-column/add.md | taken out |
| legal-review-column.add.t.column-limit | changed | part-10-review-tables/legal-review-column/add.md | carried |
| legal-review-column.add.x.an-auto-renews-pick-list | changed | part-10-review-tables/legal-review-column/add.md | carried |
| q.legal-review-column-select-options-start-with-yes-and-no | added | part-10-review-tables/legal-review-column/add.md | new |
| legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card | changed | part-10-review-tables/legal-review-column/change-from-chat.md | carried |
| legal-review-column.change-from-chat.x.from-the-end-date | changed | part-10-review-tables/legal-review-column/change-from-chat.md | carried |
| legal-review-column.change-from-chat.x.notice-period-to-a-number | changed | part-10-review-tables/legal-review-column/change-from-chat.md | carried |
| legal-review-column.discard-preview | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.discard-preview.t.removed-the-preview | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.discard-preview.x.grace-removes-one-preview | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.discard-preview.x.lena-cannot-discard | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.discard-preview~legal-review-answer.l.column | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| q.legal-review-column-discard-while-the-5-are-read | changed | part-10-review-tables/legal-review-column/discard-preview.md | carried |
| legal-review-column.edit.r.a-renamed-option-keeps-its-answers | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.r.cancel-save-re-run-prompt-type | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.r.column-still-preview-cancel-preview-again | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.r.owner-edit-legal-admin-column-menu | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.r.prompt-type-options-change-column-verified | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.x.an-option-renamed | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.x.grace-asks-for-days | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.x.lena-has-no-edit-column | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.x.matt-changes-a-colour | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.edit.x.matt-clears-the-prompt | changed | part-10-review-tables/legal-review-column/edit.md | carried |
| legal-review-column.generate-drafts | changed | part-10-review-tables/legal-review-column/generate-drafts.md | carried |
| legal-review-column.move | changed | part-10-review-tables/legal-review-column/move.md | carried |
| legal-review-column.move.k.numeric-range | changed | part-10-review-tables/legal-review-column/move.md | carried |
| legal-review-column.move.k.time | changed | part-10-review-tables/legal-review-column/move.md | carried |
| legal-review-column.move.r.move-left-and-right-from-the-menu | changed | part-10-review-tables/legal-review-column/move.md | status removed |
| legal-review-column.move.x.lena-cannot-drag | changed | part-10-review-tables/legal-review-column/move.md | carried |
| legal-review-column.move.x.matt-moves-left-twice | removed | part-10-review-tables/legal-review-column/move.md | taken out |
| legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again | changed | part-10-review-tables/legal-review-column/preview-again.md | carried |
| legal-review-column.preview-again.x.grace-asks-for-the-amount | changed | part-10-review-tables/legal-review-column/preview-again.md | carried |
| legal-review-column.preview-again.x.nina-sees-no-preview-again | changed | part-10-review-tables/legal-review-column/preview-again.md | carried |
| legal-review-column.remove | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.k.confirm-first | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.k.empty-input | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.k.server-check | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.k.who-may | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.r.a-mention-becomes-plain-text | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.r.asks-first-and-says-what-goes | removed | part-10-review-tables/legal-review-column/remove.md | taken out |
| legal-review-column.remove.r.goes-at-once-with-undo | added | part-10-review-tables/legal-review-column/remove.md | new |
| legal-review-column.remove.t.mention-note | removed | part-10-review-tables/legal-review-column/remove.md | taken out |
| legal-review-column.remove.t.remove-ask | removed | part-10-review-tables/legal-review-column/remove.md | taken out |
| legal-review-column.remove.t.removed | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.x.grace-removes-audit-rights | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.x.lena-has-no-remove | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove.x.removing-notice-period | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.remove~legal-review-answer.l.column | changed | part-10-review-tables/legal-review-column/remove.md | carried |
| legal-review-column.rename.x.renewal-date-becomes-end-date | changed | part-10-review-tables/legal-review-column/rename.md | carried |
| q.legal-review-column-rename-to-nothing | changed | part-10-review-tables/legal-review-column/rename.md | carried |
| legal-review-comment | changed | part-10-review-tables/legal-review-comment/00-about.md | carried |
| legal-review-comment.r.every-thread-shows-in-the-card | added | part-10-review-tables/legal-review-comment/00-about.md | new |
| legal-review-comment.r.opens-right-table-place-card-view | changed | part-10-review-tables/legal-review-comment/00-about.md | carried |
| legal-review-comment.r.the-document-view-has-no-comments | changed | part-10-review-tables/legal-review-comment/00-about.md | carried |
| legal-review-comment.r.the-recent-comment-on-the-card | removed | part-10-review-tables/legal-review-comment/00-about.md | taken out |
| legal-review-comment.x.three-threads | changed | part-10-review-tables/legal-review-comment/00-about.md | carried |
| q.legal-review-comment-what-the-card-shows | added | part-10-review-tables/legal-review-comment/00-about.md | new |
| legal-review-reading.rerun-after-an-instruction.x.no-date-column | changed | part-10-review-tables/legal-review-reading/rerun-after-an-instruction.md | carried |
| legal-review-reading.rerun.r.only-owner-edit-and-legal-admin | changed | part-10-review-tables/legal-review-reading/rerun.md | carried |
| legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | changed | part-10-review-tables/legal-review-reading/rerun.md | carried |
| legal-review-reading.rerun.t.rerun-column | changed | part-10-review-tables/legal-review-reading/rerun.md | carried |
| legal-review-reading.rerun.x.grace-reruns-liability-cap | changed | part-10-review-tables/legal-review-reading/rerun.md | carried |
| legal-review-reading.rerun.x.lena-cannot-rerun-a-column | changed | part-10-review-tables/legal-review-reading/rerun.md | carried |
| legal-review-reading.start.x.grace-reruns-while-matt-adds | changed | part-10-review-tables/legal-review-reading/start.md | carried |
| q.legal-review-reading-model-and-cost | changed | part-10-review-tables/legal-review-reading/start.md | carried |
| legal-review-reading.update-changed-files | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.k.empty-input | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.k.lands-where | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.k.numeric-range | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.k.time | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.r.ends-with-the-updated-box | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.r.only-who-may-change-documents | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.t.sync-reads-changed-files | added | part-10-review-tables/legal-review-reading/update-changed-files.md | new |
| legal-review-reading.update-changed-files.t.sync-reads-changed-filesd | added | part-10-review-tables/legal-review-reading/update-changed-files.md | new |
| legal-review-reading.update-changed-files.t.update | removed | part-10-review-tables/legal-review-reading/update-changed-files.md | taken out |
| legal-review-reading.update-changed-files.t.updated | removed | part-10-review-tables/legal-review-reading/update-changed-files.md | taken out |
| legal-review-reading.update-changed-files.x.a-changed-file-is-removed-first | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.x.grace-updates-one-changed-file | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-reading.update-changed-files.x.lena-has-no-bar | removed | part-10-review-tables/legal-review-reading/update-changed-files.md | taken out |
| legal-review-reading.update-changed-files.x.lena-has-no-sync | added | part-10-review-tables/legal-review-reading/update-changed-files.md | new |
| legal-review-reading.update-changed-files.x.pylon-v2-rejected | changed | part-10-review-tables/legal-review-reading/update-changed-files.md | carried |
| legal-review-row.f.file | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.f.file-version | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.f.folder-item | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.f.source | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.f.watched-folder | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.keep.until-removed | changed | part-10-review-tables/legal-review-row/00-about.md | carried |
| legal-review-row.add-as-rows | changed | part-10-review-tables/legal-review-row/add-as-rows.md | carried |
| legal-review-row.add-as-rows.k.call-fails | added | part-10-review-tables/legal-review-row/add-as-rows.md | new |
| legal-review-row.add-as-rows.k.part-done | added | part-10-review-tables/legal-review-row/add-as-rows.md | new |
| legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources | added | part-10-review-tables/legal-review-row/add-as-rows.md | new |
| legal-review-row.add-as-rows.x.nina-keeps-her-rows | changed | part-10-review-tables/legal-review-row/add-as-rows.md | carried |
| legal-review-row.add-as-rows.x.sharepoint-joins-the-sources | added | part-10-review-tables/legal-review-row/add-as-rows.md | new |
| legal-review-row.add-from-a-folder-service | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| legal-review-row.add-from-a-folder-service.r.what-a-folder-holds | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| legal-review-row.add-from-a-folder-service.x.no-dropbox-yet | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| legal-review-row.add-from-a-folder-service.x.priya-picks-from-dropbox | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| legal-review-row.add-from-a-folder-service~legal-review-watched-folder.l.table | changed | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | carried |
| q.legal-review-row-onedrive-and-dropbox-folders-watched | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| q.legal-review-row-onedrive-and-dropbox-whose-files | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| q.legal-review-row-onedrive-and-dropbox-without-a-connection | added | part-10-review-tables/legal-review-row/add-from-a-folder-service.md | new |
| legal-review-row.add-from-the-computer | changed | part-10-review-tables/legal-review-row/add-from-the-computer.md | carried |
| legal-review-row.add-from-the-computer.k.empty-input | changed | part-10-review-tables/legal-review-row/add-from-the-computer.md | carried |
| legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser | added | part-10-review-tables/legal-review-row/add-from-the-computer.md | new |
| legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds | added | part-10-review-tables/legal-review-row/add-from-the-computer.md | new |
| legal-review-row.add-from-the-computer.x.grace-uploads-a-folder | added | part-10-review-tables/legal-review-row/add-from-the-computer.md | new |
| q.legal-review-row-upload-folder-what-it-takes | added | part-10-review-tables/legal-review-row/add-from-the-computer.md | new |
| legal-review-row.add-from-the-repository.x.matt-adds-two-ndas | changed | part-10-review-tables/legal-review-row/add-from-the-repository.md | carried |
| legal-review-row.add-from-watched-folders | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.k.empty-input | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.k.server-check | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.k.who-may | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar | removed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | taken out |
| legal-review-row.add-from-watched-folders.r.sync-shows-its-count | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.r.sync-with-nothing-new | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.t.add-and-read-them | removed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | taken out |
| legal-review-row.add-from-watched-folders.t.sync-n-new-documents | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.x.grace-and-matt-both-press | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.x.nina-sees-no-bar | removed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | taken out |
| legal-review-row.add-from-watched-folders.x.nina-sees-no-sync | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.x.one-file-was-taken-out | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.x.only-a-changed-file | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.add-from-watched-folders.x.three-new-ndas | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| legal-review-row.add-from-watched-folders.x.while-a-rerun-reads | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| q.legal-review-row-a-new-file-gone-before-the-add | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| q.legal-review-row-add-and-read-them-twice | changed | part-10-review-tables/legal-review-row/add-from-watched-folders.md | carried |
| q.legal-review-row-sync-words | added | part-10-review-tables/legal-review-row/add-from-watched-folders.md | new |
| legal-review-row.assign.x.grace-assigns-the-brightline-rows | changed | part-10-review-tables/legal-review-row/assign.md | carried |
| legal-review-row.assign.x.row-2-goes-to-priya | changed | part-10-review-tables/legal-review-row/assign.md | carried |
| legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | changed | part-10-review-tables/legal-review-row/remove-from-chat.md | carried |
| legal-review-row.remove-from-chat.r.the-confirm-card-lists-them | changed | part-10-review-tables/legal-review-row/remove-from-chat.md | carried |
| legal-review-row.remove-from-chat~legal-review-answer.l.row | changed | part-10-review-tables/legal-review-row/remove-from-chat.md | carried |
| legal-review-row.remove | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.k.confirm-first | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.k.input-while-busy | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | removed | part-10-review-tables/legal-review-row/remove.md | taken out |
| legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | added | part-10-review-tables/legal-review-row/remove.md | new |
| legal-review-row.remove.r.several-rows-ask-first | removed | part-10-review-tables/legal-review-row/remove.md | taken out |
| legal-review-row.remove.r.several-rows-go-at-once | added | part-10-review-tables/legal-review-row/remove.md | new |
| legal-review-row.remove.t.n-documents-removed | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.t.remove-n-documents | removed | part-10-review-tables/legal-review-row/remove.md | taken out |
| legal-review-row.remove.t.remove-this-document | removed | part-10-review-tables/legal-review-row/remove.md | taken out |
| legal-review-row.remove.t.removed-from-the-table | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.x.grace-removes-the-gale-nda | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.x.matt-removes-four | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove.x.nina-loses-a-row | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove~legal-review-answer.l.row | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove~legal-review-row.l.assignee | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove~legal-review-row.l.repository-document | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove~legal-review-row.l.table | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-row.remove~legal-review-row.l.watched-folder | changed | part-10-review-tables/legal-review-row/remove.md | carried |
| legal-review-table | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.f.chat | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.f.created-on | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.f.name | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.f.owner | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.f.sources | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.f.templates-used | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.a-change-is-not-saved-as-a-new-version | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.r.close-table-hides-table-chat-takes | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.r.every-column-heading-sorts-first-click | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.full-screen-folds-chat-narrow-rail | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.header-section-top-toolbar-section-grid | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.new-review-table-offers-two-ways | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.r.the-changed-mark-on-the-list | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.r.the-source-column-lists-every-way | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.r.undo-stays-10-seconds | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.r.vault-reads-as-the-repository | removed | part-10-review-tables/legal-review-table/00-about.md | taken out |
| legal-review-table.r.watched-folder-marks-on-the-list | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.s.active | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.a-column-added-by-chat-is-no-version | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.x.add-from-repository | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.escape-closes-the-ways | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.matt-sees-two-ways | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.x.the-order-on-screen | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.three-new-for-matt | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.tom-sees-no-add-files | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.two-tables-one-chat | changed | part-10-review-tables/legal-review-table/00-about.md | carried |
| legal-review-table.x.uploaded-then-sharepoint | added | part-10-review-tables/legal-review-table/00-about.md | new |
| q.legal-review-table-changed-mark-on-the-list | added | part-10-review-tables/legal-review-table/00-about.md | new |
| q.legal-review-table-sources-kept | added | part-10-review-tables/legal-review-table/00-about.md | new |
| legal-review-table.archive.r.list-row-owner-legal-admins-only | changed | part-10-review-tables/legal-review-table/archive.md | carried |
| legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | changed | part-10-review-tables/legal-review-table/archive.md | carried |
| legal-review-table.archive.r.stops-watching-folders | changed | part-10-review-tables/legal-review-table/archive.md | carried |
| legal-review-table.archive.x.folders-paused | changed | part-10-review-tables/legal-review-table/archive.md | carried |
| legal-review-table.delete.r.asks-first-and-says-what-goes | changed | part-10-review-tables/legal-review-table/delete.md | carried |
| legal-review-table.duplicate | changed | part-10-review-tables/legal-review-table/duplicate.md | carried |
| legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | changed | part-10-review-tables/legal-review-table/duplicate.md | carried |
| legal-review-table.duplicate.r.what-is-copied-and-what-is-not | changed | part-10-review-tables/legal-review-table/duplicate.md | carried |
| legal-review-table.duplicate.x.the-copy-of-nda-renewals | changed | part-10-review-tables/legal-review-table/duplicate.md | carried |
| legal-review-table.duplicate~legal-review-table.l.templates-used | changed | part-10-review-tables/legal-review-table/duplicate.md | carried |
| legal-review-table.email-export.k.empty-input | changed | part-10-review-tables/legal-review-table/email-export.md | carried |
| legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed | changed | part-10-review-tables/legal-review-table/email-export.md | carried |
| legal-review-table.export | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.export.k.empty-input | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.export.r.export-is-a-tab-of-the-share-box | added | part-10-review-tables/legal-review-table/export.md | new |
| legal-review-table.export.r.export-tab-share-box-selection-bar | removed | part-10-review-tables/legal-review-table/export.md | taken out |
| legal-review-table.export.r.owner-edit-legal-admins-export-whole | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.export.r.rows-ticked-rows-exports-selected-rows | removed | part-10-review-tables/legal-review-table/export.md | taken out |
| legal-review-table.export.r.the-selection-bar-exports-the-ticked-rows | changed | part-10-review-tables/legal-review-table/export.md | status removed |
| legal-review-table.export.r.which-rows-go-in-the-file | added | part-10-review-tables/legal-review-table/export.md | new |
| legal-review-table.export.t.exported-to-excel-or-csv | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.export.t.exports-the-selected-rows | removed | part-10-review-tables/legal-review-table/export.md | taken out |
| legal-review-table.export.x.grace-exports-to-excel | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.export.x.grace-ticks-three-rows-and-exports | added | part-10-review-tables/legal-review-table/export.md | new |
| legal-review-table.export.x.three-ticked-rows | removed | part-10-review-tables/legal-review-table/export.md | taken out |
| q.legal-review-table-export-whole-table-rows | added | part-10-review-tables/legal-review-table/export.md | new |
| q.legal-review-table-export-with-no-rows | changed | part-10-review-tables/legal-review-table/export.md | carried |
| legal-review-table.restore.r.list-row-archived-note-restore-table | changed | part-10-review-tables/legal-review-table/restore.md | carried |
| legal-review-table.restore.x.matt-restores-old-ndas | changed | part-10-review-tables/legal-review-table/restore.md | carried |
| legal-review-table.share.r.add-people-role-new-people | changed | part-10-review-tables/legal-review-table/share.md | carried |
| legal-review-table.share.r.general-access | changed | part-10-review-tables/legal-review-table/share.md | carried |
| legal-review-table.share.r.who-shares | changed | part-10-review-tables/legal-review-table/share.md | carried |
| legal-review-table.start-from-a-question | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.call-fails | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.changed-while-open | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.copy | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.deleted-link | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.empty-input | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.input-while-busy | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.lands-where | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.lost-answer | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.outside | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.outside-must-not-hold | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.outside-value | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.part-done | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.read-cap | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.same-time | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.server-check | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.time | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.k.who-may | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.all-sources-is-searched | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.legal-people-only | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.r.which-columns-are-proposed | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.t.found-n-documents | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.t.ill-add-these-columns | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.a-named-folder-is-searched | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.grace-removes-governing-law | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.grace-unticks-two | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.nothing-found | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.nothing-left-ticked | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question.x.priya-has-no-page | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question~legal-review-row.s.assigned | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-question~legal-review-table.l.chat | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| q.legal-review-table-question-all-sources | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| q.legal-review-table-question-how-the-table-is-made | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| q.legal-review-table-question-nothing-or-too-many | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| q.legal-review-table-question-the-proposed-columns | added | part-10-review-tables/legal-review-table/start-from-a-question.md | new |
| legal-review-table.start-from-a-template | changed | part-10-review-tables/legal-review-table/start-from-a-template.md | carried |
| legal-review-table.start-from-a-template.r.each-chosen-template-becomes-a-chip | removed | part-10-review-tables/legal-review-table/start-from-a-template.md | taken out |
| legal-review-table.start-from-a-template.r.fields-of-several-templates | added | part-10-review-tables/legal-review-table/start-from-a-template.md | new |
| legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first | changed | part-10-review-tables/legal-review-table/start-from-a-template.md | carried |
| legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip | added | part-10-review-tables/legal-review-table/start-from-a-template.md | new |
| legal-review-table.start-from-a-template.x.fields-of-two-templates | added | part-10-review-tables/legal-review-table/start-from-a-template.md | new |
| legal-review-table.start-from-a-template.x.nda-renewals-and-dpas | changed | part-10-review-tables/legal-review-table/start-from-a-template.md | carried |
| legal-review-table.start-from-a-template~legal-review-table.l.templates-used | changed | part-10-review-tables/legal-review-table/start-from-a-template.md | carried |
| legal-review-table.start-from-found-documents | changed | part-10-review-tables/legal-review-table/start-from-found-documents.md | carried |
| legal-review-table.start-from-sent-documents | changed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | carried |
| legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows | changed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | carried |
| legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents | changed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | status removed |
| legal-review-table.start-from-sent-documents.x.create-page-with-two-uploads | removed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | taken out |
| legal-review-table.start-from-sent-documents.x.eight-dpas-from-the-repository | changed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | carried |
| legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat | changed | part-10-review-tables/legal-review-table/start-from-sent-documents.md | carried |
| legal-review-template.r.one-picker-in-two-places | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.r.the-picker-rows | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.grace-and-roger | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.nda-renewals | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.roger-leaves | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.seventy-templates | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.show-columns | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.x.two-ticked-at-the-start | changed | part-10-review-tables/legal-review-template/00-about.md | carried |
| legal-review-template.create.r.the-name-and-available-to-all-legal | changed | part-10-review-tables/legal-review-template/create.md | carried |
| legal-review-template.create.x.grace-saves-nda-renewals | changed | part-10-review-tables/legal-review-template/create.md | carried |
| legal-review-template.create.x.matt-makes-it-available-to-all | changed | part-10-review-tables/legal-review-template/create.md | carried |
| legal-review-view.f.sort | changed | part-10-review-tables/legal-review-view/00-about.md | carried |
| legal-review-view.filter | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.r.a-columns-kind-follows-its-type | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.r.assigned-to-me-is-a-filter | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.r.filtered-column-shows-filter-mark-header | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.r.how-values-compare | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.r.the-footer-counts-filter | added | part-10-review-tables/legal-review-view/filter.md | new |
| legal-review-view.filter.r.the-progress-line-buttons-filter | removed | part-10-review-tables/legal-review-view/filter.md | taken out |
| legal-review-view.filter.r.toolbar-filter-column-menu-filter-new | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.x.either-party-or-us-only | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.x.matt-filters-notice-period | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.filter.x.nina-clicks-assigned-to-you | removed | part-10-review-tables/legal-review-view/filter.md | taken out |
| legal-review-view.filter.x.nina-clicks-need-review | added | part-10-review-tables/legal-review-view/filter.md | new |
| q.legal-review-view-progress-buttons-and-other-rules | changed | part-10-review-tables/legal-review-view/filter.md | carried |
| legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters | changed | part-10-review-tables/legal-review-view/hide-column.md | carried |
| legal-review-view.hide-column.r.hidden-for-this-person-only | changed | part-10-review-tables/legal-review-view/hide-column.md | carried |
| legal-review-view.hide-column.x.grace-hides-governing-law | changed | part-10-review-tables/legal-review-view/hide-column.md | carried |
| legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them | changed | part-10-review-tables/legal-review-view/set-wrap.md | carried |
| legal-review-view.set-wrap.x.grace-wraps | changed | part-10-review-tables/legal-review-view/set-wrap.md | carried |
| legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all | changed | part-10-review-tables/legal-review-view/show-column.md | carried |
| legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares | changed | part-10-review-tables/legal-review-view/sort.md | carried |
| legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu | changed | part-10-review-tables/legal-review-view/sort.md | carried |
| legal-review-view.sort.t.sort-ascending | changed | part-10-review-tables/legal-review-view/sort.md | carried |
| legal-review-view.sort.t.sort-descending | changed | part-10-review-tables/legal-review-view/sort.md | carried |
| legal-review-view.sort.x.grace-sorts-by-renewal-date | changed | part-10-review-tables/legal-review-view/sort.md | carried |
| legal-review-watched-folder | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.f.changed-files | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.f.folder | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.f.new-files | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.f.provider | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.a-folder-picked-again-is-watched-once | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.a-gone-folder-changes-nothing | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.new-files-changed-files-removed-files | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.nothing-enters-by-itself | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.onedrive-and-dropbox-folders | added | part-10-review-tables/legal-review-watched-folder/00-about.md | new |
| legal-review-watched-folder.r.only-outside-service-folders-are-watched | added | part-10-review-tables/legal-review-watched-folder/00-about.md | new |
| legal-review-watched-folder.r.only-sharepoint-and-google-drive-folders-are-watched | removed | part-10-review-tables/legal-review-watched-folder/00-about.md | taken out |
| legal-review-watched-folder.r.the-bar-words | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | status removed |
| legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.the-table-remembers-the-folders | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.r.while-table-active-sharepoint-google-drive | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.x.a-dropbox-folder | added | part-10-review-tables/legal-review-watched-folder/00-about.md | new |
| legal-review-watched-folder.x.a-new-version | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.x.a-repository-search | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.x.both-together | removed | part-10-review-tables/legal-review-watched-folder/00-about.md | taken out |
| legal-review-watched-folder.x.nina-sees-no-bar | removed | part-10-review-tables/legal-review-watched-folder/00-about.md | taken out |
| legal-review-watched-folder.x.nina-sees-no-sync | added | part-10-review-tables/legal-review-watched-folder/00-about.md | new |
| legal-review-watched-folder.x.three-wait | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.x.two-arrived-meanwhile | changed | part-10-review-tables/legal-review-watched-folder/00-about.md | carried |
| legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.r.how-changes-are-noticed | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.t.m-changed | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.t.n-new | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.x.beta-nda-put-back | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.x.one-changed-file | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| legal-review-watched-folder.notice-changes.x.three-new-files | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| q.legal-review-watched-folder-a-new-file-of-another-type | changed | part-10-review-tables/legal-review-watched-folder/notice-changes.md | carried |
| screen.review-add-columns-dialog | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.add-to-list | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.generate | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.generate-box | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.name | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.options | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.preview-on-5 | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.prompt | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.tab-generate | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.tab-write | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-dialog.type | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-columns-menu | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.from-a-template | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.before-first-answer | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.dialogs | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.figures | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.how-records-open | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.keyboard | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.loads-in-pieces | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.speed | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.k.where-items-show | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.manually | added | screens/part-10-review-tables.md | new |
| screen.review-add-columns-menu.with-ai | added | screens/part-10-review-tables.md | new |
| screen.review-add-files-menu | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.dropbox | added | screens/part-10-review-tables.md | new |
| screen.review-add-files-menu.google-drive | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.k.figures | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.onedrive | added | screens/part-10-review-tables.md | new |
| screen.review-add-files-menu.repository | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.sharepoint | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.upload-files | changed | screens/part-10-review-tables.md | carried |
| screen.review-add-files-menu.upload-folder | added | screens/part-10-review-tables.md | new |
| screen.review-cell-card.accept | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.close | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.comment-box | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.edit | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.k.figures | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.reject | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.verify | changed | screens/part-10-review-tables.md | carried |
| screen.review-cell-card.view-comments | changed | screens/part-10-review-tables.md | carried |
| screen.review-colour-picker | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.colour | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.before-first-answer | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.dialogs | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.figures | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.how-records-open | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.keyboard | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.loads-in-pieces | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.speed | added | screens/part-10-review-tables.md | new |
| screen.review-colour-picker.k.where-items-show | added | screens/part-10-review-tables.md | new |
| screen.review-column-card | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-card.option-add | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-card.option-colour | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-card.preview | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-card.type | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.clear-sort | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.edit-column | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.filter | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.hide | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.k.dialogs | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.move-left | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.move-right | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.remove | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.remove-preview | added | screens/part-10-review-tables.md | new |
| screen.review-column-menu.rerun-column | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.show-hidden | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.sort-ascending | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.sort-descending | changed | screens/part-10-review-tables.md | carried |
| screen.review-column-menu.verify-all-in-this-column | added | screens/part-10-review-tables.md | new |
| screen.review-create-page | changed | screens/part-10-review-tables.md | carried |
| screen.review-create-page.ask-box | changed | screens/part-10-review-tables.md | carried |
| screen.review-create-page.send | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.answers-menu | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.assign | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.back | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.done | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.download | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.full-screen | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.next | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.previous | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.show-chat | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.switcher | changed | screens/part-10-review-tables.md | carried |
| screen.review-document-view.verify-all | changed | screens/part-10-review-tables.md | carried |
| screen.review-found-documents | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.before-first-answer | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.dialogs | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.figures | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.how-records-open | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.keyboard | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.loads-in-pieces | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.speed | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.k.where-items-show | added | screens/part-10-review-tables.md | new |
| screen.review-found-documents.tick | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.build | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.before-first-answer | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.dialogs | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.figures | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.how-records-open | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.keyboard | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.loads-in-pieces | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.speed | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.k.where-items-show | added | screens/part-10-review-tables.md | new |
| screen.review-proposed-columns.remove | added | screens/part-10-review-tables.md | new |
| screen.review-question-page | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.ask-box | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.back | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.example | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.before-first-answer | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.dialogs | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.figures | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.how-records-open | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.keyboard | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.loads-in-pieces | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.speed | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.k.where-items-show | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.scope | added | screens/part-10-review-tables.md | new |
| screen.review-question-page.send | added | screens/part-10-review-tables.md | new |
| screen.review-remove-column-dialog | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.cancel | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.before-first-answer | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.dialogs | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.figures | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.how-records-open | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.keyboard | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.loads-in-pieces | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.speed | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.k.where-items-show | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-column-dialog.remove | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.cancel | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.before-first-answer | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.dialogs | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.figures | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.how-records-open | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.keyboard | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.loads-in-pieces | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.speed | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.k.where-items-show | changed | screens/part-10-review-tables.md | carried |
| screen.review-remove-rows-dialog.remove | changed | screens/part-10-review-tables.md | carried |
| screen.review-repository-picker | changed | screens/part-10-review-tables.md | carried |
| screen.review-repository-picker.add | changed | screens/part-10-review-tables.md | carried |
| screen.review-save-template-dialog | changed | screens/part-10-review-tables.md | carried |
| screen.review-save-template-dialog.save | changed | screens/part-10-review-tables.md | carried |
| screen.review-selection-bar.export | changed | screens/part-10-review-tables.md | carried |
| screen.review-selection-bar.k.dialogs | changed | screens/part-10-review-tables.md | carried |
| screen.review-selection-bar.remove | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.add-more | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.add-people | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.copy-link | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.done | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.general-access | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.k.export-rows | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.person-role | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.role | changed | screens/part-10-review-tables.md | carried |
| screen.review-share-box.share | changed | screens/part-10-review-tables.md | carried |
| screen.review-side-panel | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.add-columns | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.add-files | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.add-template | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.archived-note | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.archived-restore | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.assign | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.cell | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.cell-edit-in-place | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.close | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.column-drag | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.filter | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.footer-counts | added | screens/part-10-review-tables.md | new |
| screen.review-table.footer-progress | added | screens/part-10-review-tables.md | new |
| screen.review-table.full-screen | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.hidden-columns | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.progress-assigned-to-you | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.progress-comments | added | screens/part-10-review-tables.md | new |
| screen.review-table.progress-flagged | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.progress-need-review | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.progress-verified | added | screens/part-10-review-tables.md | new |
| screen.review-table.rerun-box-show-changed | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.review-mode | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.role-note | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.row-remove | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.save | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.switcher | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.switcher-item | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.sync | added | screens/part-10-review-tables.md | new |
| screen.review-table.view-options | added | screens/part-10-review-tables.md | new |
| screen.review-table.watched-bar-add | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.watched-bar-update | changed | screens/part-10-review-tables.md | carried |
| screen.review-table.wrap-text | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.add-filter | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.col-documents | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.col-last-updated | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.col-owner | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.col-source | added | screens/part-10-review-tables.md | new |
| screen.review-tables-list.empty-new-review-table | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.new-review-table | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.new-start-from-a-template | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.new-start-from-the-repository | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.new-start-in-chat | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.row-archive | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.row-delete | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.row-mark-changed | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.row-mark-new | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.row-restore | changed | screens/part-10-review-tables.md | carried |
| screen.review-tables-list.status-option | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.add | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.add-columns | added | screens/part-10-review-tables.md | new |
| screen.review-template-picker.add-columns-new-table | added | screens/part-10-review-tables.md | new |
| screen.review-template-picker.chevron | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.field-tick | added | screens/part-10-review-tables.md | new |
| screen.review-template-picker.k.dialogs | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.k.how-records-open | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.select-all | added | screens/part-10-review-tables.md | new |
| screen.review-template-picker.template | added | screens/part-10-review-tables.md | new |
| screen.review-template-picker.tick | changed | screens/part-10-review-tables.md | carried |
| screen.review-template-picker.use | changed | screens/part-10-review-tables.md | carried |
| screen.review-toast.undo | changed | screens/part-10-review-tables.md | carried |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.review-tables-new-design
why: Hitansh Chandra, for the PM team, decided item by item on 2 Dec 2026 how part-10 meets the new review-tables design (prd-work/pm/request-2026-12-02-review-tables-new-design.md)
decisions: [dec.2026-12-02.a-cell-can-be-not-run, dec.2026-12-02.add-files-has-seven-ways, dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click, dec.2026-12-02.columns-move-only-by-dragging, dec.2026-12-02.export-is-for-the-whole-table, dec.2026-12-02.new-review-table-has-two-ways, dec.2026-12-02.no-table-switcher, dec.2026-12-02.no-table-versions, dec.2026-12-02.repository-is-import-only-and-the-vault-is-later, dec.2026-12-02.review-tables-follow-the-new-design, dec.2026-12-02.rows-and-columns-go-at-once-with-undo, dec.2026-12-02.seven-answer-types-with-yes-no, dec.2026-12-02.start-in-chat-is-question-first, dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named, dec.2026-12-02.sync-replaces-the-watched-folder-bar, dec.2026-12-02.templates-are-picked-field-by-field, dec.2026-12-02.the-document-view-has-no-previous-next-or-done, dec.2026-12-02.the-footer-shows-progress-and-count-filters, dec.2026-12-02.the-source-column-is-back, dec.2026-12-02.twelve-option-colours, dec.2026-12-02.verify-all-in-this-column]
added: [conv.review-reading.r.how-a-yes-no-answer-is-written, word.not-run, word.sync, feat.review-table-columns.step.manually, feat.review-table-columns.step.with-ai, feat.review-table-documents.scope.sync, feat.review-table-documents.step.from-dropbox, feat.review-table-documents.step.from-onedrive, feat.review-table-documents.step.remove-ticked, feat.review-table-documents.step.upload-folder, feat.review-table-filters.step.need-review, feat.review-table-review.scope.verify-all-in-a-column, feat.review-table-review.step.verify-all-in-a-column, feat.review-table-screen.scope.table-switcher, feat.review-table-start.scope.from-the-repository-way, feat.review-table-start.scope.question-first, feat.review-table-start.step.ask-a-question, feat.review-table-start.step.remove-a-proposed-column, feat.review-table-start.step.untick-a-document, feat.review-table-templates.step.open-from-a-template, kind.legal-review-answer-type.yes-no, q.legal-review-answer-type-yes-no-details, kind.legal-review-cell-status.not-run, kind.legal-review-option-colour.brown, kind.legal-review-option-colour.olive, kind.legal-review-option-colour.purple, kind.legal-review-option-colour.red, kind.legal-review-option-colour.rose, kind.legal-review-option-colour.sky, kind.legal-review-option-colour.slate, kind.legal-review-option-colour.teal, q.legal-review-option-colour-after-the-twelfth, kind.legal-review-source.dropbox, kind.legal-review-source.onedrive, q.review-column-topic-yes-no-columns, legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run, legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour, legal-review-answer.r.review-mode-moves-by-the-documents-list, legal-review-answer.r.the-document-views-top-line, legal-review-answer.r.the-footer-documents-columns-and-comments, legal-review-answer.x.a-stopped-column-is-not-run, q.legal-review-answer-footer-comments-count, q.legal-review-answer-footer-documents-and-columns, q.legal-review-answer-not-run-for-a-column-condition, legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options, legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no, legal-review-answer.edit.r.free-text-takes-any-text, legal-review-answer.verify-all-in-a-column, legal-review-answer.verify-all-in-a-column.k.call-fails, legal-review-answer.verify-all-in-a-column.k.changed-while-open, legal-review-answer.verify-all-in-a-column.k.copy, legal-review-answer.verify-all-in-a-column.k.deleted-link, legal-review-answer.verify-all-in-a-column.k.empty-input, legal-review-answer.verify-all-in-a-column.k.input-while-busy, legal-review-answer.verify-all-in-a-column.k.outside, legal-review-answer.verify-all-in-a-column.k.part-done, legal-review-answer.verify-all-in-a-column.k.read-cap, legal-review-answer.verify-all-in-a-column.k.read-only, legal-review-answer.verify-all-in-a-column.k.same-time, legal-review-answer.verify-all-in-a-column.k.server-check, legal-review-answer.verify-all-in-a-column.k.time, legal-review-answer.verify-all-in-a-column.k.who-may, legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none, legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify, legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it, legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified, legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column, legal-review-answer.verify-all-in-a-column.t.n-answers-verified, legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first, legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date, legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows, legal-review-answer.verify-all-in-a-column.x.nothing-left, legal-review-answer.verify-all-in-a-column.x.one-write-fails, q.legal-review-answer-verify-all-in-a-column-with-nothing-left, legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync, legal-review-chat.send-from-the-question-page, legal-review-chat.send-from-the-question-page.k.call-fails, legal-review-chat.send-from-the-question-page.k.changed-while-open, legal-review-chat.send-from-the-question-page.k.copy, legal-review-chat.send-from-the-question-page.k.deleted-link, legal-review-chat.send-from-the-question-page.k.empty-input, legal-review-chat.send-from-the-question-page.k.input-while-busy, legal-review-chat.send-from-the-question-page.k.lands-where, legal-review-chat.send-from-the-question-page.k.outside, legal-review-chat.send-from-the-question-page.k.outside-must-not-hold, legal-review-chat.send-from-the-question-page.k.outside-value, legal-review-chat.send-from-the-question-page.k.part-done, legal-review-chat.send-from-the-question-page.k.read-cap, legal-review-chat.send-from-the-question-page.k.same-time, legal-review-chat.send-from-the-question-page.k.server-check, legal-review-chat.send-from-the-question-page.k.time, legal-review-chat.send-from-the-question-page.k.who-may, legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft, legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question, legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out, legal-review-chat.send-from-the-question-page.r.where-the-question-goes, legal-review-chat.send-from-the-question-page.t.all-sources, legal-review-chat.send-from-the-question-page.t.ask-a-question, legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out, legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas, legal-review-chat.send-from-the-question-page.x.only-spaces, q.legal-review-chat-question-page-examples-and-draft, q.legal-review-chat-question-page-opens-a-chat, legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so, legal-review-column.add-from-templates.t.already-in-the-table, legal-review-column.add-from-templates.t.already-in-the-table-in-the-chat, legal-review-column.add-from-templates.t.n-of-m-fields, q.legal-review-template-a-picked-field-mentions-one-not-picked, q.legal-review-template-fields-from-several-templates, q.legal-review-column-with-ai-and-manually-in-one-dialog, legal-review-column.add.r.a-new-select-starts-with-no-options, q.legal-review-column-select-options-start-with-yes-and-no, legal-review-column.remove.r.goes-at-once-with-undo, legal-review-comment.r.every-thread-shows-in-the-card, q.legal-review-comment-what-the-card-shows, legal-review-reading.update-changed-files.t.sync-reads-changed-files, legal-review-reading.update-changed-files.t.sync-reads-changed-filesd, legal-review-reading.update-changed-files.x.lena-has-no-sync, legal-review-row.add-as-rows.k.call-fails, legal-review-row.add-as-rows.k.part-done, legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources, legal-review-row.add-as-rows.x.sharepoint-joins-the-sources, legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files, legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection, legal-review-row.add-from-a-folder-service.x.no-dropbox-yet, legal-review-row.add-from-a-folder-service.x.priya-picks-from-dropbox, q.legal-review-row-onedrive-and-dropbox-folders-watched, q.legal-review-row-onedrive-and-dropbox-whose-files, q.legal-review-row-onedrive-and-dropbox-without-a-connection, legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser, legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds, legal-review-row.add-from-the-computer.x.grace-uploads-a-folder, q.legal-review-row-upload-folder-what-it-takes, legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync, legal-review-row.add-from-watched-folders.r.sync-shows-its-count, legal-review-row.add-from-watched-folders.r.sync-with-nothing-new, legal-review-row.add-from-watched-folders.t.sync-n-new-documents, legal-review-row.add-from-watched-folders.x.nina-sees-no-sync, legal-review-row.add-from-watched-folders.x.only-a-changed-file, q.legal-review-row-sync-words, legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from, legal-review-row.remove.r.several-rows-go-at-once, legal-review-table.f.sources, legal-review-table.r.a-change-is-not-saved-as-a-new-version, legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later, legal-review-table.r.new-review-table-offers-two-ways, legal-review-table.r.the-changed-mark-on-the-list, legal-review-table.r.the-source-column-lists-every-way, legal-review-table.x.a-column-added-by-chat-is-no-version, legal-review-table.x.matt-sees-two-ways, legal-review-table.x.uploaded-then-sharepoint, q.legal-review-table-changed-mark-on-the-list, q.legal-review-table-sources-kept, legal-review-table.export.r.export-is-a-tab-of-the-share-box, legal-review-table.export.r.which-rows-go-in-the-file, legal-review-table.export.x.grace-ticks-three-rows-and-exports, q.legal-review-table-export-whole-table-rows, legal-review-table.start-from-a-question, legal-review-table.start-from-a-question.k.call-fails, legal-review-table.start-from-a-question.k.changed-while-open, legal-review-table.start-from-a-question.k.copy, legal-review-table.start-from-a-question.k.deleted-link, legal-review-table.start-from-a-question.k.empty-input, legal-review-table.start-from-a-question.k.input-while-busy, legal-review-table.start-from-a-question.k.lands-where, legal-review-table.start-from-a-question.k.lost-answer, legal-review-table.start-from-a-question.k.outside, legal-review-table.start-from-a-question.k.outside-must-not-hold, legal-review-table.start-from-a-question.k.outside-value, legal-review-table.start-from-a-question.k.part-done, legal-review-table.start-from-a-question.k.read-cap, legal-review-table.start-from-a-question.k.same-time, legal-review-table.start-from-a-question.k.server-check, legal-review-table.start-from-a-question.k.time, legal-review-table.start-from-a-question.k.who-may, legal-review-table.start-from-a-question.r.all-sources-is-searched, legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards, legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked, legal-review-table.start-from-a-question.r.legal-people-only, legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept, legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept, legal-review-table.start-from-a-question.r.which-columns-are-proposed, legal-review-table.start-from-a-question.t.found-n-documents, legal-review-table.start-from-a-question.t.ill-add-these-columns, legal-review-table.start-from-a-question.x.a-named-folder-is-searched, legal-review-table.start-from-a-question.x.grace-removes-governing-law, legal-review-table.start-from-a-question.x.grace-unticks-two, legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days, legal-review-table.start-from-a-question.x.nothing-found, legal-review-table.start-from-a-question.x.nothing-left-ticked, legal-review-table.start-from-a-question.x.priya-has-no-page, legal-review-table.start-from-a-question~legal-review-row.s.assigned, legal-review-table.start-from-a-question~legal-review-table.l.chat, q.legal-review-table-question-all-sources, q.legal-review-table-question-how-the-table-is-made, q.legal-review-table-question-nothing-or-too-many, q.legal-review-table-question-the-proposed-columns, legal-review-table.start-from-a-template.r.fields-of-several-templates, legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip, legal-review-table.start-from-a-template.x.fields-of-two-templates, legal-review-view.filter.r.the-footer-counts-filter, legal-review-view.filter.x.nina-clicks-need-review, legal-review-watched-folder.r.onedrive-and-dropbox-folders, legal-review-watched-folder.r.only-outside-service-folders-are-watched, legal-review-watched-folder.x.a-dropbox-folder, legal-review-watched-folder.x.nina-sees-no-sync, screen.review-add-columns-menu, screen.review-add-columns-menu.from-a-template, screen.review-add-columns-menu.k.before-first-answer, screen.review-add-columns-menu.k.dialogs, screen.review-add-columns-menu.k.figures, screen.review-add-columns-menu.k.how-records-open, screen.review-add-columns-menu.k.keyboard, screen.review-add-columns-menu.k.loads-in-pieces, screen.review-add-columns-menu.k.speed, screen.review-add-columns-menu.k.where-items-show, screen.review-add-columns-menu.manually, screen.review-add-columns-menu.with-ai, screen.review-add-files-menu.dropbox, screen.review-add-files-menu.onedrive, screen.review-add-files-menu.upload-folder, screen.review-colour-picker, screen.review-colour-picker.colour, screen.review-colour-picker.k.before-first-answer, screen.review-colour-picker.k.dialogs, screen.review-colour-picker.k.figures, screen.review-colour-picker.k.how-records-open, screen.review-colour-picker.k.keyboard, screen.review-colour-picker.k.loads-in-pieces, screen.review-colour-picker.k.speed, screen.review-colour-picker.k.where-items-show, screen.review-column-menu.remove-preview, screen.review-column-menu.verify-all-in-this-column, screen.review-found-documents, screen.review-found-documents.k.before-first-answer, screen.review-found-documents.k.dialogs, screen.review-found-documents.k.figures, screen.review-found-documents.k.how-records-open, screen.review-found-documents.k.keyboard, screen.review-found-documents.k.loads-in-pieces, screen.review-found-documents.k.speed, screen.review-found-documents.k.where-items-show, screen.review-found-documents.tick, screen.review-proposed-columns, screen.review-proposed-columns.build, screen.review-proposed-columns.k.before-first-answer, screen.review-proposed-columns.k.dialogs, screen.review-proposed-columns.k.figures, screen.review-proposed-columns.k.how-records-open, screen.review-proposed-columns.k.keyboard, screen.review-proposed-columns.k.loads-in-pieces, screen.review-proposed-columns.k.speed, screen.review-proposed-columns.k.where-items-show, screen.review-proposed-columns.remove, screen.review-question-page, screen.review-question-page.ask-box, screen.review-question-page.back, screen.review-question-page.example, screen.review-question-page.k.before-first-answer, screen.review-question-page.k.dialogs, screen.review-question-page.k.figures, screen.review-question-page.k.how-records-open, screen.review-question-page.k.keyboard, screen.review-question-page.k.loads-in-pieces, screen.review-question-page.k.speed, screen.review-question-page.k.where-items-show, screen.review-question-page.scope, screen.review-question-page.send, screen.review-table.footer-counts, screen.review-table.footer-progress, screen.review-table.progress-comments, screen.review-table.progress-verified, screen.review-table.sync, screen.review-table.view-options, screen.review-tables-list.col-source, screen.review-template-picker.add-columns, screen.review-template-picker.add-columns-new-table, screen.review-template-picker.field-tick, screen.review-template-picker.select-all, screen.review-template-picker.template]
changed: [conv.review-reading.r.how-a-clause-text-answer-is-written, conv.review-reading.r.how-a-pick-list-answer-is-written, conv.review-reading.x.one-answer-of-each-type, conv.review-table-chat.r.can-ask-whole-table-clavia-may, actor.dropbox-picker, actor.folder-watcher, actor.onedrive-picker, feat.review-table-documents, feat.review-table-start, word.review-column, word.vault, word.watched-folder, feat.review-table-documents, feat.review-table-start, canvas.x.a-review-table-card-opens-beside, feat.review-table-chat-answers.scope.which-ones, feat.review-table-chat.step.switch-table, feat.review-table-columns.scope.add-column, feat.review-table-columns.scope.add-columns-dialog, feat.review-table-columns.scope.answer-types, feat.review-table-columns.scope.column-menu, feat.review-table-columns.scope.edit-column, feat.review-table-columns.scope.generate, feat.review-table-columns.scope.remove, feat.review-table-columns.scope.reorder, feat.review-table-columns.scope.yes-no-type, feat.review-table-columns.step.generate, feat.review-table-columns.step.move, feat.review-table-columns.step.remove, feat.review-table-comments.scope.comments-in-the-card, feat.review-table-comments.scope.panel, feat.review-table-documents, feat.review-table-documents.scope.add-files-menu, feat.review-table-documents.scope.intake-documents-and-more-sources, feat.review-table-documents.scope.pickers, feat.review-table-documents.scope.remove-rows, feat.review-table-documents.scope.watched-folders, feat.review-table-documents.step.add-new-files, feat.review-table-documents.step.remove, feat.review-table-documents.step.update-changed-files, feat.review-table-documents.work.folder-changes, feat.review-table-filters.scope.apply, feat.review-table-filters.scope.fields-and-conditions, feat.review-table-filters.scope.filter-builder, feat.review-table-filters.scope.hide, feat.review-table-filters.scope.sort, feat.review-table-filters.scope.wrap, feat.review-table-filters.step.wrap, feat.review-table-lifecycle.scope.archive, feat.review-table-lifecycle.scope.delete, feat.review-table-lifecycle.scope.draft-and-publish, feat.review-table-lifecycle.scope.save-to-vault, feat.review-table-review.scope.answers-panel, feat.review-table-review.scope.document-switcher, feat.review-table-review.scope.document-view, feat.review-table-review.scope.edit, feat.review-table-review.scope.progress-line, feat.review-table-review.scope.review-mode, feat.review-table-review.scope.review-states, feat.review-table-review.scope.typed-answers, feat.review-table-review.step.filter-to-need-review, q.feat-review-table-review-load-and-cost, feat.review-table-screen.scope.cell-card, feat.review-table-screen.scope.cells, feat.review-table-screen.scope.full-screen-and-close, feat.review-table-screen.scope.header, feat.review-table-screen.scope.layout, feat.review-table-screen.scope.selection-bar, feat.review-table-screen.scope.several-tables-in-one-chat, feat.review-table-screen.scope.toolbar, feat.review-table-screen.step.switch-table, feat.review-table-share-and-export.scope.export-who, feat.review-table-share-and-export.scope.general-access, feat.review-table-share-and-export.scope.share-tab, feat.review-table-share-and-export.scope.what-goes-in, feat.review-table-start.scope.create-page, feat.review-table-start.scope.from-the-create-page, feat.review-table-start.scope.review-a-vault, feat.review-table-start.step.start-from-a-template, feat.review-table-start.step.start-in-chat, feat.review-table-templates.scope.pick-at-start, feat.review-table-templates.scope.pick-in-the-table, feat.review-table-templates.scope.save-as-template, feat.review-table-templates.step.add-in-the-table, feat.review-table-templates.step.pick-at-start, feat.review-tables-list.scope.add-filter, feat.review-tables-list.scope.new-review-table-menu, feat.review-tables-list.scope.open-a-table, feat.review-tables-list.scope.source-column, feat.review-tables-list.scope.status-view, feat.review-tables-list.scope.table, feat.review-tables-list.step.new-review-table, feat.review-tables-list.step.open-at-new-files, kind.legal-review-answer-event.verified, kind.legal-review-answer-type.clause-text, kind.legal-review-answer-type.free-text, kind.legal-review-answer-type.pick-many, kind.legal-review-answer-type.pick-one, kind.legal-review-cell-status, kind.legal-review-cell-status.verified, kind.legal-review-export-format, kind.legal-review-filter-condition.pick-conditions, kind.legal-review-filter-condition.state-conditions, kind.legal-review-filter-condition.text-conditions, kind.legal-review-option-colour, kind.legal-review-option-colour.amber, kind.legal-review-option-colour.blue, kind.legal-review-option-colour.green, kind.legal-review-option-colour.grey, kind.legal-review-option-colour.terracotta, kind.legal-review-option-colour.violet, q.legal-review-option-colour-the-turn, kind.legal-review-reading.new-rows, kind.legal-review-reading.rerun-column, kind.legal-review-reading.update-changed-files, kind.legal-review-source.google-drive, kind.legal-review-source.repository, kind.legal-review-source.sharepoint, kind.legal-review-source.upload, kind.review-column-topic.auto-renews, kind.review-column-topic.change-of-control, kind.review-column-topic.our-side, kind.review-column-topic.signed-by-both, kind.review-column-topic.termination, legal-review-answer, legal-review-answer.c.is-counted, legal-review-answer.f.verified-by, legal-review-answer.history.events, legal-review-answer.l.column, legal-review-answer.l.row, legal-review-answer.r.a-table-is-done-when-its-answers-are-verified, legal-review-answer.r.back-escape-returns-table-brings-back, legal-review-answer.r.counts-every-answer-columns-shown-person, legal-review-answer.r.each-card-tool-shows-only-to-who-may, legal-review-answer.r.escape-leaves-review-mode, legal-review-answer.r.one-entry-per-shown-column, legal-review-answer.r.previous-and-next-step-through-the-queue, legal-review-answer.r.review-mode-toolbar-hover-review-answers, legal-review-answer.r.same-counts-used-chat-export-message, legal-review-answer.r.the-answer-head, legal-review-answer.r.the-answers-panel-head, legal-review-answer.r.the-document-switcher, legal-review-answer.r.under-grid-everyone-least-column-shown, legal-review-answer.r.what-a-cell-shows, legal-review-answer.r.when-no-answer-is-counted, legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.x.a-row-of-cells, legal-review-answer.x.grace-opens-the-document, legal-review-answer.x.lena-in-review-mode, legal-review-answer.x.lena-reviews-her-rows, legal-review-answer.x.ninas-counts-are-her-rows, legal-review-answer.x.no-answer-is-counted, legal-review-answer.x.supplier-renewals-is-done, legal-review-answer.x.the-counts-agree, q.legal-review-answer-a-renamed-option, legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer, legal-review-answer.accept-rerun.x.grace-accepts-1-apr, legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter, legal-review-answer.change-from-chat.t.not-one-of-the-options, legal-review-answer.change-from-chat.x.grace-asks-for-maybe, legal-review-answer.edit, legal-review-answer.edit.r.double-click-edits-in-place, legal-review-answer.edit.r.edit-turns-the-answer-into-its-field, legal-review-answer.edit.x.grace-edits-the-notice-period, legal-review-answer.edit.x.lena-edits-in-review-mode, legal-review-answer.edit.x.matt-marks-not-applicable, legal-review-answer.edit.x.typed-answers-that-save, legal-review-answer.flag.r.flag-opens-the-comment-box, legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue, legal-review-answer.flag.x.lena-flags-in-review-mode, legal-review-answer.flag.x.matt-flags-brightline, legal-review-answer.read.x.clavia-reads-supplier-renewals, legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading, legal-review-answer.remove-flag.x.grace-removes-matts-flag, legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them, legal-review-answer.reread.x.grace-ticks-reread-verified, legal-review-answer.reread.x.matt-reruns-renewal-date, legal-review-answer.reread.x.ticked-and-it-reads-the-same, legal-review-answer.unverify.x.matt-unverifies-pylon, legal-review-answer.verify-all.r.hidden-columns-and-verify-all, q.legal-review-answer-many-answers-land-together, legal-review-answer.verify.r.in-review-mode-verify-moves-on, legal-review-answer.verify.t.everything-has-been-reviewed, legal-review-answer.verify.x.grace-verifies-pylon, legal-review-answer.verify.x.lena-clears-her-queue, legal-review-chat.f.chat-thread, legal-review-chat.f.open-table, legal-review-chat.f.tables, legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option, legal-review-chat.open-a-table, legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so, legal-review-chat.open-a-table.r.a-switch-mid-answer, legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line, legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made, legal-review-chat.open-a-table.r.naming-another-table-switches-to-it, legal-review-chat.open-a-table.r.one-chat-holds-several-tables, legal-review-chat.open-a-table.t.a-review-table-you-dont-have-access-to, legal-review-chat.open-a-table.t.deleted, legal-review-chat.open-a-table.x.back-from-history, legal-review-chat.open-a-table.x.closed-then-asked, legal-review-chat.open-a-table.x.lena-and-the-dpa-table, legal-review-chat.open-a-table.x.matt-opens-from-the-list, legal-review-chat.open-a-table.x.start-a-new-table-in-the-chat, legal-review-chat.open-a-table.x.switch-to-dpa-review, legal-review-chat.open-a-table.x.switch-while-clavia-answers, legal-review-chat.open-a-table.x.three-new-files, legal-review-chat.point-to-the-control.r.export-use-share-export-top-table, legal-review-chat.point-to-the-control.t.use-export, legal-review-chat.point-to-the-control.x.share-export-and-save, legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat, legal-review-chat.send-from-the-create-page.x.words-and-files, legal-review-chat.send-from-the-create-page.x.words-only, legal-review-column.f.answer-type, legal-review-column.f.from-template, legal-review-column.f.made-by, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.keep.until-removed, legal-review-column.l.mentions, legal-review-column.r.made-by-people-or-by-clavia, legal-review-column.r.typing-prompt-5-clavia-writes-lists, legal-review-column.s.preview, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-request.t.added-for-what-you-asked, legal-review-column.add-from-chat.x.a-most-favoured-nation-column, legal-review-column.add-from-chat.x.a-notice-deadline, legal-review-column.add-from-templates, legal-review-column.add-from-templates.k.bad-input, legal-review-column.add-from-templates.k.empty-input, legal-review-column.add-from-templates.k.time, legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added, legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice, legal-review-column.add-from-templates.r.who-adds-a-template, legal-review-column.add-from-templates.t.added, legal-review-column.add-from-templates.t.template-not-found, legal-review-column.add-from-templates.x.grace-adds-nda-renewals, legal-review-column.add-from-templates.x.lena-has-no-add-template, legal-review-column.add-from-templates.x.nda-renewals-is-added, legal-review-column.add-from-templates.x.someone-elses-template, legal-review-column.add-from-templates.x.started-from-nda-renewals, legal-review-column.add-from-templates.x.the-template-is-already-added, legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat, legal-review-column.add-from-templates~legal-review-table.l.templates-used, legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns, legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added, legal-review-column.add-several.r.write-it-yourself-adds-to-the-list, legal-review-column.add-several.x.matt-adds-four, legal-review-column.add, legal-review-column.add.r.each-option-has-a-colour, legal-review-column.add.t.column-limit, legal-review-column.add.x.an-auto-renews-pick-list, legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card, legal-review-column.change-from-chat.x.from-the-end-date, legal-review-column.change-from-chat.x.notice-period-to-a-number, legal-review-column.discard-preview, legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu, legal-review-column.discard-preview.t.removed-the-preview, legal-review-column.discard-preview.x.grace-removes-one-preview, legal-review-column.discard-preview.x.lena-cannot-discard, legal-review-column.discard-preview~legal-review-answer.l.column, q.legal-review-column-discard-while-the-5-are-read, legal-review-column.edit.r.a-renamed-option-keeps-its-answers, legal-review-column.edit.r.cancel-save-re-run-prompt-type, legal-review-column.edit.r.column-still-preview-cancel-preview-again, legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list, legal-review-column.edit.r.owner-edit-legal-admin-column-menu, legal-review-column.edit.r.prompt-type-options-change-column-verified, legal-review-column.edit.x.an-option-renamed, legal-review-column.edit.x.grace-asks-for-days, legal-review-column.edit.x.lena-has-no-edit-column, legal-review-column.edit.x.matt-changes-a-colour, legal-review-column.edit.x.matt-clears-the-prompt, legal-review-column.generate-drafts, legal-review-column.move, legal-review-column.move.k.numeric-range, legal-review-column.move.k.time, legal-review-column.move.r.move-left-and-right-from-the-menu, legal-review-column.move.x.lena-cannot-drag, legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again, legal-review-column.preview-again.x.grace-asks-for-the-amount, legal-review-column.preview-again.x.nina-sees-no-preview-again, legal-review-column.remove, legal-review-column.remove.k.confirm-first, legal-review-column.remove.k.empty-input, legal-review-column.remove.k.server-check, legal-review-column.remove.k.who-may, legal-review-column.remove.r.a-mention-becomes-plain-text, legal-review-column.remove.t.removed, legal-review-column.remove.x.grace-removes-audit-rights, legal-review-column.remove.x.lena-has-no-remove, legal-review-column.remove.x.removing-notice-period, legal-review-column.remove~legal-review-answer.l.column, legal-review-column.rename.x.renewal-date-becomes-end-date, q.legal-review-column-rename-to-nothing, legal-review-comment, legal-review-comment.r.opens-right-table-place-card-view, legal-review-comment.r.the-document-view-has-no-comments, legal-review-comment.x.three-threads, legal-review-reading.rerun-after-an-instruction.x.no-date-column, legal-review-reading.rerun.r.only-owner-edit-and-legal-admin, legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column, legal-review-reading.rerun.t.rerun-column, legal-review-reading.rerun.x.grace-reruns-liability-cap, legal-review-reading.rerun.x.lena-cannot-rerun-a-column, legal-review-reading.start.x.grace-reruns-while-matt-adds, q.legal-review-reading-model-and-cost, legal-review-reading.update-changed-files, legal-review-reading.update-changed-files.k.empty-input, legal-review-reading.update-changed-files.k.lands-where, legal-review-reading.update-changed-files.k.numeric-range, legal-review-reading.update-changed-files.k.time, legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update, legal-review-reading.update-changed-files.r.ends-with-the-updated-box, legal-review-reading.update-changed-files.r.only-who-may-change-documents, legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun, legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version, legal-review-reading.update-changed-files.x.a-changed-file-is-removed-first, legal-review-reading.update-changed-files.x.grace-updates-one-changed-file, legal-review-reading.update-changed-files.x.pylon-v2-rejected, legal-review-row.f.file, legal-review-row.f.file-version, legal-review-row.f.folder-item, legal-review-row.f.source, legal-review-row.f.watched-folder, legal-review-row.keep.until-removed, legal-review-row.add-as-rows, legal-review-row.add-as-rows.x.nina-keeps-her-rows, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched, legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick, legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker, legal-review-row.add-from-a-folder-service.r.what-a-folder-holds, legal-review-row.add-from-a-folder-service~legal-review-watched-folder.l.table, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-computer.k.empty-input, legal-review-row.add-from-the-repository.x.matt-adds-two-ndas, legal-review-row.add-from-watched-folders, legal-review-row.add-from-watched-folders.k.empty-input, legal-review-row.add-from-watched-folders.k.server-check, legal-review-row.add-from-watched-folders.k.who-may, legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out, legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column, legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once, legal-review-row.add-from-watched-folders.x.grace-and-matt-both-press, legal-review-row.add-from-watched-folders.x.one-file-was-taken-out, legal-review-row.add-from-watched-folders.x.three-new-ndas, legal-review-row.add-from-watched-folders.x.while-a-rerun-reads, q.legal-review-row-a-new-file-gone-before-the-add, q.legal-review-row-add-and-read-them-twice, legal-review-row.assign.x.grace-assigns-the-brightline-rows, legal-review-row.assign.x.row-2-goes-to-priya, legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo, legal-review-row.remove-from-chat.r.the-confirm-card-lists-them, legal-review-row.remove-from-chat~legal-review-answer.l.row, legal-review-row.remove, legal-review-row.remove.k.confirm-first, legal-review-row.remove.k.input-while-busy, legal-review-row.remove.t.n-documents-removed, legal-review-row.remove.t.removed-from-the-table, legal-review-row.remove.x.grace-removes-the-gale-nda, legal-review-row.remove.x.matt-removes-four, legal-review-row.remove.x.nina-loses-a-row, legal-review-row.remove~legal-review-answer.l.row, legal-review-row.remove~legal-review-row.l.assignee, legal-review-row.remove~legal-review-row.l.repository-document, legal-review-row.remove~legal-review-row.l.table, legal-review-row.remove~legal-review-row.l.watched-folder, legal-review-table, legal-review-table.f.chat, legal-review-table.f.created-on, legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.templates-used, legal-review-table.r.close-table-hides-table-chat-takes, legal-review-table.r.every-column-heading-sorts-first-click, legal-review-table.r.full-screen-folds-chat-narrow-rail, legal-review-table.r.header-section-top-toolbar-section-grid, legal-review-table.r.undo-stays-10-seconds, legal-review-table.r.watched-folder-marks-on-the-list, legal-review-table.s.active, legal-review-table.x.add-from-repository, legal-review-table.x.escape-closes-the-ways, legal-review-table.x.the-order-on-screen, legal-review-table.x.three-new-for-matt, legal-review-table.x.tom-sees-no-add-files, legal-review-table.x.two-tables-one-chat, legal-review-table.archive.r.list-row-owner-legal-admins-only, legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it, legal-review-table.archive.r.stops-watching-folders, legal-review-table.archive.x.folders-paused, legal-review-table.delete.r.asks-first-and-says-what-goes, legal-review-table.duplicate, legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders, legal-review-table.duplicate.r.what-is-copied-and-what-is-not, legal-review-table.duplicate.x.the-copy-of-nda-renewals, legal-review-table.duplicate~legal-review-table.l.templates-used, legal-review-table.email-export.k.empty-input, legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed, legal-review-table.export, legal-review-table.export.k.empty-input, legal-review-table.export.r.owner-edit-legal-admins-export-whole, legal-review-table.export.r.the-selection-bar-exports-the-ticked-rows, legal-review-table.export.t.exported-to-excel-or-csv, legal-review-table.export.x.grace-exports-to-excel, q.legal-review-table-export-with-no-rows, legal-review-table.restore.r.list-row-archived-note-restore-table, legal-review-table.restore.x.matt-restores-old-ndas, legal-review-table.share.r.add-people-role-new-people, legal-review-table.share.r.general-access, legal-review-table.share.r.who-shares, legal-review-table.start-from-a-template, legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first, legal-review-table.start-from-a-template.x.nda-renewals-and-dpas, legal-review-table.start-from-a-template~legal-review-table.l.templates-used, legal-review-table.start-from-found-documents, legal-review-table.start-from-sent-documents, legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows, legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents, legal-review-table.start-from-sent-documents.x.eight-dpas-from-the-repository, legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat, legal-review-template.r.one-picker-in-two-places, legal-review-template.r.the-picker-rows, legal-review-template.x.grace-and-roger, legal-review-template.x.nda-renewals, legal-review-template.x.roger-leaves, legal-review-template.x.seventy-templates, legal-review-template.x.show-columns, legal-review-template.x.two-ticked-at-the-start, legal-review-template.create.r.the-name-and-available-to-all-legal, legal-review-template.create.x.grace-saves-nda-renewals, legal-review-template.create.x.matt-makes-it-available-to-all, legal-review-view.f.sort, legal-review-view.filter, legal-review-view.filter.r.a-columns-kind-follows-its-type, legal-review-view.filter.r.assigned-to-me-is-a-filter, legal-review-view.filter.r.filtered-column-shows-filter-mark-header, legal-review-view.filter.r.how-values-compare, legal-review-view.filter.r.toolbar-filter-column-menu-filter-new, legal-review-view.filter.x.either-party-or-us-only, legal-review-view.filter.x.matt-filters-notice-period, q.legal-review-view-progress-buttons-and-other-rules, legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters, legal-review-view.hide-column.r.hidden-for-this-person-only, legal-review-view.hide-column.x.grace-hides-governing-law, legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them, legal-review-view.set-wrap.x.grace-wraps, legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all, legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares, legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu, legal-review-view.sort.t.sort-ascending, legal-review-view.sort.t.sort-descending, legal-review-view.sort.x.grace-sorts-by-renewal-date, legal-review-watched-folder, legal-review-watched-folder.f.changed-files, legal-review-watched-folder.f.folder, legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.provider, legal-review-watched-folder.r.a-folder-picked-again-is-watched-once, legal-review-watched-folder.r.a-gone-folder-changes-nothing, legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder, legal-review-watched-folder.r.new-files-changed-files-removed-files, legal-review-watched-folder.r.nothing-enters-by-itself, legal-review-watched-folder.r.the-bar-words, legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents, legal-review-watched-folder.r.the-table-remembers-the-folders, legal-review-watched-folder.r.while-table-active-sharepoint-google-drive, legal-review-watched-folder.x.a-new-version, legal-review-watched-folder.x.a-repository-search, legal-review-watched-folder.x.three-wait, legal-review-watched-folder.x.two-arrived-meanwhile, legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed, legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new, legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type, legal-review-watched-folder.notice-changes.r.how-changes-are-noticed, legal-review-watched-folder.notice-changes.t.m-changed, legal-review-watched-folder.notice-changes.t.n-new, legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder, legal-review-watched-folder.notice-changes.x.beta-nda-put-back, legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived, legal-review-watched-folder.notice-changes.x.one-changed-file, legal-review-watched-folder.notice-changes.x.three-new-files, q.legal-review-watched-folder-a-new-file-of-another-type, screen.review-add-columns-dialog, screen.review-add-columns-dialog.add-to-list, screen.review-add-columns-dialog.generate, screen.review-add-columns-dialog.generate-box, screen.review-add-columns-dialog.name, screen.review-add-columns-dialog.options, screen.review-add-columns-dialog.preview-on-5, screen.review-add-columns-dialog.prompt, screen.review-add-columns-dialog.tab-generate, screen.review-add-columns-dialog.tab-write, screen.review-add-columns-dialog.type, screen.review-add-files-menu, screen.review-add-files-menu.google-drive, screen.review-add-files-menu.k.figures, screen.review-add-files-menu.repository, screen.review-add-files-menu.sharepoint, screen.review-add-files-menu.upload-files, screen.review-cell-card.accept, screen.review-cell-card.close, screen.review-cell-card.comment-box, screen.review-cell-card.edit, screen.review-cell-card.k.figures, screen.review-cell-card.reject, screen.review-cell-card.verify, screen.review-cell-card.view-comments, screen.review-column-card, screen.review-column-card.option-add, screen.review-column-card.option-colour, screen.review-column-card.preview, screen.review-column-card.type, screen.review-column-menu, screen.review-column-menu.clear-sort, screen.review-column-menu.edit-column, screen.review-column-menu.filter, screen.review-column-menu.hide, screen.review-column-menu.k.dialogs, screen.review-column-menu.move-left, screen.review-column-menu.move-right, screen.review-column-menu.remove, screen.review-column-menu.rerun-column, screen.review-column-menu.show-hidden, screen.review-column-menu.sort-ascending, screen.review-column-menu.sort-descending, screen.review-create-page, screen.review-create-page.ask-box, screen.review-create-page.send, screen.review-document-view.answers-menu, screen.review-document-view.assign, screen.review-document-view.back, screen.review-document-view.done, screen.review-document-view.download, screen.review-document-view.full-screen, screen.review-document-view.next, screen.review-document-view.previous, screen.review-document-view.show-chat, screen.review-document-view.switcher, screen.review-document-view.verify-all, screen.review-remove-column-dialog, screen.review-remove-column-dialog.cancel, screen.review-remove-column-dialog.k.before-first-answer, screen.review-remove-column-dialog.k.dialogs, screen.review-remove-column-dialog.k.figures, screen.review-remove-column-dialog.k.how-records-open, screen.review-remove-column-dialog.k.keyboard, screen.review-remove-column-dialog.k.loads-in-pieces, screen.review-remove-column-dialog.k.speed, screen.review-remove-column-dialog.k.where-items-show, screen.review-remove-column-dialog.remove, screen.review-remove-rows-dialog, screen.review-remove-rows-dialog.cancel, screen.review-remove-rows-dialog.k.before-first-answer, screen.review-remove-rows-dialog.k.dialogs, screen.review-remove-rows-dialog.k.figures, screen.review-remove-rows-dialog.k.how-records-open, screen.review-remove-rows-dialog.k.keyboard, screen.review-remove-rows-dialog.k.loads-in-pieces, screen.review-remove-rows-dialog.k.speed, screen.review-remove-rows-dialog.k.where-items-show, screen.review-remove-rows-dialog.remove, screen.review-repository-picker, screen.review-repository-picker.add, screen.review-save-template-dialog, screen.review-save-template-dialog.save, screen.review-selection-bar.export, screen.review-selection-bar.k.dialogs, screen.review-selection-bar.remove, screen.review-share-box.add-more, screen.review-share-box.add-people, screen.review-share-box.copy-link, screen.review-share-box.done, screen.review-share-box.general-access, screen.review-share-box.k.export-rows, screen.review-share-box.person-role, screen.review-share-box.role, screen.review-share-box.share, screen.review-side-panel, screen.review-table.add-columns, screen.review-table.add-files, screen.review-table.add-template, screen.review-table.archived-note, screen.review-table.archived-restore, screen.review-table.assign, screen.review-table.cell, screen.review-table.cell-edit-in-place, screen.review-table.close, screen.review-table.column-drag, screen.review-table.filter, screen.review-table.full-screen, screen.review-table.hidden-columns, screen.review-table.progress-assigned-to-you, screen.review-table.progress-flagged, screen.review-table.progress-need-review, screen.review-table.rerun-box-show-changed, screen.review-table.review-mode, screen.review-table.role-note, screen.review-table.row-remove, screen.review-table.save, screen.review-table.switcher, screen.review-table.switcher-item, screen.review-table.watched-bar-add, screen.review-table.watched-bar-update, screen.review-table.wrap-text, screen.review-tables-list.add-filter, screen.review-tables-list.col-documents, screen.review-tables-list.col-last-updated, screen.review-tables-list.col-owner, screen.review-tables-list.empty-new-review-table, screen.review-tables-list.new-review-table, screen.review-tables-list.new-start-from-a-template, screen.review-tables-list.new-start-from-the-repository, screen.review-tables-list.new-start-in-chat, screen.review-tables-list.row-archive, screen.review-tables-list.row-delete, screen.review-tables-list.row-mark-changed, screen.review-tables-list.row-mark-new, screen.review-tables-list.row-restore, screen.review-tables-list.status-option, screen.review-template-picker, screen.review-template-picker.add, screen.review-template-picker.chevron, screen.review-template-picker.k.dialogs, screen.review-template-picker.k.how-records-open, screen.review-template-picker.tick, screen.review-template-picker.use, screen.review-toast.undo]
removed: [feat.review-table-filters.step.assigned-to-you, feat.review-table-share-and-export.step.export-ticked, feat.review-table-start.step.start-from-the-repository, legal-review-answer.r.pick-list-answer-tag-option-colour, legal-review-answer.edit.r.free-text-clause-text-text, legal-review-answer.edit.r.pick-list-options-ticks-many-new, legal-review-chat.open-a-table.r.a-new-or-changed-mark-opens-at-the-folder-bar, legal-review-column.add-from-templates.r.a-template-already-used-shows-added, legal-review-column.add-from-templates.t.already-added, legal-review-column.add-from-templates.t.already-added-in-the-chat, legal-review-column.add.r.pick-list-options-start-yes-and-no, legal-review-column.move.x.matt-moves-left-twice, legal-review-column.remove.r.asks-first-and-says-what-goes, legal-review-column.remove.t.mention-note, legal-review-column.remove.t.remove-ask, legal-review-comment.r.the-recent-comment-on-the-card, legal-review-reading.update-changed-files.t.update, legal-review-reading.update-changed-files.t.updated, legal-review-reading.update-changed-files.x.lena-has-no-bar, legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar, legal-review-row.add-from-watched-folders.t.add-and-read-them, legal-review-row.add-from-watched-folders.x.nina-sees-no-bar, legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from, legal-review-row.remove.r.several-rows-ask-first, legal-review-row.remove.t.remove-n-documents, legal-review-row.remove.t.remove-this-document, legal-review-table.r.vault-reads-as-the-repository, legal-review-table.export.r.export-tab-share-box-selection-bar, legal-review-table.export.r.rows-ticked-rows-exports-selected-rows, legal-review-table.export.t.exports-the-selected-rows, legal-review-table.export.x.three-ticked-rows, legal-review-table.start-from-a-template.r.each-chosen-template-becomes-a-chip, legal-review-table.start-from-sent-documents.x.create-page-with-two-uploads, legal-review-view.filter.r.the-progress-line-buttons-filter, legal-review-view.filter.x.nina-clicks-assigned-to-you, legal-review-watched-folder.r.only-sharepoint-and-google-drive-folders-are-watched, legal-review-watched-folder.x.both-together, legal-review-watched-folder.x.nina-sees-no-bar]
```

The rows are written in full on their pages.

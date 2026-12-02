---
id: dec.2026-12-02.review-tables-follow-the-new-design
kind: decision
title: Review tables take the new design's words where behaviour is unchanged, and keep what the PM kept
status: agreed
---

# Review tables take the new design's words where behaviour is unchanged, and keep what the PM kept

## 1. Question
Where the new design of 2 Dec 2026 and the book differ only in words, or the design leaves out something the book has, which wins?

## 2. Choice

```decision
id: dec.2026-12-02.review-tables-follow-the-new-design
question: Where the new design of 2 Dec 2026 and the book differ only in words, or the design leaves out something the book has, which wins?
options: [take the design's words, and keep each item the PM kept even where the design does not draw it | follow the design everywhere, dropping what it does not draw | keep the book's words]
chosen: take the design's words, and keep each item the PM kept even where the design does not draw it
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "Wording from the new design, where the behaviour is unchanged:" and pm:request-2026-12-02-review-tables-new-design.md "Keep Edit, Review and View." and pm:request-2026-12-02-review-tables-new-design.md "Keep Restricted, or Everyone in Legal." and pm:request-2026-12-02-review-tables-new-design.md "Keep it as the PRD has it:" and pm:request-2026-12-02-review-tables-new-design.md "**Preview on 5 stays** as the PRD has it." and pm:request-2026-12-02-review-tables-new-design.md "Kept, though the design does not draw them yet:".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-screen.scope.header, feat.review-table-screen.scope.toolbar, feat.review-table-share-and-export.scope.share-tab, feat.review-table-share-and-export.scope.general-access, feat.review-table-filters.scope.filter-builder, feat.review-table-columns.scope.add-columns-dialog, legal-review-view.hide-column.r.hidden-for-this-person-only, legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them, legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu, legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all, legal-review-template.create.r.the-name-and-available-to-all-legal, legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer, legal-review-answer.flag.r.flag-opens-the-comment-box, legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading, legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column, legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns, legal-review-column.add-several.r.write-it-yourself-adds-to-the-list, legal-review-column.edit.r.owner-edit-legal-admin-column-menu, screen.review-add-columns-menu, screen.review-add-columns-dialog, screen.review-column-card.preview, screen.review-add-columns-dialog.tab-generate, screen.review-add-columns-dialog.tab-write, screen.review-add-columns-dialog.preview-on-5, screen.review-add-columns-menu.k.where-items-show, legal-review-answer.accept-rerun.t.history-accepted, legal-review-answer.flag.t.say-why, legal-review-answer.reject-rerun.t.history-kept, legal-review-column.add-several.t.added-to-the-list, legal-review-reading.rerun.t.rerun-column, legal-review-reading.rerun~legal-review-reading.l.columns, legal-review-reading.rerun~legal-review-reading.l.started-by, legal-review-reading.rerun~legal-review-reading.l.table, legal-review-view.hide-column.t.column-hidden, legal-review-view.hide-column~legal-review-view.l.hidden-columns, legal-review-view.set-wrap.t.wrap-text, legal-review-view.show-column.t.n-hidden-columns, legal-review-view.show-column~legal-review-view.l.hidden-columns, legal-review-view.sort.t.clear-sort, legal-review-view.sort.t.sort-ascending, legal-review-view.sort~legal-review-view.l.sort-column]
may_change_if: the 3 Dec 2026 preview design changes the Add columns menu again
```

## 3. Why
Hitansh Chandra decided item by item which wins (items 1, 2, 4, 6, the last bullet of 12, 13 Kept and 17). Roles stay Edit, Review and View; general access stays Restricted or Everyone in Legal; Archive and Restore stay; preview rules stay until the 3 Dec design; the re-run Accept / Reject and the Save as template dialog stay; the list counts and Last updated filter, the full filter, Clear sort, Show hidden columns, the role note, the archived band, Full screen, Close table, Say why you flagged it and @ mentions stay. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).

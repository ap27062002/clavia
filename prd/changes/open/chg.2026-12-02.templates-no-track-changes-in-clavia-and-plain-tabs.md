---
id: chg.2026-12-02.templates-no-track-changes-in-clavia-and-plain-tabs
kind: change
title: No Track changes in Clavia's own editor, and the template page's side tabs with no counts
status: open
---

# No Track changes in Clavia's own editor, and the template page's side tabs with no counts

## 1. Why
Hitansh Chandra, for the PM team, on 2026-12-02, asked whether the template page follows the book or the
design (clavia-ten.vercel.app/#templates) on the Track changes control and on the side tabs' counts: "Follow
the design", and then "Showing button is not the correct way, please update that in PRD, remove the button
from there, raise a ticket as well as update in PRD" (word for word in
`prd-work/pm/request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md`). It is
dec.2026-12-02.no-track-changes-in-the-clavia-editor and dec.2026-12-02.template-side-tabs-show-no-counts.

Clavia's own .docx editor has no Track changes: no button or toggle on the template page, for anyone. In
Clavia mode every typed change goes straight into the draft. A suggested change comes only from Word's own
tracked changes made in the template's Word file, in Word mode. This reverses his answer of 2026-11-27 to
q.legal-template-tracked-changes-in-the-clavia-editor: legal-template.update.r.tracked-changes-in-the-clavia-editor
is kept as removed, and legal-template.update.r.no-track-changes-in-the-clavia-editor says what holds now.
Accept and Reject of suggestions from Word stay as they were. The side panel's tabs read "Fields", "Details"
and "Activity", with no counts, which replaces the request's "Fields (N)" and "Activity (N)"
(pm:request-2026-11-26-templates.md "**Left:** the side panel with three tabs — **Fields (N)**, **Details**, **Activity (N)**.").
The ticket he asked for is raised outside the book (LB-1777).

Not done here: the proof rows of prd/proofs.md that name the removed rule or read the tabs with counts
(proof.tp-tracked-changes-in-clavias-editor-make-a-waiting-suggestion,
proof.template-page-side-panel-tabs-and-one-side-open, proof.template-page-a-fresh-template-shows-its-empty-pieces)
are agreed rows, which write-proofs rewrites; they are left for its next run.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.update.r.no-track-changes-in-the-clavia-editor | added | part-3-templates/legal-template/update.md | new, decided by Hitansh Chandra's answer of 2026-12-02 |
| legal-template.update.r.tracked-changes-in-the-clavia-editor | changed | part-3-templates/legal-template/update.md | status removed, kept for its history: Clavia's editor has no Track changes |
| legal-template-suggestion.create~legal-template-suggestion.l.author | changed | part-3-templates/legal-template-suggestion/create.md | under the new decision; the author is the person Word names |
| legal-template.update.r.the-owner-and-legal-admins-type-straight-in | changed | part-3-templates/legal-template/update.md | no "unless tracked changes are on" |
| legal-template.update.r.an-editors-typing-goes-into-the-draft | changed | part-3-templates/legal-template/update.md | no "unless tracked changes are on" |
| legal-template.update.x.matt-types-thirty-days | changed | part-3-templates/legal-template/update.md | no Track changes button in the editor |
| legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | changed | part-3-templates/legal-template-suggestion/create.md | Word's tracked changes only; its source on Clavia's editor replaced |
| legal-template-suggestion.create | changed | part-3-templates/legal-template-suggestion/create.md | legal-template.update no longer starts it; section 1 |
| legal-template-suggestion | changed | part-3-templates/legal-template-suggestion/00-about.md | made in Word only; shown in Clavia's editor when left from Word mode |
| legal-template.c.may-suggest | changed | part-3-templates/legal-template/00-about.md | a tracked change in the Word file only |
| q.legal-template-tracked-changes-in-the-clavia-editor | changed | part-3-templates/legal-template/00-about.md | answer replaced on 2026-12-02: the second option |
| legal-template.r.the-side-panel | changed | part-3-templates/legal-template/00-about.md | the tabs carry no counts |
| legal-template.x.a-wider-panel | changed | part-3-templates/legal-template/00-about.md | the tabs read "Fields", "Details", "Activity" |
| feat.template-page.scope.layout | changed | part-3-templates/feature-template-page.md | the tabs carry no counts |
| feat.template-page.scope.wording | changed | part-3-templates/feature-template-page.md | no Track changes in Clavia's editor |
| feat.template-review.scope.suggested-changes | changed | part-3-templates/feature-template-review.md | nothing typed in Clavia mode is a suggestion |
| screen.template-page.tab-fields | changed | screens/part-3-templates.md | reads "Fields", with no count |
| screen.template-page.tab-details | changed | screens/part-3-templates.md | source no longer quotes the counts |
| screen.template-page.tab-activity | changed | screens/part-3-templates.md | reads "Activity", with no count |
| screen.template-page.wording | changed | screens/part-3-templates.md | no Track changes button in Clavia mode |
| dec.2026-12-02.no-track-changes-in-the-clavia-editor | added | decisions/dec.2026-12-02.no-track-changes-in-the-clavia-editor.md | new |
| dec.2026-12-02.template-side-tabs-show-no-counts | added | decisions/dec.2026-12-02.template-side-tabs-show-no-counts.md | new |
| (journey) | changed | journeys.md | not a book row: journey.ana-changes-the-nda-through-its-chat: Lena finds no Track changes in Clavia's editor and her change goes into the draft; the step where it waited as her suggestion is gone, and the steps after it move up by one |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.templates-no-track-changes-in-clavia-and-plain-tabs
why: Hitansh Chandra asked that the template page follow the design: no Track changes button in Clavia's own editor, and no counts on the side tabs
decisions: [dec.2026-12-02.no-track-changes-in-the-clavia-editor, dec.2026-12-02.template-side-tabs-show-no-counts]
added: [legal-template.update.r.no-track-changes-in-the-clavia-editor, dec.2026-12-02.no-track-changes-in-the-clavia-editor, dec.2026-12-02.template-side-tabs-show-no-counts]
changed: [legal-template.update.r.tracked-changes-in-the-clavia-editor, legal-template-suggestion.create~legal-template-suggestion.l.author, legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.x.matt-types-thirty-days, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create, legal-template-suggestion, legal-template.c.may-suggest, q.legal-template-tracked-changes-in-the-clavia-editor, legal-template.r.the-side-panel, legal-template.x.a-wider-panel, feat.template-page.scope.layout, feat.template-page.scope.wording, feat.template-review.scope.suggested-changes, screen.template-page.tab-fields, screen.template-page.tab-details, screen.template-page.tab-activity, screen.template-page.wording]
removed: []
```

The rows are written in the book as section 2 gives them. Nothing here is built; the note stays open until
LB-1777 is built.

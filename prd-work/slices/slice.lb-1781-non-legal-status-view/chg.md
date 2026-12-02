---
id: chg.2026-12-02.lb-1781-non-legal-status-view
kind: change
title: A Non-legal person's status view drops the rows with no template in them
slice: slice.lb-1781-non-legal-status-view
status: open
---

# A Non-legal person's status view drops the rows with no template in them

## 1. Why
Atlas LB-1781 (parent LB-1587, Type Bug, Dev Category UI): a Non-legal person who may see no draft or
archived template still reads "Draft 0" and "Archived 0" in the Templates status menu. Hitansh Chandra
decided on 2026-12-02 that those rows are hidden from them, and kept while a template of that status is
shared with them (prd-work/pm/request-2026-12-02-templates-status-menus.md "Hide these details from them",
dec.2026-12-02.non-legal-status-view-hides-draft-and-archived). The book already carries the rule and the
screen row; the code must follow them. Vinay Khatri answered four questions the build raised on
2026-12-02 (prd-work/pm/request-2026-12-02-lb-1781-status-view-questions.md "Q2 -> 1"), so the rule
and the screen row also say what the view does when the row it names has gone, and the four proof rows
below carry them. Nothing stored, sent or deleted changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.the-status-view-counts | changed | part-3-templates/legal-template/00-about.md | target text kept for the rows; added: the menu's search box is named "Search status", all four rows show before the first read and after a failed one, and a person on a view whose row is gone is put back on All Status; why: d.01, d.02, t.02, gap rule-differs:legal-template.r.the-status-view-counts.lb-1781 |
| screen.templates-list.status-option | changed | screens/part-3-templates.md | target text kept for the rows; added: all four rows until the first read answers and after a read that fails, and the fall back to All Status; why: d.01, d.02, t.01, t.06, gap rule-differs:screen.templates-list.status-option.lb-1781 |
| dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding | added | decisions/dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding.md | new: Vinay Khatri's four answers |
| proof.list-a-view-whose-row-is-gone-falls-back-to-all-status | added | proofs.md | new |
| proof.list-the-status-view-before-the-first-read-answers-and-after-a-failed-one | added | proofs.md | new |
| proof.list-the-status-menu-search-box-is-named-search-status | added | proofs.md | new |
| proof.list-the-toolbars-icon-buttons-take-the-prototypes-padding | added | proofs.md | new |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1781-non-legal-status-view
why: a Non-legal person's status menu offered Draft 0 and Archived 0; the book text is kept and the code follows it
decisions: [dec.2026-12-02.non-legal-status-view-hides-draft-and-archived, dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding]
added: [dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding, proof.list-a-view-whose-row-is-gone-falls-back-to-all-status, proof.list-the-status-view-before-the-first-read-answers-and-after-a-failed-one, proof.list-the-status-menu-search-box-is-named-search-status, proof.list-the-toolbars-icon-buttons-take-the-prototypes-padding]
changed: [legal-template.r.the-status-view-counts, screen.templates-list.status-option]
removed: []
```

### part-3-templates/legal-template/00-about.md, 9. Always-true rules

#### legal-template.r.the-status-view-counts · The status view and its counts
**The system shall** offer a single-choice status view, All Status (the default), Draft, Published and Archived, each with its mark and the number of templates the person may see in it, with a search box at the top of the menu named "Search status", and shall make the button read the chosen view, and shall offer a Non-legal person only All Status and Published, and the Draft or the Archived row only while they are on the share list of a template that row holds (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts). Until the first list read has answered, and after a read that failed, **the system shall** offer all four rows, each with a count of 0 or the last number it read. **While** the person is on a view whose row they are no longer offered, **the system shall** put them back on All Status (dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding).

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.templates-list.status-option | All Status, Draft, Published or Archived, each with its mark and count; a Non-legal person gets All Status and Published, and Draft or Archived only while one is shared with them (legal-template.r.the-status-view-counts); all four rows until the first list read answers and after a read that fails, each count 0 or the last number read, and a person left on a view whose row is gone is put back on All Status | ours: the status menu, one row each | no action: shows that view at once (legal-template.r.all-status-shows-archived-too) | actor.lawyer, actor.legal-admin, actor.requester: everyone signed in | pm:request-2026-11-26-templates.md "All Status shows every template the person may see, archived ones included." · pm:request-2026-12-02-lb-1781-status-view-questions.md "Q3 -> 1" |

---
id: chg.2026-12-02.lb-1778-status-menus-offer-only-allowed
kind: change
title: The Status cell and the Status row in Details offer only the allowed changes
slice: slice.lb-1778-status-menus-offer-only-allowed
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The Status cell and the Status row in Details offer only the allowed changes

## 1. Why
Atlas LB-1778: the Status cell on the Templates list and the Status row in Details draw every
status, so a Draft is offered Published and picking it answers "Use Publish to publish this
template." Hitansh Chandra answered on 2026-12-02 that a change that is not allowed is not offered
at all (dec.2026-12-02.status-menus-offer-only-allowed-changes, two-way), and the book's rule and
both control rows already read that way. The book text is kept; the code follows it: the one
StatusMenu the list's Status cell and Details' Status row both open offers Archived for a Draft or
a Published template and Draft (Restore) for an Archived one, and the three refusal messages stay
as the server's answer to a change sent anyway from a page left open or a direct call. Nothing
stored, sent or deleted changes; no new row and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.only-the-allowed-status-changes-are-offered | changed | part-3-templates/legal-template/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-template.r.only-the-allowed-status-changes-are-offered.lb-1778, d.01, t.01 |
| screen.templates-list.status-cell-option | changed | screens/part-3-templates.md | target text kept; the code must follow it; why: rule-differs:screen.templates-list.status-cell-option.lb-1778, t.01, t.02 |
| screen.template-page.detail-status-option | changed | screens/part-3-templates.md | target text kept; the code must follow it; why: d.02, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1778-status-menus-offer-only-allowed
why: Atlas LB-1778; the decided rule and both control rows are kept and the code follows them: the Status menus offer only the allowed changes
decisions: [dec.2026-12-02.status-menus-offer-only-allowed-changes]
added: []
changed: [legal-template.r.only-the-allowed-status-changes-are-offered, screen.templates-list.status-cell-option, screen.template-page.detail-status-option]
removed: []
```

### part-3-templates/legal-template/00-about.md, 9. Always-true rules

#### legal-template.r.only-the-allowed-status-changes-are-offered · Only the status changes that make sense are offered
**When** the owner or a Legal Admin opens the Status cell of a template's row or the Status row in its Details, **the system shall** offer only the changes allowed for its status, Archived for a Draft or a Published template and Draft (Restore) for an Archived one, and never offer Published on a Draft, Draft on a Published template or Published on an Archived one; **if** such a change is sent anyway, from a page left open or a direct call, **then the system shall** refuse it on the server with "Use Publish to publish this template.", "Archive it, then restore it as a draft." or "Restore it to a draft first." and change nothing; to everyone else the Status is a plain mark and word.

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.templates-list.status-cell-option | Archived, or Draft for an Archived template: only the changes its status allows, never Published | ours: the Status cell's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered) | legal-template.archive or legal-template.restore | actor.lawyer, actor.legal-admin, as the owner or a Legal Admin only (legal-template.c.may-manage) | pm:request-2026-11-26-templates.md "**Status changes** are made with actions (Publish, Archive, Restore) and also from the list's **Status cell** and the **Status** row in Details — but only the changes that make sense." · pm:request-2026-12-02-templates-status-menus.md "yes raise" |
| screen.template-page.detail-status-option | Archived, or Draft for an Archived template: only the changes its status allows, never Published | ours: the Status row's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered) | legal-template.archive or legal-template.restore | actor.lawyer, actor.legal-admin, as the owner or a Legal Admin only (legal-template.c.may-manage) | pm:request-2026-11-26-templates.md "**Status changes** are made with actions (Publish, Archive, Restore) and also from the list's **Status cell** and the **Status** row in Details — but only the changes that make sense." · pm:request-2026-12-02-templates-status-menus.md "yes raise" |

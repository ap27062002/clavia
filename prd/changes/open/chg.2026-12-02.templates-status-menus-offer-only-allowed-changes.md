---
id: chg.2026-12-02.templates-status-menus-offer-only-allowed-changes
kind: change
title: The Status cell and the Status row in Details offer only the allowed changes
status: open
---

# The Status cell and the Status row in Details offer only the allowed changes

## 1. Why
Hitansh Chandra, for the PM team, on 2026-12-02, to the coordinator's "I'd hide Published on a draft.": "yes
raise" (word for word in `prd-work/pm/request-2026-12-02-templates-status-menus.md`). It is
dec.2026-12-02.status-menus-offer-only-allowed-changes.

legal-template.r.only-the-allowed-status-changes-are-offered said both that the menus offer only the allowed
changes and that Published on a draft is refused with a message, and the app offers Published on a draft and
then refuses it. Now a change that is not allowed is not offered at all: Archived for a Draft or a Published
template, Draft (Restore) for an Archived one, and never Published. The three messages stay only as the
server's answer when such a change is sent anyway, from a page left open or a direct call. The ticket he asked
for is raised outside the book.

Not done here: proof.status-cell-and-details-offer-only-the-changes-that-make-sense in prd/proofs.md is an
agreed row on this rule, which write-proofs rewrites on its next run.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.only-the-allowed-status-changes-are-offered | changed | part-3-templates/legal-template/00-about.md | not-allowed changes are not offered; the messages are the server's answer |
| legal-template.x.draft-to-published-is-refused | changed | part-3-templates/legal-template/00-about.md | no Published in the menu; a change sent from an old tab is refused |
| legal-template-version.publish.t.use-publish | changed | part-3-templates/legal-template-version/publish.md | shown only when a change is sent anyway |
| legal-template.archive.t.archive-then-restore | changed | part-3-templates/legal-template/archive.md | shown only when a change is sent anyway |
| legal-template.restore.t.restore-to-a-draft-first | changed | part-3-templates/legal-template/restore.md | shown only when a change is sent anyway |
| screen.templates-list.status-cell-option | changed | screens/part-3-templates.md | offers only the allowed changes, never Published |
| screen.template-page.detail-status-option | changed | screens/part-3-templates.md | offers only the allowed changes, never Published |
| dec.2026-12-02.status-menus-offer-only-allowed-changes | added | decisions/dec.2026-12-02.status-menus-offer-only-allowed-changes.md | new |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.templates-status-menus-offer-only-allowed-changes
why: Hitansh Chandra agreed that the Status cell and the Status row in Details hide a change that is not allowed, Published on a draft above all, rather than offer it and refuse it
decisions: [dec.2026-12-02.status-menus-offer-only-allowed-changes]
added: [dec.2026-12-02.status-menus-offer-only-allowed-changes]
changed: [legal-template.r.only-the-allowed-status-changes-are-offered, legal-template.x.draft-to-published-is-refused, legal-template-version.publish.t.use-publish, legal-template.archive.t.archive-then-restore, legal-template.restore.t.restore-to-a-draft-first, screen.templates-list.status-cell-option, screen.template-page.detail-status-option]
removed: []
```

The rows are written in the book as section 2 gives them. Nothing here is built; the note stays open until
the ticket is built.

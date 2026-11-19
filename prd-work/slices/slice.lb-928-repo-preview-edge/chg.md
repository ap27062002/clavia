---
id: chg.2026-11-19.lb-928-repo-preview-edge
kind: change
title: The Repository's document preview shows only a thin beige edge round the page
slice: slice.lb-928-repo-preview-edge
status: open
skill_version: git:746d10f06 files:882d9a07
---

# The Repository's document preview shows only a thin beige edge round the page

## 1. Why
Atlas LB-928: on Repository details the beige ground showed as a wide frame round the page (24 to 40px, and the page never zoomed past its own size), so the page sat small in the preview. The book's rows already say what the page shows (details on the left, the signed file on the right; every page as it is) and hold no pixel sizes, which are look and feel; the code follows the ticket's thin edge, and no book text changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.repository-details | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:screen.repository-details.preview-edge, t.08, t.09, t.10 |
| screen.repository-details.document | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:screen.repository-details.preview-edge, t.01, t.02, t.03, t.04, t.05, t.06, t.07 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-928-repo-preview-edge
why: the signed file fills the Repository's preview with only a thin beige edge round the page, PDF and Word alike; look only, the book's words are unchanged
decisions: []
added: []
changed: [screen.repository-details, screen.repository-details.document]
removed: []
```

### screens/part-6-vault.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.repository-details | Document details page | ours: in place of the list in the main area, the nav rail kept; details on the left, the signed file on the right | pm:request-2026-11-12-repository.md "It replaces the list in the main area; the navigation stays." |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.document | the signed file, every page as it is | ours: the document pane's body, scrolling down | no action: read-only (legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "nothing in it can be edited." |

---
id: chg.2026-11-15.legal-repository-details-look
kind: change
title: The Repository details page shows its subtitle, arrow and chevron, and its fields line up
slice: slice.legal-repository-details-look
status: open
---

# The Repository details page shows its subtitle, arrow and chevron, and its fields line up

## 1. Why
LB-857 and LB-858 (QA batch LB-843). The left pane lacked the "<Counterparty> · <Status>" line the
book puts under the title, started Document Fields right under the title, drew "‹ Repository"
for "← Repository", pulled Custom Fields rows 8px left and cut long labels. The switcher's name had
no visible chevron, and its list was read only on open, so it said "Loading…" for about 3 s. The fix
touches app/src only: `fe:clavia/repository/RepositoryDocumentPage.tsx` adds the subtitle, the arrow
back, a wrapper with a 24px gap before the fields, the chevron, and reads the switcher's first page
ahead while it is closed (opening shows it at once and reads it again, one call of 25);
`fe:clavia/repository/repository.css` lets a label wrap instead of being cut and drops the custom
row's negative margin. No backend change and no book row changes. Whether the switcher should leave
out the open document is asked on LB-858: the request, the prototype and the agreed proof list it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.nine-document-fields-in-order | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the code now shows the subtitle; why: rule-differs:legal-repository-document.r.nine-document-fields-in-order.left-pane-look, t.01, t.03 |
| screen.repository-details.back | n/a | screens/part-6-vault.md | kept as written; why: rule-differs:screen.repository-details.back.chevron-not-arrow, t.02 |
| screen.repository-details.switcher | n/a | screens/part-6-vault.md | kept as written; why: rule-differs:screen.repository-details.switcher.no-chevron-slow-list, t.04, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.legal-repository-details-look
why: the details page's left pane and switcher did not draw what the book says; the code is fixed, the book is kept
decisions: []
added: []
changed: []
removed: []
```

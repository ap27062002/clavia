---
slice: slice.legal-repository-list-table
round: 1
status: done
checked: []
---

# Case review: slice.legal-repository-list-table, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.escape-on-the-details-page-with-a-menu-open -> out of slice: slice.legal-repository-details-layout. Holds: that slice is planned (prd-work/gaps/tickets/repository/plan-feat.repository-details.json names it), and the rule (legal-repository-document.x.escape-twice) is decided book text; fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" and fe:clavia/chat/PopMenu.tsx "const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()" confirm the risk only bites once the details page holds menus.
- today.md o.02 (Download and Delete drawn turned off) has no hard part and no row; see r1.01, not blocking.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | today.md o.02 (no cases row) | unclear | fe:clavia/repository/RepositoryListScreen.tsx "const NEXT = 'Not available yet.'" · book:screens/part-6-vault.md "opens the row menu: View details, Download, a divider, Delete". The menu draws Download and Delete turned off with words no book row has, until feat.repository-download-and-delete. A build-order state, not behaviour, so not blocking; it should still be named (a hard part out of slice to that feature, or `ours: no-code-yet` on the two items) so a proof of row-more does not fail on it. | no | open |

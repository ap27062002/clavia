---
id: chg.2026-11-14.legal-repository-list-group
kind: change
title: The Repository list groups by Counterparty or Type
slice: slice.legal-repository-list-group
status: open
---

# The Repository list groups by Counterparty or Type

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its Group button, menu, headers and Collapse all were gap rows; the book's rows are right and keep their text, and the code now follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-group-header-says-its-name-and-count | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.06 |
| legal-repository-document.r.one-level-of-grouping | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.02, t.03, t.05 |
| screen.repository-list.collapse-all | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.collapse-all, t.07 |
| screen.repository-list.group | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group, t.01 |
| screen.repository-list.group-counterparty | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group-counterparty, t.02, t.03 |
| screen.repository-list.group-header | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group-header, t.06, t.08 |
| screen.repository-list.group-remove | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group-remove, t.04 |
| screen.repository-list.group-type | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group-type, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-list-group
why: the Repository list groups as its six controls and the two rules they name say
decisions: []
added: []
changed: [legal-repository-document.r.a-group-header-says-its-name-and-count, legal-repository-document.r.one-level-of-grouping, screen.repository-list.collapse-all, screen.repository-list.group, screen.repository-list.group-counterparty, screen.repository-list.group-header, screen.repository-list.group-remove, screen.repository-list.group-type]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, the group's name, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words.

#### legal-repository-document.r.one-level-of-grouping · The list groups by one field at most
**Where** a Legal user groups the list by Counterparty or Type, **the system shall** show one level of groups A to Z, hide the grouped column, order rows inside a group by the current sort, hide groups with no matching document, put documents with no counterparty in a group of their own, "No counterparty" (Type is never blank, so Other is an ordinary group), and keep filters, search and sort working.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.collapse-all | Collapse all or Expand all, an icon button | ours: the toolbar, next to Group, only while the table is grouped | no action: closes every group, or opens them all if any is closed | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "An icon button shown next to Group only while the table is grouped." |
| screen.repository-list.group | Group, Group: Counterparty or Group: Type | ours: the toolbar, on the right | no action: opens the Group menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A button on the right of the toolbar." |
| screen.repository-list.group-counterparty | Counterparty | ours: the Group menu, first item | no action: groups the table by counterparty (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" |
| screen.repository-list.group-header | a chevron, the group's name and its number of documents; screen readers hear the name and count, for example Birch Labs, 1 document | ours: a header row over each group, while grouped | no action: closes or opens the group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "collapses or opens the group." · pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example" |
| screen.repository-list.group-remove | × (Remove grouping) | ours: the Group menu, beside the current choice | no action: turns grouping off | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "that turns grouping off." |
| screen.repository-list.group-type | Type | ours: the Group menu, second item | no action: groups the table by type (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" |

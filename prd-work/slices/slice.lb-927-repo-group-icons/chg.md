---
id: chg.2026-11-19.lb-927-repo-group-icons
kind: change
title: The Repository's group header pictures and row file tiles are matched in size
slice: slice.lb-927-repo-group-icons
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The Repository's group header pictures and row file tiles are matched in size

## 1. Why
Atlas LB-927: grouped by Counterparty or Type, the header pictures were thin 24px glyphs and the rows' file tiles 24 x 29, so headers and rows looked mismatched. The book's rows already say what each shows (a building or layers picture; a document icon) and hold no pixel sizes, which are look and feel; the code follows the ticket's numbers, and no book text changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-group-header-says-its-name-and-count | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.icon-size, t.01, t.02, t.03, t.09 |
| screen.repository-list.group-header | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.icon-size, t.01, t.02, t.03 |
| screen.repository-list.row-open | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:screen.repository-list.row-open.file-tile-size, t.05, t.06, t.07, t.08, t.10 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-927-repo-group-icons
why: the group header's building or layers picture and each row's DOC or PDF tile are matched in size; look only, the book's words are unchanged
decisions: []
added: []
changed: [legal-repository-document.r.a-group-header-says-its-name-and-count, screen.repository-list.group-header, screen.repository-list.row-open]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, a picture for the kind of group (a building when grouped by Counterparty, layers when grouped by Type), the group's name in a heavier (semibold) weight, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words. While its documents scroll, a group header stays pinned just under the column titles until the next group's header replaces it, and it has no hover fill; only document rows fill on hover.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.row-open | a row: a document icon and the name, the first counterparty name and " +N" for more, type, a status icon and word, End date, a source icon and name; text that does not fit is cut with … and shows in full on hover | ours: the table, anywhere on a row but its ⋯ | no action: opens screen.repository-details | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Clicking anywhere on a row (except the ⋯ button) opens its details page." · pm:request-2026-11-12-repository.md "Text that does not fit is cut with" |
| screen.repository-list.group-header | a chevron, a building (by Counterparty) or layers (by Type), the group's name in semibold and its number of documents; screen readers hear the name and count, for example Birch Labs, 1 document | ours: a header row over each group, while grouped | no action: closes or opens the group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "collapses or opens the group." · pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example" · pm:answers.md "a building before each counterparty group and layers before each type group" |

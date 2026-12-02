---
id: chg.2026-11-28.lb-1278-sort-by-the-shown-name
kind: change
title: Sorting the Playbooks list by Name follows the name it shows
slice: slice.lb-1278-sort-by-the-shown-name
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Sorting the Playbooks list by Name follows the name it shows

## 1. Why
LB-1278 (automated QA run, 2026-11-28): sorting the Playbooks list by Name put every untitled
playbook first. The book is right (screen.playbooks-list-screen.sort: a column heading, Name among
them, sorts the table; obj-lb-playbook.f.name: an empty name shows as "Untitled playbook"). The code
showed "Untitled playbook" but sorted by the stored name, empty for such a playbook (t.02, t.03, d.01).
This is a code error: the book text is kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbooks-list-screen.sort | changed | screens/part-2-playbooks.md | the book text is kept; the code follows it: the Name heading sorts by the name the Name column shows, so a playbook with no name sorts as Untitled playbook, under U; why: t.02, d.01 |
| feat.playbooks-list.scope.search-and-sort | changed | part-2-playbooks/feature-playbooks-list.md | the book text is kept; the code follows it: the sort on Name orders the rows by their shown name, as the other columns sort by what they show; why: t.03, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1278-sort-by-the-shown-name
why: the Playbooks list's Name sort ordered by the stored name, empty for an untitled playbook, while the column shows Untitled playbook; the book text is kept, and the code sorts by the shown name
decisions: []
added: []
changed: [screen.playbooks-list-screen.sort, feat.playbooks-list.scope.search-and-sort]
removed: []
```

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbooks-list-screen.sort | a column heading: Name, Status, Clauses, Version, Owner, Last updated | the table's head | no action: sorts the table in the browser; it starts on Last updated, newest first | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/shared/ListPage.tsx "aria-sort={on ?" |

### part-2-playbooks/feature-playbooks-list.md, 2. In and out

|---|---|---|---|---|
| feat.playbooks-list.scope.tabs | in | the tabs All, Yours and Shared with you, each with its count. They are hidden while sharing is off | a person first asks which playbooks are theirs and which were shared with them | fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {" |
| feat.playbooks-list.scope.search-and-sort | in | one search box, and a sort on each column: Name, Status, Clauses, Version, Owner, Last updated | people look for a playbook by its name or its owner | fe:clavia/playbooks/PlaybooksListScreen.tsx "label: 'Name'," |

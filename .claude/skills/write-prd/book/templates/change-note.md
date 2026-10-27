---
id: chg.<yyyy-mm-dd>.<slug>
kind: change
title: <The change, in plain words>
status: open
---
<!-- TEMPLATE for changes/open/chg.<yyyy-mm-dd>.<slug>.md. A change note proposes rows by id.
     The checks read change notes only for their shape, because the ids they add do not exist yet.
     When merged: copy the rows into their pages, move this file to changes/done/, add one line to CHANGES.md.
     One feature gets one change note; the line names it as book_change in the slice's today.md.
     A book bug from the line: add "bug: bug.<slug>" to the change block (the bug row's id).
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <The change, in plain words>

## 1. Why
<One or two sentences: who asked, and what they need.>

## 2. Rows
<!-- EXAMPLE ROWS below. One row per added, changed or removed id. -->
| id | added, changed or removed | page | what |
|---|---|---|---|
| task.edit | added | part-1-work/task/edit.md | the new action |
| task.f.due-at | changed | part-1-work/task/00-about.md | the meaning names the edit |

## 3. New and changed rows in full

<!-- EXAMPLE block below. Its id must equal the page id. -->
```change
id: chg.<yyyy-mm-dd>.<slug>
why: members ask to fix titles and move due dates
decisions: []
added: [task.edit]
changed: [task.f.due-at]
removed: []
```

<The new and changed rows in full, under the same headings as the pages they go to.>

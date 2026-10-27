---
id: chg.<yyyy-mm-dd>.<slug>
kind: change
title: <The change, in plain words>
slice: slice.<thing>-<slug>
status: open
---
<!-- TEMPLATE for <work>/slices/<slice-id>/chg.md. The same shape as write-prd's change note
     (book/templates/change-note.md), so write-back can move it to <book>/changes/open/ unchanged.
     changed and removed ids must exist in the book. added ids must be new, in the book's id grammar.
     Every "what" cell ends with "why: <t., h. or d. ids, gap ids, or request>".
     Front matter slice: is needed on every slice file (LINE.md). decisions: stays [] at S1; make-decisions (S3) fills it.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <The change, in plain words>

## 1. Why
<One or two sentences: who asked, and what they need.>

## 2. Rows
<!-- EXAMPLE ROWS below. One row per added, changed or removed id. -->
| id | added, changed or removed | page | what |
|---|---|---|---|
| task.reopen | added | part-1-work/task/reopen.md | the new action; why: request, t.05 |
| task.s.done | changed | part-1-work/task/00-about.md | leaves by task.reopen, so not final; why: t.05 |
| task.complete.r.cancel-reminder | changed | part-1-work/task/complete.md | cite remind version 4; why: d.01 |

## 3. New and changed rows in full

<!-- EXAMPLE block below. Its id must equal the page id. Its lists must match the rows table. -->
```change
id: chg.<yyyy-mm-dd>.<slug>
why: <one line>
decisions: []
added: [task.reopen]
changed: [task.s.done, task.complete.r.cancel-reminder]
removed: []
```

<!-- For every action the change ADDS (not yet in the book), one page block, so decide-cases can list its rows.
     EXAMPLE block below. -->
```page
id: task.reopen
thing: task
verb: update
touches: [project.l.pinned-task]
writes_fields: [task.f.status]
writes_history: []
edits_kinds: []
```

<!-- Every added or changed row in full, under a "### <page>, <section>" line, as hand-to-nebula (S6) reads them.
     A rule: "#### <id> · <title>" with its sentence on the very next line.
     A table row: under the book's own table header for that section, copied exactly.
     An answer that needs a decision says "decided in decide-cases" and names the open point (o.<nn>). EXAMPLE below. -->

### part-1-work/task/00-about.md, 3. States

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| task.s.done | Done | finished | `status = done` | task.complete | task.reopen | no | app:server/tasks.py:12 "status" |

### part-1-work/task/complete.md, 2. Rules

#### task.complete.r.cancel-reminder · Done cancels the reminder
**When** a task is marked done, **the system shall** clear its reminder, and the reminder job shall skip it.

<!-- TEMPLATE for the rows write-back adds to the change note. The note itself uses write-prd's template:
     <plugin>/skills/write-prd/book/templates/change-note.md. start.py copies the slice's chg.md into
     <book>/changes/open/<chg id>.md and adds one row per rule a passed proof names, in both places below.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

## 2. Rows
<!-- EXAMPLE ROW below: added under the rows chg.md already has. -->
| id | added, changed or removed | page | what |
|---|---|---|---|
| task.remind.r.send-once | changed | part-1-work/task/remind.md | now runs in code: status today, code source, proof proof.remind-once |

## 3. New and changed rows in full
<!-- EXAMPLE: the rule id is added to "changed" in the change block; a new draft proof row and a new rule id from a bug go in "added". -->
```change
id: chg.2026-01-21.remind-once
why: one reminder per task, as dec.2026-01-15.reminder-once decided
decisions: [dec.2026-01-15.reminder-once]
added: [proof.remind-retry-once]
changed: [task.remind.r.send-once]
removed: []
```

<!-- After the rule block on its page is edited, paste the new rule block here too, under its page path,
     so a reader of the note sees the whole change in one place. -->

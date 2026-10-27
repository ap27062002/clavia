# widget-loop pilot (fixture)

## What went wrong in this run

| what | smallest fix | status |
|---|---|---|
| the archive screen shows a raw id where a deleted owner's name used to be, because find.py never checks a screen's "deleted target" render | add the same frontend render pass named in todo.1/todo.2 | open |

## Problems found

1. **A normal-severity gap hid a deliberate prior fix.** check-today read only the quoted
   line, not the whole function, so it almost reverted a guard someone added on purpose.

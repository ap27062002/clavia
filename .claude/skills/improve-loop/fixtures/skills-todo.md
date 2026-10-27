# Skill follow-ups (fixture)

## From line runs

| id | slice | skill | step | what | smallest fix | status |
|---|---|---|---|---|---|---|
| todo.1 | gaps | scan-gaps | find step | a deleted link shows a blank cell on the widget screen instead of a name, because find.py never checks how a screen renders a target that is gone | add a frontend pass: for every link a screen shows, check the "target deleted" render | open |
| todo.2 | slice.widget-rename | scan-gaps | find step | the rename screen builds its own second copy of the refusal text from a different field, and it drifted from the book's wording, caught only by a live browser check, not by find.py | the same frontend pass as todo.1: compare a screen's own built text against the book's text row | open |
| todo.3 | slice.widget-export | dev-loop | test (sign-in) | | | open |
| todo.4 | gaps | dev-loop | build | a sync deletes the older export file before any check sees whether the book quotes a line inside it | flag or re-point book sources before deleting the old file | fixed: quote-repoint-before-delete |
| todo.5 | slice.widget-rename | scan-gaps | find step | a second run on a merged branch reused an id a different branch already used for a different row | compare ids against the file before writing a new one | open |
| todo.5 | slice.widget-export | dev-loop | review | a two-id collision: this row's own content is different from the other todo.5 above it | pick the next free id, never a hand-picked one | open |

## Notes from a side conversation

| todo.9 | slice.widget-delete | scan-gaps | find step | pasted here by hand, under the wrong heading, with no header/divider of its own above it | add the missing header before pasting | open |

## 2026-10-22 -- a run with a differently-worded heading (#835)

| id | slice | skill | step | what | smallest fix | status |
|---|---|---|---|---|---|---|
| todo.10 | slice.widget-clone | scan-gaps | find step | this run's own heading is worded differently from "## From line runs", but the table under it has the exact same shape | nothing to fix -- the reader matches by column shape, not by heading text | open |

## 2026-10-22 -- a run that wrote prose bullets instead of a table (#835)

- scan-gaps | find step | a bullet line written in good faith, never a table row, naming a real finding | add a frontend pass for this case | open, waiting for a person to agree to leave for later
- dev-loop | build | a second bullet, already resolved by hand | already shipped in PR #900 | DONE

# Proofs

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
| proof.task-create | task.create.r.needs-project | "a project" | "create" | n/a: in the slice file named in source | stored | locked | pass 2026-10-20 | none yet | slice.task-create |
| proof.task-title | task.r.has-title | "a project" | "create a task with no title" | n/a: in the slice file named in source | stored | locked | not run | none yet | slice.task-create |
| proof.label-rename | label.rename.r.name-unique | "two labels" | "rename" | n/a: in the slice file named in source | stored | locked | not run | none yet | slice.label-rename |

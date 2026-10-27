---
slice: slice.label-untag-all
---

# Bugs found during slice.label-untag-all

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.label-delete-keeps-tags | S1 | deleting a label leaves it on tasks past the first 500 | app:server.py:3 "limit=500" | code | book is right: label.delete.r.untag | n/a | n/a |

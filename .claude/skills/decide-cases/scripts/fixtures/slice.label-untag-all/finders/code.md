---
finder: code
slice: slice.label-untag-all
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the untag pass reads tasks once, so a task tagged during the pass keeps the dead label | the new rule says every task, but the read and the delete are not held together | app:server.py:3 "limit=500" |

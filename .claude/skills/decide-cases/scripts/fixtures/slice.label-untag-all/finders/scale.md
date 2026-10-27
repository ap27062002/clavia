---
finder: scale
slice: slice.label-untag-all
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the untag read stops at 500 tasks, so labels on task 501 and later stay | this is the bug the change fixes; the fix needs paging | app:server.py:3 "limit=500" |
| scale.2 | label delete reads only 500 tasks | same as scale.1 | app:server.py:3 "limit=500" |

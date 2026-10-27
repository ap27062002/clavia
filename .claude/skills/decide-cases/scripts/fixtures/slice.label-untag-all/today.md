---
slice: slice.label-untag-all
kind: today
slice_kind: bug
---

# Today: slice.label-untag-all

Only the open points are kept in this fixture; check.py reads section 3 (find_limits) and section 8 (C12).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| app:server.py | n/a | n/a | yes | label delete and the task list |

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Do people already waiting keep the steps they started with? | yes | t.01 |
| o.02 | Should a label delete untag more than 500 tasks? | no | t.02 |

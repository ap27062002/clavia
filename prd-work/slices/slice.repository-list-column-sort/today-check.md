---
slice: slice.repository-list-column-sort
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: sorting by column heading

Sample from `check.py --sample`: t.03 (1 of 5 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | head (:505-522): aria-sort ascending/descending on the sorted heading, none on the others; the arrow span gets data-dir 1/-1 when on, 0 off; clavia.css:522-525 hides it at 0 and rotates it up or down for 1/-1 |

---
slice: slice.repository-list-list-end
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: loading more at the list end

Sample from `check.py --sample`: t.02, t.04 (2 of 6 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | :626 the ungrouped foot is the shared ScrollMore (also imported by IntakeListScreen.tsx:45); ScrollMore.tsx:31 asks via IntersectionObserver only while hasMore && !loadingMore && !failed. Nuance: the batch after the last shown is already read one ahead (:620-623, at + 2 ListBatch while hasMore), so reaching the end reveals it and starts the next read; the claim's gist still holds |
| t.04 | yes | yes | yes | :272-278 held keeps the last settled rows and answer; stale = loading && held answer; rows and answer fall back to held while stale; :586 adds is-stale and repository.css:37 sets the tbody to opacity .55 with pointer-events none until the first batch of the new ask answers |

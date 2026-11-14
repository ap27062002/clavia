---
slice: slice.legal-repository-list-count
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the All N button and its count

Sample from `check.py --sample`: t.01 (1 of 3 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RepositoryListScreen.tsx:330 renders answer?.all ?? 0 in the All button; answer is first?.answer or the held server answer while stale, never a browser count; repository.ts:473 parseListAnswer reads all: num(out.all) from the List envelope |

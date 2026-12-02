---
slice: slice.lb-1296-link-name-trailing-dash
kind: today-check
checker: lb-1296-checker
made_at: 2026-11-30T06:30:00Z
status: done
---

# Today check: the link name box, and the dash it keeps at the end while typing

Sample from `check.py --sample`: t.01 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | origin/main `app/src/data/playbookAccess.ts` line 198 holds the quote inside `normalizeLinkInput`'s own comment: "A dash at the end is kept while / typing; `linkCandidate` drops it when the name is committed." The function below it drops dashes only at the start (`.replace(/^-+/, '')`) and cuts at `LINK_NAME_MAX` (40), so a dash at the end does survive typing. Read on the run's own checkout (origin/main 78a4e5b49), which is the same code the run works on: no book change is made to this file, so the claim cannot be stale |

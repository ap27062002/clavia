---
slice: slice.lb-1398-the-zip-says-how-many
kind: today-check
checker: lb-1398-checker
made_at: 2026-11-28T14:30:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: Download ZIP never says how many documents the .zip holds

Sample from `check.py --sample`: t.03, t.04 (2 of 6 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | origin/main RepositoryListScreen.tsx line 589 has the quote, the only toast in downloadGroup (lines 585-596) before a good answer; after the await the good path only calls saveFromUrl. Grep of the origin/main file for res.message and res.count: only line 581 (downloadOne) and line 610 (delete), none in downloadGroup. On the branch the same words are still there as `const said = toast(...)`, followed by the replacing toast with { id: said } |
| t.04 | yes | yes | yes | origin/main line 590 (branch line 590): runDownload gets op 'group', groupBy, g.value, filters, search and today; no rows and no collapsed state. RepositoryDownloadParams (data/repository.ts 384-392) has no rows field; the Download automation reads its own List rows ("every document of the group, with no row cap"), so a collapsed group asks for the same .zip |

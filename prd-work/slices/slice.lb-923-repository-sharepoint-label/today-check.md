---
slice: slice.lb-923-repository-sharepoint-label
kind: today-check
checker: today-checker-lb-923
made_at: 2026-11-19T10:30:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: The Repository's Upload menu reads "SharePoint" from the moment it opens

Sample from `check.py --sample`: t.03 (1 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | quote at line 288 of RepositoryListScreen.tsx; the code pushes the head first, then all drives after it in the loop at line 289; this is the highest version on fix/lb-923-sharepoint-label |

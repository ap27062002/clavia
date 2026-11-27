---
slice: slice.legal-repository-import-another-sign-in-sees-no-card
kind: today-check
checker: today-checker-lb1019
made_at: 2026-11-26T10:00:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a browser now signed in as someone else shows no upload card, and no false cancel

Sample from `check.py --sample`: t.01 (1 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | read fe:data/repositoryImport.ts at HEAD 16d112b1f (one file, no versions): parseStatus line 516 sets `notYours: out.notYours === true`, so only a literal true reads true; a refusal returns before it, and keepForward spreads `next` so the flag is kept; the origin/main copy of the file has 0 `notYours` lines, so origin/main had no such field |

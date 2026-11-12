---
slice: slice.lb-622-no-legal-admin-switch
kind: today-check
checker: today-checker-lb-622
made_at: 2026-11-12T00:00:00Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: the rail has no Legal admin switch; the screens follow the person's own access

Sample from `check.py --sample`: t.01 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | quote is verbatim at signedInUser.ts line 41; `roleIds` is a `const` returned as is at line 48, nothing between adds to it, and the file no longer imports `ADMIN_ROLE_IDS`, `TEAM_ADMIN_ROLE_ID` or a switch store |

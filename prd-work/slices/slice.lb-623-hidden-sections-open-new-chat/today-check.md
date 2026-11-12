---
slice: slice.lb-623-hidden-sections-open-new-chat
kind: today-check
checker: today-checker-lb-623
made_at: 2026-11-12T18:45:00Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: an address in a section hidden this phase opens New Chat

Sample from `check.py --sample`: t.02 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | quote is verbatim at railNav.ts line 35, after `const path = pathname.toLowerCase()`; a match is the section itself or a path under it with a slash, so `/requestsx` and `/vaults` stay, as railNav.test.ts checks |

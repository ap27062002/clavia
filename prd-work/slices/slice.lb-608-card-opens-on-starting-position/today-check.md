---
slice: slice.lb-608-card-opens-on-starting-position
kind: today-check
checker: today-checker-lb-608
made_at: 2026-11-12T00:00:00Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: a playbook suggestion card opens on the playbook's Starting Position

Sample from `check.py --sample`: t.03 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | quote is verbatim at playbookOptions.ts line 33; `start` is `undefined` when no option has `position === 'preferred'`, so the ternary's false branch returns `clause` unchanged, keeping the existing `optionId` |

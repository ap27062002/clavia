---
slice: slice.lb-1300-a-playbook-put-away-is-refused
kind: today-check
checker: today-checker-lb1300
made_at: 2026-12-01T00:00:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a playbook put away is refused in plain words

Sample from `check.py --sample`: t.01, t.02 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | _58.json is the only 6ae6c2536c50a7193c1c20dc version in the folder. The quote is real code in node 6: `if (status == 'archived') throw new IllegalArgumentException('Refused: this playbook was put away, so it cannot run. Nothing was written.')`, with no pk in the words. It sits before the `result =` line and no write occurs earlier in the step, so it throws before any write. |
| t.02 | yes | yes | yes | Old export (origin/main _54) has only `if (status != 'live') throw ... 'Refused: playbook ' + pk + ' is ' ... ', not live. Nothing was written.'`, so an archived playbook hit it and the key was joined in. In _58 that branch is kept after the archived line and still answers draft or empty status ('without a status'). |

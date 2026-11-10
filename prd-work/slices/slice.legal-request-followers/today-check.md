---
slice: slice.legal-request-followers
kind: today-check
checker: today-checker-lb337
made_at: 2026-11-10T19:02:25Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: Update Field refuses followers

Sample from `check.py --sample`: t.01, t.03, t.04, t.06, t.08 (5 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | _12 is the only Update Field version on disk (_0 is another id); no `case 'followers'` in the file; n_plan's default adds the refusal, ok is false, and the n_85fxu ok-check keeps n_write from running |
| t.03 | yes | yes | yes | n_plan's switch has 20 case labels (title..removed, contact included); the field input description lists 19 names, no contact; case 'contact' sets contact and missing and writes the "set who signs for them to" line |
| t.04 | yes | yes | yes | origin/main f.pipe says "twenty fields"; v11 on main: description 20 names with followers and no contact, switch 21 cases; v12: switch 20 cases; no case 'pipe' in either, so pipe is still not one of them |
| t.06 | yes | yes | yes | followingWhere filters on properties.dealTeam.userId IN [me] and assignee NOT_EQUAL me; the 'following' view in the list query uses it; no app code reads properties.followers |
| t.08 | yes | yes | yes | n_wb6rl still has the `field == 'followers'` compare, but it sits on the yes branch of n_85fxu (plan ok); field followers is refused by n_plan's default, so that branch never runs for it |

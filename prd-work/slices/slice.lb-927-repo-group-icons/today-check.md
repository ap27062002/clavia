---
slice: slice.lb-927-repo-group-icons
kind: today-check
checker: today-checker-lb-927
made_at: 2026-11-19T07:00:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: the Repository's group header pictures and row file tiles are matched in size

Sample from `check.py --sample`: t.07, t.09 (2 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.07 | yes | yes | yes | repository.css:85 `.rp-card .pb-row:hover .mx-tile--file { border-color: #CAC3B7; }` (specificity 0,4,0) beats clavia.css:669 `.pb-row:hover .mx-tile` (0,3,0) on border only; it sets no transform and no other rule resets it for file tiles (2341 is chat/req only), so the translateY(-1px) lift stays; rows sit in `.pb-card rp-card` (RepositoryListScreen.tsx:225, 880) and the tile is `mx-tile mx-tile--${kind}` (shared/cells.tsx:27) |
| t.09 | yes | yes | yes | repository.css:65 `.rp-grp-in` height 60px, :72 `.rp-grp-t` 14px/600, :73 `.rp-grp-n` 12px, :89 `.pb-row.is-in-grp .pb-td-name { padding-left: 46px; }`; the same lines are on origin/main (65, 72, 73, 82) and `git diff origin/main` touches only the comment, `.rp-grp-ic` and the new `.mx-tile--file` rules |

---
slice: slice.lb-628-apply-menu-shows-whole-labels
kind: today-check
checker: today-checker-lb-628
made_at: 2026-11-13T00:00:00Z
status: done
skill_version: git:8615f07d files:c1d6c1a4
---

# Today check: the Apply menu shows each choice whole

Sample from `check.py --sample`: t.03 (1 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | both quotes are verbatim at word.css lines 786 and 788, in `.word-cp-menu.word-cp-apply-menu`; that two-class selector outranks `.word-cp-menu`'s `width: 160px` and `min-width: 0` and the dropdown's one-class `w-(--radix-dropdown-menu-trigger-width)`, so the menu takes its content's width; QA browser check on 13 Nov measured it 164.7px with all three labels uncut |

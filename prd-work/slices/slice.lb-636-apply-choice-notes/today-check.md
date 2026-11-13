---
slice: slice.lb-636-apply-choice-notes
kind: today-check
checker: today-checker-lb-636
made_at: 2026-11-13T15:00:00Z
status: done
skill_version: git:7d111d4a files:f91479fe
---

# Today check: each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo

Sample from `check.py --sample`: t.04 (1 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | quote is verbatim at ClauseCard.tsx line 99; canUndo then gates the UnappliedCard's onUndo and the SettledRow's canUndo, the chat card's only two Undo controls. The review card's twin (t.03) seen on /word/dev against QA on 13 Nov: after Apply without tracking the card read "Applied / Add comment" with no Undo; after Apply as tracked change, "Applied / Add comment / Undo" |

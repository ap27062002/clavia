---
id: bugs.repository-list-group-look-2
slice: slice.repository-list-group-look-2
skill_version: git:629e0ae1 files:a44bee62
---

# Bugs found during slice.repository-list-group-look-2

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-group-picture-and-fold-tip | S1 | after #664 the Group button drew a three-sheet pile, not the design's two boxes, and Collapse all named itself with a slow browser title, not the app tooltip (LB-851, LB-852 re-opened by QA) | request | book | write-prd action-page-writer: the rule took the PM's words "a small stack picture" without the design's picture, and said nothing of an icon button's hover text, so the build drew a guess and kept a title attribute | chg.2026-11-15.repository-group-look-2 | todo.449220 |

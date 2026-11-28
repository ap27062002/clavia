---
id: chg.2026-11-28.settings-skills-search-escape
kind: change
title: Escape in the skills search empties the box and keeps Settings open
slice: slice.settings-skills-search-escape
status: open
---

# Escape in the skills search empties the box and keeps Settings open

## 1. Why
LB-1407 (QA run 2026-11-28): with words in Search skills, Escape closed the whole Settings modal. The book says
"Escape empties the box". The fix is in app/src only: `fe:clavia/settings/SkillsTab.tsx` marks the search box as the
owner of Escape while it holds words and has the focus, the same way the tab's menus already do. No backend change,
and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.settings.skills-search | n/a | screens/part-9-settings.md | kept as written; the code now follows it; why: rule-differs:screen.settings.skills-search.escape-empties-the-box, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.settings-skills-search-escape
why: Escape in the skills search closed Settings; the code now empties the box, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

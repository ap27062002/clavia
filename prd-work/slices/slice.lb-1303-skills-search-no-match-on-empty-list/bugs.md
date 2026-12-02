---
slice: slice.lb-1303-skills-search-no-match-on-empty-list
kind: bugs
---

# Bugs: slice.lb-1303-skills-search-no-match-on-empty-list

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.skills-search-empty-list-keeps-no-skills-yet | S1 | In Settings › Skills, with no skills at all, a search typed into the box left the empty cell reading "No skills yet" and never showed the search's own line, so a person whose list is empty could not tell an unmatched search from a list that holds nothing (Atlas LB-1303, caught by the automated QA run of 2026-11-28, case qa.ui.settings-app.empty-search-with-no-match) | fe:clavia/settings/SkillsTab.tsx "skills.length === 0 ? 'No skills yet' : 'No skills match your search'" | code | book is right: screen.settings.skills-search | n/a | n/a |

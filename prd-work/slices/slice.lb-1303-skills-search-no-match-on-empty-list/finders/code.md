---
finder: code
slice: slice.lb-1303-skills-search-no-match-on-empty-list
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The empty cell is reached by two different situations — a list that holds no skill at all and a search that keeps none — and the branch already covers both, so the fix is which fact the line follows, not a second branch. | Reading `skills.length` (the list) instead of `query` (the box) is the whole bug: with an empty list, "No skills yet" is drawn whatever the box holds. | fe:clavia/settings/SkillsTab.tsx "skills.filter((s) => matchesSkill(s, query))" · fe:clavia/settings/SkillsTab.tsx "skills.length === 0 ? 'No skills yet'" | closed: the cell now reads `query ? 'No skills match your search' : 'No skills yet'`, so the box decides and the branch is unchanged |
| code.2 | `matchesSkill` keeps a skill when every typed word is in its name or description, so a search with no match and a search on an empty list reach the same `shown.length === 0` branch. | A check has to be sure it is exercising the search's own line and not the list's: with 0 skills both facts hold, and the test asserts both the line shown and the line not shown. | fe:data/skills.ts "words.every((w) => hay.includes(w))" | closed: the new dom test mocks `useSkills` with an empty list and asserts "No skills match your search" shows and "No skills yet" does not |
| code.3 | The box is drawn only after the magnifier is pressed, and it empties on Escape, so `query` is '' both before the box opens and after Escape. | "No skills yet" has to come back when the box empties, so the line must follow the box's words and not "is the box open". | fe:clavia/settings/SkillsTab.tsx "if (e.key === 'Escape' && query)" · fe:clavia/settings/SkillsTab.tsx "onClick={() => setSearching(true)}" | closed: the test types into the box, reads the search's line, then asserts the list's line while the box is empty |
| code.4 | Nothing else reaches the changed cell: `SettingsModal` draws `SkillsTab` as the Skills tab, and the search's line and the list's line are each spelled only in this file. | A second copy of either sentence would let them drift, and a second caller would need its own check. | fe:clavia/settings/SettingsModal.tsx "body: () => <SkillsTab />" · fe:clavia/settings/SkillsTab.tsx "No skills match your search" | closed: the change stays inside `SkillsTab.tsx`, one line, with both sentences still spelled in the one place |

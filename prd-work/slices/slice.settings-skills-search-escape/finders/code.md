---
finder: code
slice: slice.settings-skills-search-escape
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The modal checks only that a `data-own-escape` element with its id is on the page, not where the focus is. | If the box kept the mark while it holds words but the focus has moved, Escape anywhere in Settings would do nothing. | fe:clavia/shared/ClaviaDialog.tsx "if (document.querySelector(`[data-own-escape=\"${CSS.escape(id)}\"]`)) return" | closed: the mark is set only while the box has the focus and holds words; checked in the browser (words typed, click outside the box, Escape closes Settings) and in SkillsTab.search.dom.test.ts |
| code.2 | The tab's own dialogs (Create a skill, the editor, Delete) give their children a new escape owner id. | The search box sits outside them, so it must read the Settings modal's id. | fe:clavia/settings/SkillsTab.tsx "{dialog && <HoldSettingsEscape />}" | closed: the box reads the owner in SkillsTab, which is drawn inside the Settings modal only |

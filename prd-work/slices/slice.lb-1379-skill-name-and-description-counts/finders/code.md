---
finder: code
slice: slice.lb-1379-skill-name-and-description-counts
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The count must not read as a score on a short name. | A line under every box from the first keystroke would show "4 of 100" on a name like "NDA", which is noise the dialog never had; the count only earns its place as the text nears the limit. | fe:clavia/settings/SkillsTab.tsx "const NAME_COUNT_FROM = 90" | closed: the count shows only from 90 of 100 and 920 of 1024, proved by SkillsTab.count.dom.test.ts |
| code.2 | The `<label>` wrapping a box must not swallow the count line. | The old markup was `<label className="sk-field">` around the words and the box, so anything added inside it would become part of the label's own words for a screen reader and a click on it would refocus the box. The two fields are `<div className="sk-field">` with a `<label htmlFor>` holding the words alone, so the count is a sibling of the box and is announced through `aria-describedby`. | fe:clavia/settings/SkillsTab.tsx "aria-describedby={nameCount ? 'sk-name-count' : undefined}" | closed: the count line sits outside the label, tied only with `aria-describedby` |
| code.3 | The limits the boxes cut at and the limits the server refuses over are three separate numbers. | The name box's 100 and the description box's 1024 are the browser's own `maxLength`; the third (100,000) is the whole SKILL.md and is the automation's. A change to one of the three that drifts from the automation's own sentence would show a count the server disagrees with. | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_6.json "A skill description can be at most 1024 characters." | closed: all three numbers are unchanged and the box's two are named constants beside the automation quoting rule |
| code.4 | `SkillsTab.tsx` also draws the skill editor. | The editor's own SKILL.md box has no limit and must not gain a count; the change is inside `CreateSkillDialog` alone. | fe:clavia/settings/SkillsTab.tsx "The skill editor: Files on the left, SKILL.md on the right" | closed: only `CreateSkillDialog` gained the two counts; SkillsTab.failure.dom.test.ts and SkillsTab.search.dom.test.ts still pass |

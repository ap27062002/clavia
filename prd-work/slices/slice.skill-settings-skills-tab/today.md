---
slice: slice.skill-settings-skills-tab
kind: today
from: pm request
book: prd
as_built: nothing built before this slice
reader: harshal-skills-agent
made_at: 2026-11-16T10:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.settings-skills
---

# Today: Settings › Skills

Before this slice the Skills tab of the Settings modal was drawn from the enterprise chat app with
sample rows and an Add Skill button wired to nothing (fe:clavia/settings/SettingsTabs.tsx, the old
static `SkillsTab`). Nothing read or wrote a skill. Clavia already loads skills at chat time from the
platform's `e_skill_ai_agent` object: its five built-in skills are rows there with `accessibleTo`
`ai_agent/clavia_agent`.

## 1. The ask
> pm:request-2026-11-16-settings-skills.md "Now I want the skills tab. Same as the yes [ES, enterprise chat] tab."
> pm:request-2026-11-16-settings-skills.md "any user would be able to add their [own] skills for now."

## 2. Rows it touches
| id | page | role | why |
|---|---|---|---|
| skill | part-9-settings/skill/00-about.md | new | the thing: a row of e_skill_ai_agent scoped to Clavia |
| skill.create-skill | part-9-settings/skill/create-skill.md | new | Add Skill: Create Skill Manually and Upload Skill (.md) |
| skill.edit-skill | part-9-settings/skill/edit-skill.md | new | the skill editor's Save |
| skill.delete-skill | part-9-settings/skill/delete-skill.md | new | the ⋮ menu's Delete and its confirm |
| feat.settings-app.scope.skills | part-9-settings/feature-settings-app.md | changes | the tab is now wired |
| screen.settings.skills-* | screens/part-9-settings.md | changes and new | the list, search, Add menu, dialogs, editor |
| journey.ana-keeps-her-own-skills | journeys.md | new | add, change, delete her own skill |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/settings/SettingsTabs.tsx | yes | the old static Skills tab, removed |
| fe:clavia/settings/SettingsModal.tsx | yes | mounts the tab |
| fe:data/callable.ts | yes | `unwrap` of a callable automation's answer |
| fe:lib/data | yes | `useData` storage reads |
| e_skill_ai_agent (orbit UAT) | yes | properties skill, name, description, files, enabled, accessibleTo, isHidden; ownerUserId stamped from the run |

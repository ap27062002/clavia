---
id: chg.2026-11-16.settings-skills
kind: change
title: Settings › Skills adds, changes and deletes your own Clavia skills
slice: slice.skill-settings-skills-tab
status: open
---

# Settings › Skills adds, changes and deletes your own Clavia skills

## 1. Why
The PM asked for the Skills tab, the same as the enterprise chat's, with any user able to add their
own skills (prd-work/pm/request-2026-11-16-settings-skills.md). Harshal Kotti decided on 2026-11-16
that skills are kept on `e_skill_ai_agent` scoped to Clavia, that anyone signed in adds one and only
its author changes or deletes it, and that the UI copies the enterprise chat's tab.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| skill | added | part-9-settings/skill/00-about.md | the thing, its fields and its rules |
| skill.create-skill | added | part-9-settings/skill/create-skill.md | create by hand or from a .md file |
| skill.edit-skill | added | part-9-settings/skill/edit-skill.md | save from the editor |
| skill.delete-skill | added | part-9-settings/skill/delete-skill.md | delete after a confirm |
| feat.settings-app.scope.skills | changed | part-9-settings/feature-settings-app.md | wired; steps add, change, delete a skill |
| feat.settings-app.scope.skill-files | added | part-9-settings/feature-settings-app.md | out: extra files and .zip/.skill upload |
| screen.settings.skills-* | changed and added | screens/part-9-settings.md | 12 control rows |
| journey.ana-keeps-her-own-skills | added | journeys.md | the journey |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.settings-skills
why: the Skills tab adds, changes and deletes the signed-in person's own Clavia skills
decisions: [dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object, dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it, dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat, dec.2026-11-16.clavia-built-in-skills-stay-out-of-settings, dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills]
added: [skill, skill.create-skill, skill.edit-skill, skill.delete-skill, feat.settings-app.scope.skill-files, journey.ana-keeps-her-own-skills]
changed: [feat.settings-app.scope.skills, screen.settings.skills-list, screen.settings.skills-search, screen.settings.skills-add]
removed: []
```

The rows themselves are on their pages; this note does not copy them.

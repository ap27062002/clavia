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

## 4. Follow-up, 2026-11-16: whose chats, and the workspace's skills

Harshal Kotti answered two more questions on 2026-11-16 (prd-work/pm/request-2026-11-16-settings-skills.md,
"Follow-up"). Book only: the code already does both, so nothing is built.

| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.r.whose-chats-use-a-skill | changed | part-9-settings/skill/00-about.md | unknown to decided: a skill one person adds is offered in every Clavia chat, as in the enterprise chat |
| skill.r.workspace-skills-are-listed-read-only | added | part-9-settings/skill/00-about.md | the workspace's shared skills are listed with Author Admin, read-only |
| q.skill-the-workspace-legal-skills | added, answered | part-9-settings/skill/00-about.md | keep the legal skills, shown as shared |
| skill.create-skill.t.subtitle | changed | part-9-settings/skill/create-skill.md | "shared by your workspace" now matches |
| feat.settings-app.scope.skills | changed | part-9-settings/feature-settings-app.md | the open question replaced by the two rules |
| proof.skill-anas-skill-reaches-bens-chat, proof.skill-workspace-skills-show-as-shared-and-read-only | added | proofs.md | draft proof rows |

```change
id: chg.2026-11-16.settings-skills-whose-chats
why: the PM decided whose chats use a skill and how the workspace's shared skills show
decisions: [dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat, dec.2026-11-16.workspace-skills-stay-and-show-as-shared]
added: [skill.r.workspace-skills-are-listed-read-only]
changed: [skill.r.whose-chats-use-a-skill, skill.create-skill.t.subtitle, feat.settings-app.scope.skills]
removed: []
```

## 5. Follow-up, 2026-11-16: the required mark on Create a skill

Harshal Kotti asked on 2026-11-16 that Skill name and Description, both required, show the
asterisk (prd-work/pm/request-2026-11-16-skill-required-mark.md). Each label now ends in a red
required mark, *, and both boxes are marked required for screen readers. Screen only: the rule
that both must hold text is unchanged.

| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.create-skill.r.a-name-and-a-description | changed | part-9-settings/skill/create-skill.md | the screen part names the red * after each label |
| skill.create-skill.x.an-empty-name | changed | part-9-settings/skill/create-skill.md | the labels read Skill name * and Description * |
| screen.settings.skills-create-submit | changed | screens/part-9-settings.md | each label followed by a red required mark * |
| proof.skill-create-labels-show-a-required-mark | added | proofs.md | draft proof row |

```change
id: chg.2026-11-16.settings-skills-required-mark
why: the PM asked that the two required boxes of Create a skill show the asterisk mark
decisions: []
added: []
changed: [skill.create-skill.r.a-name-and-a-description, screen.settings.skills-create-submit]
removed: []
```

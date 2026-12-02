---
id: chg.2026-11-29.lb-1379-skill-name-and-description-counts
kind: change
title: The skill name and description boxes say how much they hold as the text nears their limit
slice: slice.lb-1379-skill-name-and-description-counts
status: open
---

# The skill name and description boxes say how much they hold as the text nears their limit

## 1. Why
Atlas LB-1379, from the automated QA run of 2026-11-29 (`prd-work/qa/findings.md`, its case
`qa.access.settings-app.large-input-create-boxes-stop-at-100-and-1024`): the Create a skill dialog's Skill name box
holds 100 characters and its Description box 1024, and nothing says the text was cut. Engineering decided on
2026-11-29 (Harshal Kotti): the three limits stay, and each box shows under itself what it holds and its limit once
the text is near it, from 90 of 100 and from 920 of 1024. The fix is in `fe:clavia/settings/SkillsTab.tsx` and
`skills.css`. No backend change, and the limits themselves do not move.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.create-skill.r.length-limits | changed | part-9-settings/skill/create-skill.md | the rule's sentence gains the count line under a box as its text nears the limit, and the rule is decided by this slice's decision; why: gap rule-differs:skill.create-skill.r.length-limits.lb-1379, t.01, t.03, t.05 |
| screen.settings.skills-create-submit | changed | screens/part-9-settings.md | the control row's words now hold the small count line under Skill name from 90 characters and under Description from 920; why: gap rule-differs:screen.settings.skills-create-submit.lb-1379, t.02, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1379-skill-name-and-description-counts
why: the two boxes cut the text at 100 and 1024 with no word; engineering decided they keep the limits and show a count as the text nears one
decisions: [dec.2026-11-29.the-skill-boxes-show-their-length]
added: []
changed: [skill.create-skill.r.length-limits, screen.settings.skills-create-submit]
removed: []
```

### part-9-settings/skill/create-skill.md, 2. Rules

#### skill.create-skill.r.length-limits · A name is at most 100 characters, a description 1024, the whole skill 100,000
**If** the name is longer than 100 characters, the description longer than 1024, or the body longer than 100,000, **then the system shall** refuse with a sentence that names the limit and ends "Nothing was saved.", and write nothing; on the screen a box shows under itself the characters it holds and the limit, such as 100 of 100, once its text is near the limit, from 90 characters in Skill name and from 920 in Description.

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.skills-create-submit | Create a skill, Give your skill a name and help agents understand when to use it.; Skill name (with the hint `e.g. Lead Qualifier`) and Description, each label followed by a red required mark *; under Skill name, from 90 characters, and under Description, from 920, a small line reading `<what the box holds> of <its limit>`, such as 100 of 100, tied to the box for a screen reader; Cancel and Create skill, off until both boxes hold text; Creating… while it saves; a refusal in red under the boxes | a dialog over Settings | skill.create-skill | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Give your skill a name and help agents understand when to use it." · fe:clavia/settings/SkillsTab.tsx "of ${max}" · pm:answers.md "they should surely have the asterisk mark" |

---
id: dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object
kind: decision
title: Clavia's skills are kept on the enterprise chat's skill object, scoped to Clavia
status: agreed
---

# Clavia's skills are kept on the enterprise chat's skill object, scoped to Clavia

## 1. Question
Settings › Skills drew an empty table and an Add Skill that did nothing. Where are the skills people
add kept? It is a one-way door: it picks the stored shape, on an object other agents share.

## 2. Choice

```decision
id: dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object
question: Where are the skills people add on Settings › Skills kept?
options: [the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it; a new record of Legal Brain's own, read by a new Clavia tool]
chosen: the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it
reason: the person's answer, pm:answers.md "the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it". He asked whether the storage should be the same object; a row written there with Clavia's scope was loaded by Clavia on UAT with no deploy, so no new tool is needed
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.skill-where-skills-are-kept]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "the enterprise chat's own object e_skill_ai_agent"
reference_option: the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it
door_tests:
- stored data: yes, Legal Brain now writes rows of the platform's e_skill_ai_agent object, scoped to ai_agent/clavia_agent
- people part way: no, nobody had a skill before
- deletes data: no, only the author's own delete removes a row
- sends to real people: no
- money: no
- law or privacy: yes, a skill is free text a person writes, kept on an object other agents share; it is offered in every Clavia chat (dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat)
- permissions: no, who may write is dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
changes: [skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia]
rule_text:
- skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia: **The system shall** keep each skill added on Settings › Skills as one row of the platform's `e_skill_ai_agent` object whose `accessibleTo` is exactly `ai_agent/clavia_agent`, enabled and not hidden, and shall list on Settings › Skills only rows whose `accessibleTo` holds `ai_agent/clavia_agent`.
may_change_if: the platform changes how agents read skills, or the PM wants skills shared with another agent
```

## 3. Why
Harshal Kotti asked on 2026-11-16 whether Clavia's skills should live in the same object as the
enterprise chat's (prd-work/pm/request-2026-11-16-settings-skills.md). On UAT a row of
`e_skill_ai_agent` with `accessibleTo` `ai_agent/clavia_agent`, written with no deploy, was offered
by Clavia's `loadSkill` and followed. He chose the same object. The save is
`Legal Intake | Skills` (be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia").

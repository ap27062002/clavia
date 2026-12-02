---
id: dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills
kind: decision
title: A skill's name is unique among Clavia's skills, whatever the case
status: agreed
---

# A skill's name is unique among Clavia's skills, whatever the case

## 1. Question
Two of Clavia's skills could be given the same name. What happens?

## 2. Choice

```decision
id: dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills
slice: slice.skill-settings-skills-tab
question: May two of Clavia's skills share a name?
options: [no: a create or a save that would repeat another Clavia skill's name, ignoring case and the spaces at its ends, is refused; yes: names may repeat]
chosen: no: a create or a save that would repeat another Clavia skill's name, ignoring case and the spaces at its ends, is refused
reason: Clavia loads a skill by its name, and with two of one name the agent silently uses one of them, so the other person's skill would never run and nobody would know
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-30), confirming the choice of agent lb-skills-builder (2026-11-16)
date: 2026-11-16
answers: []
cases: []
changes: []
keeps_today: no skill could be added before; the refusal comes with the first save
row_answer: keep
reference: silent: the PM's request does not say whether names may repeat
read:
- pm:request-2026-11-16-settings-skills.md
searched: [name, same name, duplicate]
reference_option: none
door_tests:
- stored data: no
- people part way: no
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no
- permissions: no, it refuses a bad input, not a person
may_change_if: the platform starts loading skills by id, or scopes names to their author
```

Confirmed by engineering (Harshal Kotti) on Atlas LB-1197 on 2026-11-30, together with how a same-time
race is settled; the rule skill.r.no-two-clavia-skills-share-a-name holds the words.

## 3. Why
The check is in `Legal Intake | Skills`
(be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "already exists. Pick another name.").

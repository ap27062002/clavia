---
id: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
kind: decision
title: Settings › Skills copies the enterprise chat's Skills tab
status: agreed
---

# Settings › Skills copies the enterprise chat's Skills tab

## 1. Question
What does Settings › Skills show and offer? The PM's phase-1 walk named a list with a search and Add
Skill, and said nothing of what Add Skill or a row does.

## 2. Choice

```decision
id: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
question: What does Settings › Skills show and offer?
options: [the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm; a simpler list with a name and a text box per skill]
chosen: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm
reason: the person's answer, pm:answers.md "the Skills tab copies the enterprise chat's Skills tab". His words: "UI should be completely similar"
door: two-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.skill-the-screen-copies-the-enterprise-chat]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "the Skills tab copies the enterprise chat's Skills tab"
reference_option: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm
door_tests:
- stored data: no, the store is dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object
- people part way: no
- deletes data: no, the delete is the author's own, decided in dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
- sends to real people: no
- money: no
- law or privacy: no
- permissions: no
changes: [skill.create-skill.r.a-name-and-a-description, skill.create-skill.r.the-skill-md-is-built-from-the-boxes, skill.create-skill.r.created-opens-the-editor, skill.create-skill.r.upload-a-md-file, skill.edit-skill.r.save-rewrites-the-skill, skill.delete-skill.r.asks-first, skill.edit-skill.t.add-file]
rule_text:
- skill.delete-skill.r.asks-first: **When** the author picks Delete in a skill's ⋮ menu, **the system shall** ask "Are you sure you want to delete this skill?" with Cancel and Delete, and remove the skill only on Delete.
may_change_if: the enterprise chat's tab changes, or the PM wants a Clavia look of its own
```

## 3. Why
Harshal Kotti asked on 2026-11-16 for the Skills tab to be the same as the enterprise chat's, and
said the UI should be completely similar (prd-work/pm/request-2026-11-16-settings-skills.md). Its
controls were read from that app's Settings › Skills on UAT the same day.

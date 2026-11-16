---
id: dec.2026-11-16.clavia-built-in-skills-stay-out-of-settings
kind: decision
title: Clavia's built-in skills and hidden rows stay out of Settings › Skills
status: agreed
---

# Clavia's built-in skills and hidden rows stay out of Settings › Skills

## 1. Question
Clavia's own five skills are rows of the same object with the same scope. Are they listed on
Settings › Skills, and may anyone change them there?

## 2. Choice

```decision
id: dec.2026-11-16.clavia-built-in-skills-stay-out-of-settings
slice: slice.skill-settings-skills-tab
question: Are Clavia's built-in skills listed on Settings › Skills, and may they be changed there?
options: [left out of the list and its count, and refused if a call asks to change or delete one; listed as Admin skills, read-only; listed and changeable by a legal admin]
chosen: left out of the list and its count, and refused if a call asks to change or delete one
reason: Clavia's instructions keep its skills confidential, so their text on a page anyone opens would give them away, and a change from Settings could break Clavia for everyone; leaving them out removes nothing and is undone by showing them later
door: two-way
decided_by: agent: lb-skills-builder
date: 2026-11-16
answers: []
cases: []
changes: []
keeps_today: nothing listed them before; the decision keeps them out as the tab gains a list
row_answer: keep
reference: silent: the PM's request does not name Clavia's built-in skills
read:
- pm:request-2026-11-16-settings-skills.md
- pm:request-2026-11-14-settings-phase-1.md
searched: [built-in, confidential, skills]
reference_option: none
door_tests:
- stored data: no, nothing is stored differently
- people part way: no
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no
- permissions: no, nobody could change them from Settings before either
may_change_if: the PM wants Clavia's own skills shown, read-only, as the enterprise chat shows Admin skills
```

## 3. Why
The five rows are `clavia_intake_drafting_skill`, `clavia_request_assistant_skill`,
`clavia_word_addin_skill`, `clavia_document_review_skill` and `clavia_clause_guidance_skill`
(fe:data/skills.ts "Clavia's own skills: never listed, never changed here (their record ids).").

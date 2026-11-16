---
id: dec.2026-11-16.workspace-skills-stay-and-show-as-shared
kind: decision
title: The workspace's legal skills stay with Clavia and show as shared, read-only
status: agreed
---

# The workspace's legal skills stay with Clavia and show as shared, read-only

## 1. Question
Nobody added the legal skills from Settings › Skills; the workspace gave them to Clavia on QA.
Should Clavia keep them, and what does the tab show for them? Removing them would take skills
away from every Clavia chat, so this is a one-way door.

## 2. Choice

```decision
id: dec.2026-11-16.workspace-skills-stay-and-show-as-shared
question: The legal skills scoped to Clavia on QA were not added by the person looking. Keep them, and how does the Skills tab show them?
options: [keep them, shown as the workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat shows its shared skills; remove them from Clavia]
chosen: keep them, shown as the workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat shows its shared skills
reason: the person's answer, pm:answers.md "keep them, shown as the workspace's shared skills". His words were "same as ES app". The tab already does this: a skill the signed-in person did not add shows Author Admin, has no ⋮ menu and opens read-only, and the server refuses a change or delete by anyone but its author
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.skill-the-workspace-legal-skills]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "keep them, shown as the workspace's shared skills"
reference_option: keep them, shown as the workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat shows its shared skills
door_tests:
- stored data: no, the rows stay as they are
- people part way: no, Clavia keeps offering them
- deletes data: no, nothing is removed
- sends to real people: no
- money: no
- law or privacy: no, the legal skills hold no person's data
- permissions: yes, nobody but a skill's author changes or deletes it from the tab
changes: [skill.r.workspace-skills-are-listed-read-only, skill.create-skill.t.subtitle]
rule_text:
- skill.r.workspace-skills-are-listed-read-only: **Where** a Clavia skill was not added by the signed-in person, such as the legal skills the workspace shares with Clavia (legal-nda-triage, intake-triage, escalation-note and the others), **the system shall** list it on Settings › Skills with Author Admin, as the enterprise chat lists its shared skills, open it read-only with no ⋮ menu and no Save, and refuse a change or a delete of it under skill.edit-skill.r.only-the-author-changes-it and skill.delete-skill.r.only-the-author-deletes-it; the skills are kept, not removed from Clavia.
may_change_if: the PM wants legal admins to change or remove the workspace's shared skills from the tab
```

## 3. Why
Harshal Kotti answered on 2026-11-16 "same as ES app": keep the legal skills, shown as the
workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat
shows its shared skills. He also kept the two UAT test skills (lb-qa-skills-tab, lb-qa-upload-md).

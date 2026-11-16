---
id: dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
kind: decision
title: Anyone signed in adds a skill; only its author changes or deletes it
status: agreed
---

# Anyone signed in adds a skill; only its author changes or deletes it

## 1. Question
Who may add a skill on Settings › Skills, and who may change or delete one? It is a one-way door:
it sets who may act.

## 2. Choice

```decision
id: dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
question: Who may add, change and delete skills on Settings › Skills?
options: [anyone signed in adds a skill; each person changes and deletes only the skills they added; only a legal admin adds, changes and deletes skills; anyone signed in adds, changes and deletes any skill]
chosen: anyone signed in adds a skill; each person changes and deletes only the skills they added
reason: the person's answer, pm:answers.md "anyone signed in adds a skill; each person changes and deletes only the skills they added". His words were that any user would be able to add their own skills for now
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.skill-who-may-add-change-delete]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "anyone signed in adds a skill"
reference_option: anyone signed in adds a skill; each person changes and deletes only the skills they added
door_tests:
- stored data: no, the author is the row's own ownerUserId, stamped by the platform
- people part way: no, nobody had a skill before
- deletes data: yes, an author may delete their own skill, after a confirm
- sends to real people: no
- money: no
- law or privacy: no, each person changes only their own words
- permissions: yes, everyone signed in may add a skill, and only its author may change or delete it, checked on the server
changes: [skill.create-skill.r.anyone-signed-in-adds, skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it, skill.edit-skill.t.admin-badge, skill.delete-skill.t.confirm]
rule_text:
- skill.create-skill.r.anyone-signed-in-adds: **When** anyone signed in creates a skill, **the system shall** write it as a new Clavia skill whose author is that person, stamped by the platform from the session; **if** no one is signed in, **then the system shall** answer "Not signed in. Nothing was saved." and add no skill.
may_change_if: the PM wants legal admins to manage everyone's skills, or skills shared by the workspace
```

## 3. Why
Harshal Kotti said on 2026-11-16 that any user should be able to add their own skills for now
(prd-work/pm/request-2026-11-16-settings-skills.md). The narrow question q.skill-who-may-add-change-delete
answers Skills only; who may change Connectors and Get App & Extension stays with
q.settings-app-who-may-change-each-tab.

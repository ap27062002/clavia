---
id: dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat
kind: decision
title: A skill one person adds is offered in every Clavia chat, as in the enterprise chat
status: agreed
---

# A skill one person adds is offered in every Clavia chat, as in the enterprise chat

## 1. Question
When a person adds a skill on Settings › Skills, is it used only in their own Clavia chats, or in
everyone's? It is a one-way door: a skill is free text one person writes, and it changes how Clavia
answers other people.

## 2. Choice

```decision
id: dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat
question: When a person adds a skill on Settings › Skills, is it used only in their own Clavia chats, or in everyone's?
options: [only in their own chats, as the enterprise chat's "added by you" reads; in every Clavia chat in the workspace, so a skill is shared as soon as it is added, as the enterprise chat does; in every chat, and the Skills tab says so beside Add Skill]
chosen: in every Clavia chat in the workspace, so a skill is shared as soon as it is added, as the enterprise chat does
reason: the person's answer, pm:answers.md "Everyone's, like ES". He had also said he wants exactly the same handling as the enterprise chat, which offers every skill scoped to it in every chat (UAT, case e_6afb0db45f427533ee624217, 1348 skills offered). Clavia already does the same (cases e_6afb0e370d0d4429318b5058, e_6afb16500d0d4429318c1fda), so nothing is built
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.skill-whose-chats-use-a-skill]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "Everyone's, like ES"
reference_option: in every Clavia chat in the workspace, so a skill is shared as soon as it is added, as the enterprise chat does
door_tests:
- stored data: no, the skill row is unchanged; accessibleTo stays ai_agent/clavia_agent
- people part way: no, this is how Clavia already behaves
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: yes, the words one person writes in a skill reach every Clavia chat in the workspace
- permissions: no, who may change a skill stays dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
changes: [skill.r.whose-chats-use-a-skill, skill.create-skill.t.subtitle]
rule_text:
- skill.r.whose-chats-use-a-skill: **When** a person adds a skill, **the system shall** offer it in every Clavia chat in the workspace, whoever starts the chat, as the enterprise chat offers every skill scoped to it; the skill is not kept to its author's own chats.
may_change_if: the PM wants a person's skills kept to their own chats, or the enterprise chat starts filtering skills by author
```

## 3. Why
Harshal Kotti answered on 2026-11-16, in a question dialog, "Everyone's, like ES", and had said
earlier that he wants exactly the same handling as the enterprise chat
(prd-work/pm/request-2026-11-16-settings-skills.md). The enterprise chat offers every skill scoped
to it in every chat, other people's personal skills included (backend/docs/automations/legal-intake-skills.md).

---
id: dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
kind: decision
title: A person's profile is kept on the enterprise chat app's own record, one row per person
status: agreed
---

# A person's profile is kept on the enterprise chat app's own record, one row per person

## 1. Question
Settings › General draws a full name, what Clavia calls the person, and instructions for Clavia, and
none of them was saved. Where are they kept? It is a one-way door: it picks the stored shape, and the
three fields are personal data.

## 2. Choice

```decision
id: dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
question: Where are a person's full name, the name Clavia calls them and their instructions kept?
options: [the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save; a new record of Legal Brain's own, one row per person; nowhere: the boxes stay unsaved]
chosen: the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save
reason: the person's answer, pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save". His words were that he will write the data into the settings record so the backend agent can pick it up from there
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.ai-agent-user-setting-where-the-profile-is-kept]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person"
reference_option: the enterprise chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the first save
door_tests:
- stored data: yes, Legal Brain now writes fullName, alias, instructions and userId on the enterprise chat app's ai_agent_user_setting row, one per person, keyed by their platform user id
- people part way: no, nothing was saved before, so nobody has a profile in hand that moves
- deletes data: no, a save writes one field and leaves the rest of the row as it is
- sends to real people: no, nothing leaves the platform
- money: no
- law or privacy: yes, a full name, a chosen name and free-text instructions are personal data, kept on a record the enterprise chat app shares; how long it is kept and what erases it is still open (q.ai-agent-user-setting-keep-and-erase)
- permissions: no, each person writes only their own row (dec.2026-11-16.who-may-change-settings-general)
changes: [ai-agent-user-setting.r.one-row-per-person, ai-agent-user-setting.r.a-blank-name-shows-the-platform-name, ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving]
rule_text:
- ai-agent-user-setting.r.one-row-per-person: **The system shall** keep at most one profile row per person, whose id is that person's platform user id, made by their first save and changed only by their own saves.
- ai-agent-user-setting.r.a-blank-name-shows-the-platform-name: **Where** a person's profile row is missing, or its full name or what Clavia calls them is blank, **the system shall** show the person's platform username in that place instead: in the box on Settings › General, and, for the full name, on the rail.
- ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving: **When** a signed-in person leaves the Full Name, What should Clavia call you? or Instructions for Clavia box with a value that differs from the one stored, **the system shall** save that one field, with their user id, into their own profile row, making the row if it is their first save, and leave the other fields of the row as they are; **when** the value is unchanged, **the system shall** save nothing.
may_change_if: Legal Brain needs a profile field the enterprise chat record does not have, or the enterprise chat app changes the record's shape
```

## 3. Why
Harshal Kotti, on the PM team, checked the enterprise chat app on 2026-11-16 and said he will write
the profile into its settings record, so the agent can read it from there (the request,
prd-work/pm/request-2026-11-16-settings-general.md). The saved row is pm:answers.md "the enterprise
chat app's own record ai_agent_user_setting, one row per person whose id is their user id, made on the
first save". The save is built by `Legal Intake | Save Settings`
(be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "Make or update the person's own profile row").
Whether Clavia's chat reads the alias and the instructions is a separate open question,
q.ai-agent-user-setting-the-chat-reads-the-profile.

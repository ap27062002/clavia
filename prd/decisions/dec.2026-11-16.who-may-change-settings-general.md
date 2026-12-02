---
id: dec.2026-11-16.who-may-change-settings-general
kind: decision
title: Each person changes only their own profile, and only a legal admin changes the company name
status: agreed
---

# Each person changes only their own profile, and only a legal admin changes the company name

## 1. Question
Who may change each box on Settings › General, and what does everyone else see in the Company name
box? It is a one-way door: it sets who may change what.

## 2. Choice

```decision
id: dec.2026-11-16.who-may-change-settings-general
question: Who may change each box on Settings › General?
options: [each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled; each person changes only their own profile; only a legal admin changes the company name, and everyone else does not see the box; anyone signed in changes the company name]
chosen: each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled
reason: the person's answer, pm:answers.md "only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled". His words: the company name field should not be editable for a non-admin, and should be disabled. That a legal admin edits it is the PM's earlier answer, pm:answers.md "the company name comes from Settings › General, editable by legal admins"
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.settings-app-who-may-change-general]
replaces: [dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "each person changes only their own profile"
reference_option: each person changes only their own profile; only a legal admin changes the company name, and for everyone else the box shows the name greyed and disabled
door_tests:
- stored data: no, the company stays in the same `company` column of the intake settings row, and the profile row is set by dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record
- people part way: no, nobody is inside a run, wait or queue that holds the name
- deletes data: no, a legal admin may save a blank company name, which writes over the old one but deletes no row
- sends to real people: no
- money: no
- law or privacy: no, the company name is the workspace's own business name; the profile is each person's own
- permissions: yes, legal admins gain the right to change the company name, which no screen gave before; everyone else may change only their own profile
changes: [legal-intake-settings.save-company.r.a-legal-admin-saves-the-company, legal-intake-settings.save-company.r.only-a-legal-admin, ai-agent-user-setting.save-profile-field.r.only-your-own-row, legal-intake-settings.f.company, legal-request.r.the-requester-view-names-the-company]
rule_text:
- legal-intake-settings.save-company.r.only-a-legal-admin: **When** someone opens Settings › General, **the system shall** let only a legal admin, a person on the Legal team who also holds its Admin role, change the company name; for everyone else it **shall** show the Company name box with the stored name, greyed and disabled, and **if** a save still arrives from someone who is not a legal admin, **then the system shall** refuse it on the server with "Only a legal admin can change the company name. Nothing was saved." and write nothing.
- ai-agent-user-setting.save-profile-field.r.only-your-own-row: **When** anyone signed in saves a profile field, **the system shall** save it on their own row only: the row id is the caller's platform user id, set on the server from the signed-in session, never from what the caller sends; **if** the caller is not signed in, **then the system shall** refuse with "Not signed in. Nothing was saved." and write nothing.
may_change_if: the PM wants the company name hidden from people who may not change it, or a second role allowed to change it
```

## 3. Why
Harshal Kotti said on 2026-11-16, for the Atlas LB-629 follow-up, that for a non-admin the company
name box should not even be editable, and should be disabled (prd-work/pm/request-2026-11-16-settings-general.md).
This brings back the PM's answer of 2026-11-03, that legal admins edit the name in Settings › General,
and ends the 2026-11-14 decision that no screen edits it for now. The server checks the same Legal team
and Admin role as the other legal-admin saves
(be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Only a legal admin can change the company name. Nothing was saved.").
Each person's profile is their own, as in the enterprise chat app: the row id is taken from the
signed-in session on the server
(be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json "Refuse a guest or a run with no real signed-in user").

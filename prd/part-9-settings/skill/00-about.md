---
id: skill
kind: thing
title: A skill (the enterprise chat's skill record, scoped to Clavia)
part: part-9-settings
features: [feat.settings-app]
stored_as: e_skill_ai_agent
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# A skill (the enterprise chat's skill record, scoped to Clavia)

## 1. What it is
A skill is a reusable set of instructions Clavia loads by name when a request matches it: a name, a
line saying when to use it, and a body written in markdown, kept together as one SKILL.md text.
People add their own on Settings › Skills, and see, change and delete them there.

**It is not Legal Brain's own record.** It is a row of the platform's own skill object,
`e_skill_ai_agent`, the one the enterprise chat keeps its skills in. Many agents share that object,
so each row says which agents may load it in `accessibleTo`; a Clavia skill says
`ai_agent/clavia_agent` (fe:data/skills.ts "A skill is a row of the platform's own `e_skill_ai_agent` object, the one the enterprise chat"). Harshal
Kotti chose that store on 2026-11-16 (dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object).
A row written with that scope is loaded by Clavia with no deploy: on UAT on 2026-11-16 a skill made
on Settings › Skills was offered by Clavia's `loadSkill` and followed (test case
e_6afb06a85ba6a72d79c77e9e).

**Clavia's own skills live in the same object and are never shown here.** Five built-in rows
(`clavia_intake_drafting_skill`, `clavia_request_assistant_skill`, `clavia_word_addin_skill`,
`clavia_document_review_skill`, `clavia_clause_guidance_skill`) and any hidden row are left out of the
list and cannot be changed from it (skill.r.built-in-skills-are-never-listed).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| skill.f.id | row id | `id` | text | yes | no | n/a: the row's own id | the row's own id, set by the server on create, like `e_6afb…` | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia" |
| skill.f.name | name | `name` | text | yes | no | n/a: words, not an id | the name Clavia loads the skill by, as typed, spaces at the ends taken off, at most 100 characters, on one line; no two Clavia skills share it, whatever the case | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill name can be at most 100 characters." · fe:data/skills.ts "name: text(row.name).trim()" |
| skill.f.description | description | `description` | text | yes | no | n/a: words, not an id | what the skill does and when to use it, at most 1024 characters; Clavia reads it to decide when to load the skill | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill description can be at most 1024 characters." |
| skill.f.skill | SKILL.md | `skill` | text | yes | yes | n/a: words, not an id | the whole skill as Clavia reads it: front matter with the name and the description on one line, then the body. Marked personal on the cautious side: a person may write anything in it | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "String md = '---\\nname: ' + q(name)" |
| skill.f.files | files | `files` | list | no | no | n/a: no files are added from Legal Brain | the skill's extra files; Legal Brain writes an empty list and adds none (feat.settings-app.scope.skill-files) | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia" |
| skill.f.enabled | enabled | `enabled` | bool | yes | no | n/a: a flag | whether the agent may load it; Legal Brain always writes yes | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia" |
| skill.f.accessible-to | which agents may load it | `accessibleTo` | list | yes | no | n/a: agent ids of the platform, not a thing of this book | the agents that may load the skill; Legal Brain writes exactly `ai_agent/clavia_agent`, and reads only rows that hold it | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "scoped to Clavia with accessibleTo [ai_agent/clavia_agent]" · fe:data/skills.ts "const CLAVIA_ONLY" |
| skill.f.is-hidden | hidden | `isHidden` | bool | no | no | n/a: a flag | a row the platform hides; Legal Brain writes no, and never lists or changes a hidden row | fe:data/skills.ts "row.isHidden !== true" |
| skill.f.owner | author | `ownerUserId` | text | yes | no | n/a: the person's platform user id, and people are platform users, not a thing of this book (dec.2026-10-31.intake-people-are-platform-users) | who added the skill, stamped by the platform from the signed-in person who created it; the Author column says You for the signed-in person's own | fe:data/skills.ts "mine: !!myId && row.ownerUserId === String(myId)," |
| skill.f.modified-time | last updated | `modifiedTime` | date | yes | no | n/a: a time | when the row last changed, stamped by the platform; the list shows it as "3h ago" and sorts by it, newest first | fe:data/skills.ts "updatedAt: Number(row.modifiedTime" |

## 3. States
None: a skill row has no status. It exists from its create until its delete.

## 4. Part-way states
None: nobody moves through a skill over time, and nothing about it runs on a clock.

## 5. Part-way things that reach it
None: a skill has no part-way state of its own. A Clavia chat reads the skills when each turn
starts, so a turn already answered keeps what it read, and the next one reads the skill as it is
then (seen on UAT on 2026-11-16, where a skill written with no deploy was loaded on the next
message, case e_6afb06a85ba6a72d79c77e9e).

## 6. Links it stores
None: the ids it holds are the author's platform user id and agent ids of the platform, and neither
is a thing of this book.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add a skill](../../answers/skill-create-skill.md), [Delete a skill I added](../../answers/skill-delete-skill.md), [Change a skill I added](../../answers/skill-edit-skill.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
None: who may act is each action's own rule (skill.create-skill.r.anyone-signed-in-adds,
skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it).

## 9. Always-true rules

#### skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia · A skill is a row of e_skill_ai_agent that names Clavia
**The system shall** keep each skill added on Settings › Skills as one row of the platform's `e_skill_ai_agent` object whose `accessibleTo` is exactly `ai_agent/clavia_agent`, enabled and not hidden, deployed as the person who saved it as the enterprise chat deploys its skills, and shall list on Settings › Skills only rows whose `accessibleTo` holds `ai_agent/clavia_agent`.

```rule
id: skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia
ears: ubiquitous
uses: [skill.f.accessible-to, skill.f.enabled, skill.f.is-hidden]
cases: []
states: []
status: decided
decision: dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object
questions: [q.skill-where-skills-are-kept]
examples: [skill.x.ana-adds-a-skill-clavia-loads-it]
proofs: []
sources:
  - pm:answers.md "the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent"
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "scoped to Clavia with accessibleTo [ai_agent/clavia_agent]"
  - fe:data/skills.ts "const CLAVIA_ONLY"
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "standard_entities_deploy_entity"
```

```example
id: skill.x.ana-adds-a-skill-clavia-loads-it
rules: [skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia]
case: happy
states: []
given:
  - Ana, a lawyer, has no skills
when: Ana adds the skill "nda-term-check", "Use when asked how long an NDA lasts", with the body "Answer: two years unless the NDA says otherwise.", then asks Clavia in a new chat how long an NDA lasts
then:
  - one row of e_skill_ai_agent holds the skill, its accessibleTo exactly ai_agent/clavia_agent, its author Ana
  - read back: Clavia loads nda-term-check and answers "two years unless the NDA says otherwise"
  - the enterprise chat's own Skills tab does not list it, since it is not scoped to that agent
proof: none
```

#### skill.r.built-in-skills-are-never-listed · Clavia's own skills and hidden rows are never listed or changed
**Where** a skill row is one of Clavia's five built-in skills, or is marked hidden, **the system shall** leave it out of the Settings › Skills list and its count, and **if** a call asks to change or delete one, **then the system shall** refuse with "That skill cannot be changed here. Nothing was saved." and write nothing.

```rule
id: skill.r.built-in-skills-are-never-listed
ears: optional
uses: [skill.f.id, skill.f.is-hidden]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.clavia-built-in-skills-stay-out-of-settings
questions: []
examples: [skill.x.the-built-ins-stay-out]
proofs: []
sources:
  - fe:data/skills.ts "Clavia's own skills: never listed, never changed here (their record ids)."
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "That skill cannot be changed here."
```

Clavia's instructions keep its skills confidential, so showing their text on a Settings page would
give them away. Decided by the agent as a two-way door: it removes nothing, and the PM can ask for
them to be shown later.

```example
id: skill.x.the-built-ins-stay-out
rules: [skill.r.built-in-skills-are-never-listed]
case: who-may
states: []
given:
  - Clavia has its five built-in skills, and Ana has added one skill of her own
when: Ana opens Settings › Skills, and a call from her session asks to update clavia_request_assistant_skill
then:
  - the list shows one skill and the count says 1
  - the call answers "That skill cannot be changed here. Nothing was saved."
  - read back: clavia_request_assistant_skill is unchanged
proof: none
```

#### skill.r.no-two-clavia-skills-share-a-name · No two of Clavia's skills share a name
**If** a create or a save would give a skill the same name as another of Clavia's skills, compared without the spaces at the ends and without case, **then the system shall** refuse with `A skill named "<name>" already exists. Pick another name. Nothing was saved.` and write nothing. When two adds of one name come at the same moment and both pass that check, each reads the names again after it writes, and the newer add deletes its own row and answers with the same words, so one skill with the name stays.

```rule
id: skill.r.no-two-clavia-skills-share-a-name
ears: unwanted
uses: [skill.f.name]
cases: [bad-input, same-time]
states: []
status: decided
decision: dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills
questions: []
examples: [skill.x.a-name-already-taken]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "already exists. Pick another name."
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Read Clavia's skills again after the create"
```

The agent loads a skill by its name, and with two of the same name it silently uses one. Decided by
the agent as a two-way door.

```example
id: skill.x.a-name-already-taken
rules: [skill.r.no-two-clavia-skills-share-a-name]
case: bad-input
states: []
given:
  - Ben has a skill named "lb-qa-upload-md"
when: Ana uploads a .md file whose name is "LB-QA-UPLOAD-MD"
then:
  - the tab says A skill named "LB-QA-UPLOAD-MD" already exists. Pick another name. Nothing was saved.
  - read back: the list still has one skill of that name
proof: none
```

#### skill.r.whose-chats-use-a-skill · A skill one person adds is offered in every Clavia chat
**When** a person adds a skill, **the system shall** offer it in every Clavia chat in the workspace, whoever starts the chat, as the enterprise chat offers every skill scoped to it; the skill is not kept to its author's own chats.

```rule
id: skill.r.whose-chats-use-a-skill
ears: event
feature: feat.settings-app.scope.skills
uses: [skill.f.owner, skill.f.accessible-to]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat
questions: [q.skill-whose-chats-use-a-skill]
examples: [skill.x.bens-chat-and-anas-skill]
proofs: []
sources:
  - pm:answers.md "Everyone's, like ES"
  - be:docs/automations/legal-intake-skills.md "the enterprise chat offered 1348 skills in loadSkill"
```

Harshal Kotti chose on 2026-11-16 that this works as the enterprise chat does, which is what
Clavia does today, so nothing is built for it. On UAT on 2026-11-16 the enterprise chat offered 1348
skills in `loadSkill`, other people's personal ones included (case e_6afb0db45f427533ee624217), and
Clavia offered another person's skills before and after one was deployed (cases
e_6afb0e370d0d4429318b5058, e_6afb16500d0d4429318c1fda); a skill added by Harshal Kotti was loaded
in a test chat filed under another user (case e_6afb06ed5f427533ee615a6f).

```example
id: skill.x.bens-chat-and-anas-skill
rules: [skill.r.whose-chats-use-a-skill]
case: who-may
states: []
given:
  - Ana added the skill "nda-term-check", which answers that an NDA lasts two years
when: Ben, another lawyer, asks Clavia in a new chat of his own how long an NDA lasts
then:
  - read back: Ben's Clavia run is offered nda-term-check in loadSkill
  - Clavia may load it and answer "two years unless the NDA says otherwise"
proof: none
```

#### skill.r.workspace-skills-are-listed-read-only · Skills the workspace shares with Clavia are listed as shared and cannot be changed here
**Where** a Clavia skill was not added by the signed-in person, such as the legal skills the workspace shares with Clavia (legal-nda-triage, intake-triage, escalation-note and the others), **the system shall** list it on Settings › Skills with Author Admin, as the enterprise chat lists its shared skills, open it read-only with no ⋮ menu and no Save, and refuse a change or a delete of it under skill.edit-skill.r.only-the-author-changes-it and skill.delete-skill.r.only-the-author-deletes-it; the skills are kept, not removed from Clavia.

```rule
id: skill.r.workspace-skills-are-listed-read-only
ears: optional
uses: [skill.f.owner, skill.f.accessible-to]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-16.workspace-skills-stay-and-show-as-shared
questions: [q.skill-the-workspace-legal-skills]
examples: [skill.x.ana-sees-the-workspace-skills]
proofs: []
sources:
  - pm:answers.md "keep them, shown as the workspace's shared skills"
  - fe:clavia/settings/SkillsTab.tsx "readOnly={!skill.mine}"
  - fe:data/skills.ts "mine: !!myId && row.ownerUserId === String(myId),"
```

```example
id: skill.x.ana-sees-the-workspace-skills
rules: [skill.r.workspace-skills-are-listed-read-only]
case: who-may
states: []
given:
  - the workspace shares legal-nda-triage with Clavia; Ana did not add it
when: Ana opens Settings › Skills and clicks legal-nda-triage
then:
  - the row shows Author Admin and no ⋮ menu
  - the editor opens read-only with no Save
  - read back: legal-nda-triage is unchanged and Clavia still offers it
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | skill.create-skill | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia" |
| update | skill.edit-skill | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Save the skill's name, description and text" |
| delete | skill.delete-skill | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Delete the skill" |
| archive | n/a: a skill has no archived state; switching one off is not offered | fe:clavia/settings/SkillsTab.tsx "Delete" |
| restore | n/a: a deleted skill is not brought back from Settings | fe:clavia/settings/SkillsTab.tsx "Are you sure you want to delete this skill?" |
| move | n/a: a skill belongs to Clavia and its author and does not move | fe:data/skills.ts "const CLAVIA_ONLY" |
| copy | n/a: no control copies a skill; the editor's Copy contents copies its text to the clipboard only | fe:clavia/settings/SkillsTab.tsx "Copy contents" |
| merge | n/a: two skills are never joined | fe:clavia/settings/SkillsTab.tsx "Create Skill Manually" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| skill.history.none | skill.create-skill; skill.edit-skill; skill.delete-skill | none: the automation writes the skill row and nothing beside it, no activity, audit or log row of Legal Brain's own; the platform's run log keeps each run | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Create the skill, scoped to Clavia" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| skill.keep.until-deleted | A skill is kept until its author deletes it on Settings › Skills; the delete removes the row. What happens to a person's skills when they leave the company is not decided: q.skill-keep-and-erase, for the PM. | n/a: no duty in goals-duties-cost.md names a skill | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Delete the skill" |

## 13. Conflicts
None: the code and Harshal Kotti's words agree on where skills are kept, who changes them, whose
chats use them (every Clavia chat) and how the workspace's shared skills are shown.

## 14. Open questions

```question
id: q.skill-where-skills-are-kept
blocks: [skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia]
ask: Where are the skills people add on Settings › Skills kept? The enterprise chat keeps its skills on the platform's object e_skill_ai_agent, one row per skill, with accessibleTo naming the agents that may load it. Clavia can keep its skills there too, scoped to ai_agent/clavia_agent, or in a record of Legal Brain's own that Clavia would need a new tool to read.
options: [the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it; a new record of Legal Brain's own, read by a new Clavia tool]
recommended: the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "the enterprise chat's own object e_skill_ai_agent, one row per skill, with accessibleTo ai_agent/clavia_agent so only Clavia loads it"
```

```question
id: q.skill-whose-chats-use-a-skill
blocks: [skill.r.whose-chats-use-a-skill]
ask: When a person adds a skill on Settings › Skills, is it used only in their own Clavia chats, or in everyone's? Today Clavia offers every Clavia skill in every chat: on UAT a skill one person added was loaded in a test chat filed under another user. A skill may hold a person's own working notes, or instructions that change how Clavia answers others.
options: [only in their own chats, as the enterprise chat's "added by you" reads; in every Clavia chat in the workspace, so a skill is shared as soon as it is added, as the enterprise chat does; in every chat, and the Skills tab says so beside Add Skill]
recommended: only in their own chats, as the enterprise chat's "added by you" reads
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "Everyone's, like ES"
```

```question
id: q.skill-the-workspace-legal-skills
blocks: [skill.r.workspace-skills-are-listed-read-only]
ask: The legal skills (legal-nda-triage, intake-triage, escalation-note and the others) are scoped to Clavia on QA and were not added by the person looking. Keep them, and how does the Skills tab show them?
options: [keep them, shown as the workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat shows its shared skills; remove them from Clavia]
recommended: keep them, shown as the workspace's shared skills with the Admin badge and not editable by others, as the enterprise chat shows its shared skills
default_if_no_answer: wait
door: one-way
level: main
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "keep them, shown as the workspace's shared skills"
```

```question
id: q.skill-keep-and-erase
blocks: [skill.keep.until-deleted]
ask: A person's skills are kept until they delete them. When a person leaves the company, or asks for their data to be erased, what happens to the skills they added?
options: [they stay, and a legal admin may delete them later; they are deleted with the person's platform account, by the platform; they are deleted by Legal Brain when the person is removed from the app]
recommended: they stay, and a legal admin may delete them later
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

---
id: skill.delete-skill
kind: action
thing: skill
verb: delete
title: Delete a skill I added
feature: feat.settings-app.scope.skills
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.skills-row-delete, screen.settings.skills-delete-confirm]
started_by: []
touches: []
writes_fields: [skill.f.id]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Delete a skill I added

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/skill-delete-skill.md](../../answers/skill-delete-skill.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Delete, in the ⋮ menu of a skill the person added, asks "Delete Skill — Are you sure you want to
delete this skill?". Delete, in red, sends it through `Legal Intake | Skills` with `op` delete,
which removes the row; Clavia no longer loads it. Cancel closes the question and changes nothing.

## 2. Rules

#### skill.delete-skill.r.only-the-author-deletes-it · Only the person who added a skill deletes it, after a confirm
**When** someone confirms a skill's delete, **the system shall** remove the skill row only when the caller is its author and it is one of Clavia's, not a built-in and not hidden; **if** someone else asks, **then the system shall** answer "Only the person who added a skill can change or delete it. Nothing was deleted." and the skill stays.

```rule
id: skill.delete-skill.r.only-the-author-deletes-it
ears: complex
uses: [skill.f.owner, skill.f.id]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
questions: [q.skill-who-may-add-change-delete]
examples: [skill.delete-skill.x.ana-deletes-hers, skill.delete-skill.x.ben-cannot]
proofs: []
sources:
  - pm:answers.md "each person changes and deletes only the skills they added"
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Only the person who added a skill can change or delete it."
```

#### skill.delete-skill.r.asks-first · A delete asks first, and Cancel changes nothing
**When** the author picks Delete in a skill's ⋮ menu, **the system shall** ask "Are you sure you want to delete this skill?" with Cancel and Delete, and remove the skill only on Delete.

```rule
id: skill.delete-skill.r.asks-first
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat]
examples: [skill.delete-skill.x.ana-deletes-hers]
proofs: []
sources:
  - fe:clavia/settings/SkillsTab.tsx "Are you sure you want to delete this skill?"
```

#### skill.delete-skill.r.a-skill-already-gone · A skill already deleted says so
**If** the skill is already gone when Delete is confirmed, **then the system shall** say "That skill is gone. It may have been deleted. Nothing was deleted." in red in the question, and the list, read again, no longer shows it.

```rule
id: skill.delete-skill.r.a-skill-already-gone
ears: unwanted
uses: [skill.f.id]
cases: [deleted-link, same-time, call-fails]
states: []
status: today
decision: none
questions: []
examples: [skill.delete-skill.x.twice]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "That skill is gone. It may have been deleted."
  - fe:clavia/settings/SkillsTab.tsx "setFailed(skillFailure(e, 'The skill was not deleted. Try again.'))"
```

## 3. Examples

```example
id: skill.delete-skill.x.ana-deletes-hers
rules: [skill.delete-skill.r.only-the-author-deletes-it, skill.delete-skill.r.asks-first]
case: happy
states: []
given:
  - Ana added "lb-qa-upload-md"
when: Ana opens its ⋮ menu, clicks Delete, then Delete in "Delete Skill"
then:
  - the question closes and the list no longer shows lb-qa-upload-md; the count goes down by one
  - read back: Clavia's loadSkill no longer offers lb-qa-upload-md in a new chat
proof: none
```

```example
id: skill.delete-skill.x.ben-cannot
rules: [skill.delete-skill.r.only-the-author-deletes-it]
case: who-may
states: []
given:
  - Ana added "nda-term-check"
when: a call from Ben's session asks to delete it
then:
  - it answers "Only the person who added a skill can change or delete it. Nothing was deleted."
  - read back: nda-term-check is still listed
proof: none
```

```example
id: skill.delete-skill.x.twice
rules: [skill.delete-skill.r.a-skill-already-gone]
case: same-time
states: []
given:
  - Ana has Settings › Skills open in two tabs
when: she deletes nda-term-check in the first, then confirms its delete in the second
then:
  - the second says That skill is gone. It may have been deleted. Nothing was deleted.
proof: none
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "outputs._hasPermission"
```

## 4. Ripple
None: no thing of this book links to a skill. A chat that loaded it in an earlier turn keeps what it already answered.

## 5. People part way through
None: a skill has no part-way state. A Clavia chat that loaded it in an earlier turn keeps what it
answered; its next turn reads the skills again (skill, section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| skill.delete-skill.k.same-time | same-time | skill.delete-skill.r.a-skill-already-gone |
| skill.delete-skill.k.copy | copy | n/a: a delete copies nothing |
| skill.delete-skill.k.outside | outside | n/a: nothing leaves the platform and no message is sent |
| skill.delete-skill.k.who-may | who-may | skill.delete-skill.r.only-the-author-deletes-it |
| skill.delete-skill.k.time | time | n/a: the delete runs at once; nothing runs on a clock |
| skill.delete-skill.k.changed-while-open | changed-while-open | skill.delete-skill.r.a-skill-already-gone |
| skill.delete-skill.k.empty-input | empty-input | n/a: a delete takes no input but the skill |
| skill.delete-skill.k.deleted-link | deleted-link | skill.delete-skill.r.a-skill-already-gone |
| skill.delete-skill.k.server-check | server-check | skill.delete-skill.r.only-the-author-deletes-it |
| skill.delete-skill.k.call-fails | call-fails | skill.delete-skill.r.a-skill-already-gone |
| skill.delete-skill.k.confirm-first | confirm-first | skill.delete-skill.r.asks-first |
| skill.delete-skill.k.input-while-busy | input-while-busy | n/a: while a delete runs the question cannot be closed and Delete says Deleting… and is off |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| skill.delete-skill.t.confirm | screen.settings.skills-delete-confirm | Delete Skill, Are you sure you want to delete this skill? | the skill row is removed, and Clavia no longer loads it | skill.delete-skill.r.only-the-author-deletes-it | yes |

## 8. Open questions
None: the questions this action waits on are on the skill's page and on skill.create-skill.

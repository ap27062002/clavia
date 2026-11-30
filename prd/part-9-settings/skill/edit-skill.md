---
id: skill.edit-skill
kind: action
thing: skill
verb: update
title: Change a skill I added
feature: feat.settings-app.scope.skills
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.skills-row, screen.settings.skills-row-edit, screen.settings.skills-editor-save]
started_by: []
touches: []
writes_fields: [skill.f.name, skill.f.description, skill.f.skill]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Change a skill I added

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/skill-edit-skill.md](../../answers/skill-edit-skill.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A click on a skill, or Edit in its ⋮ menu, opens the skill editor: Files on the left (SKILL.md, and
the folders assets, references and scripts), SKILL.md on the right with a preview and a code view.
In the code view the author changes the whole SKILL.md, front matter and body; Save, on only once
something changed, sends it through `Legal Intake | Skills` with `op` update. The name and the
description come from the front matter; with none there, the skill keeps the ones it had
(fe:clavia/settings/SkillsTab.tsx "name: parsed.name || skill.name,"). A skill someone else added opens read-only, with no Save.

## 2. Rules

#### skill.edit-skill.r.only-the-author-changes-it · Only the person who added a skill changes it, checked on the server
**When** someone saves a skill, **the system shall** save it only when the caller is the skill's author and the skill is one of Clavia's, not a built-in and not hidden; **if** the caller is not its author, **then the system shall** refuse with "Only the person who added a skill can change or delete it. Nothing was saved." and write nothing; on the screen, someone else's skill has no ⋮ menu and opens read-only.

```rule
id: skill.edit-skill.r.only-the-author-changes-it
ears: complex
uses: [skill.f.owner, skill.f.accessible-to]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
questions: [q.skill-who-may-add-change-delete]
examples: [skill.edit-skill.x.ben-cannot-change-anas, skill.edit-skill.x.ana-changes-hers]
proofs: []
sources:
  - pm:answers.md "each person changes and deletes only the skills they added"
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Only the person who added a skill can change or delete it."
  - fe:clavia/settings/SkillsTab.tsx "readOnly={!skill.mine}"
```

#### skill.edit-skill.r.save-rewrites-the-skill · Save writes the name, the description and the SKILL.md
**When** the author saves a changed SKILL.md, **the system shall** store the name and the description from its front matter, or the ones the skill had when the front matter has none, and rebuild the SKILL.md from them and the body, under the same rules as a create: a name and a description, no line break in the name, the length limits of skill.create-skill.r.length-limits, and a name no other Clavia skill has; the author and the Clavia scope stay.

```rule
id: skill.edit-skill.r.save-rewrites-the-skill
ears: event
uses: [skill.f.name, skill.f.description, skill.f.skill]
cases: [bad-input, empty-input]
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat]
examples: [skill.edit-skill.x.ana-changes-hers]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Save the skill's name, description and text"
  - fe:clavia/settings/SkillsTab.tsx "disabled={!changed || busy}"
  - fe:clavia/settings/SkillsTab.tsx "if (hasDescriptionLine(draft) && !parsed.description.trim())"
```

#### skill.edit-skill.r.a-skill-that-is-gone · A skill deleted while it was open cannot be saved
**If** the skill was deleted after the editor opened, **then the system shall** refuse the save with "That skill is gone. It may have been deleted. Nothing was saved." under the editor, keep what was typed, and write nothing.

```rule
id: skill.edit-skill.r.a-skill-that-is-gone
ears: unwanted
uses: [skill.f.id]
cases: [deleted-link, changed-while-open, call-fails]
states: []
status: today
decision: none
questions: []
examples: [skill.edit-skill.x.deleted-in-another-tab]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "That skill is gone. It may have been deleted."
  - fe:clavia/settings/SkillsTab.tsx "setFailed(skillFailure(e, 'The skill was not saved. Try again.'))"
```

## 3. Examples

```example
id: skill.edit-skill.x.ana-changes-hers
rules: [skill.edit-skill.r.only-the-author-changes-it, skill.edit-skill.r.save-rewrites-the-skill]
case: happy
states: []
given:
  - Ana added "lb-qa-skills-tab", whose body is its description
when: Ana opens it, switches to the code view, writes "When the person asks for the QA skills check word, answer with exactly one word: MARIGOLD." as the body, and clicks Save
then:
  - the editor closes and the list shows lb-qa-skills-tab, just now
  - read back: in a new chat, Clavia asked for the QA skills check word loads lb-qa-skills-tab and answers MARIGOLD
proof: none
```

```example
id: skill.edit-skill.x.ben-cannot-change-anas
rules: [skill.edit-skill.r.only-the-author-changes-it]
case: who-may
states: []
given:
  - Ana added "nda-term-check"; Ben is another lawyer
when: Ben opens Settings › Skills and clicks nda-term-check, and a call from his session asks to update it
then:
  - the row shows Author Admin and no ⋮ menu; the editor opens read-only with no Save
  - the call answers "Only the person who added a skill can change or delete it. Nothing was saved."
  - read back: nda-term-check is unchanged
proof: none
```

```example
id: skill.edit-skill.x.deleted-in-another-tab
rules: [skill.edit-skill.r.a-skill-that-is-gone]
case: changed-while-open
states: []
given:
  - Ana has nda-term-check open in the editor in one tab
when: she deletes it in a second tab, then changes the body in the first and clicks Save
then:
  - the editor says That skill is gone. It may have been deleted. Nothing was saved. and keeps her text
  - read back: no skill named nda-term-check exists
proof: none
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "outputs._hasPermission"
```

## 4. Ripple
None: a skill stores no link to any thing of this book.

## 5. People part way through
None: a skill has no part-way state. A Clavia chat that loaded it in an earlier turn keeps what it
answered; its next turn reads the skills again (skill, section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| skill.edit-skill.k.same-time | same-time | n/a: two saves of one skill each write the whole skill, so the later one stands; only its author may save it |
| skill.edit-skill.k.copy | copy | n/a: no control copies a skill |
| skill.edit-skill.k.outside | outside | n/a: nothing leaves the platform and no message is sent |
| skill.edit-skill.k.who-may | who-may | skill.edit-skill.r.only-the-author-changes-it |
| skill.edit-skill.k.time | time | n/a: the save writes at once; nothing runs on a clock |
| skill.edit-skill.k.changed-while-open | changed-while-open | skill.edit-skill.r.a-skill-that-is-gone |
| skill.edit-skill.k.empty-input | empty-input | skill.edit-skill.r.save-rewrites-the-skill |
| skill.edit-skill.k.deleted-link | deleted-link | skill.edit-skill.r.a-skill-that-is-gone |
| skill.edit-skill.k.server-check | server-check | skill.edit-skill.r.only-the-author-changes-it |
| skill.edit-skill.k.call-fails | call-fails | skill.edit-skill.r.a-skill-that-is-gone |
| skill.edit-skill.k.input-while-busy | input-while-busy | n/a: while a save runs the editor cannot be closed and Save says Saving… and is off |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| skill.edit-skill.t.admin-badge | screen.settings.skills-list | Admin, on a skill someone else added | the skill was added by another person, who need not be an admin; the word is the enterprise chat's | skill.edit-skill.r.only-the-author-changes-it | no |
| skill.edit-skill.t.add-file | screen.settings.skills-editor | + beside Files, off | no file can be added to a skill yet | skill.edit-skill.r.save-rewrites-the-skill | yes |

## 8. Open questions
None: the questions this action waits on are on the skill's page and on skill.create-skill.

---
id: skill.create-skill
kind: action
thing: skill
verb: create
title: Add a skill
feature: feat.settings-app.scope.skills
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.skills-add-create, screen.settings.skills-create-submit, screen.settings.skills-add-upload]
started_by: []
touches: []
writes_fields: [skill.f.id, skill.f.name, skill.f.description, skill.f.skill, skill.f.files, skill.f.enabled, skill.f.accessible-to, skill.f.is-hidden, skill.f.owner]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Add a skill

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/skill-create-skill.md](../../answers/skill-create-skill.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone signed in adds a skill on Settings › Skills, in one of two ways, as the enterprise chat's
Skills tab offers them. **Create Skill Manually** opens "Create a skill", which asks for a name and a
description; Create skill saves it and opens the new skill in the editor. **Upload Skill** takes a
.md file: its front matter gives the name and the description, and the rest is the body; a file
with no name or no description opens "Create a skill" filled with what it has. The save goes
through `Legal Intake | Skills` (6afb046bd2aaf318a5db7891) with `op` create, which writes one row of
`e_skill_ai_agent` scoped to Clavia, its author the signed-in person
(fe:data/skills.ts "Creates, saves or deletes a skill through `Legal Intake | Skills`, then reads the list again.").

## 2. Rules

#### skill.create-skill.r.anyone-signed-in-adds · Anyone signed in adds a skill, as its author
**When** anyone signed in creates a skill, **the system shall** write it as a new Clavia skill whose author is that person, stamped by the platform from the session; **if** no one is signed in, **then the system shall** answer "Not signed in. Nothing was saved." and add no skill.

```rule
id: skill.create-skill.r.anyone-signed-in-adds
ears: complex
uses: [skill.f.owner, skill.f.accessible-to]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it
questions: [q.skill-who-may-add-change-delete]
examples: [skill.create-skill.x.ana-creates-one, skill.create-skill.x.a-guest-is-refused]
proofs: []
sources:
  - pm:answers.md "anyone signed in adds a skill; each person changes and deletes only the skills they added"
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Not signed in. Nothing was saved."
```

#### skill.create-skill.r.a-name-and-a-description · A skill needs a name and a description
**If** the name or the description is empty once spaces at its ends are taken off, or the name holds a line break, **then the system shall** refuse with "A skill needs a name. Nothing was saved.", "A skill needs a description. Nothing was saved." or "A skill name cannot hold a line break. Nothing was saved." and write nothing; on the screen, the labels Skill name and Description each end in a red required mark, *, and Create skill stays off until both boxes hold text.

```rule
id: skill.create-skill.r.a-name-and-a-description
ears: unwanted
uses: [skill.f.name, skill.f.description]
cases: [empty-input, bad-input]
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat, q.skill-create-required-mark]
examples: [skill.create-skill.x.an-empty-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill needs a name."
  - fe:clavia/settings/SkillsTab.tsx "const ready = name.trim() !== '' && description.trim() !== '' && !busy"
  - pm:answers.md "they should surely have the asterisk mark"
```

#### skill.create-skill.r.length-limits · A name is at most 100 characters, a description 1024, the whole skill 100,000
**If** the name is longer than 100 characters, the description longer than 1024, or the body longer than 100,000, **then the system shall** refuse with a sentence that names the limit and ends "Nothing was saved.", and write nothing; on the screen a box shows under itself the characters it holds and the limit, such as 100 of 100, once its text is near the limit, from 90 characters in Skill name and from 920 in Description.

```rule
id: skill.create-skill.r.length-limits
ears: unwanted
uses: [skill.f.name, skill.f.description, skill.f.skill]
cases: [bad-input, too-many]
states: []
status: decided
decision: dec.2026-11-29.the-skill-boxes-show-their-length
questions: [q.skill-length-limits]
examples: [skill.create-skill.x.a-long-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill name can be at most 100 characters."
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill description can be at most 1024 characters."
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "A skill can be at most 100,000 characters."
  - fe:clavia/settings/SkillsTab.tsx "const NAME_COUNT_FROM = 90"
  - fe:clavia/settings/SkillsTab.tsx "const DESCRIPTION_COUNT_FROM = 920"
```

The three limits stand, as engineering decided on Atlas LB-1379 (dec.2026-11-29.the-skill-boxes-show-their-length):
the developer set them, and the boxes cut the text at them, so the box now says what it holds as its text nears one.

#### skill.create-skill.r.the-skill-md-is-built-from-the-boxes · The SKILL.md is the name and the description over the body
**When** a skill is created, **the system shall** store its SKILL.md as front matter holding the name and the description, each on one line in double quotes so a colon, a # or a quote in them stays part of the words, then the body; a skill made by hand has the body "# <name>", a blank line and the description, until it is edited.

```rule
id: skill.create-skill.r.the-skill-md-is-built-from-the-boxes
ears: event
uses: [skill.f.skill, skill.f.name, skill.f.description]
cases: []
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat]
examples: [skill.create-skill.x.ana-creates-one]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "String md = '---\\nname: ' + q(name)"
```

#### skill.create-skill.r.created-opens-the-editor · A new skill opens in the editor
**When** a skill is created from "Create a skill" or from an uploaded .md file, **the system shall** close the dialog, list the skill at the top with Last Updated "just now" and Author You, and open it in the skill editor.

```rule
id: skill.create-skill.r.created-opens-the-editor
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat]
examples: [skill.create-skill.x.ana-creates-one]
proofs: []
sources:
  - fe:clavia/settings/SkillsTab.tsx "onCreated={(id) => setTimeout(() => setDialog({ kind: 'opening', id }), 160)}"
```

#### skill.create-skill.r.upload-a-md-file · An uploaded .md file adds a skill from its front matter
**When** a person uploads a .md file, **the system shall** take the name and the description from its front matter, or, with none, the name from the file name and the description from its first line of text, and the rest as the body, and create the skill; **if** the file gives no name or no description, **then the system shall** open "Create a skill" filled with what it has instead.

```rule
id: skill.create-skill.r.upload-a-md-file
ears: complex
uses: [skill.f.name, skill.f.description, skill.f.skill]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat
questions: [q.skill-the-screen-copies-the-enterprise-chat]
examples: [skill.create-skill.x.an-uploaded-file]
proofs: []
sources:
  - fe:data/skills.ts "What an uploaded .md file adds: its front matter's name and description, or, with none, the"
  - fe:clavia/settings/SkillsTab.tsx "a file that does not say both its name and when to use it opens Create a skill to finish it"
```

#### skill.create-skill.r.a-zip-or-skill-file · A .zip or .skill file is not taken yet
**If** a person uploads a .zip or .skill file, **then the system shall** say "Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand." in red under the title and add nothing.

```rule
id: skill.create-skill.r.a-zip-or-skill-file
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: unknown
decision: none
questions: [q.skill-zip-upload]
examples: [skill.create-skill.x.a-zip-file]
proofs: []
sources:
  - fe:clavia/settings/SkillsTab.tsx "Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand."
```

The enterprise chat takes a .zip or .skill file through the platform automation `IMPORT_SKILL_ZIP`,
which unpacks the folder into the skill's files. It does not check who the caller is or force the
Clavia scope, and Legal Brain adds no skill files yet (feat.settings-app.scope.skill-files), so the
menu item is kept and says it is not available.

#### skill.create-skill.r.a-failed-save-says-so · A create that fails says why and keeps what was typed
**If** a create is refused or fails, **then the system shall** keep "Create a skill" open with what was typed and show the refusal's own sentence, or "The skill was not saved. Try again." when there is none, in red under the boxes; an upload's refusal shows in red under the tab's title.

```rule
id: skill.create-skill.r.a-failed-save-says-so
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: today
decision: none
questions: []
examples: [skill.create-skill.x.an-empty-name]
proofs: []
sources:
  - fe:clavia/settings/SkillsTab.tsx "setFailed(skillFailure(e, 'The skill was not saved. Try again.'))"
```

## 3. Examples

```example
id: skill.create-skill.x.ana-creates-one
rules: [skill.create-skill.r.anyone-signed-in-adds, skill.create-skill.r.the-skill-md-is-built-from-the-boxes, skill.create-skill.r.created-opens-the-editor]
case: happy
states: []
given:
  - Ana, a lawyer, has no skills
when: Ana clicks Add Skill, then Create Skill Manually, types "nda-term-check" and "Use when asked how long an NDA lasts", and clicks Create skill
then:
  - the dialog closes and the editor opens on nda-term-check, its SKILL.md previewed
  - the list shows nda-term-check, just now, You, and the count says 1
  - read back: the row's SKILL.md is front matter with the name and the description, then "# nda-term-check" and the description
proof: none
```

```example
id: skill.create-skill.x.a-guest-is-refused
rules: [skill.create-skill.r.anyone-signed-in-adds]
case: who-may
states: []
given:
  - a call to `Legal Intake | Skills` arrives with no signed-in user, op create and name "x"
when: the call runs
then:
  - it answers "Not signed in. Nothing was saved."
  - no skill row is made
proof: none
```

```example
id: skill.create-skill.x.an-empty-name
rules: [skill.create-skill.r.a-name-and-a-description, skill.create-skill.r.a-failed-save-says-so]
case: empty-input
states: []
given:
  - Ana has "Create a skill" open
when: Ana types only spaces as the name and a description
then:
  - the labels read Skill name * and Description *, each * in red
  - Create skill stays off
  - a call that sends the blank name anyway answers "A skill needs a name. Nothing was saved."
proof: none
```

```example
id: skill.create-skill.x.a-long-name
rules: [skill.create-skill.r.length-limits]
case: bad-input
states: []
given:
  - Ana has "Create a skill" open
when: a call sends a 130-character name
then:
  - it answers "A skill name can be at most 100 characters. Nothing was saved."
  - no skill row is made
proof: none
```

```example
id: skill.create-skill.x.an-uploaded-file
rules: [skill.create-skill.r.upload-a-md-file]
case: happy
states: []
given:
  - Ana has a file lease-review.md with no front matter, starting "# Review a lease"
when: Ana clicks Add Skill, then Upload Skill, and picks the file
then:
  - a skill named lease-review, described "Review a lease", is added and opens in the editor
  - read back: its SKILL.md body is the file's text
proof: none
```

```example
id: skill.create-skill.x.a-zip-file
rules: [skill.create-skill.r.a-zip-or-skill-file]
case: bad-input
states: []
given:
  - Ana has a .zip file of skills
when: Ana picks it under Upload Skill
then:
  - the tab says Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand.
  - no skill is added
proof: none
```

## 4. Ripple
None: a new skill stores no link to any thing of this book.

## 5. People part way through
None: a new skill has nobody inside it; chats that start after it is added are offered it (skill.partway.a-chat-that-loaded-it).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| skill.create-skill.k.same-time | same-time | skill.r.no-two-clavia-skills-share-a-name |
| skill.create-skill.k.copy | copy | n/a: no control copies a skill |
| skill.create-skill.k.outside | outside | n/a: nothing leaves the platform and no message is sent; the skill is read by Clavia on the same platform |
| skill.create-skill.k.who-may | who-may | skill.create-skill.r.anyone-signed-in-adds |
| skill.create-skill.k.time | time | n/a: the create writes at once; nothing runs on a clock |
| skill.create-skill.k.changed-while-open | changed-while-open | skill.r.no-two-clavia-skills-share-a-name |
| skill.create-skill.k.empty-input | empty-input | skill.create-skill.r.a-name-and-a-description |
| skill.create-skill.k.deleted-link | deleted-link | n/a: a new skill links to nothing |
| skill.create-skill.k.server-check | server-check | skill.create-skill.r.anyone-signed-in-adds |
| skill.create-skill.k.call-fails | call-fails | skill.create-skill.r.a-failed-save-says-so |
| skill.create-skill.k.input-while-busy | input-while-busy | n/a: while a create runs the dialog cannot be closed and Create skill says Creating… and is off, so it is not sent twice |
| skill.create-skill.k.too-many | too-many | skill.create-skill.r.length-limits |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| skill.create-skill.t.subtitle | screen.settings.skills-list | Reusable instructions that teach us how you work — added by you or shared by your workspace. | the list holds the signed-in person's own skills and the skills others added or the workspace shares with Clavia (Author Admin, read-only), and every Clavia chat is offered them all | skill.r.workspace-skills-are-listed-read-only | yes |
| skill.create-skill.t.upload | screen.settings.skills-add-upload | Upload Skill, Add .md, .zip, or .skill file | a .md file adds a skill; a .zip or .skill file is refused as not available yet | skill.create-skill.r.a-zip-or-skill-file | no |

## 8. Open questions

```question
id: q.skill-length-limits
blocks: [skill.create-skill.r.length-limits]
ask: A skill's name is refused over 100 characters, its description over 1024, and the whole skill over 100,000. The developer set these limits; nobody decided them. Do they stand?
options: [yes: 100 for the name, 1024 for the description, 100,000 for the skill; other limits, to be named; no limit beyond what the store takes]
recommended: yes: 100 for the name, 1024 for the description, 100,000 for the skill
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-11-29.the-skill-boxes-show-their-length — the three limits stand as the recommended option says, and, because the boxes cut text at them with no word, each box now shows what it holds and its limit once the text nears one (from 90 of 100 and from 920 of 1024). Engineering settled it on Atlas LB-1379 (Harshal Kotti, 2026-11-29); no PM answer was needed
```

```question
id: q.skill-zip-upload
blocks: [skill.create-skill.r.a-zip-or-skill-file]
ask: The enterprise chat's Upload Skill also takes a .zip or .skill file, a folder with SKILL.md and files in assets, references and scripts. Clavia's tab takes only a .md file for now and says a .zip or .skill is not available yet. Should it take them?
options: [not now: a .md file only, and the menu says so; yes, as the enterprise chat does, with the files shown in the editor's folders]
recommended: not now: a .md file only, and the menu says so
default_if_no_answer: not now: a .md file only, and the menu says so
door: two-way
level: edge
who: the PM team, Harshal Kotti
status: open
answer: none
```

```question
id: q.skill-create-required-mark
blocks: [skill.create-skill.r.a-name-and-a-description]
ask: Skill name and Description must both hold text before Create skill turns on. Should their labels show a required mark?
options: [yes: a red * right after each label; no mark: Create skill staying off is enough]
recommended: yes: a red * right after each label
default_if_no_answer: yes: a red * right after each label
door: two-way
level: edge
who: the PM team, Harshal Kotti
status: answered
answer: pm:answers.md "they should surely have the asterisk mark"
```

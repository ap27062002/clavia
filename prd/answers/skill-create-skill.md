---
id: book.answer-skill-create-skill
kind: generated
title: What happens when someone does this: Add a skill
status: generated
---

# What happens when: Add a skill

Action `skill.create-skill`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/skill/create-skill.md](../part-9-settings/skill/create-skill.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Upload Skill, Add .md, .zip, or .skill file under it" on Settings (the first item of screen.settings.skills-add's menu); "Create a skill, Give your skill a name and help agents understand when to use it.; Skill name (with the hint `e.g. Lead Qualifier`), Description, Cancel and Create skill, off until both boxes hold text; Creating… while it saves; a refusal in red under the boxes" on Settings (a dialog over Settings).
- **Where the code starts it:** `screen.settings.skills-add-create`, `screen.settings.skills-create-submit`, `screen.settings.skills-add-upload`.
- **Its own rules:** 8 (5 decided, 1 today, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Anyone signed in adds a skill on Settings › Skills, in one of two ways, as the enterprise chat's
Skills tab offers them. **Create Skill Manually** opens "Create a skill", which asks for a name and a
description; Create skill saves it and opens the new skill in the editor. **Upload Skill** takes a
.md file: its front matter gives the name and the description, and the rest is the body; a file
with no name or no description opens "Create a skill" filled with what it has. The save goes
through `Legal Intake | Skills` (6afb046bd2aaf318a5db7891) with `op` create, which writes one row of
`e_skill_ai_agent` scoped to Clavia, its author the signed-in person
(fe:data/skills.ts "Creates, saves or deletes a skill through `Legal Intake | Skills`, then reads the list again.").

(from [part-9-settings/skill/create-skill.md](../part-9-settings/skill/create-skill.md))

## 2. Rules it follows

#### skill.create-skill.r.anyone-signed-in-adds · Anyone signed in adds a skill, as its author
**When** anyone signed in creates a skill, **the system shall** write it as a new Clavia skill whose author is that person, stamped by the platform from the session; **if** no one is signed in, **then the system shall** answer "Not signed in. Nothing was saved." and add no skill.
- Status: decided; answered: q.skill-who-may-add-change-delete.
- Example skill.create-skill.x.ana-creates-one: Given Ana, a lawyer, has no skills. When Ana clicks Add Skill, then Create Skill Manually, types "nda-term-check" and "Use when asked how long an NDA lasts", and clicks Create skill. Then the dialog closes and the editor opens on nda-term-check, its SKILL.md previewed; the list shows nda-term-check, just now, You, and the count says 1; read back: the row's SKILL.md is front matter with the name and the description, then "# nda-term-check" and the description.
- Example skill.create-skill.x.a-guest-is-refused: Given a call to `Legal Intake | Skills` arrives with no signed-in user, op create and name "x". When the call runs. Then it answers "Not signed in. Nothing was saved."; no skill row is made.

#### skill.create-skill.r.a-name-and-a-description · A skill needs a name and a description
**If** the name or the description is empty once spaces at its ends are taken off, or the name holds a line break, **then the system shall** refuse with "A skill needs a name. Nothing was saved.", "A skill needs a description. Nothing was saved." or "A skill name cannot hold a line break. Nothing was saved." and write nothing; on the screen, Create skill stays off until both boxes hold text.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.create-skill.x.an-empty-name: Given Ana has "Create a skill" open. When Ana types only spaces as the name and a description. Then Create skill stays off; a call that sends the blank name anyway answers "A skill needs a name. Nothing was saved.".

#### skill.create-skill.r.length-limits · A name is at most 100 characters, a description 1024, the whole skill 100,000
**If** the name is longer than 100 characters, the description longer than 1024, or the body longer than 100,000, **then the system shall** refuse with a sentence that names the limit and ends "Nothing was saved.", and write nothing.
- Status: unknown; open: q.skill-length-limits.
- Example skill.create-skill.x.a-long-name: Given Ana has "Create a skill" open. When a call sends a 130-character name. Then it answers "A skill name can be at most 100 characters. Nothing was saved."; no skill row is made.

#### skill.create-skill.r.the-skill-md-is-built-from-the-boxes · The SKILL.md is the name and the description over the body
**When** a skill is created, **the system shall** store its SKILL.md as front matter holding the name and the description, each on one line in double quotes so a colon, a # or a quote in them stays part of the words, then the body; a skill made by hand has the body "# <name>", a blank line and the description, until it is edited.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.create-skill.x.ana-creates-one: Given Ana, a lawyer, has no skills. When Ana clicks Add Skill, then Create Skill Manually, types "nda-term-check" and "Use when asked how long an NDA lasts", and clicks Create skill. Then the dialog closes and the editor opens on nda-term-check, its SKILL.md previewed; the list shows nda-term-check, just now, You, and the count says 1; read back: the row's SKILL.md is front matter with the name and the description, then "# nda-term-check" and the description.

#### skill.create-skill.r.created-opens-the-editor · A new skill opens in the editor
**When** a skill is created from "Create a skill" or from an uploaded .md file, **the system shall** close the dialog, list the skill at the top with Last Updated "just now" and Author You, and open it in the skill editor.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.create-skill.x.ana-creates-one: Given Ana, a lawyer, has no skills. When Ana clicks Add Skill, then Create Skill Manually, types "nda-term-check" and "Use when asked how long an NDA lasts", and clicks Create skill. Then the dialog closes and the editor opens on nda-term-check, its SKILL.md previewed; the list shows nda-term-check, just now, You, and the count says 1; read back: the row's SKILL.md is front matter with the name and the description, then "# nda-term-check" and the description.

#### skill.create-skill.r.upload-a-md-file · An uploaded .md file adds a skill from its front matter
**When** a person uploads a .md file, **the system shall** take the name and the description from its front matter, or, with none, the name from the file name and the description from its first line of text, and the rest as the body, and create the skill; **if** the file gives no name or no description, **then the system shall** open "Create a skill" filled with what it has instead.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.create-skill.x.an-uploaded-file: Given Ana has a file lease-review.md with no front matter, starting "# Review a lease". When Ana clicks Add Skill, then Upload Skill, and picks the file. Then a skill named lease-review, described "Review a lease", is added and opens in the editor; read back: its SKILL.md body is the file's text.

#### skill.create-skill.r.a-zip-or-skill-file · A .zip or .skill file is not taken yet
**If** a person uploads a .zip or .skill file, **then the system shall** say "Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand." in red under the title and add nothing.
- Status: unknown; open: q.skill-zip-upload.
- Example skill.create-skill.x.a-zip-file: Given Ana has a .zip file of skills. When Ana picks it under Upload Skill. Then the tab says Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand.; no skill is added.

#### skill.create-skill.r.a-failed-save-says-so · A create that fails says why and keeps what was typed
**If** a create is refused or fails, **then the system shall** keep "Create a skill" open with what was typed and show the refusal's own sentence, or "The skill was not saved. Try again." when there is none, in red under the boxes; an upload's refusal shows in red under the tab's title.
- Status: today.
- Example skill.create-skill.x.an-empty-name: Given Ana has "Create a skill" open. When Ana types only spaces as the name and a description. Then Create skill stays off; a call that sends the blank name anyway answers "A skill needs a name. Nothing was saved.".

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [skill.history.none](../part-9-settings/skill/00-about.md): none: the automation writes the skill row and nothing beside it, no activity, audit or log row of Legal Brain's own; the platform's run log keeps each run. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [skill.create-skill.r.a-failed-save-says-so](../part-9-settings/skill/create-skill.md) · A create that fails says why and keeps what was typed (today).
- **changed-while-open**: [skill.r.no-two-clavia-skills-share-a-name](../part-9-settings/skill/00-about.md) · No two of Clavia's skills share a name (decided).
- **copy**: n/a, no control copies a skill.
- **deleted-link**: n/a, a new skill links to nothing.
- **empty-input**: [skill.create-skill.r.a-name-and-a-description](../part-9-settings/skill/create-skill.md) · A skill needs a name and a description (decided; answered: q.skill-the-screen-copies-the-enterprise-chat).
- **input-while-busy**: n/a, while a create runs the dialog cannot be closed and Create skill says Creating… and is off, so it is not sent twice.
- **outside**: n/a, nothing leaves the platform and no message is sent; the skill is read by Clavia on the same platform.
- **same-time**: [skill.r.no-two-clavia-skills-share-a-name](../part-9-settings/skill/00-about.md) · No two of Clavia's skills share a name (decided).
- **server-check**: [skill.create-skill.r.anyone-signed-in-adds](../part-9-settings/skill/create-skill.md) · Anyone signed in adds a skill, as its author (decided; answered: q.skill-who-may-add-change-delete).
- **time**: n/a, the create writes at once; nothing runs on a clock.
- **too-many**: [skill.create-skill.r.length-limits](../part-9-settings/skill/create-skill.md) · A name is at most 100 characters, a description 1024, the whole skill 100,000 (unknown; open: q.skill-length-limits).
- **who-may**: [skill.create-skill.r.anyone-signed-in-adds](../part-9-settings/skill/create-skill.md) · Anyone signed in adds a skill, as its author (decided; answered: q.skill-who-may-add-change-delete).

## 8. Where the screen says something else

- screen.settings.skills-list shows: Reusable instructions that teach us how you work — added by you or shared by your workspace.. What really happens: only skills people add for themselves are listed; nothing is shared by the workspace, and whose chats use a skill is open (rule [skill.r.whose-chats-use-a-skill](../part-9-settings/skill/00-about.md)).
- screen.settings.skills-add-upload shows: Upload Skill, Add .md, .zip, or .skill file. What really happens: a .md file adds a skill; a .zip or .skill file is refused as not available yet (rule [skill.create-skill.r.a-zip-or-skill-file](../part-9-settings/skill/create-skill.md)).

## 9. Rules on other pages that decide part of this

- [skill.r.no-two-clavia-skills-share-a-name](../part-9-settings/skill/00-about.md) · No two of Clavia's skills share a name (decided).
- [skill.r.whose-chats-use-a-skill](../part-9-settings/skill/00-about.md) · Which people's chats a person's skill is used in (unknown; open: q.skill-whose-chats-use-a-skill).

## 10. Open questions on the way

- [q.skill-length-limits](../part-9-settings/skill/create-skill.md) (one-way door, open): A skill's name is refused over 100 characters, its description over 1024, and the whole skill over 100,000. The developer set these limits; nobody decided them. Do they stand? If no answer: wait.
- [q.skill-who-may-add-change-delete](../part-9-settings/feature-settings-app.md) (one-way door, answered): Who may add a skill on Settings › Skills, and who may change or delete one? This asks for Skills only; Connectors and Get App & Extension stay with q.settings-app-who-may-change-each-tab. If no answer: wait.
- [q.skill-whose-chats-use-a-skill](../part-9-settings/skill/00-about.md) (one-way door, open): When a person adds a skill on Settings › Skills, is it used only in their own Clavia chats, or in everyone's? Today Clavia offers every Clavia skill in every chat: on UAT a skill one person added was loaded in a test chat filed under another user. A skill may hold a person's own working notes, or instructions that change how Clavia answers others. If no answer: wait.
- [q.skill-the-screen-copies-the-enterprise-chat](../part-9-settings/feature-settings-app.md) (two-way door, answered): What does Settings › Skills show and offer? The phase-1 walk named a list with a search and Add Skill, and nothing of what they do. If no answer: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm.
- [q.skill-zip-upload](../part-9-settings/skill/create-skill.md) (two-way door, open): The enterprise chat's Upload Skill also takes a .zip or .skill file, a folder with SKILL.md and files in assets, references and scripts. Clavia's tab takes only a .md file for now and says a .zip or .skill is not available yet. Should it take them? If no answer: not now: a .md file only, and the menu says so.

See also: [the skill page](../part-9-settings/skill/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

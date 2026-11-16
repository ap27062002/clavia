---
id: book.answer-skill-edit-skill
kind: generated
title: What happens when someone does this: Change a skill I added
status: generated
---

# What happens when: Change a skill I added

Action `skill.edit-skill`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/skill/edit-skill.md](../part-9-settings/skill/edit-skill.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Cancel, and Save, off until the SKILL.md changed; Saving… while it saves; a refusal in red under SKILL.md. Save is not shown for someone else's skill" on Settings (the foot of screen.settings.skills-editor).
- **Where the code starts it:** `screen.settings.skills-row`, `screen.settings.skills-row-edit`, `screen.settings.skills-editor-save`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A click on a skill, or Edit in its ⋮ menu, opens the skill editor: Files on the left (SKILL.md, and
the folders assets, references and scripts), SKILL.md on the right with a preview and a code view.
In the code view the author changes the whole SKILL.md, front matter and body; Save, on only once
something changed, sends it through `Legal Intake | Skills` with `op` update. The name and the
description come from the front matter; with none there, the skill keeps the ones it had
(fe:clavia/settings/SkillsTab.tsx "name: parsed.name || skill.name,"). A skill someone else added opens read-only, with no Save.

(from [part-9-settings/skill/edit-skill.md](../part-9-settings/skill/edit-skill.md))

## 2. Rules it follows

#### skill.edit-skill.r.only-the-author-changes-it · Only the person who added a skill changes it, checked on the server
**When** someone saves a skill, **the system shall** save it only when the caller is the skill's author and the skill is one of Clavia's, not a built-in and not hidden; **if** the caller is not its author, **then the system shall** refuse with "Only the person who added a skill can change or delete it. Nothing was saved." and write nothing; on the screen, someone else's skill has no ⋮ menu and opens read-only.
- Status: decided; answered: q.skill-who-may-add-change-delete.
- Example skill.edit-skill.x.ben-cannot-change-anas: Given Ana added "nda-term-check"; Ben is another lawyer. When Ben opens Settings › Skills and clicks nda-term-check, and a call from his session asks to update it. Then the row shows Author Admin and no ⋮ menu; the editor opens read-only with no Save; the call answers "Only the person who added a skill can change or delete it. Nothing was saved."; read back: nda-term-check is unchanged.
- Example skill.edit-skill.x.ana-changes-hers: Given Ana added "lb-qa-skills-tab", whose body is its description. When Ana opens it, switches to the code view, writes "When the person asks for the QA skills check word, answer with exactly one word: MARIGOLD." as the body, and clicks Save. Then the editor closes and the list shows lb-qa-skills-tab, just now; read back: in a new chat, Clavia asked for the QA skills check word loads lb-qa-skills-tab and answers MARIGOLD.

#### skill.edit-skill.r.save-rewrites-the-skill · Save writes the name, the description and the SKILL.md
**When** the author saves a changed SKILL.md, **the system shall** store the name and the description from its front matter, or the ones the skill had when the front matter has none, and rebuild the SKILL.md from them and the body, under the same rules as a create: a name and a description, no line break in the name, the length limits of skill.create-skill.r.length-limits, and a name no other Clavia skill has; the author and the Clavia scope stay.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.edit-skill.x.ana-changes-hers: Given Ana added "lb-qa-skills-tab", whose body is its description. When Ana opens it, switches to the code view, writes "When the person asks for the QA skills check word, answer with exactly one word: MARIGOLD." as the body, and clicks Save. Then the editor closes and the list shows lb-qa-skills-tab, just now; read back: in a new chat, Clavia asked for the QA skills check word loads lb-qa-skills-tab and answers MARIGOLD.

#### skill.edit-skill.r.a-skill-that-is-gone · A skill deleted while it was open cannot be saved
**If** the skill was deleted after the editor opened, **then the system shall** refuse the save with "That skill is gone. It may have been deleted. Nothing was saved." under the editor, keep what was typed, and write nothing.
- Status: today.
- Example skill.edit-skill.x.deleted-in-another-tab: Given Ana has nda-term-check open in the editor in one tab. When she deletes it in a second tab, then changes the body in the first and clicks Save. Then the editor says That skill is gone. It may have been deleted. Nothing was saved. and keeps her text; read back: no skill named nda-term-check exists.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [skill.history.none](../part-9-settings/skill/00-about.md): none: the automation writes the skill row and nothing beside it, no activity, audit or log row of Legal Brain's own; the platform's run log keeps each run. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [skill.edit-skill.r.a-skill-that-is-gone](../part-9-settings/skill/edit-skill.md) · A skill deleted while it was open cannot be saved (today).
- **changed-while-open**: [skill.edit-skill.r.a-skill-that-is-gone](../part-9-settings/skill/edit-skill.md) · A skill deleted while it was open cannot be saved (today).
- **copy**: n/a, no control copies a skill.
- **deleted-link**: [skill.edit-skill.r.a-skill-that-is-gone](../part-9-settings/skill/edit-skill.md) · A skill deleted while it was open cannot be saved (today).
- **empty-input**: [skill.edit-skill.r.save-rewrites-the-skill](../part-9-settings/skill/edit-skill.md) · Save writes the name, the description and the SKILL.md (decided; answered: q.skill-the-screen-copies-the-enterprise-chat).
- **input-while-busy**: n/a, while a save runs the editor cannot be closed and Save says Saving… and is off.
- **outside**: n/a, nothing leaves the platform and no message is sent.
- **same-time**: n/a, two saves of one skill each write the whole skill, so the later one stands; only its author may save it.
- **server-check**: [skill.edit-skill.r.only-the-author-changes-it](../part-9-settings/skill/edit-skill.md) · Only the person who added a skill changes it, checked on the server (decided; answered: q.skill-who-may-add-change-delete).
- **time**: n/a, the save writes at once; nothing runs on a clock.
- **who-may**: [skill.edit-skill.r.only-the-author-changes-it](../part-9-settings/skill/edit-skill.md) · Only the person who added a skill changes it, checked on the server (decided; answered: q.skill-who-may-add-change-delete).

## 8. Where the screen says something else

- screen.settings.skills-list shows: Admin, on a skill someone else added. What really happens: the skill was added by another person, who need not be an admin; the word is the enterprise chat's (rule [skill.edit-skill.r.only-the-author-changes-it](../part-9-settings/skill/edit-skill.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.skill-who-may-add-change-delete](../part-9-settings/feature-settings-app.md) (one-way door, answered): Who may add a skill on Settings › Skills, and who may change or delete one? This asks for Skills only; Connectors and Get App & Extension stay with q.settings-app-who-may-change-each-tab. If no answer: wait.
- [q.skill-the-screen-copies-the-enterprise-chat](../part-9-settings/feature-settings-app.md) (two-way door, answered): What does Settings › Skills show and offer? The phase-1 walk named a list with a search and Add Skill, and nothing of what they do. If no answer: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm.

See also: [the skill page](../part-9-settings/skill/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

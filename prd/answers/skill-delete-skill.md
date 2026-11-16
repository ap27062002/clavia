---
id: book.answer-skill-delete-skill
kind: generated
title: What happens when someone does this: Delete a skill I added
status: generated
---

# What happens when: Delete a skill I added

Action `skill.delete-skill`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/skill/delete-skill.md](../part-9-settings/skill/delete-skill.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Delete Skill, Are you sure you want to delete this skill?, Cancel and Delete in red; Deleting… while it runs; a refusal in red" on Settings (a question over Settings).
- **Where the code starts it:** `screen.settings.skills-row-delete`, `screen.settings.skills-delete-confirm`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Delete, in the ⋮ menu of a skill the person added, asks "Delete Skill — Are you sure you want to
delete this skill?". Delete, in red, sends it through `Legal Intake | Skills` with `op` delete,
which removes the row; Clavia no longer loads it. Cancel closes the question and changes nothing.

(from [part-9-settings/skill/delete-skill.md](../part-9-settings/skill/delete-skill.md))

## 2. Rules it follows

#### skill.delete-skill.r.only-the-author-deletes-it · Only the person who added a skill deletes it, after a confirm
**When** someone confirms a skill's delete, **the system shall** remove the skill row only when the caller is its author and it is one of Clavia's, not a built-in and not hidden; **if** someone else asks, **then the system shall** answer "Only the person who added a skill can change or delete it. Nothing was deleted." and the skill stays.
- Status: decided; answered: q.skill-who-may-add-change-delete.
- Example skill.delete-skill.x.ana-deletes-hers: Given Ana added "lb-qa-upload-md". When Ana opens its ⋮ menu, clicks Delete, then Delete in "Delete Skill". Then the question closes and the list no longer shows lb-qa-upload-md; the count goes down by one; read back: Clavia's loadSkill no longer offers lb-qa-upload-md in a new chat.
- Example skill.delete-skill.x.ben-cannot: Given Ana added "nda-term-check". When a call from Ben's session asks to delete it. Then it answers "Only the person who added a skill can change or delete it. Nothing was deleted."; read back: nda-term-check is still listed.

#### skill.delete-skill.r.asks-first · A delete asks first, and Cancel changes nothing
**When** the author picks Delete in a skill's ⋮ menu, **the system shall** ask "Are you sure you want to delete this skill?" with Cancel and Delete, and remove the skill only on Delete.
- Status: decided; answered: q.skill-the-screen-copies-the-enterprise-chat.
- Example skill.delete-skill.x.ana-deletes-hers: Given Ana added "lb-qa-upload-md". When Ana opens its ⋮ menu, clicks Delete, then Delete in "Delete Skill". Then the question closes and the list no longer shows lb-qa-upload-md; the count goes down by one; read back: Clavia's loadSkill no longer offers lb-qa-upload-md in a new chat.

#### skill.delete-skill.r.a-skill-already-gone · A skill already deleted says so
**If** the skill is already gone when Delete is confirmed, **then the system shall** say "That skill is gone. It may have been deleted. Nothing was deleted." in red in the question, and the list, read again, no longer shows it.
- Status: today.
- Example skill.delete-skill.x.twice: Given Ana has Settings › Skills open in two tabs. When she deletes nda-term-check in the first, then confirms its delete in the second. Then the second says That skill is gone. It may have been deleted. Nothing was deleted..

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [skill.history.none](../part-9-settings/skill/00-about.md): none: the automation writes the skill row and nothing beside it, no activity, audit or log row of Legal Brain's own; the platform's run log keeps each run. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [skill.delete-skill.r.a-skill-already-gone](../part-9-settings/skill/delete-skill.md) · A skill already deleted says so (today).
- **changed-while-open**: [skill.delete-skill.r.a-skill-already-gone](../part-9-settings/skill/delete-skill.md) · A skill already deleted says so (today).
- **confirm-first**: [skill.delete-skill.r.asks-first](../part-9-settings/skill/delete-skill.md) · A delete asks first, and Cancel changes nothing (decided; answered: q.skill-the-screen-copies-the-enterprise-chat).
- **copy**: n/a, a delete copies nothing.
- **deleted-link**: [skill.delete-skill.r.a-skill-already-gone](../part-9-settings/skill/delete-skill.md) · A skill already deleted says so (today).
- **empty-input**: n/a, a delete takes no input but the skill.
- **input-while-busy**: n/a, while a delete runs the question cannot be closed and Delete says Deleting… and is off.
- **outside**: n/a, nothing leaves the platform and no message is sent.
- **same-time**: [skill.delete-skill.r.a-skill-already-gone](../part-9-settings/skill/delete-skill.md) · A skill already deleted says so (today).
- **server-check**: [skill.delete-skill.r.only-the-author-deletes-it](../part-9-settings/skill/delete-skill.md) · Only the person who added a skill deletes it, after a confirm (decided; answered: q.skill-who-may-add-change-delete).
- **time**: n/a, the delete runs at once; nothing runs on a clock.
- **who-may**: [skill.delete-skill.r.only-the-author-deletes-it](../part-9-settings/skill/delete-skill.md) · Only the person who added a skill deletes it, after a confirm (decided; answered: q.skill-who-may-add-change-delete).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.skill-who-may-add-change-delete](../part-9-settings/feature-settings-app.md) (one-way door, answered): Who may add a skill on Settings › Skills, and who may change or delete one? This asks for Skills only; Connectors and Get App & Extension stay with q.settings-app-who-may-change-each-tab. If no answer: wait.
- [q.skill-the-screen-copies-the-enterprise-chat](../part-9-settings/feature-settings-app.md) (two-way door, answered): What does Settings › Skills show and offer? The phase-1 walk named a list with a search and Add Skill, and nothing of what they do. If no answer: the enterprise chat's Skills tab: the list with Last Updated and Author, the search, Add Skill with Upload Skill and Create Skill Manually, the Create a skill dialog, the skill editor with SKILL.md, and Delete with a confirm.

See also: [the skill page](../part-9-settings/skill/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

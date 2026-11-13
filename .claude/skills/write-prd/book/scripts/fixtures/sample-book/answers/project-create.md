---
id: book.answer-project-create
kind: generated
title: What happens when someone does this: Create a project
status: generated
---

# What happens when: Create a project

Action `project.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-work/project/create.md](../part-1-work/project/create.md).

## In short

- **Who may:** Member (`actor.member`).
- **Started from:** "New project" on Project list (top of the list).
- **Where the code starts it:** `screen.project-list.new-project`.
- **Its own rules:** 1 (1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.

## 1. What it does

A member types a name and chooses New project. The project starts active, with no tasks.

(from [part-1-work/project/create.md](../part-1-work/project/create.md))

## 2. Rules it follows

#### project.create.r.name-required · A project needs a name
**If** the name is empty, **the system shall** refuse to create the project and say that a name is needed.
- Status: today.
- Example project.create.x.empty-name: Given a member leaves the name empty. When they choose New project. Then no project is made; the screen says a name is needed.
- Example project.create.x.named: Given a member types the name Launch. When they choose New project. Then the project Launch is made, active, with no tasks; read back: the project list, opened again, shows Launch.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for a reminder on task** (`task.s.reminder-due`): **n/a: a new project has no tasks yet**. N/a: nobody to reach.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [project.history.log](../part-1-work/project/00-about.md): one log row per change; the create row also keeps the owner name. Copies: project.f.name, project.f.owner-name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: no limit.

## 7. Other cases

- **copy**: n/a, projects cannot be copied.
- **deleted-link**: n/a, a new project links to nothing yet.
- **empty-input**: [project.create.r.name-required](../part-1-work/project/create.md) · A project needs a name (today).
- **lost-answer**: [project.r.lost-answer-looks-again](../part-1-work/project/00-about.md) · A lost answer looks again before a retry (today).
- **outside**: n/a, nothing leaves the app.
- **same-time**: n/a, two creates make two projects; nothing is shared.
- **server-check**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).
- **time**: n/a, nothing waits for a clock.
- **who-may**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [project.r.lost-answer-looks-again](../part-1-work/project/00-about.md) · A lost answer looks again before a retry (today).
- [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 10. Open questions on the way

None.


See also: [the project page](../part-1-work/project/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

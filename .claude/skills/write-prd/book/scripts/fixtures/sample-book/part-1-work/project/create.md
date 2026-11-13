---
id: project.create
kind: action
thing: project
verb: create
title: Create a project
feature: feat.tasks.scope.projects
who_may: [actor.member]
started_from: [screen.project-list.new-project]
touches: []
writes_fields: [project.f.name, project.f.owner-name]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Create a project

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/project-create.md](../../answers/project-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A member types a name and chooses New project. The project starts active, with no tasks.

## 2. Rules

#### project.create.r.name-required · A project needs a name
**If** the name is empty, **the system shall** refuse to create the project and say that a name is needed.

```rule
id: project.create.r.name-required
ears: unwanted
uses: [project.f.name]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [project.create.x.empty-name, project.create.x.named]
proofs: []
sources:
  - app:server/projects.py "name is required"
```

## 3. Examples

```example
id: project.create.x.empty-name
rules: [project.create.r.name-required]
case: link
states: []
given:
  - a member leaves the name empty
when: they choose New project
then:
  - no project is made
  - the screen says a name is needed
proof: none
```

```example
id: project.create.x.named
rules: [project.create.r.name-required]
case: link
states: []
given:
  - a member types the name Launch
when: they choose New project
then:
  - the project Launch is made, active, with no tasks
  - read back: the project list, opened again, shows Launch
proof: none
```

## 4. Ripple
None: a new project changes no link.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| project.create~task.s.reminder-due | task.s.reminder-due | n/a: a new project has no tasks yet | n/a: nobody to reach | n/a: nobody to reach | today | see project.create.r.name-required |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| project.create.k.same-time | same-time | n/a: two creates make two projects; nothing is shared |
| project.create.k.copy | copy | n/a: projects cannot be copied |
| project.create.k.outside | outside | n/a: nothing leaves the app |
| project.create.k.who-may | who-may | project.r.who-may |
| project.create.k.time | time | n/a: nothing waits for a clock |
| project.create.k.empty-input | empty-input | project.create.r.name-required |
| project.create.k.deleted-link | deleted-link | n/a: a new project links to nothing yet |
| project.create.k.server-check | server-check | project.r.who-may |
| project.create.k.lost-answer | lost-answer | project.r.lost-answer-looks-again |

## 7. Screen text that must match
None: the screen says New project and promises nothing more.

## 8. Open questions
None: nothing is open.

---
id: feat.tasks
kind: feature
title: Projects and tasks
part: part-1-work
depth: full
status: draft
actors: [actor.member, actor.reminder-timer]
load: n/a: one project's team is small, and the board reads one project at a time
cost: [cost.email]
---

# Projects and tasks

## 1. Job
When a team has work to share, I want to put tasks in projects and get a reminder before a task is due, so nothing is forgotten.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.tasks.scope.projects | in | create and archive projects | the container of the work | app:web/ProjectList.tsx "New project" · pm:request-2026-01-10.md "People keep projects and tasks." |
| feat.tasks.scope.tasks | in | add tasks and mark them done | the work itself | app:web/TaskBoard.tsx "Add task" · pm:request-2026-01-10.md "People keep projects and tasks." |
| feat.tasks.scope.reminders | in | one reminder email per due task | people forget due dates | app:server/reminders.py "Sends one reminder email per due task." · pm:request-2026-01-10.md "A task can remind its person once when it is due." |
| feat.tasks.scope.export | out | export the board | the button is there but always off | app:web/TaskBoard.tsx "Export" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.tasks.step.new-project | make a project | screen.project-list.new-project | project.create |
| feat.tasks.step.add-task | add a task with a due date | screen.task-board.add-task | task.create |
| feat.tasks.step.done | mark it done | screen.task-board.mark-done | task.complete |
| feat.tasks.step.archive | archive the project when the work ends | screen.project-list.archive | project.archive |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.tasks.work.remind | each due task gets its reminder | actor.reminder-timer | task.remind |

## 5. Targets
| target | why it matters here |
|---|---|
| target.remind-on-time | reminders are the main promise of this feature |

## 6. Slices
| slice | result you can see |
|---|---|
| slice.add-and-remind | a task added with a due date in the past brings an email within minutes |

## 7. Questions about scope
None: open questions live on the pages they block; [generated/questions.md](../generated/questions.md) lists every one.

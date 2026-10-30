---
id: task.task-archive
thing: task
verb: task-archive
kind: action
---

# Archive a task

## 10. Rules

#### task.task-archive.r.open-comments · A task with open comments can still be archived
**When** a person archives a task with open comments, **the system shall** archive it and keep the comments.

```rule
id: task.task-archive.r.open-comments
status: unknown
decision: none
questions: [q.task-archive-open-comments]
```

#### task.task-archive.r.tell-watchers · Watchers hear when a task is archived
**When** a task is archived, **the system shall** tell each person who watches it.

```rule
id: task.task-archive.r.tell-watchers
status: unknown
decision: none
questions: [q.task-archive-tell-watchers]
```

## 14. Open questions

```question
id: q.task-archive-open-comments
blocks: [task.task-archive.r.open-comments]
ask: May a task with open comments be archived?
options: [yes, keep the comments; no, refuse the archive]
default_if_no_answer: yes, keep the comments
door: two-way
who: product owner
status: answered
answer: yes, keep the comments
```

```question
id: q.task-archive-tell-watchers
blocks: [task.task-archive.r.tell-watchers]
ask: Should watchers hear when a task is archived?
options: [yes, tell each watcher; no, tell nobody]
default_if_no_answer: wait
door: two-way
who: product owner
status: open
answer: none
```

```question
id: q.task-archive-project-closed
blocks: []
ask: May a task be archived when its project is closed?
options: [yes; no]
default_if_no_answer: wait
door: two-way
who: product owner
status: open
answer: none
```

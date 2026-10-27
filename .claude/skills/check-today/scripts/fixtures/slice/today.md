---
slice: slice.task-reopen
kind: today
from: request
book: sample-book
as_built: same as book
inventory: inventory.json
reader: today-reader-1
made_at: 2026-01-21T09:00:00Z
status: draft
slice_kind: bug
---

# Today: a member reopens a done task

## 1. The ask
> Let members reopen a task they marked done by mistake.

Seeds given to find_touched.py: task.complete.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| task | part-1-work/task/00-about.md | reads | thing of a seed | n/a: the thing page itself; its rows are listed one by one |
| task.complete | part-1-work/task/complete.md | reads | seed action; reopen undoes what it does | t.01, t.02 |
| task.complete.k.same-time | part-1-work/task/complete.md | reads | done twice changes nothing; reopen twice must match | t.01 |
| task.complete.r.cancel-reminder | part-1-work/task/complete.md | changes | its source cites an old version | t.02, t.03 |
| task.complete~project.l.pinned-task | part-1-work/task/complete.md | reads | a done task stays pinned | t.06 |
| task.complete~task.s.reminder-due | part-1-work/task/complete.md | reads | done clears the reminder; reopen does not bring it back | t.02 |
| task.history.done | part-1-work/task/00-about.md | reads | the done row keeps only the id | t.04 |
| task.keep.forever | part-1-work/task/00-about.md | not touched | keep rule of task | n/a: reopen keeps and erases nothing |
| task.s.done | part-1-work/task/00-about.md | changes | today nothing leaves Done | t.05 |
| task.s.open | part-1-work/task/00-about.md | reads | reopen enters Open | t.05 |
| task.s.reminder-due | part-1-work/task/00-about.md | reads | a reopened task has no reminder | t.02, t.03 |
| project.l.pinned-task | part-1-work/project/00-about.md | reads | points at task, inside JSON | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| app:server/tasks.py | n/a | n/a | yes | complete_task: the only writer of status |
| app:web/TaskBoard.tsx | n/a | n/a | yes | the Mark done button; no Reopen button |
| app:flows/remind_4.json | 4 | 4 | yes | added by reader: the reminder job reads status |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Marking a done task done again changes nothing and writes no row. | task.complete.k.same-time | app:server/tasks.py:11 "already done: nothing changes" | yes |
| t.02 | Marking a task done clears its reminder time. | task.complete.r.cancel-reminder | app:server/tasks.py:13 "None  # cancel the reminder" | yes |
| t.03 | The reminder job, version 4, sends only to open tasks whose time has passed. | task.complete.r.cancel-reminder | app:flows/remind_4.json:4 "where status is open and reminder_at has passed" | no |
| t.04 | The done history row keeps only the task id, not its name. | task.history.done | app:server/tasks.py:15 "the history row keeps only the id" | yes |
| t.05 | The only screen control that changes status is Mark done; nothing sets a task back to open. | task.s.done | app:web/TaskBoard.tsx:3 "onClick={() => api.completeTask(task.id)}>Mark done</button>" | yes |
| t.06 | A project keeps pinned task ids inside a JSON field, with no table link. | project.l.pinned-task | app:server/tasks.py:3 "keeps its pinned task ids inside a JSON field" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at task; grep for task_ids | 1 |
| used-by | grep for used_by and in-use checks in the code roots | 0 |
| history | read every db.log call in tasks.py | 1 |
| timer | inventory automations that read tasks | 1 |
| shared-code | read complete_task for other jobs | 0 |
| copy | grep for copy and clone of tasks | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | project | task | `pinned.task_ids[]` | nothing for reopen; the id stays pinned | project.l.pinned-task | app:server/tasks.py:3 "keeps its pinned task ids inside a JSON field" |
| h.02 | history | task_done log row | task | log row `task_id` | done, reopen, done again leaves two rows with no name and no reopen row | task.history.done | app:server/tasks.py:15 "the history row keeps only the id" |
| h.03 | timer | remind job | task | `status`, `reminder_at` | a reopened task gets no reminder unless reminder_at is set again | task.complete.r.cancel-reminder | app:flows/remind_4.json:4 "where status is open and reminder_at has passed" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | task.complete.r.cancel-reminder | cites remind version 3, which sends to every task past its time | version 4 sends to open tasks only | version-stale |

## 7. Already true?
Answer: no
- Nothing sets a task back to open (t.05).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | After a reopen, should the cleared reminder come back? | no | t.02, t.03 |
| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |

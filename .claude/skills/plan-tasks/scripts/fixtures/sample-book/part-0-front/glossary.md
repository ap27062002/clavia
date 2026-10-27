---
id: book.glossary
kind: front
title: Glossary
status: draft
---

# Glossary

One meaning per word. "Code word" is the name in the code. "Not the same as" names the word people mix it up with.

| id | word | meaning | code word | not the same as | thing | source |
|---|---|---|---|---|---|---|
| word.reminder | reminder | the one email a task's person gets when its due time comes | `reminder_state` | a message inside the app, which Taskboard does not have | task | app:server/tasks.py:1 "A task with a due date gets one reminder email." |
| word.archive | archive | end a project; it stays readable but takes no new tasks | `status = archived` | delete, which never happens to a project | project | app:server/projects.py:1 "There is no delete." |
| word.label | label | a word put on tasks to group them | `tags[].label_id` | a project, which owns its tasks | label | app:server/labels.py:1 "Labels are made by an import job." |
| word.part-way | part way through | a person waiting inside something that moves on its own; here, a person waiting for a reminder | n/a: a book word, not a code word | a finished task | task | app:server/tasks.py:11 "reminder_state" |

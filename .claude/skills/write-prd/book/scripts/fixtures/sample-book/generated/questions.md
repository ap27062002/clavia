---
id: book.gen-questions
kind: generated
title: Open questions
status: generated
---

# Open questions

Made by `build.py`. Do not edit by hand.

One-way doors first. A one-way door is hard to undo after people are affected.

| question | door | status | ask | if no answer | who | blocks | page |
|---|---|---|---|---|---|---|---|
| q.project-history-personal | one-way | open | The create log row keeps the owner's name, which is personal. Should it? | keep the name (today) | privacy owner | project.conflict.log-copies-owner, project.history.log | part-1-work/project/00-about.md |
| q.done-while-sending | two-way | open | If the reminder job is sending a task's reminder at the moment its person marks it done, may that one email still go? | yes, one email may still go | product owner | task.complete.k.same-time | part-1-work/task/complete.md |
| q.erase-law | two-way | open | Which law asks Taskboard to erase a person's email, so the book can link to its text? | the customer's own contract | product owner | duty.erase-on-request | part-0-front/goals-duties-cost.md |
| q.label-scope-archived | two-way | open | When a project is archived, what happens to the labels made from its filters? | they stay as they are | product owner | label.l.scope-project | part-2-labels/label/00-about.md |
| q.label-source | two-way | open | What record does the source id of a label made from a filter name? | nothing, it is a leftover | product owner | label.l.source | part-2-labels/label/00-about.md |
| q.project-restore | two-way | open | Should a member be able to bring an archived project back? | no, archive is final (today) | product owner | project.s.archived | part-1-work/project/00-about.md |
| q.remind-retry | two-way | open | When the email service refuses a reminder, should the job try again? | give up and mark the reminder failed | product owner | task.remind.r.mail-fails | part-1-work/task/remind.md |
| q.archive-while-sending | two-way | answered | If the reminder job is sending for a task at the moment its project is archived, may that one email still go? | yes, one email may still go (today, as far as the code shows) | product owner | project.archive.r.stop-reminders | part-1-work/project/archive.md |

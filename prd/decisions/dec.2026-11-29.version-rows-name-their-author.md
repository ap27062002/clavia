---
id: dec.2026-11-29.version-rows-name-their-author
kind: decision
title: Each row of the Versions list names who wrote the version, after the day and time
status: agreed
---

# Each row of the Versions list names who wrote the version, after the day and time

## 1. Question
The Versions list showed a version's number, its own title, and the day and time it was taken, or
Latest on the newest, and never named the person who wrote it, though
obj-lb-playbook-version.f.author says the list shows that person as the author (LB-1374, from the
automated QA case qa.access.playbooks-publish.admin-publish-stamps-admin-as-author-r). Where on a row
does the author's name sit, and what separates it from the day and time?

## 2. Choice

```decision
id: dec.2026-11-29.version-rows-name-their-author
question: Where on a Versions row does the author's name sit, and what separates it from the day and time?
options: [after the day and time, or after Latest on the newest, with a middle dot between; before the day and time, with a middle dot between]
chosen: after the day and time, or after Latest on the newest, with a middle dot between
reason: obj-lb-playbook-version.f.author already says the Versions list shows the version's author, and obj-lb-playbook-version.x.ana-publishes-v2 says the v2 row shows Ana. Engineering settled the one open detail, where the name sits, on 2026-11-29: after the day and time, the way the enterprise chat's version menu reads a row, so nothing already on the row moves. The name is the platform's own stamp of who ran the write (obj-lb-playbook-version.r.the-author-is-the-platform-stamp), already read off the row, so no stored field and no automation changes.
door: two-way
decided_by: Harshal Kotti (engineering)
date: 2026-11-29
answers: []
changes: [canvas.set-version.t.version-row]
may_change_if: the enterprise chat moves the author before the day and time, or the list gains a second line for facts about a version
```

## 3. Why
The row keeps the day and time, or Latest, where it was and adds ` • ` and the author's name after
them. A version this app cannot look its author up for reads the stored label, or "Unknown user",
which the book already says (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user). This is a
display change only: nothing stored changes, and nothing is sent or deleted.

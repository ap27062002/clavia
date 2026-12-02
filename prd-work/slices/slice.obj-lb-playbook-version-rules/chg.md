---
id: chg.2026-11-29.version-rows-name-their-author
kind: change
title: Each row of the Versions list names who wrote it, after the day and time
slice: slice.obj-lb-playbook-version-rules
status: open
---

# Each row of the Versions list names who wrote it, after the day and time

## 1. Why
LB-1374, from the automated QA case qa.access.playbooks-publish.admin-publish-stamps-admin-as-author-r:
the Versions list showed v2 as the latest but never said the Admin wrote it. The field row
obj-lb-playbook-version.f.author and its rule already say the list shows the version's author, so the
book's own behaviour is right and only the screen text row for the row was silent about it. Engineering
decided the wording on 2026-11-29 (dec.2026-11-29.version-rows-name-their-author): the author comes
after the day and time, or after Latest on the newest. The code already carries the name
(`fe:clavia/playbooks/playbookModel.ts "const by = person(row.ownerUserId, row.by_label)"`), so this is
a display change in the app and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.set-version.t.version-row | changed | part-1-chat/canvas/set-version.md | the row now reads v\<number\>, the version's own title, the day and time it was taken or Latest on the newest, and who wrote it; the code must follow it; why: d.01, dec.2026-11-29.version-rows-name-their-author, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.version-rows-name-their-author
why: the Versions row must name who wrote the version, as obj-lb-playbook-version.f.author already says
decisions: [dec.2026-11-29.version-rows-name-their-author]
added: []
changed: [canvas.set-version.t.version-row]
removed: []
```

### part-1-chat/canvas/set-version.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-version.t.version-row | screen.canvas.version-pick | v\<number\>, the version's own title, the day and time it was taken or Latest on the newest, and who wrote it | true. The list is newest first and the version on screen is marked. Nothing on an older version says it is read-only; the editor simply takes no typing | canvas.set-version.r.an-older-version-is-read-only | yes |
---
id: book.gen-screen-text
kind: generated
title: Where the screen and the system disagree
status: generated
---

# Where the screen and the system disagree

Made by `build.py`. Do not edit by hand.

| row | screen control | text shown | what really happens | rule |
|---|---|---|---|---|
| label.delete.t.no-warning | screen.label-admin.delete | Delete | the label also leaves every task, with no warning | label.delete.r.untag |
| project.archive.t.confirm | screen.project-list.archive | Archive this project? | waiting reminders are cancelled too, and the dialog does not say so | project.archive.r.stop-reminders |

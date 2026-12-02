---
slice: slice.legal-template-update-edge
kind: questions
made_by: make-decisions
date: 2026-11-30
---

# Questions for the person: slice.legal-template-update-edge

Not blocking: each is a choice the build made where the book says nothing (a `// PM:` note), for the PM to confirm or change.

| id | ask | the build's answer now | source |
|---|---|---|---|
| pmq.01 | Confirm: track changes is the person's own, for this page, off at first. | as asked | fe:clavia/templates/page/editor/editorUi.ts "PM: the book does not say whether Track changes stays on" |
| pmq.02 | For a Published template renamed in its draft, should the owner, Legal Admins and Editors see the new name in the list before the next Publish, or the published name as everyone else does? | they see the draft name | fe:clavia/templates/api/editor.ts "store().update(id, { name: next })" |

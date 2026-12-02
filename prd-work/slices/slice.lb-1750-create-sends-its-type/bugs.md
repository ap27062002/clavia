---
slice: slice.lb-1750-create-sends-its-type
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.create-sends-its-type | S1 | A Create pick from the chat input sent only the words, and the Create section still drew an App row, though Harshal Kotti decided on 2026-12-01 (Atlas LB-1750) that the kind goes as messageContext.create.type and the App row is hidden | fe:data/plusMenu.ts "{ label: App, mark: app }," | code | book is right: chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | n/a | n/a |

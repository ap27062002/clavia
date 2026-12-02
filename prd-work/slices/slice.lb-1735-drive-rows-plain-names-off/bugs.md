---
slice: slice.lb-1735-drive-rows-plain-names-off
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.drive-rows-are-choosable | S1 | The Add menu's four drive rows are choosable: each carries a › and opens a Recent/Browse submenu when the organization's connection is active, and reads Connect and the drive's name and opens Settings when it is not, though we do not support these connectors yet | fe:clavia/chat/CloudFilePicker.tsx "const disabled = !DRIVE_ROWS_ENABLED" | code | book is right: chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | n/a | n/a |

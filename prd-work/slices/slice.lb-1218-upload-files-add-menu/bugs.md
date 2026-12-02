---
id: bugs.lb-1218-upload-files-add-menu
slice: slice.lb-1218-upload-files-add-menu
---

# Bugs found during slice.lb-1218-upload-files-add-menu

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.add-menu-first-row-says-add-photos-and-files | S1 | the agent's Add menu draws its first row as "Add photos & files" where the PM's Add-menu list says "Upload files" | fe:clavia/chat/Composer.tsx "row('attach', 'Add photos & files', null" | code | book is right: screen.composer.upload-file | n/a | n/a |

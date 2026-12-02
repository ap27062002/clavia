---
finder: code
slice: slice.lb-1218-upload-files-add-menu
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The first row's words are drawn from one component mounted five times, in two different branches | the row's words change in the branch where an agent answers only, and the other branch keeps its own "Upload file" stub; a reader who changes one branch's words would leave the two boxes saying different things | fe:clavia/chat/Composer.tsx "row('upload', 'Upload file', null" · fe:clavia/projects/ProjectPage.tsx "ariaLabel=\"Ask about this project\"" | dropped (out of slice: the Projects ask box and its Add are q.chat-thread-attach-context-projects-box, and the ticket's own change is the word on the agent's first row) |

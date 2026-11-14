---
id: bugs.lb-621-commenter-chat
slice: slice.lb-621-commenter-chat
---

# Bugs found during slice.lb-621-commenter-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.commenter-gets-a-composer | S1 | A Commenter on a shared playbook chat gets the composer and the agent answers their prompts (QA, Atlas LB-621, Nishtha Sharma 13 Nov) | request | code | book is right: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers; missed by write-proofs: LB-637's proof rows checked a Commenter's playbook rights but none ran a Commenter in the chat itself, so the composer that follows the record's merged rights was never tried | none | todo.681708 |
| bug.commenter-cannot-comment-on-a-draft | S1 | The playbook's Comments panel says "The comments could not be loaded: Workflow execution failed" for a Commenter on its chat while the playbook is a draft (QA, Atlas LB-621) | request | code | book is right: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers; missed by write-proofs: no proof row ran a Commenter on the chat adding a comment, so the comments automation's gate (owner, or a live playbook) was never tried against the rule | none | todo.681708 |

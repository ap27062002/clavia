---
id: bugs.playbook-comments-pane-not-ok-answer
slice: slice.playbook-comments-pane-not-ok-answer
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.playbook-comments-pane-not-ok-answer

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-comments-pane-not-in-book | S1 | the comments panel keeps old threads with live buttons after a failed read, and takes an answer with no status as success; the book had no row for the panel, its controls or Legal Playbook \| Comments | fe:clavia/playbooks/PlaybookComments.tsx "available && !!error && total === 0" | book | write-prd Way 3 step 2: chg.2026-11-02.playbook-comments was moved to done with no rows because part 2 had no pages yet, and nothing re-opened it once part 2 was written, so a built feature reached the code with no book page | chg.2026-11-03.playbook-comments-say-a-read-failed | todo.49 |

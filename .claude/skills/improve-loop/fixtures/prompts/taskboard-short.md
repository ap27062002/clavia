---
name: taskboard-short
description: Every night, review one Taskboard feature
---

Run the Taskboard nightly review. No person is watching, so do not ask questions.

Make a fresh worktree from origin/main, and never change the person's own checkout. Then run, from inside it:

    /lead-loop --nightly

End with the PR link and one line on what failed.

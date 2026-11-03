---
name: taskboard-nightly
description: Every night, review one Taskboard feature against the book and open one PR
---

Run the Taskboard nightly review (lead-loop nightly mode) on the latest main. No person is watching. Do not ask questions.

## 1. Get a fresh copy of main

Never change the person's own checkout. Make a new worktree from origin/main and work inside it. If tonight's branch already exists, stop and report.

## 2. Pick tonight's feature

Pick one feature page from the book by date, so each feature comes round once in turn.

## 3. Run the review

Read lead-loop's SKILL.md and follow its "Nightly mode" section, steps N0 to N7, in order.

Change these steps so they work on the feature, not the whole part:
- **N0:** pass the feature's part every night, Sundays too.
- **N1:** keep only the gap rows whose book id is on one of the feature's pages.
- **N2:** start 5 finders, not 4. The fifth walks each step of the feature from the screen to the stored data and back.
- **N3:** the book reviewer reads the feature's pages only.

Every finding gets 3 more keys: its fix size, the files it touches, and what goes wrong for a person.

## 4. End

N7 opens one PR. Add the feature name to the title. Then remove the worktree.

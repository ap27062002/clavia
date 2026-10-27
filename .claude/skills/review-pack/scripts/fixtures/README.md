# Fixture for review-pack

A made-up projects-and-tasks app. A sample app for tests.

- `book/`: a tiny book. Only the ids review-pack looks up: 2 action pages with rule blocks, 2 decisions.
- `book/changes/done/`: the change note that fixed the book for the fixture's book bug.
- `book-work/notes/skills-todo.md`: the todo lines `bugs.md` and `went-wrong.md` point at.
- `book-work/slices/slice.project-archive-reminders/`: one slice folder with every file the line writes, `summary.md`, `evidence/`, `bugs.md` (1 code bug, 1 book bug), `similar/` (3 finders, a judged and closed list) and `went-wrong.md` (one row per skill S1 to S9).

`test_check.py` copies this folder to a temp folder, builds `review.md`, checks it is clean, then plants one fault per blocking check.

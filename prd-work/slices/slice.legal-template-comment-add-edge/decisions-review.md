---
slice: slice.legal-template-comment-add-edge
kind: decision-review
round: 1
reviewer: slice-writer (Opus 5.5 agent, after the build)
status: done
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Decision review: slice.legal-template-comment-add-edge

The choices the build made where the book is silent (each `// PM:` note in the slice's code). A one-way door is never decided here; it goes to questions.md.

| choice | what the build does | why | door |
|---|---|---|---|
| Look-again wait | 3 seconds, one look | the book says a few seconds; 3 is short enough to keep the person waiting little | two-way |
| Word comment line | a Word comment writes a commented line by its author | each-comment-action-writes-its-own-line names every new thread | two-way |

## Blind door tests
Each choice above: stored data no, people part way no, deletes data no, sends to real people no, money no, law or privacy no, permissions no.

Reviewed by slice-writer (Opus 5.5 agent, after the build): pass: each choice is a two-way door (words or a wait time), easy to change, and is also asked in questions.md.

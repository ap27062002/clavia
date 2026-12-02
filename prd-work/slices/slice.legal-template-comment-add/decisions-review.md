---
slice: slice.legal-template-comment-add
kind: decision-review
round: 1
reviewer: slice-writer (Opus 5.5 agent, after the build)
status: done
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Decision review: slice.legal-template-comment-add

The choices the build made where the book is silent (each `// PM:` note in the slice's code). A one-way door is never decided here; it goes to questions.md.

| choice | what the build does | why | door |
|---|---|---|---|
| Empty pane words for a reader | the same No comments yet heading is shown; the + Comment control is hidden when can('comment') is false | the book names the hint only for those who may comment; hiding the control is the smaller choice and easy to change | two-way |

## Blind door tests
Each choice above: stored data no, people part way no, deletes data no, sends to real people no, money no, law or privacy no, permissions no.

Reviewed by slice-writer (Opus 5.5 agent, after the build): pass: each choice is a two-way door (words or a wait time), easy to change, and is also asked in questions.md.

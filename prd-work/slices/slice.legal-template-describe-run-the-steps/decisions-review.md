---
slice: slice.legal-template-describe-run-the-steps
kind: decision-review
round: 1
reviewer: slice-writer-describe
judged: n/a: no choice outside the book
---

# Decision review, round 1: slice.legal-template-describe-run-the-steps

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## Two-way choices the build made
None: the code of this slice has no `// PM:` note; every choice it makes is a book rule.

## One-way doors
None decided here. The build makes no choice on stored data shape, messages to people, deletes, money, law,
privacy or permissions: who may is the starter's decided `who_may` (legal-template.start-describing.r.who-may),
and the file sources follow q.legal-template-which-file-sources-are-connected, answered by Hitansh Chandra on
2026-11-27.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.01 | t.03 | code differs from book | a fixed "Read 12 signed" step | no: canned stand-in, owed to the backend | open |
| f.02 | t.04 | code differs from book | a canned check that always passes | no: canned stand-in, owed to the backend | open |
| f.03 | t.06 | code differs from book | only the question set | no: canned stand-in, owed to the backend | open |
| f.04 | t.07 | code differs from book | not built | no: canned stand-in, owed to the backend | open |

Reviewed by slice-writer-describe: pass with findings: the two-way choices are screen words or a reading the book leaves open, easy to change; the code-vs-book findings are canned stand-ins the backend tasks owe.

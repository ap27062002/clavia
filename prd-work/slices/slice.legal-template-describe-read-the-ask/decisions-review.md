---
slice: slice.legal-template-describe-read-the-ask
kind: decision-review
round: 1
reviewer: slice-writer-describe
judged: the build's two-way choices where the book is silent
---

# Decision review, round 1: slice.legal-template-describe-read-the-ask

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## Two-way choices the build made
| id | where the book is silent | the build's choice | source | why it is a two-way door |
|---|---|---|---|---|
| dr.read-the-ask.files-words | The words shown for several files sent with no description | Draft a template from these N files. | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "// PM: the words for several files sent with no description" | screen words only; the book gives no words for this message; easy to change |

## One-way doors
None decided here. The build makes no choice on stored data shape, messages to people, deletes, money, law,
privacy or permissions: who may is the starter's decided `who_may` (legal-template.start-describing.r.who-may),
and the file sources follow q.legal-template-which-file-sources-are-connected, answered by Hitansh Chandra on
2026-11-27.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.01 | t.05 | code differs from book | a fixed regex list (canned stand-in for the agent) | no: canned stand-in, owed to the backend | open |
| f.02 | t.06 | code differs from book | a "Read the law of" step only; no comparison table, no law-based questions | no: canned stand-in, owed to the backend | open |
| f.03 | t.08 | code differs from book | Language is set, wording stays English | no: canned stand-in, owed to the backend | open |

Reviewed by slice-writer-describe: pass with findings: the two-way choices are screen words or a reading the book leaves open, easy to change; the code-vs-book findings are canned stand-ins the backend tasks owe.

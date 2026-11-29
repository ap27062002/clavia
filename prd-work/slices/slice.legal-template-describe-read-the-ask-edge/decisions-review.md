---
slice: slice.legal-template-describe-read-the-ask-edge
kind: decision-review
round: 1
reviewer: slice-writer-describe
judged: the build's two-way choices where the book is silent
---

# Decision review, round 1: slice.legal-template-describe-read-the-ask-edge

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## Two-way choices the build made
| id | where the book is silent | the build's choice | source | why it is a two-way door |
|---|---|---|---|---|
| dr.read-the-ask-edge.card-title | The words of case 16's Base it on question | Which of your <type> templates should I base the <country> one on? | fe:clavia/templates/api/chat.ts "templates should I base the ${j} one on?" | the book gives the options and the reason, not the question words; easy to change |

## One-way doors
None decided here. The build makes no choice on stored data shape, messages to people, deletes, money, law,
privacy or permissions: who may is the starter's decided `who_may` (legal-template.start-describing.r.who-may),
and the file sources follow q.legal-template-which-file-sources-are-connected, answered by Hitansh Chandra on
2026-11-27.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.01 | t.03 | code differs from book | the newest published one Recommended, with a fixed reason | no: canned stand-in, owed to the backend | open |
| f.02 | t.04 | code differs from book | a step name only (canned) | no: canned stand-in, owed to the backend | open |

Reviewed by slice-writer-describe: pass with findings: the two-way choices are screen words or a reading the book leaves open, easy to change; the code-vs-book findings are canned stand-ins the backend tasks owe.

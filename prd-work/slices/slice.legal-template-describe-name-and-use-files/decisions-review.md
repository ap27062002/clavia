---
slice: slice.legal-template-describe-name-and-use-files
kind: decision-review
round: 1
reviewer: slice-writer-describe
judged: the build's two-way choices where the book is silent
---

# Decision review, round 1: slice.legal-template-describe-name-and-use-files

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## Two-way choices the build made
| id | where the book is silent | the build's choice | source | why it is a two-way door |
|---|---|---|---|---|
| dr.name-and-use-files.differ | What "files of different kinds" means | a blank template beside a filled or signed contract, or two contract types; two blanks of one type are the same kind | fe:clavia/templates/api/chat.ts "// PM: "of different kinds" is read as a blank template beside a filled or signed contract, or two contract types; two blanks of one type are the same kind" | the book does not define it; changing it changes only when a card is asked |
| dr.name-and-use-files.which-words | The words before Which file to follow | "One question before I plan it.", as for Kind | fe:clavia/templates/api/chat.ts "// PM: the words before Which file to follow" | screen words only |
| dr.name-and-use-files.followed-words | The words that name the file followed | "I followed <file>." | fe:clavia/templates/api/chat.ts "// PM: the words that name the file followed" | screen words only |
| dr.name-and-use-files.sources | Which sources the + menu lists today | the Repository and SharePoint; the others wait for their connections | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "// PM: only the SharePoint connection is known to the app; OneDrive, Google Drive, iManage, Dropbox and Box wait for theirs" | follows the decided rule (only a connected source is offered); an engineering fact, not a new behaviour |

## One-way doors
None decided here. The build makes no choice on stored data shape, messages to people, deletes, money, law,
privacy or permissions: who may is the starter's decided `who_may` (legal-template.start-describing.r.who-may),
and the file sources follow q.legal-template-which-file-sources-are-connected, answered by Hitansh Chandra on
2026-11-27.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.01 | t.06 | code differs from book | the wording comes from the canned type library (no file is opened) | no: canned stand-in, owed to the backend | open |

Reviewed by slice-writer-describe: pass with findings: the two-way choices are screen words or a reading the book leaves open, easy to change; the code-vs-book findings are canned stand-ins the backend tasks owe.

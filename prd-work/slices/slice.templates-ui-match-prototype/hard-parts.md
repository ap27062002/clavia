---
id: hard-parts.slice.templates-ui-match-prototype
kind: hard-parts
slice: slice.templates-ui-match-prototype
change: chg.2026-12-01.templates-ui-match-prototype
status: draft
---

# Hard parts: slice.templates-ui-match-prototype

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `prd/part-3-templates/` screen rows | n/a: the book is right | 0 |
| code | app/src/clavia/templates/** | finders/code.md | 5 |
| reference | none: Legal Brain copies no product; the prototype is the screens source | n/a | 0 |
| findings | prd-work/findings | n/a | 0 |
| scale | none: no read or write changes | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.ewc-server-right | Edit with Chat had no server right | the button never showed on server templates; the book's who_may already names legal-admin, lawyer and requester | code.1 | fe:clavia/templates/page/pageRead.ts "case 'edit-with-chat'" | pageRead.test.ts cases for draft and archived | kept |
| hp.book-over-prototype | The book and the prototype disagree on some screens | the code must follow the book; each one is a PM question | code.4 | questions.md | questions.md q.1–q.6 | kept |
| hp.beside-header | Two headers beside the chat | the page header and the chat panel header both showed | code.5 | fe:clavia/templates/page/header/BesideActions.tsx | one header beside the chat | kept |

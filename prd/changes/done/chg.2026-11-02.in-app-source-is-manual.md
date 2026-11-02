---
id: chg.2026-11-02.in-app-source-is-manual
kind: change
title: A request made through the form or in a chat says Manual as its source
status: done
---

# A request made through the form or in a chat says Manual as its source

## 1. Why
Harshal Kotti asked on 2026-11-02 for a request created with the form, and one created in a chat, to show Manual as its source (`prd-work/pm/request-2026-11-02-in-app-source-is-manual.md`). The prototype names any ask with no outside channel Manual. The book had **missed** this: the kinds page gave `form` the label Form and `chat` the label Chat, quoting only the code. Only the label changes. The stored words stay `form` and `chat`, so no stored data changes shape.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| kind.legal-request-source.form | changed | part-4-requests/kinds-legal-request-source.md | label Manual, not Form |
| kind.legal-request-source.chat | changed | part-4-requests/kinds-legal-request-source.md | label Manual, not Chat |
| screen.intake-list.filter-source | changed | screens/part-4-requests.md | one Manual choice lists manual, form and chat |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.in-app-source-is-manual
why: the PM asked for form and chat requests to show Manual as their source; the labels quoted only the code
decisions: []
added: []
changed: [kind.legal-request-source.form, kind.legal-request-source.chat, screen.intake-list.filter-source]
removed: []
```

The rows are on their pages.

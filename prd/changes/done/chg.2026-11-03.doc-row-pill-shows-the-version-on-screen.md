---
id: chg.2026-11-03.doc-row-pill-shows-the-version-on-screen
kind: change
title: A document row's version pill says the version on screen, as the reference does
status: done
---

# A document row's version pill says the version on screen, as the reference does

## 1. Why
Vinay Khatri asked in chat on 2026-11-03, on PR #281 (LB-194): on the request page's Documents
list, the row of the open document showed its latest version number while an older version was on
screen. The reference prototype says the version on screen (`proto:src/modules-work.js` docRow,
`shown = on ? vi : d.versions.length - 1`). What a screen shows may follow the prototype; nothing
stored or sent changes, so this is a two-way door.

The same PR stopped the pill from switching the open document to its latest when pressed: it opens
that row's version list and changes nothing on screen until a version is picked, as the reference's
docRow does. That is screen behaviour already inside the version menu's rows and needs no new rule.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-request-page-loads-the-request-first | changed | part-4-requests/legal-request/00-about.md | the numbers on a document's row: the version on screen for the open document, the latest for any other; sources quote the new code and the prototype |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.doc-row-pill-shows-the-version-on-screen
why: a document row's pill said the latest version while an older one was on screen; the reference says the version on screen
decisions: []
added: []
changed: [legal-request.r.the-request-page-loads-the-request-first]
removed: []
```

The rows are on their pages.

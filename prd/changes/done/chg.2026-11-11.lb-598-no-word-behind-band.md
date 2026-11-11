---
id: chg.2026-11-11.lb-598-no-word-behind-band
kind: change
title: The page shows no "Changes made here reach Word after everyone closes it." band (LB-598)
status: done
---

# The page shows no "Changes made here reach Word after everyone closes it." band (LB-598)

## 1. Why
Apoorva Ankit asked on LB-598 to remove the band above the latest version that says "Changes made
here reach Word after everyone closes it.", added by LB-514. It shows at no time, to anyone. The
rebuild at the next open after everyone closes Word is unchanged. The book **found** this: the
band came from a PM answer, and the PM changed that answer.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | changed | part-4-requests/legal-document/open-in-editor.md | the rebuild stays; the page shows no note; why: request |
| legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it | changed | part-4-requests/legal-document/open-in-editor.md | the page shows no note; why: request |
| q.legal-document-word-behind-band-removed | added | part-4-requests/legal-document/open-in-editor.md | the PM's answered question; why: request |
| legal-document.open-in-editor.t.word-gets-it-later | removed | part-4-requests/legal-document/open-in-editor.md | the band's words are no longer on screen; why: request |
| q.legal-document-word-rebuild-error-shown | changed | part-4-requests/legal-document/open-in-editor.md | its options no longer lean on the removed band; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-598-no-word-behind-band
why: the PM removed the Word-is-behind band from the request page
decisions: []
added: [q.legal-document-word-behind-band-removed]
changed: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later, legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it, q.legal-document-word-rebuild-error-shown]
removed: [legal-document.open-in-editor.t.word-gets-it-later]
```

The rows are written in full on `part-4-requests/legal-document/open-in-editor.md`.

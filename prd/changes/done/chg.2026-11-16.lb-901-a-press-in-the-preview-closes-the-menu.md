---
id: chg.2026-11-16.lb-901-a-press-in-the-preview-closes-the-menu
kind: change
title: The document and version menus close on a press in the Word preview (LB-901)
status: done
---

# The document and version menus close on a press in the Word preview (LB-901)

## 1. Why
LB-901, from QA: on a request page, the document list menu above the preview stayed open on a
press inside the document's text, though a press anywhere else closed it. QA's expected result:
"The dropdown closes, same as clicking any other outside element." The two rows were silent on
how their menu closes. It is a two-way door: nothing is stored and nothing is sent. The build is
slice.lb-901-a-press-in-the-preview-closes-the-menu.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-switcher | changed | screens/part-4-requests.md | the document list menu closes on a pick, on Escape, or on a press anywhere outside it, a press inside the Word preview included; why: request |
| screen.request-page.version-switcher | changed | screens/part-4-requests.md | the version list menu closes the same way; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-901-a-press-in-the-preview-closes-the-menu
why: LB-901, the document and version menus close on a press anywhere outside them, the Word preview included
decisions: []
added: []
changed: [screen.request-page.doc-switcher, screen.request-page.version-switcher]
removed: []
```

The rows read as they are now written on their page, screens/part-4-requests.md, in the request
page's table.

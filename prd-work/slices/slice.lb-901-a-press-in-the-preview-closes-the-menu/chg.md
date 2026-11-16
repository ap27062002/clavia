---
id: chg.2026-11-16.lb-901-a-press-in-the-preview-closes-the-menu
kind: change
title: The document and version menus close on a press in the Word preview
slice: slice.lb-901-a-press-in-the-preview-closes-the-menu
status: open
---

# The document and version menus close on a press in the Word preview

## 1. Why
LB-901: a press inside the Word preview left the document list menu open, because the menus close
on a press the page hears and the preview is a sandboxed iframe (t.02). `fe:clavia/chat/menuOutside.ts`
`onPressInFrame` now reads the window losing focus to an iframe as a press outside; `usePopover` and
`PopMenu` use it. No automation change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-switcher | changed | screens/part-4-requests.md | the menu closes on a pick, Escape, or a press anywhere outside it, the Word preview included; why: sibling-differs:screen.request-page.doc-switcher.press-in-preview, t.02 |
| screen.request-page.version-switcher | changed | screens/part-4-requests.md | the same for the version list; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-901-a-press-in-the-preview-closes-the-menu
why: The document and version menus close on a press anywhere outside them, the Word preview included
decisions: []
added: []
changed: [screen.request-page.doc-switcher, screen.request-page.version-switcher]
removed: []
```

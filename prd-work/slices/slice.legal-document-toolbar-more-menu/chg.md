---
id: chg.2026-11-11.legal-document-toolbar-more-menu
kind: change
title: The live document's ⋯ menu is whole and readable
slice: slice.legal-document-toolbar-more-menu
status: open
skill_version: git:none files:e3b0c442
---

# The live document's ⋯ menu is whole and readable

## 1. Why
LB-583: the live document toolbar's ⋯ menu could draw with no background over the page, be clipped by a
pane, or run past the window. The book row is right and keeps its text; the code must draw the menu whole.
The fix touches app/src only: `fe:clavia/intake/LiveDocEditor.tsx` (`moreMenuBox`) and `fe:clavia/clavia.css`.
No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.live-doc-more | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: rule-differs:screen.request-page.live-doc-more.own-surface, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-toolbar-more-menu
why: the live document's ⋯ menu drew see-through and could be cut off
decisions: []
added: []
changed: [screen.request-page.live-doc-more]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.live-doc-more | ⋯: Accept all Clavia changes, Reject all Clavia changes, Accept all tracked edits, Reject all tracked edits, Show clean copy (Show all markup once on) | target, no code yet: the end of the live doc's toolbar; the four Accept and Reject items for the legal side only | legal-document.accept-reject-change | actor.lawyer, actor.legal-admin, actor.requester, actor.stakeholder | pm:answers.md "the More menu has Accept all, Reject all and Show clean copy" |

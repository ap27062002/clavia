---
slice: slice.legal-document-toolbar-more-menu
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.live-doc-more-menu-see-through | S1 | the live document toolbar's ⋯ menu drew with no background over the page, could be clipped by a pane and ran past the window's edge (LB-583) | fe:clavia/intake/LiveDocEditor.tsx "export function moreMenuBox(" | code | book is right: screen.request-page.live-doc-more | n/a | n/a |

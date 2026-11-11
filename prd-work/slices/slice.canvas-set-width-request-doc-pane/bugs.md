---
slice: slice.canvas-set-width-request-doc-pane
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.request-page-doc-line-does-not-drag | S1 | the line between a request and its open document could not be dragged; the sheet styled it but the page never drew it (LB-584) | fe:clavia/intake/RequestPage.tsx "onPointerDown={dragDoc}" | book | write-prd front-pages-writer: the prototype's request page draws a Resize the panes separator (proto:src/modules-work.js), and no screens row or rule was written for it, so nothing in the book says how it drags or that it must exist | n/a | n/a |

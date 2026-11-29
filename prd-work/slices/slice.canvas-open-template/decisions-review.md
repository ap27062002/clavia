---
slice: slice.canvas-open-template
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.canvas-open-template

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| The frame's title reads "Template" when the template is gone or hidden | fe:clavia/templates/chat/EditWithChatPanel.tsx "<span className=\"deck-title-name\">" | two-way | the book says nothing of it may show, the name included | low |

## Findings
- t.05 / d.01: code error. The frame (and the template page) shows the draft to a person who may see only the published version. Fix in PageShell / area F, not here.
- No unit test covers this slice.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): fail on t.05 (code error); the rest pass

---
id: chg.2026-11-13.lb-627-playbook-mark-in-canvas
kind: change
title: A playbook in the copilot's own canvas wears the ruled-sheet mark
slice: slice.lb-627-playbook-mark-in-canvas
status: open
skill_version: git:24bf3033 files:c680f140
---

# A playbook in the copilot's own canvas wears the ruled-sheet mark

## 1. Why
LB-627. The rule is in the book (chg.2026-11-13.copilot-canvas-ruled-sheet); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | changed | part-1-chat/canvas/open-playbook.md | target text kept; the code must follow it; why: rule-differs:canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet.blue-playbook-image, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-627-playbook-mark-in-canvas
why: the copilot's canvas follows canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet
decisions: []
added: []
changed: [canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet]
removed: []
```

### part-1-chat/canvas/open-playbook.md, 2. Rules

#### canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet · A playbook in the copilot's own canvas wears the ruled-sheet mark
**When** the agent opens a playbook in the copilot's own canvas from a chat, **the system shall** head that canvas with the Playbooks list's ruled-sheet mark beside the playbook's name, not the platform's blue playbook image; **where** the copilot shows a playbook's image anywhere else, it **shall** wear the same ruled-sheet mark.

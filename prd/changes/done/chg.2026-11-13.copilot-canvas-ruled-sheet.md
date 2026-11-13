---
id: chg.2026-11-13.copilot-canvas-ruled-sheet
kind: change
title: A playbook in the copilot's own canvas wears the ruled-sheet mark (LB-627)
status: done
---

# A playbook in the copilot's own canvas wears the ruled-sheet mark (LB-627)

## 1. Why
LB-627 "Icon for playbook wrong", filed by Nishtha Sharma: when the agent opened a playbook in the copilot's own canvas, the canvas header showed the platform's blue file icon; the ticket expects the plain ruled sheet the Playbooks list wears. LB-233 already gave the playbook cards in a reply that mark, but the book had no rule for the copilot's canvas, so it is added, with an example. Sujal Aggarwal took the ticket on 2026-11-13. The build is slice.lb-627-playbook-mark-in-canvas. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | added | part-1-chat/canvas/open-playbook.md | the copilot's canvas, and anywhere the copilot shows a playbook's image, wears the ruled-sheet mark; why: request |
| canvas.open-playbook.x.the-copilot-canvas-wears-the-ruled-sheet | added | part-1-chat/canvas/open-playbook.md | the rule's example; why: request |
| q.canvas-open-playbook-copilot-canvas-mark | added | part-1-chat/canvas/open-playbook.md | the question, answered from the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.copilot-canvas-ruled-sheet
why: LB-627, a playbook in the copilot's own canvas wears the ruled-sheet mark
decisions: []
added: [canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet, canvas.open-playbook.x.the-copilot-canvas-wears-the-ruled-sheet, q.canvas-open-playbook-copilot-canvas-mark]
changed: []
removed: []
```

### part-1-chat/canvas/open-playbook.md, 2. Rules

#### canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet · A playbook in the copilot's own canvas wears the ruled-sheet mark
**When** the agent opens a playbook in the copilot's own canvas from a chat, **the system shall** head that canvas with the Playbooks list's ruled-sheet mark beside the playbook's name, not the platform's blue playbook image; **where** the copilot shows a playbook's image anywhere else, it **shall** wear the same ruled-sheet mark.

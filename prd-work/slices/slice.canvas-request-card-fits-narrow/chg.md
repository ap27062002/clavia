---
id: chg.2026-11-11.canvas-request-card-fits-narrow
kind: change
title: The request card's values fit a narrow canvas
slice: slice.canvas-request-card-fits-narrow
status: open
skill_version: git:none files:e3b0c442
---

# The request card's values fit a narrow canvas

## 1. Why
LB-588: a long text value on the request card beside a Submit with AI chat ran past the card's edge on a
narrow canvas, and beside the chat's Comments the canvas went under its 380 pixel floor. Both book rows
are right and keep their text; the code follows them. The fix touches app/src only:
`fe:clavia/intake/common.tsx` and `fe:clavia/clavia.css`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-artifact.edit-row | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: rule-differs:screen.request-artifact.edit-row.value-wraps, d.01 |
| canvas.set-width.r.neither-side-may-be-squeezed-away | changed | part-1-chat/canvas/set-width.md | target text kept; the code must follow it; why: rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.beside-chat-comments, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.canvas-request-card-fits-narrow
why: the request card's values ran past it on a narrow canvas, and the canvas went under 380 pixels beside the chat's Comments
decisions: []
added: []
changed: [screen.request-artifact.edit-row, canvas.set-width.r.neither-side-may-be-squeezed-away]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-artifact.edit-row | the row's own value, opening a choice list, our calendar or a text box | every row of the card beside a Submit with AI chat but its files rows (Documents, Received, not added yet), only while the request is a draft and only for the person who started it. The rows `Legal Intake \| Show Request` marks `edit` (Type, Needed by, Priority, Kind, Purpose, Starts from, the Counterparty's Name) are drawn as it marks them; every other row from the app's own map of its key (Company type, Company no., Registered office, Contact, the Deal rows, each Document blank): a date as our calendar (Expected close, a Document blank whose name says date), the deal's Value as a number, the rest as a text box. A submitted request, anybody else and the files rows see the value as text. While a change saves every input waits and its row fades; a refusal is said in a toast in the automation's own words (LB-425) | legal-request.legal-intake-update-draft | actor.requester | fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "<EditValue row={row} edit={edit} busy={busy}" · fe:data/draftCardEdit.ts "case 'dealValue': {" |

### part-1-chat/canvas/set-width.md, 2. Rules

#### canvas.set-width.r.neither-side-may-be-squeezed-away · Neither side can be dragged away: 380 pixels for the canvas, 360 for the conversation
**When** the line is dragged past either limit, **the system shall** hold it at the limit rather than following the pointer, keeping the canvas at least 380 pixels wide and leaving the conversation at least 360 pixels, so a drag cannot hide either side.

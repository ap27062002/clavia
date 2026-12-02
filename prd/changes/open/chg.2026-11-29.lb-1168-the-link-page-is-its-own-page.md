---
id: chg.2026-11-29.lb-1168-the-link-page-is-its-own-page
kind: change
title: The Playbook link page is a page of its own with Home, not a canvas closed back to the list (LB-1168)
slice: slice.lb-1168-link-page-is-its-own-page
status: open
---

# The Playbook link page is a page of its own with Home, not a canvas closed back to the list (LB-1168)

## 1. Why
Atlas LB-1168 ("Ask PM: should a Playbook's link page have Close back to the list") was filed from the
canvas rules. The code has always drawn `/playbooks/<name>/details` as a page of its own — Home in the
header, no Close, no Full screen (`fe:clavia/artifact/viewers/leadButton.ts` and
`fe:clavia/playbooks/PlaybookDetailsPage.tsx`) — while three canvas rules named the link page among the
playbooks "opened full screen from a list or from its link", so the book read it as a canvas the list
opened. Engineering decided it on 2026-11-29 (Harshal Kotti; a standard-UI point, two-way, so no person
on the PM team needs to answer it): the link page is a page of its own with Home, carried by
dec.2026-11-29.b-the-playbook-link-page-is-its-own-page. The words that named the link page are removed
from three rules and one screen-text row; the code already does what the rules then say, so this holds
the book fix alone — no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | changed | part-1-chat/canvas/close.md | drops the words "or from its link", so the rule closes a playbook opened from a list back to the Playbooks list and no longer names the link page; it names dec.2026-11-29.b-the-playbook-link-page-is-its-own-page; why: rule-differs:canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list.lb-1168, t.01, t.05 |
| canvas.close.t.close | changed | part-1-chat/canvas/close.md | the Close row now reads "on a playbook opened from a list", and never the link page, where no Close is drawn; why: rule-differs:canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list.lb-1168, t.02 |
| canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen | changed | part-1-chat/canvas/set-expanded.md | drops "or from its link" from the rule's sentence and names dec.2026-11-29.b-the-playbook-link-page-is-its-own-page; why: rule-differs:canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen.lb-1168, t.03 |
| canvas.set-expanded.t.missing-on-a-list-canvas | changed | part-1-chat/canvas/set-expanded.md | named by a rule this decision changes, so it names the decision too; the row's own words about a canvas opened from a list are unchanged; why: rule-differs:canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen.lb-1168, t.03 |
| canvas.open-playbook.r.a-list-opens-it-full-screen | changed | part-1-chat/canvas/open-playbook.md | drops the link page from the ways in that open full screen over the list, and says in one line that the link page is a page of its own with Home; why: rule-differs:canvas.open-playbook.r.a-list-opens-it-full-screen.lb-1168, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1168-the-link-page-is-its-own-page
why: three canvas rules and one screen-text row named a playbook's link page among the playbooks opened full screen from a list, while the code draws that page as a page of its own with Home; engineering settled it on LB-1168 (Harshal Kotti) that the link page is its own page, so the words go and the code is already right
bug: bug.the-link-page-was-called-a-canvas-a-list-opened
decisions: [dec.2026-11-29.b-the-playbook-link-page-is-its-own-page]
added: []
changed: [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, canvas.close.t.close, canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas, canvas.open-playbook.r.a-list-opens-it-full-screen]
removed: []
```

### part-1-chat/canvas/close.md, 2. Rules

#### canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list · Closing a playbook opened from a list goes back to the Playbooks list
**When** a playbook that was opened full screen from a list is closed, by the Close control or by the back arrow, **the system shall** close the canvas and then navigate to the Playbooks list, so the way out of a canvas that took the window over is back to where it was opened from rather than to whatever is behind it. A playbook's link page is not such a canvas: it is a page of its own with Home (dec.2026-11-29.b-the-playbook-link-page-is-its-own-page).

### part-1-chat/canvas/close.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.close.t.close | screen.canvas.close | Close | on a playbook opened from a list it closes the canvas **and** goes to the Playbooks list, which the label does not say; on every other canvas it closes and goes nowhere. One label, two outcomes | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | no |

### part-1-chat/canvas/set-expanded.md, 2. Rules

#### canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen · A playbook opened from a list has no way back to sitting beside anything
**While** a playbook was opened full screen from a list, **the system shall** show no full-screen control on it at all, offering Edit with Chat instead to its owner, so such a canvas can never be put beside the conversation; and the branch of the playbook's own toggle that would take Edit with Chat from the full-screen control cannot be reached, because nothing anywhere puts a canvas opened from a list out of full screen.

### part-1-chat/canvas/set-expanded.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-expanded.t.missing-on-a-list-canvas | screen.canvas.full-screen | nothing: the control is not drawn on a playbook opened from a list | true, and it is the only sign that such a canvas cannot be put beside anything. Edit with Chat is offered in its place, and that opens a different page rather than changing the layout | canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen | no |

### part-1-chat/canvas/open-playbook.md, 2. Rules

#### canvas.open-playbook.r.a-list-opens-it-full-screen · Opened from a list, a playbook takes the whole view and remembers the list
**When** a playbook is opened from the Playbooks address or from a project page's own item, **the system shall** open it full screen over the list and mark it as having come from a list, so the header shows a way back instead of the kind mark, closing it returns to the Playbooks list, and the full-screen control is not drawn at all — for the owner, Edit with Chat is drawn in its place, as a separate control of its own. **If** the playbook was just deleted from this list, and the list still hides it, **then the system shall** not open it and shall go to the Playbooks list instead. A delete has had no Undo since 2026-11-14 (feat.playbooks-archive-and-delete.scope.undo). A playbook's link page is not one of these: it is a page of its own with Home (dec.2026-11-29.b-the-playbook-link-page-is-its-own-page).

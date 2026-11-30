---
id: chg.2026-11-28.lb-1151-a-gone-playbook-keeps-its-way-back
kind: change
title: A playbook that is gone keeps Back to Playbooks and Close
slice: slice.lb-1151-a-gone-playbook-keeps-its-way-back
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A playbook that is gone keeps Back to Playbooks and Close

## 1. Why
LB-1151 (automated QA run, 2026-11-28): a playbook that is not there, opened full screen at its
address, shows only "This playbook no longer exists." with no Back to Playbooks and no Close, so the
page is a dead end. The book is right (canvas.close.t.back: Back to Playbooks does what Close does;
canvas.r.the-frame-never-checks-what-it-points-at: the canvas stays open and says on screen the
record is not there). The code drew the words with no header (t.02, t.03, d.01, d.02). This is a code
error: the book text is kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | changed | part-1-chat/canvas/close.md | the book text is kept; the code follows it on the gone and failed-read pages too, through one shared close; its source line moves from the header's own close to the shared one; why: t.04, d.01, o.01 |
| canvas.close.t.back | changed | part-1-chat/canvas/close.md | the book text is kept; Back to Playbooks (Back or Home on the link page) is drawn on the gone page too; why: t.02, t.06, d.01 |
| canvas.open-playbook.t.gone | changed | part-1-chat/canvas/open-playbook.md | the book text is kept; the words are drawn inside the canvas's own header, so the canvas that stays open can be left; why: t.01, t.02, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1151-a-gone-playbook-keeps-its-way-back
why: a playbook that is gone drew its words with no canvas header, so the full-screen page had no Back to Playbooks and no Close; the book text is kept, and the code draws the header around the words; the shared close also follows the decided rule on where a link page's Home goes (dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list, LB-1335)
decisions: [dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list]
added: []
changed: [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, canvas.close.t.back, canvas.open-playbook.t.gone]
removed: []
```

### part-1-chat/canvas/close.md, 2. Rules

#### canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list · Closing a playbook opened from a list goes back to the Playbooks list
**When** a playbook that was opened full screen from a list or from its link is closed, by the Close control or by the back arrow, **the system shall** close the canvas and then navigate to the Playbooks list, so the way out of a canvas that took the window over is back to where it was opened from rather than to whatever is behind it.

### part-1-chat/canvas/close.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.close.t.back | screen.canvas.back | Back to Playbooks | true, and it does exactly what the Close control beside it does on the same canvas | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | yes |

### part-1-chat/canvas/open-playbook.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-playbook.t.gone | screen.playbooks-list-screen.open-playbook | This playbook no longer exists. | true, and it is the only thing the person is told: the canvas stays open with the handle in it, and nothing closes it. This phase a person meets it through the address /playbooks/<key> of a playbook that is gone; the reply-card way in comes only from chat-store conversations no screen reaches | canvas.r.the-frame-never-checks-what-it-points-at | yes |

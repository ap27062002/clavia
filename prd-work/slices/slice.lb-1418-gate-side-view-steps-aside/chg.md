---
id: chg.2026-11-30.lb-1418-narrow-gate-keeps-the-main-area
kind: change
title: Below 1000 px a page in the conversation's place keeps the main area, and the chat gate can close the side view (LB-1418)
slice: slice.lb-1418-gate-side-view-steps-aside
status: open
---

# Below 1000 px a page in the conversation's place keeps the main area, and the chat gate can close the side view (LB-1418)

## 1. Why
At 768 and 1024 px, with a playbook docked beside its chat, the playbook chat gate said "This chat is
the owner's" in a column 0 pixels wide and its Clone button sat under the side view, so the one control
the page offers could not be pressed (Atlas LB-1418, QA run 2026-11-28, case
qa.ui.playbooks-archive-and-delete.gate-narrow). Engineering decided it on 2026-11-30 (Harshal Kotti):
below 1000 px, while the chat shows the gate, the conversation takes the whole main area and the side
view steps aside, and the gate carries a control that closes the side view. The same case holds for
every other page drawn in the conversation's place — the no-access page, the loader and the page that
says the chat could not be checked. The rule
canvas.r.on-a-narrow-window-it-covers-the-conversation said only what the canvas does below 1000 px, so
the book was silent on those pages and the code drew them at no width. Nothing is written anywhere,
nothing is sent to anybody, and the canvas itself is untouched: one grid column on a narrow window, and
one control that closes a panel already open.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.r.on-a-narrow-window-it-covers-the-conversation | changed | part-1-chat/canvas/00-about.md | the sentence now says what happens to the conversation's column while a page of the chat is drawn in it, and the rule is decided by dec.2026-11-30.the-narrow-gate-keeps-the-main-area; it names the new example and the new proof row; why: rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.lb-1418, t.01, t.03, d.01 |
| canvas.x.the-narrow-gate-keeps-the-main-area | changed | part-1-chat/canvas/00-about.md | the gate's own case on a narrow window: the page keeps the main area, the side view steps aside, and the gate's Close brings the conversation back; why: t.03, o.01 |
| screen.playbook-chat-gate.close-canvas | changed | screens/part-2-playbooks.md | the gate's own control for the docked side view, drawn beside Clone while a playbook is docked beside the chat, starting canvas.close; why: t.02, o.01 |
| canvas.close | changed | part-1-chat/canvas/close.md | its started_from gains the gate's new control, which closes the docked side view the same way; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1418-narrow-gate-keeps-the-main-area
why: the canvas rule said only what the canvas does below 1000 px, so a page drawn in the conversation's place was left at no width and the gate's Clone sat under the side view; engineering decided on LB-1418 that the conversation keeps the main area and the side view steps aside, with a control on the gate to close it
decisions: [dec.2026-11-30.the-narrow-gate-keeps-the-main-area]
added: []
changed: [canvas.r.on-a-narrow-window-it-covers-the-conversation, canvas.x.the-narrow-gate-keeps-the-main-area, screen.playbook-chat-gate.close-canvas, canvas.close]
removed: []
```

### part-1-chat/canvas/00-about.md, 9. Always-true rules

#### canvas.r.on-a-narrow-window-it-covers-the-conversation · Below 1000 pixels the canvas takes the whole view, and a page drawn in the conversation's place keeps it
**While** the window is 1000 pixels wide or less, **the system shall** give the canvas the whole main area and the conversation no width at all, whether or not anybody asked for full screen, so on a narrow window opening a canvas hides the conversation that is driving it; **and while** the window is that wide and the conversation's own column holds a page of the chat instead of the chat — the playbook chat gate, the no-access page, the loader that says it is opening the chat, or the page that says the chat could not be checked — **the system shall** give that page the whole main area and the docked side view no width at all, so the page a person is reading is never the thing pushed off screen, and the gate **shall** carry its own control that closes the docked side view, so the conversation can have the main area back without widening the window (dec.2026-11-30.the-narrow-gate-keeps-the-main-area).

```example
id: canvas.x.the-narrow-gate-keeps-the-main-area
rules: [canvas.r.on-a-narrow-window-it-covers-the-conversation]
case: n/a: an always-true rule, not a case
states: [canvas.s.beside]
given:
  - the window is 768 pixels wide
  - Ana may see playbook PB-1 but may not edit it, so its chat address shows her the page that says This chat is the owner's
  - the playbook is docked beside that chat, as opening the chat docks it
when: Ana opens /chat/pb-ses-<PB-1's key>
then:
  - the gate takes the whole main area, with its heading, its sentence and Clone on screen, and Clone can be pressed
  - the side view is given no width at all, so the gate is not the thing pushed off screen
  - the gate draws Close, and pressing it docks nothing beside the chat: the conversation has the whole main area
  - the address does not change and nothing is written anywhere
proof: none
```

### screens/part-2-playbooks.md, Controls

Under `### Playbook chat`, one more row than the table has today, after `screen.playbook-chat-gate.clone`:

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-chat-gate.close-canvas | Close (the aria-label and the title) | beside Clone on the page that says This chat is the owner's, drawn only while a playbook is docked beside this chat | canvas.close | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookChatGate.tsx "onClick={closeDock}" |

### part-1-chat/canvas/close.md, 1. What it does

`started_from` in its front matter gains `screen.playbook-chat-gate.close-canvas`, beside
`screen.canvas.close`, and the opening paragraph of section 1 gains the same control in its list of the
ways the canvas closes.

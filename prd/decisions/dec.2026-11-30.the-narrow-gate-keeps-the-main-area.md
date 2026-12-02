---
id: dec.2026-11-30.the-narrow-gate-keeps-the-main-area
kind: decision
title: Below 1000 px a page drawn in the conversation's place keeps the main area, and the chat gate can close the docked side view
status: agreed
---

# Below 1000 px a page drawn in the conversation's place keeps the main area, and the chat gate can close the docked side view

## 1. Question
At 768 and 1024 pixels wide, with a playbook docked beside its chat, the playbook chat gate — the page
that says "This chat is the owner's" — was drawn in the conversation's column, which the max-width
1000px rule sets to no width, so the gate's heading, its sentence and Clone were off screen and Clone
could not be pressed (Atlas LB-1418, QA run 2026-11-28, case
qa.ui.playbooks-archive-and-delete.gate-narrow). The book's rule
`canvas.r.on-a-narrow-window-it-covers-the-conversation` said only what the canvas does below 1000 px
— the canvas takes the whole main area and the conversation is given no width — and never said what
happens to a page drawn in the conversation's place, or how a person gets back to the conversation
without widening the window. Both readings stood, and the QA case was the only statement of the case.

## 2. Choice

```decision
id: dec.2026-11-30.the-narrow-gate-keeps-the-main-area
question: On a window 1000 pixels wide or less, with a playbook docked beside its chat, what happens to a page drawn in the conversation's place — the chat gate, the no-access page, the loader, the page that says the chat could not be checked — and how does a person get the conversation back?
options: [the page keeps the whole main area and the docked side view steps aside, and the gate carries a control that closes the side view, so the conversation comes back on the same narrow window (recommended); every page drawn in the conversation's place becomes the thing pushed off screen, as today, and widening the window is the way back]
chosen: the page keeps the whole main area and the docked side view steps aside, and the gate carries a control that closes the side view, so the conversation comes back on the same narrow window
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1418: "Below 1000 px, while the chat shows the gate, the conversation takes the whole main area and the side view steps aside. Then the heading, the sentence and Clone are on screen, and Clone can be pressed" — the change being app/src/clavia/clavia.css, the max-width 1000px rule, plus a flag on .main when the gate shows. The client asked for the same arrangement from the other end: "a fix in app/: at 768 the chat column must not get so narrow that the side view covers it. It can keep a smallest size, or the side view can give way", with Clone "on screen and work[ing] at every size the app supports". The side view giving way is the pick, because the page the person is reading keeps its words and its one control, and a page of the chat is never something to look at through a sliver
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-30
date: 2026-11-30
answers: []
changes: [canvas.r.on-a-narrow-window-it-covers-the-conversation, canvas.x.the-narrow-gate-keeps-the-main-area, screen.playbook-chat-gate.close-canvas, canvas.close]
may_change_if: the PM wants those pages to give way to a docked side view below 1000 px, or wants the way back to the conversation to be something other than a control on the page itself
```

## 3. Why
Below 1000 pixels the chat gate, the no-access page, the loader that says it is opening the chat and the
page that says the chat could not be checked are all drawn in the conversation's own column, because
nothing else on the page has room for them. The canvas rule gives that column no width at all at this
width, so each of those pages was invisible while the side view held the main area — the one page a
person could actually read, and the gate's only control, were behind it. Engineering's answer is that
the page keeps the main area and the docked side view steps aside, and that the gate carries its own way
to close the side view, so nothing has to be resized to get the conversation back. The ordinary
conversation is untouched: with the chat itself on screen, the canvas still covers it below 1000 px,
which is what `canvas.r.on-a-narrow-window-it-covers-the-conversation` says and what the drag rules
beside it assume.

Nothing is stored differently, nothing is deleted, nothing is sent to anybody and no permission changes:
what gives way is a column of a grid on a narrow window. Nor does it decide anything about the docked
side view itself — it stays docked, at its width, and only steps out of the way of a page drawn in the
conversation's place. So it is two-way: swapping the two arrangements is a stylesheet change with no
loss.

The change is in `app/src/clavia/clavia.css` (the `@media (max-width: 1000px)` rule, one more selector
for `.main[data-artifact="open"][data-gate="on"]`), with each page marking `.main` while it shows
(`fe:clavia/playbooks/gateMainArea.ts "main.dataset.gate = 'on'"`), and one control on the gate
(`fe:clavia/playbooks/PlaybookChatGate.tsx "onClick={closeDock}"`, whose words are Close) that closes
the docked side view, which is `canvas.close`. No backend, no automation and no stored field is
touched.

Atlas LB-1418, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.

---
id: canvas.set-expanded
kind: action
thing: canvas
verb: domain
title: Put the canvas full screen, or beside the conversation again
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.canvas.full-screen, screen.canvas.escape]
started_by: []
touches: []
writes_fields: [canvas.f.expanded]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Put the canvas full screen, or beside the conversation again

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-set-expanded.md](../../answers/canvas-set-expanded.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Switches the canvas between sitting beside the conversation and covering it. One control does both,
on either kind of canvas, and its label and tooltip change with what it will do next. Escape does
the same one way only, and only on a playbook.

## 2. Rules

#### canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen · Full screen gives the canvas the whole view and the conversation none of it
**When** somebody asks for full screen, **the system shall** give the canvas the whole of the main area and the conversation no width at all, so the conversation is not on the screen while the canvas is full screen, and the resize separator between them takes no pointer.

```rule
id: canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen
ears: event
uses: [canvas.f.expanded]
cases: []
states: [canvas.s.full-screen, canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.set-expanded.x.full-screen-takes-the-conversation-off-the-screen]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts:49 "setExpanded: (on) => set({ expanded: on })"
  - fe:clavia/clavia.css:1442 "grid-template-columns: 0 0 minmax(0, 1fr)"
  - fe:clavia/clavia.css:1445 ".split { pointer-events: none; }"
```

This is a layout that hides the conversation rather than one that scrolls it away: the column is
given a width of zero, so there is nothing to scroll back to and nothing of the conversation is
readable while the canvas is full screen. The third source is a substring of a two-selector rule and
is not a universal one: the pointer comes off the separator in exactly two states, the full-screen
one named here and the closed one named in
canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen. With the canvas
merely open it keeps the pointer, which is what makes
canvas.r.on-a-narrow-window-it-covers-the-conversation a layout rule and not a pointer one. On a window of 1000 pixels or less the canvas is in this
layout whatever this field says, which is canvas.r.on-a-narrow-window-it-covers-the-conversation.

#### canvas.set-expanded.r.the-same-control-puts-it-back · The same control puts the canvas back beside the conversation
**When** somebody asks for full screen on a canvas that is already full screen, **the system shall** put it back beside the conversation, so one control is the whole of the switch and its label and tooltip say which of the two it will do next.

```rule
id: canvas.set-expanded.r.the-same-control-puts-it-back
ears: event
uses: [canvas.f.expanded]
cases: []
states: [canvas.s.beside, canvas.s.full-screen]
status: today
decision: none
questions: []
examples: [canvas.set-expanded.x.the-same-control-puts-it-back]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx:755 "onClick={() => setExpanded(!expanded)}"
  - fe:clavia/artifact/ArtifactPanel.tsx:402 "if (!expanded) return setExpanded(true)"
  - fe:clavia/artifact/ArtifactPanel.tsx:404 "setExpanded(false)"
```

**The request canvas and the playbook canvas reach the same place by two different routes.** On a
request the control flips the value directly. On a playbook it goes through a toggle of three
branches, and only the first and the last of those are this action; the middle one belongs to the
next rule.

#### canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen · A playbook opened from a list has no way back to sitting beside anything
**While** a playbook was opened full screen from a list, **the system shall** show no full-screen control on it at all, offering Edit with Chat instead, so such a canvas can never be put beside the conversation; and the branch of the playbook's own toggle that would take Edit with Chat from the full-screen control cannot be reached, because nothing anywhere puts a canvas opened from a list out of full screen.

```rule
id: canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen
ears: state
uses: [canvas.f.expanded, canvas.f.from-list]
cases: []
states: [canvas.s.full-screen]
status: today
decision: none
questions: [q.canvas-a-list-canvas-can-never-leave-full-screen]
examples: [canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx:374 "const full = open.fromList && expanded"
  - fe:clavia/artifact/ArtifactPanel.tsx:582 "{!full && ("
  - fe:clavia/artifact/ArtifactPanel.tsx:403 "if (open.fromList) return editWithChat()"
  - fe:clavia/screens/PlaybooksScreen.tsx:13 "openPlaybook(playbookId, { route: pathname, full: true, fromList: true })"
```

**Why the branch cannot be reached, traced rather than asserted.** Both ways of opening from a list
set full screen on at the same moment as they set the from-a-list mark, so such a canvas starts full
screen. Three calls in the app can put full screen off: the playbook toggle's last branch, which is
reached only when the canvas is **not** from a list; the Escape handler, which leaves full screen
only when the canvas is **not** from a list and otherwise closes it; and opening a request, which
changes which kind is open. So nothing leaves a canvas both from a list and not full screen, the
full-screen control is never drawn on it, and the branch that reads the mark inside the toggle can
never run. It is dead code behind a control the person never sees, and Edit with Chat is on the
header already as a control of its own
(`fe:clavia/artifact/ArtifactPanel.tsx:565 "onClick={editWithChat}>"`).

What is a product question rather than a code one is the behaviour the dead branch was written for:
whether a playbook taking the whole window should be able to be put beside its conversation at all.
q.canvas-a-list-canvas-can-never-leave-full-screen asks it.

#### canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook · Escape is the one other way out of full screen, and only on a playbook
**While** a playbook is in the canvas, full screen and not opened from a list, **when** Escape is pressed outside a text box and with no menu open, **the system shall** put the canvas back beside the conversation rather than closing it, so the first Escape gives the conversation back and only a second one closes the canvas.

```rule
id: canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook
ears: complex
uses: [canvas.f.expanded, canvas.f.kind, canvas.f.from-list]
cases: []
states: [canvas.s.full-screen, canvas.s.beside]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-escape-is-playbook-only]
examples: [canvas.set-expanded.x.escape-leaves-full-screen-on-a-playbook]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx:412 "if (expanded && !open.fromList) setExpanded(false)"
  - fe:clavia/artifact/ArtifactPanel.tsx:407 "Escape leaves full screen, then closes"
  - pm:answers.md:66 "so one key never does two different things"
```

What the same key does when the canvas is not full screen, and what it does on a request canvas, is
canvas.close.r.escape-closes-only-a-playbook.

**Superseded as a requirement on 2026-10-29.** canvas.r.escape-answers-nothing is what the key must
do, which is nothing, so this rule is kept as the record of today and the control row the screens
page carries for the key needs the same treatment. Once it lands, the full-screen control is the only
way in and out of full screen.

## 3. Examples

```example
id: canvas.set-expanded.x.full-screen-takes-the-conversation-off-the-screen
rules: [canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen]
case: outside
states: [canvas.s.full-screen, canvas.s.beside]
given:
  - Ana has request draft D1 beside conversation `rq-ses-D1`, on a wide window
when: Ana presses Full screen on the canvas
then:
  - the canvas fills the main area and the conversation is given no width, so none of it is readable
  - the separator between them takes no pointer, so the canvas cannot be dragged narrower to get the conversation back
proof: none
```

```example
id: canvas.set-expanded.x.the-same-control-puts-it-back
rules: [canvas.set-expanded.r.the-same-control-puts-it-back]
case: outside
states: [canvas.s.beside, canvas.s.full-screen]
given:
  - Ana's request canvas is full screen, and the control now reads Exit full screen
when: Ana presses it again
then:
  - the canvas is beside the conversation again, at whatever width it had
  - the control reads Full screen again
proof: none
```

```example
id: canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen
rules: [canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen]
case: outside
states: [canvas.s.full-screen]
given:
  - Priya opened playbook PB-1 from the Playbooks list, so it is full screen and marked as from a list
when: Priya looks for a way to put PB-1 beside something, and then presses Escape
then:
  - there is no full-screen control on the header at all; the controls offered are Edit with Chat, the version tag, Publish, the back arrow and Close
  - Escape closes the canvas rather than shrinking it, and the list is behind it again
  - no sequence of actions puts PB-1 beside a conversation except Edit with Chat, which opens a different page
proof: none
```

```example
id: canvas.set-expanded.x.escape-leaves-full-screen-on-a-playbook
rules: [canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook]
case: outside
states: [canvas.s.full-screen, canvas.s.beside]
given:
  - Priya has playbook PB-1 full screen beside conversation C1, opened from a card in C1 and not from a list
when: Priya presses Escape once, with no menu open and nothing focused
then:
  - the canvas is beside C1 again and C1 is readable
  - the canvas is still open on PB-1
  - a second Escape then closes it
proof: none
```

## 4. Ripple
None: full screen is a fact about the frame's own layout. It writes one true-or-false that no link
reads, stores no id and touches neither the playbook nor the draft the canvas points at — which is
why `touches` on this page is empty.

## 5. People part way through
None: the canvas has no part-way state and reaches none, so changing whether it is full screen
starts and ends nobody's wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.set-expanded.k.same-time | same-time | n/a: one person, one browser, one value. Nothing else writes it at the same moment, and nothing outside this browser can see it at all |
| canvas.set-expanded.k.copy | copy | n/a: a canvas is never copied |
| canvas.set-expanded.k.outside | outside | canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen |
| canvas.set-expanded.k.who-may | who-may | canvas.r.who-may |
| canvas.set-expanded.k.time | time | n/a: the layout changes at once, and nothing about it is timed |
| canvas.set-expanded.k.changed-while-open | changed-while-open | n/a: full screen is one boolean in the browser's own memory, written by this action and by the open and close beside it, every one of them this person's own control on this screen — so nothing can change it under the screen it is on. A turn in the conversation beside it writes the frame too, but only the version (canvas.set-version.r.the-chat-puts-it-back-to-the-latest), and it leaves this value alone. What another writer can change is the record the panel draws, which is answered on canvas.open-playbook.k.changed-while-open |
| canvas.set-expanded.k.input-while-busy | input-while-busy | n/a: the layout write calls nothing, so it has no call of its own to be busy during. The playbook editor's real calls in the panel do not touch it either: the full-screen control is never disabled while a save or a restore runs (only the restore button is, `fe:clavia/artifact/ArtifactPanel.tsx:646 "disabled={working}"`), and it does not need to be, because the two write different stores and neither reads the other |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-expanded.t.toggle | screen.canvas.full-screen | Full screen, and Exit full screen once it is | true of both kinds while the canvas was not opened from a list. What neither label says is that full screen takes the conversation off the screen rather than scrolling it away, so there is nothing to read and nothing to scroll back to while it is on | canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen | no |
| canvas.set-expanded.t.missing-on-a-list-canvas | screen.canvas.full-screen | nothing: the control is not drawn on a playbook opened from a list | true, and it is the only sign that such a canvas cannot be put beside anything. Edit with Chat is offered in its place, and that opens a different page rather than changing the layout | canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen | no |

## 8. Open questions

```question
id: q.canvas-a-list-canvas-can-never-leave-full-screen
blocks: [canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas]
ask: A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what?
options: [it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended); the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together; the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control]
recommended: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
default_if_no_answer: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

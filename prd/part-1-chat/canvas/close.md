---
id: canvas.close
kind: action
thing: canvas
verb: domain
title: Close the canvas
feature: feat.chat-canvas.scope.the-frame
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.canvas.close, screen.canvas.back, screen.canvas.route-change, screen.canvas.escape, screen.playbook-chat-gate.close-canvas]
started_by: []
touches: [canvas.l.playbook, canvas.l.request-draft]
writes_fields: [canvas.f.kind, canvas.f.id, canvas.f.vi, canvas.f.route, canvas.f.from-list, canvas.f.expanded]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Close the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-close.md](../../answers/canvas-close.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Takes whatever is in the canvas out of it and puts full screen back off, so the conversation has the
whole of the main area again. It is done by the Close control on either kind, by the back arrow on a
playbook that was opened from a list, by Escape while a playbook is open, by the Close a playbook's
chat gate carries while a playbook is docked beside it (screen.playbook-chat-gate.close-canvas, on a
window 1000 pixels wide or less, where the gate keeps the main area and the side view steps aside —
canvas.r.on-a-narrow-window-it-covers-the-conversation), and — with nobody clicking anything at all —
by a move to any other page.

Nothing is asked and nothing is recorded. The one thing closing does **not** lose is a clause edit
that had not yet been saved: the live playbook editor flushes what is pending when it comes off the
screen (`fe:clavia/playbooks/usePlaybookEditor.ts "The unmount effect flushes."`,
`fe:clavia/playbooks/usePlaybookEditor.ts "if (dirtyRef.current) void flushRef.current()"`).
That is part-2-playbooks' behaviour, named here because it is what makes closing safe.

## 2. Rules

#### canvas.close.r.any-route-change-closes-it · Moving to any other page closes the canvas, with nobody closing it
**When** the page the router is on stops matching the page the canvas was opened for, **the system shall** close the canvas, so the canvas never follows a person off the page it belongs to; and this holds for every move, including one the canvas's own contents started.

```rule
id: canvas.close.r.any-route-change-closes-it
ears: event
uses: [canvas.f.route]
cases: [outside]
states: [canvas.s.closed]
status: today
decision: none
questions: []
examples: [canvas.close.x.any-route-change-closes-it]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx "moving to another page closes it"
  - fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()"
  - fe:clavia/artifact/ArtifactPanel.tsx "opening for a route the router has not reached yet is not one"
```

**This is the rule the canvas's one contradiction with the PM runs through.** The target is that the
canvas follows the flow (canvas.r.the-canvas-follows-the-flow). A card for a contract or a document
calls the router, the router changes the page, and this rule then closes the canvas — so for two of
the five kinds a turn can card, following the card costs the canvas and the conversation together
(chat-turn.r.two-card-kinds-leave-the-chat). Nothing on screen says it will. A template card no
longer does so under the Templates request of 2026-11-26: it opens beside the conversation
(canvas.open-template), though today's code still sends it to the template's page and so through this
rule. See canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card and
q.canvas-which-card-kinds-open-beside-the-conversation.

The test is a comparison of two strings and nothing else, so two conversations about the same
playbook are two different pages and the canvas does not carry from one to the other. The one move
it does survive is Edit with Chat, which navigates and then opens the canvas again for the new
address — the comment above the test says in its own words that opening for an address the router
has not reached yet does not count as a move.

#### canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list · Closing a playbook opened from a list goes back to the Playbooks list
**When** a playbook that was opened full screen from a list or from its link is closed, by the Close control or by the back arrow, **the system shall** close the canvas and then navigate to the Playbooks list, so the way out of a canvas that took the window over is back to where it was opened from rather than to whatever is behind it.

```rule
id: canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list
ears: event
uses: [canvas.f.from-list]
cases: []
states: [canvas.s.full-screen, canvas.s.closed]
status: decided
decision: dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list
questions: []
examples: [canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const doClose = () => {"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.page || open.fromList) navigate('/playbooks')"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>"
```

A playbook opened from a list is the only canvas with two controls for one job: the back arrow in
the header's lead and the Close control at its end both run exactly this. A canvas opened beside a
conversation has the Close control only, shows the playbook's kind mark where the arrow would be,
and navigates nowhere.

#### canvas.close.r.escape-closes-only-a-playbook · Escape closes a playbook canvas and does nothing to a request one
**While** a playbook is in the canvas, **when** Escape is pressed outside a text box, with no menu or question open and the Publish dialog not open, **the system shall** leave full screen if the canvas is full screen and was not opened from a list, and otherwise close the canvas; **while** a request is in the canvas, **the system shall** do nothing at all with the key, because the handler that answers it is part of the playbook half of the panel and is not on the screen. (This is the superseded behaviour; see below.)

```rule
id: canvas.close.r.escape-closes-only-a-playbook
ears: complex
uses: [canvas.f.kind, canvas.f.expanded, canvas.f.from-list]
cases: []
states: [canvas.s.full-screen, canvas.s.closed]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-escape-is-playbook-only]
examples: [canvas.close.x.escape-closes-only-a-playbook]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Escape leaves full screen, then closes"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "closest?.('textarea, input, [contenteditable]')"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (publishing || open.page) return"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (expanded && !open.fromList) setExpanded(false)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "else doClose()"
  - pm:answers.md "Escape closes nothing: the Close control is the only way out"
```

**Taken out of the target on 2026-11-20, though the code still does it** (chg.2026-11-20.chat-rules-no-proof-can-test). The PM settled on
2026-10-29 that the key answers nothing at all. canvas.r.escape-answers-nothing replaced this rule,
and it says the opposite. The rule is kept as a record. No proof row tests it, because the target is
the other rule. The code still answers Escape on a playbook canvas, and that gap is the code's.

The three guards in front of it are worth saying because they are what stop the key being a trap: a
person typing in a clause, a name or any other box keeps Escape for the box, a person with a menu or
a question open keeps it for that, and a person in the Publish dialog keeps it for the dialog. What neither guard explains is the asymmetry — a request canvas
answers the key with nothing, and nothing on screen tells the person which of the two they have.
q.canvas-escape-is-playbook-only is where that is settled.

#### canvas.close.r.closing-records-nothing-and-asks-nothing · Closing writes no record and leaves no trace
**When** the canvas closes, however it was closed, **the system shall** clear what is open and put full screen off, and **shall not** ask, warn, log or record anything — so nothing afterwards can say that a canvas was open, what was in it, or who closed it.

```rule
id: canvas.close.r.closing-records-nothing-and-asks-nothing
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.expanded]
cases: []
states: [canvas.s.closed]
status: today
decision: none
questions: [q.chat-is-not-stored]
examples: [canvas.close.x.closing-records-nothing-and-asks-nothing]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })"
  - fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()"
```

What closing leaves behind is the subject of
canvas.r.the-width-and-the-hidden-clause-list-outlive-it: the width and the hidden clause list are
not put back, because this call does not touch them.

#### canvas.close.r.a-second-close-changes-nothing · A second close, or a close in another tab, changes nothing here
**When** a close comes while nothing is open in the canvas, **the system shall** write the same two empty values again and change nothing on the screen, and the close a page move makes **shall** run only when something is open; **and** a close in another tab of the app **shall** leave this tab's canvas as it is, because each tab keeps its own canvas in its own memory.

```rule
id: canvas.close.r.a-second-close-changes-nothing
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.expanded]
cases: [same-time]
states: [canvas.s.closed]
status: today
decision: none
questions: []
examples: [canvas.close.x.a-second-close-changes-nothing]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })"
  - fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()"
  - fe:clavia/artifact/artifactStore.ts "export const useArtifactStore = create<ArtifactStore>((set) => ({"
```

Two clicks on Close cannot both land: the first takes the panel, and the button with it, off the
screen. What can come twice is a click and the page move it starts, on a playbook opened from a
list — the click closes, then the move to the Playbooks list finds nothing open and does nothing.

## 3. Examples

```example
id: canvas.close.x.any-route-change-closes-it
rules: [canvas.close.r.any-route-change-closes-it]
case: outside
states: [canvas.s.closed]
given:
  - Priya is in conversation C1 with playbook PB-1 in the canvas beside it, opened from a card in C1
  - a later bot turn in C1 cards a contract
when: Priya clicks the contract card
then:
  - the app goes to the address on the card
  - the canvas closes, because the page is no longer the one it was opened for
  - C1 is off the screen too, so Priya has lost the conversation and the playbook beside it to read one contract
  - read back: pressing Back shows C1 again with no canvas beside it, until Priya presses PB-1's card again
proof: none
```

```example
id: canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list
rules: [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list]
case: outside
states: [canvas.s.full-screen, canvas.s.closed]
given:
  - Priya opened playbook PB-1 from the Playbooks list, so it is full screen at `/playbooks/PB-1`
when: Priya presses the back arrow in the header
then:
  - the canvas closes
  - the app goes to the Playbooks list, not to whatever page Priya was on before the list
  - read back: the address is `/playbooks`, and reloading it shows the list with no playbook over it
proof: none
```

```example
id: canvas.close.x.escape-closes-only-a-playbook
rules: [canvas.close.r.escape-closes-only-a-playbook]
case: outside
states: [canvas.s.full-screen, canvas.s.closed]
given:
  - Priya has playbook PB-1 beside conversation C1, full screen, not opened from a list
  - Ana has request draft D1 beside conversation `rq-ses-D1`, beside the conversation
when: each of them presses Escape, with no menu open and no box focused
then:
  - Priya's canvas leaves full screen, and a second Escape closes it
  - Ana's canvas does not change at all, and nothing tells her why
  - had Priya been typing in a clause, the first Escape would have gone to the box and the canvas would not have moved
  - read back: after Priya's second Escape, C1 has the whole main area and no canvas, and Ana's D1 is still beside her conversation
proof: none
```

```example
id: canvas.close.x.closing-records-nothing-and-asks-nothing
rules: [canvas.close.r.closing-records-nothing-and-asks-nothing]
case: outside
states: [canvas.s.closed]
given:
  - playbook PB-1 is in the canvas, full screen, with a clause typed into a moment ago
when: Priya presses Close
then:
  - the canvas is empty and full screen is off
  - no question was asked and no message shown
  - the clause text she typed is saved anyway, by the playbook editor's own flush as it comes off the screen
  - nothing anywhere records that PB-1 was ever in the canvas
proof: none
```

```example
id: canvas.close.x.a-second-close-changes-nothing
rules: [canvas.close.r.a-second-close-changes-nothing]
case: same-time
states: [canvas.s.closed]
given:
  - Priya has playbook PB-1 open from the Playbooks list, full screen, in one tab
  - she has the same app open in a second tab, with PB-1 beside its conversation there
when: Priya presses Close in the first tab
then:
  - the first tab's canvas closes and the app goes to the Playbooks list; the move finds nothing open and closes nothing more
  - the second tab is not told and does not change
  - read back: switching to the second tab shows PB-1 still beside its conversation, at the version and width it had
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| canvas.close~canvas.l.playbook | canvas.l.playbook | clear | the handle is dropped: the canvas no longer points at the playbook. Nothing happens to the playbook itself, which is a record on the server and is not read, written or marked by the close | canvas.close.r.closing-records-nothing-and-asks-nothing | today | see canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.close~canvas.l.request-draft | canvas.l.request-draft | clear | the handle is dropped. The draft itself stays in the conversation's own store and goes on being filled in by the turns, so closing the canvas hides the request taking shape without stopping it | canvas.close.r.closing-records-nothing-and-asks-nothing | today | see canvas.close.r.closing-records-nothing-and-asks-nothing |

## 5. People part way through
None: the canvas has no part-way state and reaches none, so closing it leaves nobody's wait started
or ended. A request that is being filled in by a conversation goes on being filled in with the
canvas closed, which is said in the ripple row above and not repeated as a rule.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.close.k.same-time | same-time | canvas.close.r.a-second-close-changes-nothing |
| canvas.close.k.copy | copy | n/a: a canvas is never copied, so no copy of one can be closed |
| canvas.close.k.outside | outside | canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list |
| canvas.close.k.who-may | who-may | canvas.r.who-may |
| canvas.close.k.time | time | n/a: the canvas closes at once, and nothing about it is timed |
| canvas.close.k.changed-while-open | changed-while-open | n/a: the close reads nothing of the frame before it clears it, so it does the same thing whatever another writer did to the frame first. The frame does have a second writer while it is open — a turn in the conversation beside it puts the version back to the latest, which is canvas.set-version.r.the-chat-puts-it-back-to-the-latest — and a close after that closes the same canvas. Unsaved edits are not the exception they look like: the playbook editor behind the panel does write real records, and its unmount effect flushes a pending save when the close takes the panel away, so the last keystrokes are written rather than dropped (`fe:clavia/playbooks/usePlaybookEditor.ts "if (dirtyRef.current) void flushRef.current()"`) |
| canvas.close.k.input-while-busy | input-while-busy | n/a: the close writes one browser store and calls nothing, so it has no call of its own to be busy during. The call that can be in flight is the playbook editor's, in the panel being closed: nothing blocks the close while one runs and nothing needs to, for the reason in the row above |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.close.t.close | screen.canvas.close | Close | on a playbook opened from a list or from its link it closes the canvas **and** goes to the Playbooks list, which the label does not say; on every other canvas it closes and goes nowhere. One label, two outcomes | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | no |
| canvas.close.t.back | screen.canvas.back | Back to Playbooks | true, and it does exactly what the Close control beside it does on the same canvas | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | yes |
| canvas.close.t.route-change | screen.canvas.route-change | nothing: no label, no message and no warning — the canvas is simply not there any more | the canvas closes on every move to another page, including the one a card in the conversation starts. Nothing says it is about to happen and nothing says it has | canvas.close.r.any-route-change-closes-it | no |
| canvas.close.t.escape | screen.canvas.escape | nothing: the key has no label anywhere on screen | Escape leaves full screen and then closes, on a playbook canvas only. A request canvas does not answer the key, and nothing says which of the two the person has. Under canvas.r.escape-answers-nothing the key is to do nothing on either, so there will be nothing to say and this row's mismatch goes by the behaviour going rather than by any words changing | canvas.r.escape-answers-nothing | no |

## 8. Open questions
None of its own, and one of the two that reach this page is now answered.
q.canvas-escape-is-playbook-only was settled on 2026-10-29 — the key answers nothing, and Close is
the only way out — so the Escape rule above is removed, and kept as a record of today, under
canvas.r.escape-answers-nothing. q.chat-three-card-kinds-leave-the-chat, which decides whether three
of the five card kinds should go on tripping the route-change rule at all, **is still open**: the PM
left it for later, so the route-change rule goes on closing the canvas for them. Both are on
part-1-chat/canvas/00-about.md.

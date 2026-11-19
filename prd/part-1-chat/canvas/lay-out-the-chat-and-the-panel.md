---
id: canvas.lay-out-the-chat-and-the-panel
kind: action
thing: canvas
verb: domain
title: Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes
feature: feat.chat-canvas.scope.layout
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.output-panel.expand, screen.output-panel.close]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.the-chat-narrows-and-the-panel-takes-the-rest -> canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest, canvas.r.below-960-pixels-the-panel-takes-the-screen -> canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen, canvas.x.a-redline-opens-in-the-document-editor -> canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor, canvas.x.a-narrow-window-takes-the-whole-screen -> canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen]
---

# Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-lay-out-the-chat-and-the-panel.md](../../answers/canvas-lay-out-the-chat-and-the-panel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

When an output opens, the chat sits on the left and the panel on the right. The chat keeps about 38 per cent of the width, between 360 and 520 pixels. Expand gives the panel the whole width with the chat hidden, and Close gives the chat its width back. Below 960 pixels the panel is a full-screen sheet. The playbook canvas of today has its own split, 70 to 30, which is q.canvas-playbook-beside-its-chat-width and is not this rule.

## 2. Rules

#### canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest · When a panel opens the chat narrows to about a third, and the panel can take the whole window or close
**When** a panel opens beside a conversation, **the system shall** narrow the chat to about 38 per cent of the space, never below 360 nor above 520 pixels, and give the panel the rest; and **shall** let the person expand the panel to the full width with the chat hidden, or close it and give the chat the space back.

```rule
id: canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest
ears: event
uses: [canvas.f.expanded]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-the-rail-and-full-width-as-outputs-open]
examples: [canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "When an output opens, the chat narrows to about 38% (360 to 520 px) and the right panel takes the rest. The panel can expand to full width (chat hidden) or close."
```

**The playbook canvas is not this rule.** Today's canvas opens a playbook at 70% of the main area beside its chat, and that split is its own open question, q.canvas-playbook-beside-its-chat-width. This rule is the Chat PRD's panel for an output, and the PM confirmed its 38% on 2026-11-19, through the lead.

#### canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen · On a narrow window the rail hides and the panel becomes a full-screen sheet
**While** the window is narrower than 960 pixels, **the system shall** hide the rail and show the panel as a full-screen sheet, with the conversation's cards below the page rather than beside it, so a panel is never squeezed into a column too narrow to work in.

```rule
id: canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen
ears: state
uses: [canvas.f.expanded]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-a-narrow-window-stacks-the-change-column]
examples: [canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "Responsive: below 960 px the rail hides and the panel becomes a full-screen sheet with cards below the page."
```

## 3. Examples

```example
id: canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor
rules: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest]
case: outside
states: []
given:
  - a lawyer sends an NDA and the NDA playbook from the composer, in a window 1440 pixels wide
when: the reply comes back and its redline card is pressed
then:
  - the document editor opens on the right, one of the six and the one seven of the eleven jobs end in
  - the chat narrows to 520 pixels, the most it may keep: 38 per cent of the window would be about 550, which is over the ceiling, and the editor takes the rest
  - pressing Expand hides the chat and gives the editor the whole window; pressing Close gives the chat its width back
  - read back: the conversation is unchanged either way, and the card still reopens the same editor
proof: none
```

```example
id: canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen
rules: [canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen]
case: outside
states: []
given:
  - the same conversation, in a window 820 pixels wide
when: the redline card is pressed
then:
  - the rail hides and the editor fills the screen as a sheet
  - the conversation's cards sit below the page rather than beside it, so the thread is still reachable by scrolling
  - read back: widening the window past 960 puts the rail back and the editor beside the chat again, with nothing lost
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.lay-out-the-chat-and-the-panel.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.lay-out-the-chat-and-the-panel.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.lay-out-the-chat-and-the-panel.k.outside | outside | n/a: it acts inside the app and sends nothing out |
| canvas.lay-out-the-chat-and-the-panel.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.lay-out-the-chat-and-the-panel.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.lay-out-the-chat-and-the-panel.k.empty-input | empty-input | n/a: Expand and Close take no input; they act on the panel that is open |
| canvas.lay-out-the-chat-and-the-panel.k.deleted-link | deleted-link | n/a: it reads no stored thing; it lays out what is open |
| canvas.lay-out-the-chat-and-the-panel.k.server-check | server-check | q.chat-thread-a-job-checks-who-may-on-the-server |
| canvas.lay-out-the-chat-and-the-panel.k.input-while-busy | input-while-busy | n/a: Expand and Close act at once, with no call to wait for |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.

---
id: canvas.set-width
kind: action
thing: canvas
verb: domain
title: Resize the canvas
feature: feat.chat-canvas.scope.width
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.canvas.resize, screen.review-table.divider]
started_by: []
touches: []
writes_fields: [canvas.f.width]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Resize the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-set-width.md](../../answers/canvas-set-width.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Drags the line between the conversation and the canvas, so one is read wider and the other
narrower. The line follows the pointer while the drag lasts; the width is kept once it ends, and
then applies to every canvas afterwards until it is dragged again or the page is reloaded.

**Beside a review table the line is the table's divider** (screen.review-table.divider, part-10), whose
width stays with the person
(canvas.set-width.r.a-review-tables-width-is-kept-for-the-person). Nothing of it is built.

## 2. Rules

#### canvas.set-width.r.the-width-is-kept-when-the-drag-ends · The line follows the pointer, and the width is kept when the drag ends
**When** somebody drags the line between the conversation and the canvas, **the system shall** move it with the pointer as they drag, and **shall** keep the width it ended at once they let go — so nothing is kept from a drag in progress, and letting go anywhere on the screen ends it.

```rule
id: canvas.set-width.r.the-width-is-kept-when-the-drag-ends
ears: event
uses: [canvas.f.width]
cases: []
states: [canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.set-width.x.the-width-is-kept-when-the-drag-ends]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx "main.style.setProperty('--artifact-w'"
  - fe:clavia/artifact/ArtifactPanel.tsx "end: (w) => setWidth(w),"
  - fe:clavia/artifact/artifactStore.ts "setWidth: (w) => set({ width: w })"
```

Keeping it only at the end is what makes the drag cheap: while it lasts, the layout's own width is
written straight onto the element and nothing else is told, so neither the canvas nor the
conversation is rebuilt on every pointer move. The width that is finally kept is worked out the same
way as every step of the drag, from the same two limits, so the line does not jump when it is let go.

#### canvas.set-width.r.neither-side-may-be-squeezed-away · The split stays between 30/70 and 50/50: the canvas 50 to 70 per cent, the conversation 50 to 30
**When** the line is dragged past either limit, **the system shall** hold it at the limit rather than following the pointer, keeping the canvas between 50 and 70 per cent of the space it shares with the conversation beside the rail, so the conversation keeps between 50 and 30 per cent and a drag cannot hide either side; **and while** the window is resized after a drag, **the system shall** hold the dragged width inside the same two limits.

```rule
id: canvas.set-width.r.neither-side-may-be-squeezed-away
ears: event
uses: [canvas.f.width]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50
questions: []
examples: [canvas.set-width.x.neither-side-may-be-squeezed-away]
proofs: []
sources:
  - pm:request-2026-12-03-chat-and-panel-split.md "When the panel is expanded to its widest, the chat takes 30% and the template 70%. At its narrowest, the chat and the template take 50% each."
  - fe:clavia/shared/splitDrag.ts "Math.min(room * CANVAS_MAX, Math.max(room * CANVAS_MIN, right - x))"
  - fe:clavia/artifact/ArtifactPanel.tsx "clamp: clampCanvasWidth,"
  - fe:clavia/shared/splitDrag.ts "clamp(var(--artifact-min), ${w}px, var(--artifact-max))"
  - fe:clavia/Shell.tsx "canvasWidthStyle(artifactW)"
  - fe:clavia/artifact/ArtifactPanel.tsx "move: (w) => main.style.setProperty('--artifact-w', canvasWidthStyle(w)),"
  - fe:clavia/clavia.css "--artifact-max: calc((100% - 7px - var(--comments-w)) * 0.7);"
```

**The space and the two limits.** The space is the main area beside the rail, less the 7-pixel line between the
two sides; the rail is not counted. The limits are shares of it and nothing else: the 380-pixel floor for the canvas and
the 360-pixel floor for the conversation that held the line until 2026-12-03 are gone
(dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50, Atlas LB-2135), because on most laptop windows they kept
the conversation over 30 per cent, and on a small one pushed the canvas under 50. These limits apply in each of the chats
canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest names. A request's own page and its document pane are not a chat and keep their pixel floors. Below 1000 pixels
the limits do not matter, because the canvas covers the conversation at that width
(canvas.r.on-a-narrow-window-it-covers-the-conversation).

#### canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen · The line cannot be dragged with nothing open, or while the canvas is full screen
**While** nothing is open in the canvas, or the canvas is full screen, **the system shall** leave the line on the screen but take no pointer on it, so there is nothing to drag and no width is written.

```rule
id: canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen
ears: state
uses: [canvas.f.width, canvas.f.expanded]
cases: []
states: [canvas.s.closed, canvas.s.full-screen]
status: today
decision: none
questions: []
examples: [canvas.set-width.x.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen]
proofs: []
sources:
  - fe:clavia/Shell.tsx "data-artifact={artifact ? 'open' : 'closed'}"
  - fe:clavia/clavia.css ".split { pointer-events: none; }"
  - fe:clavia/artifact/ArtifactPanel.tsx "tabIndex={0} onPointerDown={drag} />"
```

**Two states and no more.** The second source is a substring of a rule written across two lines, one
selector for each of the two states this rule names, and it must not be read as taking the pointer
off the separator always: with the canvas open and not full screen the separator keeps the pointer,
including on a window narrow enough to hide the conversation anyway
(canvas.r.on-a-narrow-window-it-covers-the-conversation).

#### canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it · The line can be tabbed to and cannot be moved from the keyboard
**If** the line is reached by the keyboard, **then the system shall** take the focus, announce itself as a separator that resizes the canvas, and answer no key at all — so a person who does not use a pointer is told there is a resize and given no way to do it. (This is the superseded behaviour; see below.)

```rule
id: canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it
ears: unwanted
uses: [canvas.f.width]
cases: []
states: [canvas.s.beside]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-the-resize-line-answers-no-key]
examples: [canvas.set-width.x.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx "tabIndex={0} onPointerDown={drag}"
  - fe:clavia/artifact/ArtifactPanel.tsx "const drag = (e: React.PointerEvent<HTMLDivElement>) => {"
  - pm:answers.md "which is what a control announced as a separator is expected to answer"
```

The line is given a focus stop, the separator role and a name that says what it is for, and the only
handler on it answers a pointer going down. There is no key handler anywhere on it and no other
control that writes the width, so the width cannot be changed without a pointer.

**The book dropped it from the target on 2026-11-20** (chg.2026-11-20.chat-rules-no-proof-can-test), and kept because it is what a person without a
pointer gets today. canvas.set-width.r.the-keyboard-moves-the-line is what the keys must do. It
replaced this rule and says the opposite, so no proof row tests this one.

#### canvas.set-width.r.the-keyboard-moves-the-line · The arrow keys move the line, and Home and End take it to each limit
**When** the line between the conversation and the canvas has the focus and an arrow key is pressed, **the system shall** move the line by one step in that direction, and **when** Home or End is pressed, **the system shall** take it to that end's limit — so the resize the separator announces can be done from the keyboard alone, within the same two limits a drag is held to.

```rule
id: canvas.set-width.r.the-keyboard-moves-the-line
ears: event
uses: [canvas.f.width]
cases: [who-may]
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.set-width.x.the-keyboard-moves-the-line]
proofs: []
sources:
  - pm:answers.md "the arrow keys move the line by a step and Home and End take it to each limit"
  - pm:answers.md "which is what a control announced as a separator is expected to answer"
```

**What the answer settles and what it leaves to whoever builds it.** It settles which keys and what
each does; it names no step size, and this rule does not invent one. The two limits are not new
either — they are canvas.set-width.r.neither-side-may-be-squeezed-away, and Home and End are the two
ends of that same range, so the keyboard reaches exactly what a drag reaches and no further.

It is the half of the keyboard that the canvas gains on the day it loses the other half:
canvas.r.escape-answers-nothing takes Escape away from the canvas, answered by the same PM on the
same day. Together they leave a person working without a pointer able to resize the canvas, which
they could not before, and leave them closing it by the Close control, which they always could.

#### canvas.set-width.r.each-tab-keeps-its-own-width · A drag in one tab leaves every other tab's width alone
**When** the line is dragged in one tab of the app, **the system shall** keep the width that drag ends at in that tab only, so a second tab of the app keeps the width it had, and within one tab the last drag to end is the width kept.

```rule
id: canvas.set-width.r.each-tab-keeps-its-own-width
ears: event
uses: [canvas.f.width]
cases: [same-time]
states: [canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.set-width.x.each-tab-keeps-its-own-width]
proofs: []
sources:
  - fe:clavia/artifact/ArtifactPanel.tsx "end: (w) => setWidth(w),"
  - fe:clavia/artifact/artifactStore.ts "setWidth: (w) => set({ width: w })"
  - fe:clavia/artifact/artifactStore.ts "export const useArtifactStore = create<ArtifactStore>((set) => ({"
```

One pointer cannot run two drags at once in one tab, so the only two writers there can be are two
tabs, and they never meet: the width lives in each tab's own memory and nothing shares it.

#### canvas.set-width.r.a-review-tables-width-is-kept-for-the-person · Beside a review table, the width the person leaves is theirs the next time
**While** a review table is open beside its chat, **when** the person ends a drag of the divider or moves it with ← or →, **the system shall** keep that width as the person's own and open the next review table beside its chat at it, until they move the divider again.

```rule
id: canvas.set-width.r.a-review-tables-width-is-kept-for-the-person
ears: complex
uses: [canvas.f.width, legal-review-chat.f.open-table]
cases: [keyboard]
states: [canvas.s.beside]
remembers: the person's own divider width, kept for that person and not for the tab, until they move the divider again; where it is kept is q.canvas-set-width-where-a-review-tables-width-is-kept
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-set-width-where-a-review-tables-width-is-kept]
examples: [canvas.set-width.x.grace-keeps-her-width]
proofs: []
sources:
  - pm:request-2026-11-30-review-tables.md "The width is kept for the person."
  - pm:request-2026-11-30-review-tables.md "Dividers: ← and →."
```

This is the target for a review table only. Beside a playbook, a request or a template the width stays
as today's rules say: kept in the tab and lost on a reload (canvas.set-width.r.each-tab-keeps-its-own-width,
canvas.r.nothing-stores-it). The table's own page says the same of its divider
(legal-review-table.r.the-divider-width-is-kept-for-the-person); this rule is the frame's half.

## 3. Examples

```example
id: canvas.set-width.x.grace-keeps-her-width
rules: [canvas.set-width.r.a-review-tables-width-is-kept-for-the-person]
case: keyboard
states: [canvas.s.beside]
given:
  - Grace has NDA review open beside its chat at the layout's own width
when: Grace tabs to the divider, presses ← three times, and then reloads the page
then:
  - the table gets wider and the chat narrower with each press
  - read back: after the reload she opens Supplier renewals from its card, and it opens beside its chat at the width she left
proof: none
```

```example
id: canvas.set-width.x.the-width-is-kept-when-the-drag-ends
rules: [canvas.set-width.r.the-width-is-kept-when-the-drag-ends]
case: outside
states: [canvas.s.beside]
given:
  - Priya has playbook PB-1 beside conversation C1, on a 1600-pixel window, at the layout's own 70%
when: Priya drags the line left and lets go with the pointer over the conversation
then:
  - the line follows her pointer the whole way, with both sides redrawing as it moves
  - the width it ended at is kept, and PB-1 stays at it
  - read back: a canvas she opens in another conversation afterwards opens at that same width
proof: none
```

```example
id: canvas.set-width.x.neither-side-may-be-squeezed-away
rules: [canvas.set-width.r.neither-side-may-be-squeezed-away]
case: outside
states: [canvas.s.beside]
given:
  - Priya has a canvas open beside a conversation on a 1600-pixel window
when: Priya drags the line as far right as the pointer will go, and then as far left
then:
  - dragging right stops with the canvas and the conversation 50 per cent each of the space beside the rail
  - dragging left stops with the canvas at 70 per cent and the conversation at 30
  - neither side is ever hidden by a drag, however far the pointer goes past the line
  - read back: when she then makes the window narrower, still wider than 1000 pixels, the split stays between 30/70 and 50/50
proof: none
```

```example
id: canvas.set-width.x.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen
rules: [canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen]
case: outside
states: [canvas.s.closed, canvas.s.full-screen]
given:
  - Priya has a conversation open with no canvas beside it
when: Priya presses where the line would be, and then opens a canvas, puts it full screen and tries again
then:
  - neither press starts a drag and no width is written
  - the width kept from an earlier drag is untouched
  - read back: putting the canvas back beside the conversation shows it at the width of that earlier drag
proof: none
```

```example
id: canvas.set-width.x.the-keyboard-moves-the-line
rules: [canvas.set-width.r.the-keyboard-moves-the-line]
case: who-may
states: [canvas.s.beside]
given:
  - Priya has a canvas open beside a conversation and is working without a pointer
when: Priya tabs to the line, presses the left arrow twice, and then presses End
then:
  - each arrow press moves the line one step to the left, so the canvas is read wider by two steps
  - End takes the line to that end's limit in one press, and the limit is the same one a drag stops at
  - no key takes either side below its limit, so neither the conversation nor the canvas can be hidden from the keyboard
proof: none
```

```example
id: canvas.set-width.x.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it
rules: [canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it]
case: who-may
states: [canvas.s.beside]
given:
  - Priya has a canvas open beside a conversation and is working without a pointer
when: Priya tabs to the line and presses the left and right arrows, Home, End, Page Up and Page Down
then:
  - the line takes the focus and is announced as a separator for resizing the canvas
  - not one of the keys moves it, and no width is written
  - the canvas stays at whatever width the last pointer drag left it at, which may be a width Priya never chose
proof: none
```

```example
id: canvas.set-width.x.each-tab-keeps-its-own-width
rules: [canvas.set-width.r.each-tab-keeps-its-own-width]
case: same-time
states: [canvas.s.beside]
given:
  - Priya has the app open in two tabs, each with a canvas beside a conversation at the layout's own 70%
when: Priya drags the line narrower in the first tab and lets go
then:
  - the first tab keeps the narrower width
  - the second tab is not told and its canvas does not move
  - read back: switching to the second tab shows its canvas still at 70%
proof: none
```

## 4. Ripple
None: how wide the canvas is drawn is a fact about the frame's own layout and about nothing else.
The number it writes names no record, and no link row anywhere reads it, which is why `touches` on
this page is empty.

## 5. People part way through
None: the canvas has no part-way state and reaches none, so resizing it starts and ends nobody's
wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.set-width.k.same-time | same-time | canvas.set-width.r.each-tab-keeps-its-own-width |
| canvas.set-width.k.copy | copy | n/a: a canvas is never copied. The width is carried to the next canvas anyway, which is canvas.r.the-width-and-the-hidden-clause-list-outlive-it and is not a copy of anything |
| canvas.set-width.k.outside | outside | canvas.set-width.x.the-width-is-kept-when-the-drag-ends |
| canvas.set-width.k.who-may | who-may | canvas.set-width.r.the-keyboard-moves-the-line |
| canvas.set-width.k.time | time | n/a: the width is kept the moment the drag ends, and nothing about it is timed |
| canvas.set-width.k.changed-while-open | changed-while-open | n/a: the width belongs to the frame, not to the record in it. The frame's second writer — a turn in the conversation putting the version back to the latest, canvas.set-version.r.the-chat-puts-it-back-to-the-latest — redraws the content at the same width, and nothing that changes the playbook or the draft under the open frame touches the width at all |
| canvas.set-width.k.input-while-busy | input-while-busy | n/a: the drag writes one browser store and calls nothing, so it has no call of its own to be busy during. A playbook-editor save in flight in the panel neither blocks the drag nor is touched by it, because the width lives outside the record being saved |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-width.t.separator | screen.canvas.resize | Resize artifact panel, announced as a separator the person can focus | the name is true of what the line is for and false of what the person focusing it can do: the line answers a pointer only, so a person who reached it by the keyboard is told there is a resize and has no key that performs it. Under canvas.set-width.r.the-keyboard-moves-the-line the words stay exactly as they are and the keys catch up with them, so this row's mismatch closes by the behaviour changing and not by any wording | canvas.set-width.r.the-keyboard-moves-the-line | no |
| canvas.set-width.t.no-limit-shown | screen.canvas.resize | nothing: the line stops and says nothing | the drag stops at 50/50 one way and at 70 per cent for the canvas and 30 for the conversation the other, and the only sign of either limit is the line refusing to move further. That is the right amount to say for a drag, and it is written here so the limits are not read as a bug | canvas.set-width.r.neither-side-may-be-squeezed-away | yes |

## 8. Open questions

```question
id: q.canvas-set-width-where-a-review-tables-width-is-kept
blocks: [canvas.set-width.r.a-review-tables-width-is-kept-for-the-person]
ask: The Review tables request says the divider's width is kept for the person. Today a width lives in the tab and is lost on a reload. Where is a review table's width kept?
options: [with the person, so it survives a reload and follows them to another computer | in this browser, for that person, so it survives a reload but not another computer | in the tab only, as today]
recommended: with the person, so it survives a reload and follows them to another computer
default_if_no_answer: with the person, so it survives a reload and follows them to another computer
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.canvas-the-resize-line-answers-no-key
blocks: [canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it, canvas.set-width.t.separator]
ask: The line between the conversation and the canvas is given a focus stop and is announced as a separator for resizing the canvas, and the only handler on it answers a pointer going down. So a person working without a pointer is told the canvas can be resized and has no way to resize it. What should the keyboard do with it?
options: [the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises (recommended); the line is taken out of the focus order and stops claiming to be a separator, so nothing is promised that cannot be done; the full-screen control is the keyboard's answer to reading the canvas wider, and the line keeps its focus stop with a name that says a pointer is needed]
recommended: the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises
default_if_no_answer: the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the design system
status: answered
answer: the arrow keys move the line by a step and Home and End take it to each limit (pm:answers.md "the arrow keys move the line by a step and Home and End take it to each limit"), because that is what a control announced as a separator is expected to answer (pm:answers.md "which is what a control announced as a separator is expected to answer"). Carried by canvas.set-width.r.the-keyboard-moves-the-line under dec.2026-10-27.pm-is-the-reference; canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it is removed, and kept as the record of today
```

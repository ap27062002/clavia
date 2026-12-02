---
id: dec.2026-11-29.a-docked-menu-sits-just-above-its-line
kind: decision
title: A menu opened from the docked line is pinned with its foot just above that line, and scrolls inside itself
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# A menu opened from the docked line is pinned with its foot just above that line, and scrolls inside itself

## 1. Question
Menus open downward and pin when space is short. In a conversation, Add sits on the line at the foot of the window, so there is never room below it. Where does its menu go?

## 2. Choice

```decision
id: dec.2026-11-29.a-docked-menu-sits-just-above-its-line
slice: slice.chat-thread-attach-context
question: In a conversation Add sits on the docked line at the foot of the window, so there is never room below it. Where does its menu go?
options: [pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room | pin it to the foot of the window, over the box and over the line, as built | open it as a sheet from the foot of the window]
chosen: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room
reason: the PM says a menu with no room "pins to a position that fits and scrolls inside itself"; a menu pinned over its own line hides the control that opened it and the tint the bar rule keeps on that control while its menu is open, so the place that fits is just above the line
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-attach-context-docked-menu-placement]
cases: [chat-thread.attach-context.k.docked-menu-placement, hp.docked-menu-placement]
changes: [chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.attach-context.k.docked-menu-placement]
row_answer: keep
rule_text:
- chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard: **When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward; **where** it opens from the docked line at the foot of a conversation, the place that fits **shall** be with its foot just above that line, over the box, so the control that opened it stays in sight; the @ menu opened by typing @ in a docked box opens at the cursor, as in any box, pinned to fit and scrolling inside itself where the room is short. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory, and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "On short windows it pins to a position that fits and scrolls inside itself."
reference_option: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room
door_tests:
- stored data: no, where a menu is drawn is screen layout; nothing is stored or saved differently
- people part way: no, a person with a menu open sees it placed by the new rule the next time it opens; nothing they wrote, attached or sent changes
- deletes data: no, nothing is removed
- sends to real people: no, opening a menu sends nothing and nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the menu shows the same rows; no personal data is read or shown that was not before
- permissions: no, the same people see the same rows; who sees which row is q.chat-thread-attach-context-repository-row-for-non-legal and q.chat-composer-who-may-use-the-bar-controls, untouched here
may_change_if: the PM wants a menu with no room below to open as a sheet, or testers cannot tell a pinned menu from a flipped one and the PM wants them drawn apart
```

## 3. Why

### 1. Restate the case
Grace is in a conversation. The bar is docked, so Add, Tag, Improve Prompt and the library sit on the line at the foot of the window. She presses Add. There is no room below. The menu has to go somewhere. Rows: chat-thread.attach-context.k.docked-menu-placement; hard part hp.docked-menu-placement; finding findings.2 of the slice (nothing tells a pinned menu from a flipped one).

### 2. Who is hurt, and how many
Every person who opens Add, Tag's @ menu or Improve Prompt from a docked box: a conversation, Submit with AI and the agent dock. Unknown, count on the tenant; every docked menu opening is the case, not a rare short window.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-28-chat-composer-and-prompts.md "On short windows it pins to a position that fits and scrolls inside itself." And for every menu: pm:request-2026-11-28-chat-composer-and-prompts.md "Menus always open downward, pinning and scrolling when space is short." The PM's bar rule also says the tint on a control stays while its menu is open, which a person can only see if the control is not covered. The quotes do not pull apart: a docked menu is the short-space case, and it pins where it fits.

### 4. What our code does today
The build places the menu at the button's foot and clamps it to the window: fe:clavia/chat/Composer.tsx "return Math.max(12, Math.min(anchorTop, innerHeight - 12". With the button at the foot of the window, the menu's foot lands 12 pixels above the window's foot, so it covers the box and the docked line, Add included. It scrolls inside itself when taller than the window: fe:clavia/chat/Composer.tsx "if (h > room) m.style.maxHeight". Book rule chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard (decided) says pin to a place that fits.

### 5. Options
- Pin it with its foot just above the line it opened from, over the box, scrolling inside itself (the reference's way, read with the tint line): Add stays visible and tinted under the menu.
- Pin it to the foot of the window, over the box and the line (as built): the menu covers Add.
- Open it as a sheet from the foot of the window: a new kind of surface the PM never named.

### 6. Cost to people part way through
A person with a conversation open: under the first option their next menu opens a line higher than today, with Add still in sight; under the second nothing changes; under the third every docked menu becomes a sheet. No option touches what they wrote, attached or sent, and a reply still running is untouched.

### 7. Data shape and undo
Nothing is stored under any option; it is layout in the browser. Any option can be swapped for another by a code change with no loss. Two-way.

### 8. Law and privacy
n/a: the change moves where a menu is drawn; no personal data is kept, sent or shown that was not before, so GDPR and the sending laws do not apply.

### 9. Pick and why
Pin it with its foot just above the line. It is the PM's "pins to a position that fits", and it keeps the control that opened the menu, and its tint, in sight. It differs a little from the build, which pins the foot to the window's foot and covers the line, so the build task stays open: the docked placement must measure the line's top, not the window's foot. In the undocked box, menus still open downward as the rule says.
Pre-mortem: it is 3 months later and this failed because, on a very short window, the room above the line is smaller than three rows and the menu is a sliver. Guard: the menu scrolls inside itself as the rule says, and it may cover the conversation above the box, which holds nothing the person is using while the menu is open; the proof uses a short window.

### 10. Proof that it works
Given Grace has a conversation open with the bar docked, in a window 600 pixels tall
When she presses Add on the line under the box
Then the Add menu's bottom edge sits above the top of that line, Add stays visible with its tint, and when the menu is taller than the room above the line it scrolls inside itself

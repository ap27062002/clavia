---
id: dec.2026-11-29.b-the-playbook-link-page-is-its-own-page
kind: decision
title: The Playbook link page is a page of its own with Home, not a canvas closed back to the list
status: agreed
---

# The Playbook link page is a page of its own with Home, not a canvas closed back to the list

## 1. Question
Atlas LB-1168 asks whether a playbook's link page, `/playbooks/<name>/details`, is a canvas opened
from a list — with a Close control that closes it and goes to the Playbooks list — or a page of its
own whose lead control is Home, outside the canvas rules. The rule
canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list named the link page as one opened
full screen "from a list or from its link", and canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen
and canvas.open-playbook.r.a-list-opens-it-full-screen said the same words, so the book read the link
page as a canvas the list opened. The code has always drawn the link page as a page of its own, with
Home and no Close, through one lead-button helper (fe:clavia/artifact/viewers/leadButton.ts "if (open.page) return open.fromList ? { label: 'Back', icon: 'back' } : { label: 'Home', icon: 'home' }").
Engineering settled it on LB-1168: this is a standard-UI point, two-way, and no person on the PM team
needs to answer it.

## 2. Choice

```decision
id: dec.2026-11-29.b-the-playbook-link-page-is-its-own-page
question: Is a playbook's link page a canvas opened from a list, closed back to the Playbooks list, or a page of its own with Home?
options: [the Playbook link page stays a page of its own with Home, so the canvas rules that speak of a playbook opened from a list no longer name it | it is a canvas opened from a list like the Playbooks address, with a Close control that goes to the Playbooks list]
chosen: the Playbook link page stays a page of its own with Home, so the canvas rules that speak of a playbook opened from a list no longer name it
reason: engineering (Harshal Kotti) on Atlas LB-1168, 2026-11-29: the link page is its own page, drawn with Home rather than a Close control, and the canvas rules that close a playbook opened from a list speak of the list alone. LB-1335, decided by the same person the same day, fixes where that Home goes: the Playbooks list, as dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list settled. The words that named the link page as a canvas opened from a list are removed from the three rules and the one screen-text row; nothing else about the link page, its Home control or its address changes
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-29)
date: 2026-11-29
answers: []
changes: [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, canvas.close.t.close, canvas.close.t.back, canvas.f.from-list, canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas, canvas.open-playbook.r.a-list-opens-it-full-screen]
supersedes: dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list, on the link page's wording only
may_change_if: the PM wants a playbook's link page to be a canvas with a Close control of its own
```

## 3. Why
**Not a one-way door.** Nothing is stored, sent or deleted: the link page, its address and its Home
control already are what this says, and the ruling is undone by writing the words back.

**What changes.** Three rules and one screen-text row drop the words that named the link page as a
playbook opened "from a list or from its link"; the words "from a list" keep their meaning on both
sides of that edit, so a playbook opened from the Playbooks address or from a project page's item is
still one opened from a list. The words "from its link" go, and with them the reading that the link
page is a full-screen canvas whose Close returns to the list. The rule
canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list keeps
This decision supersedes dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list on
the link page's wording only. That decision keeps what it settled that this ruling does not touch: the
link page's lead control keeps the word Home, and Home goes to the Playbooks list. Its own `changes:`
named the same three rows, and they now name this decision.

**What does not change.** The link page stays a page of its own with no rail
(screen.playbook-details-page), read-only, reached at `/playbooks/<link name>/details`
(obj-lb-playbook.r.a-link-opens-one-playbook); its lead control keeps the word Home, and Home still
goes to the Playbooks list as dec.2026-11-29.a settled. The list's own canvas is untouched: Back to
Playbooks and Close behave exactly as canvas.close.t.back and canvas.close.t.close still say.
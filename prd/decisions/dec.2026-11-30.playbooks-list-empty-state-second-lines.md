---
id: dec.2026-11-30.playbooks-list-empty-state-second-lines
kind: decision
title: Each empty view of the Playbooks list says, under its title, what would fill it
status: agreed
---

# Each empty view of the Playbooks list says, under its title, what would fill it

## 1. Question
The Playbooks list draws a second line under each empty view's title, and the book held only the
titles (Atlas LB-1282, filed as a PM question because the words were the code's own). Does that
second line stand for all four views, and does the Intake list's own empty wording stand with them?

## 2. Choice

```decision
id: dec.2026-11-30.playbooks-list-empty-state-second-lines
question: Do the Playbooks list's four empty-view second lines stand, and does the Intake list's empty wording stand with them?
options: [the four Playbooks lines stand word for word, and the Intake list's empty titles and lines stand as the code draws them | the Playbooks lines go and each empty view keeps only its title | the Playbooks lines change: other words, to be named]
chosen: the four Playbooks lines stand word for word, and the Intake list's empty titles and lines stand as the code draws them
reason: engineering decided this on Atlas LB-1282 (Harshal Kotti, 2026-11-30). The words are the ones the enterprise chat's Playbooks page says when it has none (fe:clavia/playbooks/PlaybooksListScreen.tsx "With no status chosen, every tab says what the enterprise chat's Playbooks page says when"), and the status views are this app's own; the Intake list's five empty views already say what each view means (fe:clavia/intake/IntakeListScreen.tsx "No open requests. Everything the business asked for is done."), so nothing on screen moves and the book catches up with it. The ticket was filed as a PM question, and this decision closes it
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it, screen.playbooks-list-screen, screen.intake-list, feat.playbooks-list.scope.status-filter, feat.intake-list.scope.views]
may_change_if: the PM wants other words under an empty view, on either list
```

## 3. Why
Nothing about what is stored, who may see a playbook or a request, or what a write does moves: the
words are drawn when a view holds no row, and the titles already stood in the book. What is new is
that the four Playbooks second lines and the Intake list's titles and lines are written down where a
test can read them, so a change of wording is a change of the book first. The Playbooks lines are the
enterprise chat's own words; the status views' three are this app's. The Intake list says a different
thing per view, including the two views that cannot speak about "you" when nobody is signed in, and a
filtered list that matches nothing is not an empty view at all (LB-185): it says what narrowed the
list and offers Clear filters.
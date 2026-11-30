---
id: chg.2026-11-30.playbooks-empty-view-second-lines
kind: change
title: Every empty view of the Playbooks list says, under its title, what would fill it, and the Intake list's empty wording is written down
slice: slice.lb-1282-playbooks-empty-view-lines
status: open
---

# Every empty view of the Playbooks list says, under its title, what would fill it, and the Intake list's empty wording is written down

## 1. Why
Atlas LB-1282 found the Playbooks list drawing a second line under each empty view's title, and the
Intake list drawing its own titles and lines, with no book row holding either; engineering decided on
2026-11-30 (Harshal Kotti) that the words stand, carried by
dec.2026-11-30.playbooks-list-empty-state-second-lines. The code already draws them, so this holds the
book fix alone: no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it | added | part-2-playbooks/obj-lb-playbook/00-about.md | the four second lines, one per empty view; why: gap rule-differs:obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it.lb-1282, t.01, d.01 |
| obj-lb-playbook.x.an-archived-view-with-nothing-in-it | added | part-2-playbooks/obj-lb-playbook/00-about.md | the rule's example; why: t.01 |
| screen.playbooks-list-screen | changed | screens/part-2-playbooks.md | its Empty bullet now holds the four second lines word for word under their titles; why: d.01, t.01 |
| screen.intake-list | changed | screens/part-4-requests.md | its where cell now holds the empty title and line of every view; why: gap rule-differs:screen.intake-list.lb-1282, t.02, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.playbooks-empty-view-second-lines
why: LB-1282, engineering decided on 2026-11-30 that the four Playbooks second lines and the Intake list's empty wording stand
bug: bug.playbooks-empty-view-second-lines
decisions: [dec.2026-11-30.playbooks-list-empty-state-second-lines]
added: [obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it, obj-lb-playbook.x.an-archived-view-with-nothing-in-it]
changed: [screen.playbooks-list-screen, screen.intake-list]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it · An empty view of the Playbooks list says, under its title, what would fill it
**While** no playbook is drawn, **the system shall** show, under the view's title, "Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews" when no status is chosen, "Nothing is published yet. Publish a draft and reviews will start using it." under Published, "No drafts. New Playbook starts one." under Draft, and "Nothing is archived." under Archived.

### screens/part-2-playbooks.md, Controls

- **Empty:** with no status chosen, "Create a Playbook" with the second line "Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews", and New Playbook; under a status, "Nothing published" with "Nothing is published yet. Publish a draft and reviews will start using it.", "No drafts" with "No drafts. New Playbook starts one.", or "Nothing archived" with "Nothing is archived."; a search that finds nothing says "No playbook matches that search." (obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it · fe:clavia/playbooks/PlaybooksListScreen.tsx "noMatchLine=").

### screens/part-4-requests.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.intake-list | Intake list | the Intake item in the nav rail, route /intake. **Empty**, each view with its own title and the line under it: Open "No open requests" / "No open requests. Everything the business asked for is done."; Assigned to Me "Nothing assigned to you" / "Nothing is with you right now."; Unassigned "Nothing unassigned" / "Every open request has someone on it."; Following "Not following anything" / "You are not following any request."; All "No requests yet" / "No requests yet. The first ask from the business will show up here."; and the two personal views with nobody signed in "You are not signed in" / "Sign in to see what is assigned to you and what you follow." A filter that leaves nothing is not an empty view: it says "No requests match these filters" / "Take a filter off, or clear them all to see every request in this view." with Clear filters (LB-185) | fe:App.tsx "element={<IntakeListScreen />}" · fe:clavia/intake/IntakeListScreen.tsx "Nothing is with you right now." · fe:clavia/intake/IntakeListScreen.tsx "Every open request has someone on it." · fe:clavia/intake/IntakeListScreen.tsx "You are not following any request." · fe:clavia/intake/IntakeListScreen.tsx "No requests match these filters" |
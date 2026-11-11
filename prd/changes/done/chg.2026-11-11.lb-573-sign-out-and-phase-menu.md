---
id: chg.2026-11-11.lb-573-sign-out-and-phase-menu
kind: change
title: Sign out from the rail, and five sections leave the menu for this phase (LB-573)
status: done
---

# Sign out from the rail, and five sections leave the menu for this phase (LB-573)

## 1. Why
Atlas LB-573 (`prd-work/pm/request-2026-11-11-lb-573-logout-and-hide-sections.md`) asks for logout and for agent, project, vault, contract and template to leave the nav bar until they come into scope. The book had no row for signing out or for the two controls at the rail's foot.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.rail.account | added | screens/part-1-chat.md | the person's row opens a small menu |
| screen.rail.account-settings | added | screens/part-1-chat.md | Settings, in that menu |
| screen.rail.sign-out | added | screens/part-1-chat.md | Sign out, in that menu |
| screen.rail.legal-admin | added | screens/part-1-chat.md | the developer's switch, which had no row |
| screen.rail.new-chat | changed | screens/part-1-chat.md | its source moved to railNav.ts |
| screen.templates-list | changed | screens/part-3-templates.md | its rail item is hidden this phase; the route stays |
| q.rail-sign-out-landing-and-unsaved-work | added | screens/part-1-chat.md | where it lands and what happens to unsaved work |
| q.rail-sign-out-browser-data | added | screens/part-1-chat.md | what stays in the browser |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-573-sign-out-and-phase-menu
why: Atlas LB-573 asks for logout and for five sections to leave the menu for this phase
decisions: []
added: [screen.rail.account, screen.rail.account-settings, screen.rail.sign-out, screen.rail.legal-admin, q.rail-sign-out-landing-and-unsaved-work, q.rail-sign-out-browser-data]
changed: [screen.rail.new-chat, screen.templates-list]
removed: []
```

The rows are on their pages.

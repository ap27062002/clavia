---
id: chg.2026-11-10.app-shell-mimic-legal-admin
kind: change
title: A rail switch to mimic the legal admin on the UI layer
slice: slice.app-shell-mimic-legal-admin
status: open
---

# A rail switch to mimic the legal admin on the UI layer

## 1. Why

Asked by Apoorva (PM) in chat, 2026-11-10: a way to walk the app as the legal admin without
swapping accounts, for development and demos. A switch at the rail's foot sets
`clavia.mimic-legal-admin` in sessionStorage (a reload keeps it, closing the tab forgets it);
while it is on, `useSignedInUser` widens the session's roles and teams with the Legal team
(`LEGAL_TEAM_ID`), the Teams-by-Roles Admin role (`TEAM_ADMIN_ROLE_ID`) and the workspace Admin
roles (`ADMIN_ROLE_IDS`), so every screen test that reads the hook answers as it would for a
real legal admin.

UI layer only. The automations read the real session and refuse what it may not do; no server
check is touched. The fix is app/src only: `fe:data/mimicLegalAdmin.ts` (new),
`fe:data/signedInUser.ts`, `fe:data/index.ts`, `fe:clavia/Shell.tsx`, `fe:clavia/icons.tsx`,
`fe:clavia/clavia.css`. No backend change.

## 2. Rows

No book row is added, changed or removed: the switch is a dev affordance, not product
behaviour, and the book's who-may rules keep their text and their server enforcement.

| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-10.app-shell-mimic-legal-admin
why: the PM asked for a dev switch to walk the app's UI as the legal admin
decisions: []
added: []
changed: []
removed: []
```

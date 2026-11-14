---
id: chg.2026-11-11.lb-573-slice
kind: change
title: Sign out from the rail, and five sections leave the menu for this phase (LB-573)
slice: slice.rail-sign-out-and-phase-menu
status: open
---

# Sign out from the rail, and five sections leave the menu for this phase (LB-573)

## 1. Why
Atlas LB-573 asks for logout and for five sections to leave the nav bar. The rows are in the book through chg.2026-11-11.lb-573-sign-out-and-phase-menu. The build touches app/src only. Sign out is the simplest platform logout; two questions stay open for the PM, one of them a privacy door about what stays in the browser (o.01, o.02).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.rail | changed | screens/part-1-chat.md | target text kept: three entries, five hidden for this phase; why: rule-differs:screen.rail.phase-menu, d.01, t.01 |
| screen.rail.account | changed | screens/part-1-chat.md | target text kept: opens the menu; why: d.02, t.02 |
| screen.rail.account-settings | changed | screens/part-1-chat.md | target text kept: Settings in the menu; why: t.02 |
| screen.rail.sign-out | changed | screens/part-1-chat.md | target text kept: ends the session and loads the sign-in page; why: missing-screen-control:screen.rail.sign-out, d.03, t.03 |
| screen.templates-list | changed | screens/part-3-templates.md | target text kept: its rail item is hidden, its route stays; why: t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-573-slice
why: Atlas LB-573 asks for logout and for five sections to leave the menu for this phase
decisions: [dec.2026-11-14.sign-out-keeps-every-browser-value, dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure]
added: []
changed: [screen.rail, screen.rail.account, screen.rail.account-settings, screen.rail.sign-out, screen.templates-list]
removed: []
```

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account | the signed-in person's face and name; the face alone when the rail is folded | the very foot of the rail | no action: opens a small menu holding screen.rail.account-settings and screen.rail.sign-out, as the prototype's account card does (proto:src/app.js "function accountCard(anchor) {"), without its usage meter and Connectors row. Until Atlas LB-573 it went straight to Settings. It is off while a sign-out is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "onClick={menu.toggle}" |
| screen.rail.account-settings | Settings | the first row of the menu screen.rail.account opens | no action: navigates to /settings | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" |
| screen.rail.sign-out | Sign out | the last row of the menu screen.rail.account opens (proto:src/app.js "row('Sign out', 'out', () => toast('Signed out.'))") | no action: asks the platform to end the session and then loads the app's own sign-in page, with no return address (Atlas LB-573 asks for logout). A session that had already ended counts as signed out and lands the same way. Any other failure stays on the page, signed in, and says Could not sign out. Try again. Where it lands, unsaved work and what stays in the browser are open under q.rail-sign-out-landing-and-unsaved-work and q.rail-sign-out-browser-data; this row is the simplest platform logout until they are answered | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Sign out'" · fe:clavia/signOut.ts "return `${base}/login`" |

The other rows are on their pages in this PR.

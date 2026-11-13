---
id: chg.2026-11-13.lb-652-account-menu-look-build
kind: change
title: The account menu wears the rail's dark green, and says Log Out
slice: slice.lb-652-account-menu-look
status: open
skill_version: git:a264ba28 files:829bc25f
---

# The account menu wears the rail's dark green, and says Log Out

## 1. Why
LB-652. The rows are in the book (chg.2026-11-13.lb-652-account-menu-look); the code follows them on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.rail.account | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.rail.account.white-menu, t.01, t.02, t.03, t.09 |
| screen.rail.account-settings | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.rail.account-settings.sliders-icon, t.04 |
| screen.rail.sign-out | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.rail.sign-out.says-sign-out, t.05, t.06, t.07, t.08 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-652-account-menu-look-build
why: the rail's account menu follows screen.rail.account, screen.rail.account-settings and screen.rail.sign-out
decisions: []
added: []
changed: [screen.rail.account, screen.rail.account-settings, screen.rail.sign-out]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account | the signed-in person's face and name, then a chevron that points down, and up while the menu is open; the face alone, with no chevron, when the rail is folded | the very foot of the rail | no action: opens a small menu just above the row, in the rail's own dark green, with the person's name on its first line and then screen.rail.account-settings and screen.rail.sign-out (Atlas LB-652, q.rail-account-menu-look). The prototype's account card (proto:src/app.js "function accountCard(anchor) {") also has a usage meter and a Connectors row, which this menu leaves out. Until LB-652 the menu was white, with no name on top and no chevron on the row. Until Atlas LB-573 the row went straight to Settings. It is off while a sign-out is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "onClick={menu.toggle}" · fe:clavia/RailUser.tsx "head={name}" · fe:clavia/RailUser.tsx "rail-user-chev" |
| screen.rail.account-settings | Settings, with a cog | the first row of the menu screen.rail.account opens, under the person's name | no action: navigates to /settings. Until Atlas LB-652 its icon was sliders | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" · fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" |
| screen.rail.sign-out | Log Out, with the exit icon | the last row of the menu screen.rail.account opens; the prototype calls it Sign out (proto:src/app.js "row('Sign out', 'out', () => toast('Signed out.'))"), and Atlas LB-652 names it Log Out | no action: saves what every open playbook and document holds unsaved, and asks Log out with the words Are you sure you want to log out?, with Cancel and Log out, in the app's own dialog (q.rail-sign-out-landing-and-unsaved-work). Cancel stays, signed in, with the saves kept. Log out sends any playbook delete still in its Undo window, waits up to 5 seconds for the saves, asks the platform to end the session, and then loads the app's own sign-in page in place of the page, with no return address (Atlas LB-573 asks for logout). A save that fails stays on the page, signed in, and says Some changes could not be saved, so you are still logged in. Try again. A session that had already ended counts as signed out and lands the same way. Any other failure stays on the page, signed in, and says Could not log out. Try again. What the app keeps in the browser stays (q.rail-sign-out-browser-data). Until Atlas LB-652 the row, the dialog and both messages said sign out instead of log out | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Log Out'" · fe:clavia/RailUser.tsx "Are you sure you want to log out?" · fe:clavia/unsavedWork.ts "export async function saveAllUnsavedWork" · fe:clavia/signOut.ts "return `${base}/login`" |

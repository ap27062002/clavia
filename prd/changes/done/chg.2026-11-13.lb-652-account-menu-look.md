---
id: chg.2026-11-13.lb-652-account-menu-look
kind: change
title: The account menu wears the rail's dark green, and says Log Out (LB-652)
status: done
---

# The account menu wears the rail's dark green, and says Log Out (LB-652)

## 1. Why
Atlas LB-652, raised by the PM team: "For logout button we want diffferent UI." Its screenshots show the menu as it is, a white popover with Settings (a sliders icon) and Sign out, and the menu wanted: the rail's own dark green, just above the person's row at the foot of the rail, the person's name on top, then Settings with a cog and Log Out with the exit icon, and a chevron on the row that points up while the menu is open. The ticket's words are recorded as the answer to q.rail-account-menu-look. Only the words and the look change: Log Out saves, asks, ends the session and lands on the sign-in page as before (q.rail-sign-out-landing-and-unsaved-work). Sujal Aggarwal took the ticket on 2026-11-13. The build is slice.lb-652-account-menu-look. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.rail-account-menu-look | added | screens/part-1-chat.md | the question, answered from the ticket; why: request |
| screen.rail.account | changed | screens/part-1-chat.md | the menu is dark green, above the row, with the person's name on top; the row shows a chevron; why: request |
| screen.rail.account-settings | changed | screens/part-1-chat.md | Settings has a cog; why: request |
| screen.rail.sign-out | changed | screens/part-1-chat.md | the row says Log Out, and the dialog and the two failure messages say log out; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-652-account-menu-look
why: LB-652, a different look for the account menu and its Log Out
decisions: []
added: [q.rail-account-menu-look]
changed: [screen.rail.account, screen.rail.account-settings, screen.rail.sign-out]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account | the signed-in person's face and name, then a chevron that points down, and up while the menu is open; the face alone, with no chevron, when the rail is folded | the very foot of the rail | no action: opens a small menu just above the row, in the rail's own dark green, with the person's name on its first line and then screen.rail.account-settings and screen.rail.sign-out (Atlas LB-652, q.rail-account-menu-look). The prototype's account card (proto:src/app.js "function accountCard(anchor) {") also has a usage meter and a Connectors row, which this menu leaves out. Until LB-652 the menu was white, with no name on top and no chevron on the row. Until Atlas LB-573 the row went straight to Settings. It is off while a sign-out is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "onClick={menu.toggle}" · fe:clavia/RailUser.tsx "head={name}" · fe:clavia/RailUser.tsx "rail-user-chev" |
| screen.rail.account-settings | Settings, with a cog | the first row of the menu screen.rail.account opens, under the person's name | no action: navigates to /settings. Until Atlas LB-652 its icon was sliders | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" · fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" |
| screen.rail.sign-out | Log Out, with the exit icon | the last row of the menu screen.rail.account opens; the prototype calls it Sign out (proto:src/app.js "row('Sign out', 'out', () => toast('Signed out.'))"), and Atlas LB-652 names it Log Out | no action: saves what every open playbook and document holds unsaved, and asks Log out with the words Are you sure you want to log out?, with Cancel and Log out, in the app's own dialog (q.rail-sign-out-landing-and-unsaved-work). Cancel stays, signed in, with the saves kept. Log out sends any playbook delete still in its Undo window, waits up to 5 seconds for the saves, asks the platform to end the session, and then loads the app's own sign-in page in place of the page, with no return address (Atlas LB-573 asks for logout). A save that fails stays on the page, signed in, and says Some changes could not be saved, so you are still logged in. Try again. A session that had already ended counts as signed out and lands the same way. Any other failure stays on the page, signed in, and says Could not log out. Try again. What the app keeps in the browser stays (q.rail-sign-out-browser-data). Until Atlas LB-652 the row, the dialog and both messages said sign out instead of log out | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Log Out'" · fe:clavia/RailUser.tsx "Are you sure you want to log out?" · fe:clavia/unsavedWork.ts "export async function saveAllUnsavedWork" · fe:clavia/signOut.ts "return `${base}/login`" |

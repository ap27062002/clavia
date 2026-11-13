---
slice: slice.lb-652-account-menu-look
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-652
made_at: 2026-11-13T16:45:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.lb-652-account-menu-look
skill_version: git:a264ba28 files:829bc25f
---

# Today: the account menu wears the rail's dark green, and says Log Out

Read on branch fix/lb-652-account-menu. On main the person's row at the foot of the rail showed their face and name and
opened a white popover (the shared WaysMenu) with Settings, drawn with the sliders icon, and Sign out; the confirm dialog
and the two failure messages said sign out. On this branch the same WaysMenu takes three optional props (a head line, a
class name, and opening from the anchor's left edge), and RailUser uses them: the menu is drawn in the rail's dark green
above the row, the person's name heads it, Settings has a new cog icon, the last row says Log Out, and the row shows a
chevron that turns up while the menu is open. What Log Out does (save, ask, end the session, land on sign-in) is unchanged.

## 1. The ask
> For logout button we want diffferent UI.

(Atlas LB-652, raised by the PM team, with a screenshot of the menu as it is and one of the menu wanted; Sujal Aggarwal took it on 13 Nov 2026.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.rail.account.white-menu | rule-differs | screen.rail.account | the person's row shows only their face and name, and opens a white popover with no name on top |
| rule-differs:screen.rail.account-settings.sliders-icon | rule-differs | screen.rail.account-settings | Settings shows the sliders icon |
| rule-differs:screen.rail.sign-out.says-sign-out | rule-differs | screen.rail.sign-out | the row, the dialog and both failure messages say sign out |

Seeds given to find_touched.py: screen.rail.account, screen.rail.account-settings, screen.rail.sign-out (the gap rows' own book ids are the same three).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.rail.account | screens/part-1-chat.md | changes | seed | t.01, t.02, t.03, t.09 |
| screen.rail.account-settings | screens/part-1-chat.md | changes | seed | t.04 |
| screen.rail.sign-out | screens/part-1-chat.md | changes | seed | t.05, t.06, t.07, t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/RailUser.tsx | n/a | n/a | yes | the person's row with its chevron, the account menu (head, class, left-aligned), Log Out, the dialog and the toasts |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | WaysMenu gains optional head, className and alignLeft; their defaults keep every other menu as before |
| fe:clavia/icons.tsx | n/a | n/a | yes | the new gear NavIcon |
| fe:clavia/clavia.css | n/a | n/a | yes | the dark account menu (.rail-acct-menu) and the row's chevron (.rail-user-chev) |
| fe:clavia/signOut.ts | n/a | n/a | yes | unchanged: the sign-in page Log Out lands on |
| fe:clavia/unsavedWork.ts | n/a | n/a | yes | unchanged: the saves Log Out runs first |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The account menu's first line is the signed-in person's name, which is not a menu row. | screen.rail.account | fe:clavia/RailUser.tsx "says whose it is, and sits above the person's row" | yes |
| t.02 | The person's row shows a chevron, which turns to point up while the menu is open, and is hidden when the rail is folded. | screen.rail.account | fe:clavia/clavia.css "points down, and up while the account menu is open above it (LB-652)" | yes |
| t.03 | The account menu is drawn in the rail's dark green. | screen.rail.account | fe:clavia/clavia.css "background: var(--cv-rail-bg-active-solid);" | yes |
| t.04 | Settings is drawn with a cog. | screen.rail.account-settings | fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" | yes |
| t.05 | The menu's last row says Log Out. | screen.rail.sign-out | fe:clavia/RailUser.tsx "name: 'Log Out'" | yes |
| t.06 | The confirm dialog asks Are you sure you want to log out?, titled and confirmed Log out. | screen.rail.sign-out | fe:clavia/RailUser.tsx "Are you sure you want to log out?" | yes |
| t.07 | A failed save says the person is still logged in, and any other failure says Could not log out. Try again. | screen.rail.sign-out | fe:clavia/RailUser.tsx "Some changes could not be saved, so you are still logged in. Try again." | yes |
| t.08 | Log Out still ends the session as before, and a session that had already ended lands on the sign-in page the same way. | screen.rail.sign-out | fe:clavia/RailUser.tsx "if (sessionAlreadyOver(error)) return toLogin()" | yes |
| t.09 | The menu opens from the row's left edge, and above it when there is no room below; every other WaysMenu keeps its right-edge opening. | screen.rail.account | fe:clavia/shared/Menus.tsx "const el = usePopover(anchor, onClose, !alignLeft, undefined, span)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the change stores nothing | 0 |
| used-by | grep for WaysMenu in app/src: RailUser, CommentsPane, IntakeListScreen, intake/common, NewPlaybookDialog, PlaybookView, ProjectsListScreen, RequestDetailPage and NewTemplateDialog; none passes head, className or alignLeft, so each draws as before. grep for rail-acct-menu, pb-ways-head and alignLeft: only RailUser, Menus.tsx and clavia.css | 0 |
| history | no history row | 0 |
| timer | none | 0 |
| shared-code | WaysMenu and usePopover are shared; the new props default to the old behaviour (alignLeft false keeps usePopover's right-edge argument true). The gear icon is new and used only here; the sliders icon stays for its other users | 0 |
| copy | grep for "Sign out" and "sign out" in app/src: only code comments in unsavedWork.ts, pendingDelete.ts, usePlaybookEditor.ts and LiveDocEditor.tsx, which show no words on screen | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the menu is white with no name on top, Settings has the sliders icon and every word says sign out; t.01 to t.07 and t.09 hold only on this branch. t.08 holds on main too.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

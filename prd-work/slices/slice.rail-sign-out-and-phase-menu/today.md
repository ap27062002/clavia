---
slice: slice.rail-sign-out-and-phase-menu
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb573
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-11.lb-573-sign-out-and-phase-menu
---

# Today: nobody can sign out, and the rail lists sections out of this phase

The code below is `main` before this PR (03eb1b6a). This file was written after the build, from that commit: the line asks for it first, and this PR did not do that.

## 1. The ask
> Add logout functionality and remove the sections of agent, project, vault, contract, template - Keep the sections that are only mentioned for the current phase and remove the other sections till they don't come into scope.

(Atlas LB-573, saved word for word in `prd-work/pm/request-2026-11-11-lb-573-logout-and-hide-sections.md`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.rail.sign-out | missing-screen-control | screen.rail.sign-out | the person's row goes straight to Settings, and the app has no way to sign out |
| rule-differs:screen.rail.phase-menu | rule-differs | screen.rail | the rail lists all eight sections |

Seeds given to find_touched.py: screen.rail, screen.rail.sign-out, screen.rail.account, screen.rail.account-settings, screen.templates-list.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.rail | screens/part-1-chat.md | changes | seed: what the menu lists | t.01 |
| screen.rail.account | screens/part-1-chat.md | changes | seed: the person's row | t.02 |
| screen.rail.account-settings | screens/part-1-chat.md | changes | seed: Settings moves into the menu | t.02 |
| screen.rail.sign-out | screens/part-1-chat.md | changes | seed: the new control | t.03 |
| screen.templates-list | screens/part-3-templates.md | changes | seed: its rail item goes, its route stays | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the rail, its list and its foot |
| fe:App.tsx | n/a | n/a | yes | added by reader: the routes of the five sections |
| fe:clavia/chat/planner.ts | n/a | n/a | yes | added by reader: chat cards that link into Templates and Contracts |
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | added by reader: reads the templates from their store, not through the menu |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | yes | added by reader: links into Contracts |
| fe:data/mimicLegalAdmin.ts | n/a | n/a | yes | added by reader: the Legal admin switch, kept in the tab |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The rail draws eight entries from one list, Templates among them. | screen.rail | fe:clavia/Shell.tsx "{ to: '/templates', label: 'Templates', icon: 'templates' }," | no |
| t.02 | Pressing the signed-in person's row goes straight to Settings. | screen.rail.account | fe:clavia/Shell.tsx "<button className=\"rail-user\" type=\"button\" onClick={() => navigate('/settings')} title=\"Settings\">" | no |
| t.03 | The rail's foot holds only the Legal admin switch and the person's row; nothing in the shell ends a session. A search of Shell.tsx for logout finds nothing. | screen.rail.sign-out | fe:clavia/Shell.tsx "<span className=\"rail-item-label\">Legal admin</span>" | no |
| t.04 | Templates has its own route, which does not depend on the menu. | screen.templates-list | fe:App.tsx "element={<TemplatesScreen />}" | yes |
| t.05 | A chat card links straight to a template's Use page. | screen.templates-list | fe:clavia/chat/planner.ts "href: '/templates/mutual-nda/use'" | yes |
| t.06 | The request form reads the templates from their store. | screen.templates-list | fe:clavia/intake/RequestForm.tsx "const all = useTemplateStore((s) => s.templates)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the menu and the session store no ids in any record | 0 |
| used-by | grep in app/src for navigate, to= and href into /templates, /agents, /vault, /requests and /projects, outside their own folders | 2 |
| history | signing out writes no history row in the app | 0 |
| timer | none in the shell | 0 |
| shared-code | the SDK's useLogout and its logout response hooks, read in node_modules, outside the code roots; nothing inside the roots shares a sign-out | 0 |
| copy | grep for localStorage and sessionStorage in app/src: the browser's copies | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | chat cards | Templates | `href` | nothing, as long as the route stays | screen.templates-list | fe:clavia/chat/planner.ts "href: '/templates/mutual-nda/use'" |
| h.02 | used-by | Review | Contracts | `Link to` | nothing, as long as the route stays | screen.rail | fe:clavia/screens/ReviewScreen.tsx "<Link to=\"/requests\"" |
| h.03 | copy | sign-out | the browser's copies | sessionStorage | the Legal admin switch outlives a sign-out in the same tab | screen.rail.sign-out | fe:data/mimicLegalAdmin.ts "const STORAGE_KEY = 'clavia.mimic-legal-admin'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.rail | three entries, five hidden for this phase | eight entries | wrong-fact |
| d.02 | t.02 | screen.rail.account | opens a menu | goes straight to Settings | wrong-fact |
| d.03 | t.03 | screen.rail.sign-out | Sign out ends the session | no control | wrong-fact |

## 7. Already true?
Answer: no
- The menu still lists all eight (t.01), and nothing signs out (t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Where Sign out lands, and what happens to unsaved work (q.rail-sign-out-landing-and-unsaved-work). | no | t.03 |
| o.02 | Whether signing out clears what the app keeps in the browser, a privacy door (q.rail-sign-out-browser-data). | yes | t.03 |

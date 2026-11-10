---
slice: slice.playbook-create-screen-sharepoint-own-connection
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb478
made_at: 2026-11-10T16:30:00Z
status: draft
slice_kind: bug
---

# Today: Connect SharePoint in the + menu never finds the person's own connection, and makes a new one on each click

The + menu was read on `main` before PR #457 (origin/main 12858b89, 2026-11-10). The quotes are on the PR
branch: `lookup()` in composerPlatform.ts still maps every object to `o.properties` (right for an ENTITY
lookup), and the SharePoint row now reads the CONNECTION lookup through `readConnectionRows` instead.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-create-screen.add-from-sharepoint.own-connection | rule-differs | screen.playbook-create-screen.add-from-sharepoint | the CONNECTION lookup was read as if each row's fields sat under properties, and only its first 50 rows with no owner filter, so the person's own connection was never found; with no token the row read Connect SharePoint and each click made another connection on the platform (LB-478) |

Seeds given to find_touched.py: the gap row's screen.playbook-create-screen.add-from-sharepoint (Atlas LB-478,
Naman Kumar, 4 Nov: Nishtha had 10 SharePoint connections, Apoorva 2).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-create-screen.add-from-sharepoint | screens/part-2-playbooks.md | changes | seed and gap row; written into the book by this PR (prd-work/findings.md f.sharepoint-own-connection-never-found), the code must follow it | t.01, t.02, t.03, t.04 |
| screen.playbook-create-screen | screens/part-2-playbooks.md | reads | added by reader: the Build with AI page whose ask box holds the + menu; its error state now names the no-token row | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/composerPlatform.ts | n/a | n/a | yes | added by reader: `lookup()` and the platform automation lookup, both ENTITY reads under `properties` |
| fe:data/sharePoint.ts | n/a | n/a | yes | added by reader: the connection query, `ownConnection`, the row state and its words |
| fe:clavia/chat/useSharePoint.ts | n/a | n/a | yes | added by reader: the hook that reads the connection, its token, and opens the connect popup |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the + menu row that calls `sp.connect()` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On main the SharePoint connection was read through `lookup()`, which maps each answered object to its `properties`; a CONNECTION lookup answers its fields at the top of the object, so every row came back empty and no connection was ever the person's own. | screen.playbook-create-screen.add-from-sharepoint | fe:data/composerPlatform.ts "return (answer.response?.objects ?? []).map((o) => o.properties ?? {})" | no |
| t.02 | On main the lookup asked for the first 50 active SharePoint connections of the whole tenant, with no owner in its filter (orbit has 52); on the PR branch it asks only for the signed-in person's own, page after page. | screen.playbook-create-screen.add-from-sharepoint | fe:data/sharePoint.ts "{ field: 'oUId', op: 'EQUAL', values: [" | no |
| t.03 | On main any state with no token drew Connect SharePoint, and a click opens the platform's connect popup, which makes a new connection; on the PR branch only a lookup that found none draws Connect SharePoint. | screen.playbook-create-screen.add-from-sharepoint | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" | no |
| t.04 | On the PR branch a connection of the person's own that gives no token, or a lookup that fails, draws the row greyed as SharePoint isn’t available. | screen.playbook-create-screen.add-from-sharepoint | fe:data/sharePoint.ts "if (s.connection === 'failed' \|\| !s.token) return 'unavailable'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the row keeps nothing of this app's; a connection is made on the platform by its connect popup | 0 |
| used-by | grep for `lookup(` and `useSharePoint(` in app/src: `lookup()` also reads platform automations and agent tools (ENTITY lookups, unchanged); `useSharePoint` is called only by Composer | 1 |
| history | the row writes no history row | 0 |
| timer | none | 0 |
| shared-code | Composer is shared by PlaybookCreateScreen, CopilotDock, AssistantScreen, ThreadScreen and ProjectPage; the + menu's SharePoint row is drawn where it has a copilot | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the SharePoint row | `lookup()` | composerPlatform.ts | changing `lookup()` itself would break the ENTITY reads of platform automations and agent tools; the PR adds `lookupAnswer` and leaves `lookup()` as it was | screen.playbook-create-screen.add-from-sharepoint | fe:data/composerPlatform.ts "return (answer.response?.objects ?? []).map((o) => o.properties ?? {})" |
| h.02 | shared-code | the + menu | every copilot composer | Composer.tsx | the same row shows in the playbook chat and the other copilot boxes, so the fix reaches them too | screen.playbook-create-screen.add-from-sharepoint | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | screen.playbook-create-screen.add-from-sharepoint | before LB-478 nothing: the + menu was built from prd-work/pm/request-2026-10-31-composer-plus-menu.md with no screen row; now only the person's own active connections are looked up, and a no-token connection greys the row | the person's own connection was never found, and every click made another connection | missing-in-book |

## 7. Already true?
Answer: no
- The row never found the person's own connection (t.01, t.02) and offered Connect SharePoint on every no-token state (t.03). Before LB-478 the book had no row for it (d.01): a book bug, fixed in the same PR by screen.playbook-create-screen.add-from-sharepoint and the screen's error state.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open on the book pages. The final words of the no-token row wait on the PM (prd-work/findings.md
f.sharepoint-no-token-words, a doubt for Apoorva Ankit); the words shipped are Naman Kumar's, the recommended option.

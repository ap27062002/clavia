---
slice: slice.lb-1986-review-tables-list-foundation
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1986
made_at: 2026-12-02T09:05:00Z
status: draft
slice_kind: bug
---

# Today: nothing of the Review Tables list exists in the app

The code was read on origin/main (c636c2a4a).

## 1. The ask
> Review Tables 1: shell, sample data and the list page

(Atlas LB-1986, parent LB-1985.) Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six
tickets under LB-1985, matching the prototype completely, with the backend hard coded in the app; where the book says
nothing about, or differs from, a control the prototype shows, the book changes to fit the prototype
(decided_by Harshal Kotti).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.review-tables-list.scope.menu-item.lb-1986 | rule-differs | feat.review-tables-list.scope.menu-item | no Review Tables rail item exists |
| rule-differs:screen.review-tables-list.lb-1986 | rule-differs | screen.review-tables-list | no Review Tables list screen exists |
| rule-differs:legal-review-table.r.for-the-legal-team-only.lb-1986 | rule-differs | legal-review-table.r.for-the-legal-team-only | nothing shows or hides Review Tables by side and level, because no Review Tables screen exists |

Seeds given to find_touched.py: feat.review-tables-list.scope.menu-item, screen.review-tables-list,
legal-review-table.r.for-the-legal-team-only.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.review-tables-list.scope.menu-item | part-10-review-tables/feature-review-tables-list.md | reads | seed: the rail item after the Repository, Legal roles only; the code must follow it | t.01, t.02 |
| feat.review-tables-list.scope.layout | part-10-review-tables/feature-review-tables-list.md | reads | the page frame the build draws: header, toolbar, table | t.02 |
| feat.review-tables-list.scope.new-review-table-menu | part-10-review-tables/feature-review-tables-list.md | reads | New review table opens its two-way menu; the build draws it | t.05 |
| feat.review-tables-list.scope.status-view | part-10-review-tables/feature-review-tables-list.md | reads | the status view and its counts; the build draws it | t.06 |
| feat.review-tables-list.scope.owner-filter | part-10-review-tables/feature-review-tables-list.md | reads | the Owner menu with its search; the build draws it | t.06 |
| feat.review-tables-list.scope.add-filter | part-10-review-tables/feature-review-tables-list.md | reads | + Add filter › Last updated; the build draws it | t.06 |
| feat.review-tables-list.scope.search | part-10-review-tables/feature-review-tables-list.md | reads | the search box; the build draws it | t.06 |
| feat.review-tables-list.scope.table | part-10-review-tables/feature-review-tables-list.md | reads | the six columns and the N new mark; the build draws it | t.07 |
| feat.review-tables-list.scope.sort | part-10-review-tables/feature-review-tables-list.md | reads | the default sort and the heading sorts; the build draws it | t.07 |
| feat.review-tables-list.scope.row-menu | part-10-review-tables/feature-review-tables-list.md | reads | the row ⋯ and its items per role; the build draws it | t.08 |
| feat.review-tables-list.scope.empty-states | part-10-review-tables/feature-review-tables-list.md | reads | the four empty states; the build draws them | t.09 |
| feat.review-tables-list.scope.source-column | part-10-review-tables/feature-review-tables-list.md | reads | the Source column's words; the build draws it | t.07 |
| legal-review-table.r.for-the-legal-team-only | part-10-review-tables/legal-review-table/00-about.md | reads | seed: the item and the page are for Legal roles only | t.02 |
| legal-review-table.r.who-sees-which-tables-on-the-list | part-10-review-tables/legal-review-table/00-about.md | reads | what the sample reader may see; the build follows it | t.03 |
| legal-review-table.r.archived-tables-only-for-owner-and-legal-admins | part-10-review-tables/legal-review-table/00-about.md | reads | the Archived view is offered to the owner and Legal Admins only | t.03 |
| legal-review-table.r.single-choice-menu-all-status-default | part-10-review-tables/legal-review-table/00-about.md | reads | All status is the default view | t.06 |
| legal-review-table.r.button-reads-chosen-view-active | part-10-review-tables/legal-review-table/00-about.md | reads | the button reads the chosen view | t.06 |
| legal-review-table.r.opens-menu-search-box-owners-tables | part-10-review-tables/legal-review-table/00-about.md | reads | the Owner menu's own search and order | t.06 |
| legal-review-table.r.multi-select-several-ticks-mean-status | part-10-review-tables/legal-review-table/00-about.md | reads | Owner ticks mean OR, combined with AND | t.06 |
| legal-review-table.r.something-ticked-button-reads-owner-matt | part-10-review-tables/legal-review-table/00-about.md | reads | the Owner button reads what is ticked | t.06 |
| legal-review-table.r.offers-last-updated-only-version-picking | part-10-review-tables/legal-review-table/00-about.md | reads | + Add filter offers Last updated only | t.06 |
| legal-review-table.r.last-updated-buckets-and-the-custom-range | part-10-review-tables/legal-review-table/00-about.md | reads | the Last updated windows | t.06 |
| legal-review-table.r.glass-opens-box-search-review-tables | part-10-review-tables/legal-review-table/00-about.md | reads | the search is a glass that opens a box | t.06 |
| legal-review-table.r.matches-table-name-owner-name-upper | part-10-review-tables/legal-review-table/00-about.md | reads | what search matches | t.06 |
| legal-review-table.r.escape-clears-combines-filters-clear-filters | part-10-review-tables/legal-review-table/00-about.md | reads | Escape clears the search | t.06 |
| legal-review-table.r.clear-filters-keeps-view-search-and-sort | part-10-review-tables/legal-review-table/00-about.md | reads | Clear filters keeps the view, search and sort | t.06 |
| legal-review-table.r.default-last-updated-newest-first | part-10-review-tables/legal-review-table/00-about.md | reads | the default sort | t.07 |
| legal-review-table.r.every-column-heading-sorts-first-click | part-10-review-tables/legal-review-table/00-about.md | reads | every heading sorts and a second click reverses | t.07 |
| legal-review-table.r.the-source-column-lists-every-way | part-10-review-tables/legal-review-table/00-about.md | reads | each Source cell lists every way, in order first used | t.07 |
| legal-review-table.r.watched-folder-marks-on-the-list | part-10-review-tables/legal-review-table/00-about.md | reads | the N new mark | t.07 |
| legal-review-table.r.the-changed-mark-on-the-list | part-10-review-tables/legal-review-table/00-about.md | reads | no changed mark | t.07 |
| legal-review-table.r.long-text-is-cut-and-shown-on-hover | part-10-review-tables/legal-review-table/00-about.md | reads | cut text shows in full on hover | t.07 |
| legal-review-table.r.dates-in-the-list | part-10-review-tables/legal-review-table/00-about.md | reads | the dates' words | t.07 |
| legal-review-table.r.a-new-table-is-highlighted-once | part-10-review-tables/legal-review-table/00-about.md | reads | a table just made is highlighted once | t.07 |
| legal-review-table.r.empty-no-review-tables-yet | part-10-review-tables/legal-review-table/00-about.md | reads | the empty state with nothing at all | t.09 |
| legal-review-table.r.empty-nothing-under-a-status | part-10-review-tables/legal-review-table/00-about.md | reads | the empty state under a status view | t.09 |
| legal-review-table.r.empty-no-review-tables-match-these-filters | part-10-review-tables/legal-review-table/00-about.md | reads | the empty state with filters on | t.09 |
| legal-review-table.r.empty-nothing-matches-the-search | part-10-review-tables/legal-review-table/00-about.md | reads | the empty state with a search | t.09 |
| legal-review-table.r.the-list-loads-as-the-intake-list-does | part-10-review-tables/legal-review-table/00-about.md | reads | loading, scrolling, address, search timing and the loading and error states | t.10 |
| legal-review-table.r.what-each-role-can-do | part-10-review-tables/legal-review-table/00-about.md | reads | which row menu item each role may use | t.08 |
| legal-review-table.r.every-control-shows-only-to-who-may | part-10-review-tables/legal-review-table/00-about.md | reads | each item shows only to who may use it | t.08 |
| screen.review-tables-list | screens/part-10-review-tables.md | changes | the row's Source and Documents order, and Start in chat's second line, are brought to the prototype | t.07, t.05 |
| screen.review-tables-list.col-source | screens/part-10-review-tables.md | changes | it says the third heading, after Status; the prototype draws it fourth | t.07 |
| screen.review-tables-list.col-documents | screens/part-10-review-tables.md | changes | it does not say its place; the prototype draws it third | t.07 |
| screen.review-tables-list.new-start-in-chat | screens/part-10-review-tables.md | changes | it holds no second line; the prototype draws one | t.05 |
| screen.rail | screens/part-10-review-tables.md | reads | the rail item's place, after the Repository | t.01 |
| screen.review-delete-dialog | screens/part-10-review-tables.md | reads | the Delete item opens it; LB-1988 builds the dialog | n/a: the dialog is another ticket's |
| dec.2026-11-30.review-tables-is-in-the-rail | decisions/dec.2026-11-30.review-tables-is-in-the-rail.md | reads | the rail item's place and who sees it | t.01 |
| dec.2026-12-02.new-review-table-has-two-ways | decisions/dec.2026-12-02.new-review-table-has-two-ways.md | reads | the New review table menu's two ways | t.05 |
| dec.2026-12-02.review-tables-follow-the-new-design | decisions/dec.2026-12-02.review-tables-follow-the-new-design.md | reads | the design's words where behaviour is unchanged | t.05, t.07 |
| fe:clavia/railNav.ts | app/src/clavia/railNav.ts | reads | added by reader: the menu the item is added to | t.01 |
| fe:App.tsx | app/src/App.tsx | reads | added by reader: the routes the page is registered under | t.02 |
| fe:data/signedInUser.ts | app/src/data/signedInUser.ts | reads | added by reader: the signed-in person's side and level | t.02 |
| fe:data/members.ts | app/src/data/members.ts | reads | added by reader: isLegalUser, the Legal test the rail uses | t.02 |
| fe:data/reviewTables.ts (new) | app/src/data/reviewTables.ts | reads | added by reader: the sample store this ticket writes | t.03, t.04 |
| fe:data/reviewTablesSample.ts (new) | app/src/data/reviewTablesSample.ts | reads | added by reader: the sample data every read answers from | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/railNav.ts | n/a | n/a | yes | ALL_NAV lists New Chat, Playbooks, Templates, Intake, Repository (legalOnly), Agents, Contracts, Projects; navFor filters legalOnly by side and level |
| fe:App.tsx | n/a | n/a | yes | the Shell routes: /playbooks, /templates, /intake, /repository behind LegalOnly, /review/* (the contract-review screen), /settings; no /review-tables |
| fe:data/members.ts | n/a | n/a | yes | isLegalUser decides the Legal roles the rail filters on |
| fe:data/signedInUser.ts | n/a | n/a | yes | the signed-in person, their roles and their side and level |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | the shared list page; this screen's frame is drawn close to the prototype instead |
| fe:clavia/shared/EmptyState.tsx | n/a | n/a | yes | the app's one empty state, used for the list's four |
| fe:clavia/icons.tsx | n/a | n/a | yes | the rail glyphs, sort arrow, more dots and search glass |
| fe:data/templates (app/src/clavia/templates/list/*) | n/a | n/a | no | skipped: the Templates list is the pattern to copy, not a file this change edits |
| be:entities/WORKFLOW_DEFINITION/* | n/a | n/a | no | skipped: no automation or object is built or read (the backend is hard coded in the app) |
| be:entities/ENTITY_TYPE/* | n/a | n/a | no | skipped: no object of this solution holds a review table |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The rail menu holds no Review Tables item: after Repository come Agents, Contracts and Projects. | feat.review-tables-list.scope.menu-item | fe:clavia/railNav.ts "{ to: '/repository', label: 'Repository', icon: 'vault', legalOnly: true }" | no |
| t.02 | No Review Tables page exists: the Shell's routes name no /review-tables, and the old /vault address opens the Repository. | screen.review-tables-list | fe:App.tsx "{/* Contracts: the module the reference once called Requests keeps its route */}" | no |
| t.03 | Nothing reads or holds a review table: no data module exists for one. | legal-review-table.r.who-sees-which-tables-on-the-list | fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE: ReadonlySet<string> = new Set(['/agents', '/requests', '/projects'])" | no |
| t.04 | The Legal test the rail uses is isLegalUser over the person's side and level. | legal-review-table.r.for-the-legal-team-only | fe:data/members.ts "export function isLegalUser(me: AccessViewer): boolean {" | yes |
| t.05 | The New review table menu does not exist, so neither do its two ways. | feat.review-tables-list.scope.new-review-table-menu | fe:clavia/railNav.ts "{ to: '/agents', label: 'Agents', icon: 'agents' }," | no |
| t.06 | The list's toolbar, its view, its Owner menu, its + Add filter and its search box do not exist. | screen.review-tables-list | fe:App.tsx "<Route path=\"/projects/:projectId\" element={<ProjectPage />} />" | no |
| t.07 | The list's six columns, its sort and its N new mark do not exist. | screen.review-tables-list | fe:App.tsx "<Route path=\"/requests/*\" element={<RequestsScreen />} />" | no |
| t.08 | The row ⋯ menu and its items per role do not exist. | screen.review-tables-list | fe:App.tsx "<Route path=\"/review/*\" element={<ReviewScreen />} />" | no |
| t.09 | The list's empty, loading and error states do not exist. | legal-review-table.r.empty-no-review-tables-yet | fe:App.tsx "<Route path=\"*\" element={<Navigate to=\"/\" replace />} />" | no |
| t.10 | No channel or screen of the app holds a review-table row, an answer, a column or a table: the app's whole Review Tables surface is absent. | legal-review-table.r.the-list-loads-as-the-intake-list-does | fe:clavia/railNav.ts "{ to: '/projects', label: 'Projects', icon: 'projects' }," | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src and backend/entities for review_table, reviewTable, legal-review: no JSON store and no object holds one | 0 |
| used-by | grep -rn "railNav\|navFor" app/src: Shell.tsx, railNav.test.ts, App.tsx | 0 |
| history | no history row records a review table; nothing exists to write one | 0 |
| timer | nothing on the list is timed | 0 |
| shared-code | railNav.ts is shared by Shell.tsx, App.tsx and its own test; the build edits it once | 1 |
| copy | the prototype keeps its own list; it is the design source and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | railNav | every screen's rail | `NAV` (railNav.ts) | a new item put in the wrong place, or not filtered by side and level, changes the rail for every screen | feat.review-tables-list.scope.menu-item | fe:clavia/railNav.ts "export const NAV: NavItem[] = ALL_NAV.filter((item) => !HIDDEN_THIS_PHASE.has(item.to))" |
| h.02 | copy | the prototype's list | our list | `prototype/review-tables/review-tables.html` | the design's words are a screens source; a difference left unclosed is a build failure | screen.review-tables-list | fe:clavia/railNav.ts "export function inLegalOnlySection(pathname: string): boolean {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.03 | t.07 | screen.review-tables-list.col-source | the Source column is the list's third heading, after Status | no column order exists yet; the prototype draws Documents third and Source fourth | wrong-fact |
| d.04 | t.05 | screen.review-tables-list.new-start-in-chat | Start in chat has no second line | the prototype draws "Add documents and say what you need. AI sets up the columns." | missing-in-book |

## 7. Already true?
Answer: no
- t.01 to t.03, t.05 to t.10: nothing of the Review Tables rail item, route, data module or list page exists, so the code must follow the book and the prototype.
- t.04 is already true and is only read.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample data stands in for the store: every read and write answers from app/src/data/reviewTablesSample.ts and keeps changes in memory for the session, clearly marked sample data (the ticket's decision, D does not fire on q.legal-review-table-store). | no | t.03, t.04 |
| o.02 | Actions the later tickets own (open a table, the Create page, the delete dialog) are entry points only in this ticket: the menu items exist and are shown to who may use them, and what they open is built by LB-1987..LB-1991. | no | t.05, t.08 |

---
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1283-reader
made_at: 2026-11-29T18:30:00Z
status: draft
slice_kind: bug
skill_version: git:9f4621e8a files:882d9a07
---

# Today: the Playbooks list keeps the scroll place across a switch of tab

## 1. The ask
> Switching tabs slides the underline and redraws the rows once, from the top

Atlas LB-1283, filed from the automated QA run of 2026-11-28, case
qa.ui.playbooks-list.transition-tab-switch, severity Normal, Type Bug, Dev Category UI. The case's
expected row was "the tab underline moves to the pressed tab with a transform transition (no jump
frame at x=0)" and "the rows redraw once per press, the table scrolled back to its first row". The
run saw the underline element's computed display as none — the app draws the chosen tab as a filled
pill — and the scroll place kept. Engineering decided on 2026-11-29 (Harshal Kotti, Atlas LB-1283):
keep the filled tab shape with no line under it, and take the list back to its first row on every tab
switch, since a new tab shows other rows. The book said the shape nowhere and the scroll place
nowhere, so
dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top writes both, `decided_by engineering`.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.playbooks-list.scope.tabs.lb-1283 | rule-differs | feat.playbooks-list.scope.tabs | Switching a Playbooks tab sets the tab but never scrolls the list back to its first row, so a new tab shows rows wherever the last one was scrolled to |
| rule-differs:screen.playbooks-list-screen.tab-all.lb-1283 | rule-differs | screen.playbooks-list-screen.tab-all | the same: the tabs narrow the rows and never move the page's scroller |
| rule-differs:feat.playbooks-list.step.tab.lb-1283 | rule-differs | feat.playbooks-list.step.tab | the same: picking All, Yours or Shared with you leaves the list where the last tab left it |

Seeds given to find_touched.py: feat.playbooks-list.scope.tabs, screen.playbooks-list-screen.tab-all,
feat.playbooks-list.step.tab.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.playbooks-list.scope.tabs | part-2-playbooks/feature-playbooks-list.md | reads | seed: the tabs All, Yours and Shared with you; the row's text is kept (they are hidden while sharing is off) | t.01 |
| feat.playbooks-list.step.tab | part-2-playbooks/feature-playbooks-list.md | reads | seed: the step "pick All, Yours or Shared with you"; its text is kept | t.01 |
| screen.playbooks-list-screen.tab-all | screens/part-2-playbooks.md | reads | seed: the All tab as a control; its words and its place are kept | t.03 |
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the list's own paging rule is the home of what a list does when what is listed changes; it gains the tab's shape and the start at the top, and the decision `decided_by engineering` settles them | t.01, t.02, t.03, t.05 |
| obj-lb-playbook.x.a-tab-switch-starts-at-the-top | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the rule needs an example of a switch of tab | t.02, t.05 |
| screen.playbooks-list-screen.tab-yours | screens/part-2-playbooks.md | reads | added by reader: the tab the QA run pressed; its words and its place are kept | t.04 |
| screen.playbooks-list-screen.tab-shared | screens/part-2-playbooks.md | reads | added by reader: the other owner tab; unchanged | t.04 |
| feat.templates-list.scope.layout | part-3-templates/feature-templates-list.md | not touched | added by reader: the Templates list draws its own tabs from the same shared list; it has the same miss and is another ticket (o.02) | n/a: another list, see o.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the Playbooks list; it owns the chosen tab, hands it to the shared list and, before the fix, set it and nothing else |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: the shared list page; it draws the tabs, keeps the chosen key and hands a press back through onTabChange |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the tab styles; the chosen tab is a filled pill and the sliding bar is hidden |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the section with class view that every screen renders inside, the page's scroller |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: the Intake list takes the page's scroller back to its first row on Clear filters, the way this list now does on a switch of tab |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Playbooks page owns the chosen tab in state and hands it to the shared list, which draws one button per tab with role="tab" and the count; before the fix the press went to the state setter alone, so the tab changed and the page's scroller was never touched. | feat.playbooks-list.step.tab | fe:clavia/playbooks/PlaybooksListScreen.tsx "const [tab, setTab] = useState('all')" · fe:clavia/shared/ListPage.tsx "const setTab = (key: string) => (onTabChange ? onTabChange(key) : setOwnTab(key))" | yes |
| t.02 | The page's scroller is the Shell's section with class view, outside the screen; before the fix nothing on the Playbooks list moved it (origin/main has no scrollTo on it), so after a press the list stays wherever the last tab was scrolled to and the new rows are drawn under that point. | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:clavia/clavia.css ".view { flex: 1; overflow-y: auto;" · fe:clavia/Shell.tsx "<section className=\"view\">" | no |
| t.03 | The chosen tab is drawn as a filled pill, and the sliding bar the shared list computes is hidden by CSS in the list's own look. | screen.playbooks-list-screen.tab-all | fe:clavia/clavia.css ".pb-tab[aria-selected=\"true\"] { background: var(--bg-sunk);" · fe:clavia/clavia.css ".pb-tab-bar { display: none; }" | yes |
| t.04 | A press on a tab hands its key back and the list redraws its rows for the new tab from the same whole read, drawing 25 at a time again from the first batch. | feat.playbooks-list.scope.tabs | fe:clavia/shared/ListPage.tsx "const tab = hideTabs ? 'all' : (tabProp ?? ownTab)" · fe:clavia/shared/ListPage.tsx "const [reveal, setReveal] = useState({ at: '', n: revealBy ?? Infinity })" | yes |
| t.05 | With the fix, the page's handler sets the tab and takes the page's scroller back to its top, as the Intake list does when its filters are cleared. | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:clavia/playbooks/PlaybooksListScreen.tsx "rootRef.current?.closest('.view')?.scrollTo({ top: 0 })" · fe:clavia/intake/IntakeListScreen.tsx "rootRef.current?.closest('.view')?.scrollTo({ top: 0 })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; a switch of tab writes no record and no address | 0 |
| used-by | grep app/src for onTabChange: the Playbooks page alone passes one; the shared list's own tabs are its only writer | 0 |
| history | a switch of tab writes no history row and no Activity line | 0 |
| timer | grep PlaybooksListScreen.tsx for setTimeout/setInterval: the CopilotWarm warm-up after 300 ms only, which a tab switch does not touch | 0 |
| shared-code | the shared ListPage draws the tabs and the bar for every list; this slice changes ListPage only by adding the optional rootRef, and touches no tab behaviour there, so the other lists (Templates, Contracts, Projects) keep today's behaviour and are another ticket (o.02) | 0 |
| copy | the list is not copied; Duplicate copies a playbook row, not the list's tab or scroll | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: a switch of tab stores nothing; it changes the chosen key, the rows drawn and, with the fix, the page's scroll.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | the tabs work in the browser on the whole read, and a switch of tab starts the list again at its first row (dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top) | the tab changes, and the page's scroller stays where the last tab left it | wrong-fact |

d.01 is a code error: the book's row on the list's paging is right — a list that narrows to other rows the moment a tab is pressed starts at its first row — and the code now follows it.

## 7. Already true?
Answer: part
- t.01, t.03 and t.04: the chosen tab is a filled pill with no line under it, and the press redraws the rows for the new tab from the whole read.
- t.02: it does not go back to the list's first row.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | No agreed proof row checks the place the list stands after a switch of tab: proofs.md has none for this rule's tab case. A proof row is owed to write-proofs. | no | t.02, t.05 |
| o.02 | The Templates, Contracts and Projects lists draw their tabs from the same shared component and keep the scroll the same way; each is another ticket, not this slice. | no | t.01 |

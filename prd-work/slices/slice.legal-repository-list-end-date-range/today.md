---
slice: slice.legal-repository-list-end-date-range
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-list
made_at: 2026-11-14T03:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: the Repository list's End date chip and its range calendar

Read on branch feat/repository-list. The End date chip opens four windows, each with the List answer's count, then Custom range…, which swaps the list for a calendar in the same menu. The calendar is built from the app's own date picker parts, weeks from Monday, today marked, with no Today link. Its picks follow the rule: start, end, swap if earlier, a third click starts over. Apply stays off until both days are picked and replaces any earlier range; Back drops the picks. "Today" is the browser's date when the list opened. The code also adds an × beside a chosen range that takes the range off, which no book row names.

## 1. The ask
> Gap rows of this slice (scan-gaps): the End date chip, its Custom range… row and the range calendar's days, arrows, Back and Apply are missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-end-date-calendar.day | missing-screen-control | screen.repository-end-date-calendar.day | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-list.filter-end-date | missing-screen-control | screen.repository-list.filter-end-date | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-end-date-calendar.apply | missing-screen-control | screen.repository-end-date-calendar.apply | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-end-date-calendar.back | missing-screen-control | screen.repository-end-date-calendar.back | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-end-date-calendar.next-month | missing-screen-control | screen.repository-end-date-calendar.next-month | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-end-date-calendar.prev-month | missing-screen-control | screen.repository-end-date-calendar.prev-month | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |
| missing-screen-control:screen.repository-list.filter-end-date-custom | missing-screen-control | screen.repository-list.filter-end-date-custom | the app had no Repository list; on this branch the End date chip offers the four windows and Custom range…, and the range calendar picks, swaps, applies and goes back as the rule says |

Seeds given to find_touched.py: legal-repository-document.r.end-date-windows-count-from-today, legal-repository-document.r.a-custom-range-includes-both-ends, legal-repository-document.r.today-is-the-persons-own-date, screen.repository-end-date-calendar.day, screen.repository-list.filter-end-date, screen.repository-end-date-calendar.apply, screen.repository-end-date-calendar.back, screen.repository-end-date-calendar.next-month, screen.repository-end-date-calendar.prev-month, screen.repository-list.filter-end-date-custom (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.a-custom-range-includes-both-ends | part-6-vault/legal-repository-document/00-about.md | changes | the rule of the calendar: picks, swap, start over, Apply, Back, both ends, the line under it, the chip's words; target text kept | t.03, t.04, t.05, t.06, t.07, t.08, t.09 |
| legal-repository-document.r.end-date-windows-count-from-today | part-6-vault/legal-repository-document/00-about.md | changes | the rule of the chip's windows: four windows with counts, then Custom range…, several together; target text kept | t.01, t.02 |
| legal-repository-document.r.today-is-the-persons-own-date | part-6-vault/legal-repository-document/00-about.md | changes | the rule of today: the browser's own date, for the windows and the calendar; target text kept | t.10 |
| screen.repository-end-date-calendar.apply | screens/part-6-vault.md | changes | a gap row's control: Apply, off until both days are picked, replacing an earlier range; target text kept | t.07, t.08 |
| screen.repository-end-date-calendar.back | screens/part-6-vault.md | changes | a gap row's control: Back, dropping the picks; target text kept | t.07 |
| screen.repository-end-date-calendar.day | screens/part-6-vault.md | changes | a gap row's control: a day, picking the start, then the end; target text kept | t.05, t.06 |
| screen.repository-end-date-calendar.next-month | screens/part-6-vault.md | changes | a gap row's control: the Next month arrow; target text kept | t.04 |
| screen.repository-end-date-calendar.prev-month | screens/part-6-vault.md | changes | a gap row's control: the Previous month arrow; target text kept | t.04 |
| screen.repository-list.filter-end-date | screens/part-6-vault.md | changes | a gap row's control: the End date chip, fourth, opening its windows and Custom range…; target text kept | t.01, t.02 |
| screen.repository-list.filter-end-date-custom | screens/part-6-vault.md | changes | a gap row's control: Custom range…, or the chosen range, opening the calendar; target text kept | t.03, t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: what the list draws, without a component: columns, the next sort, which state shows in place of the rows, the range picks |
| fe:clavia/shared/DatePicker.tsx | n/a | n/a | yes | added by reader: the app's own date picker parts the range calendar reuses: Monday-first weekdays and the month grid |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The End date menu lists four windows in this order, In the next 90 days, Later, Already passed and No end date of its own, each with the count the List answer gives, then Custom range…. | legal-repository-document.r.end-date-windows-count-from-today | fe:data/repository.ts "export const END_WINDOWS = ['next90', 'later', 'passed', 'none'] as const" · fe:clavia/repository/RepositoryListScreen.tsx "const countOf = (w: EndWindow) => facets.find((f) => f.value === w)?.count ?? 0" | yes |
| t.02 | Windows tick on and off at once, several together, and together with a custom range; the chip reads the windows first and the range last. | legal-repository-document.r.end-date-windows-count-from-today | fe:clavia/repository/RepositoryListScreen.tsx "onChange({ ...value, windows: value.windows.includes(w)" · fe:data/repository.ts "return [...f.windows.map((w) => END_WINDOW_LABEL[w]), ...(f.from && f.to" | yes |
| t.03 | Custom range… swaps the option list for a calendar inside the same menu; once a range is applied, that row shows the range instead. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setView('calendar')}" · fe:clavia/repository/RepositoryListScreen.tsx "{hasRange ? rangeLabel(value.from, value.to) : 'Custom range…'}" | yes |
| t.04 | The calendar shows Previous month and Next month arrows around the month title, starts its weeks on Monday and marks today. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/RepositoryListScreen.tsx "aria-label=\"Previous month\" onClick={() => step(-1)}" · fe:clavia/shared/DatePicker.tsx "export const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const" · fe:clavia/repository/RepositoryListScreen.tsx "${day === today ? ' is-today' : ''}" | yes |
| t.05 | The first day clicked is the start and the second the end, swapped when the second is earlier; a third click starts over. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/repositoryView.ts "return { start: day, end: '' }" · fe:clavia/repository/repositoryView.ts "return day < now.start ? { start: day, end: now.start }" | yes |
| t.06 | The line under the calendar reads "Pick a start date", then "<start> – pick an end", then "<start> – <end>", and the days between are drawn as the range, both ends included. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/repositoryView.ts "if (!p.start) return 'Pick a start date'" · fe:clavia/repository/repositoryView.ts "!!p.start && !!p.end && day >= p.start && day <= p.end" | yes |
| t.07 | Apply stays off until both days are picked; Back returns to the option list and the picks go with the calendar. | screen.repository-end-date-calendar.apply | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onApply(picks)}" · fe:clavia/repository/RepositoryListScreen.tsx "onBack={() => setView('list')}" | yes |
| t.08 | Apply sets the range as the filter in place of any earlier one, kept in the address as from and to; a range given backwards in an address is read as the same range. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/RepositoryListScreen.tsx "onChange({ ...value, from: p.start, to: p.end })" · fe:data/repository.ts "else if (from > to) [from, to] = [to, from]" | yes |
| t.09 | Reopening the calendar starts from the chosen range; beside a chosen range the menu also shows an × ("Remove the range") that takes the range off, a control no book row names. | screen.repository-list.filter-end-date-custom | fe:clavia/repository/RepositoryListScreen.tsx "const [picks, setPicks] = useState<RangePicks>(start)" · fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}" | not-in-book |
| t.10 | "Today" is the browser's own date, taken once when the list opens, and sent to List so the windows count from it. | legal-repository-document.r.today-is-the-persons-own-date | fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)" · fe:data/repository.ts "return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the list stores nothing, it only reads through Legal Repository \| List and keeps its view in the page address | 0 |
| used-by | grep in app/src for repository, RepositoryListScreen and data/repository: App.tsx routes, railNav, Shell and the details page placeholder only | 0 |
| history | the list writes nothing, so no history row; grep for activity or history in clavia/repository finds none | 0 |
| timer | the only timer is the 300 ms search pause in RepositoryListScreen.tsx, which reads and writes no record | 0 |
| shared-code | RepositoryListScreen draws the list only at /repository; it reuses the Intake list's shared parts (Menus FilterPop and Popover, ScrollMore, EmptyState, scrollBatches) without changing them; the range calendar reuses DatePicker's WEEKDAYS, MONTHS_SHORT and monthGrid without changing them | 0 |
| copy | the Vault list it replaces is deleted (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts); no copy of the list lives elsewhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.09 | screen.repository-list.filter-end-date-custom | the last row of the End date menu is Custom range…, or the chosen range, from which reopening starts; a range is taken off only by Clear filters or All N | an × beside a chosen range (Remove the range) takes it off on its own | missing-in-book |

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.08 and t.10 do what the seven controls and three rules say; t.09 adds an × the book does not name (d.01). On main there was no Repository list (the gap rows).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The × beside a chosen range (d.01) is not in the book: keep it and add it through write-prd, or take it out. Screen words only | no | t.09 |
| o.02 | Which documents fall in each window, and in a range with both ends included, is counted by Legal Repository \| List on orbit from the today the browser sends; its export is not in backend/ on this branch, so it is proved in the browser | no | t.01, t.10 |

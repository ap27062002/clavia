# Evidence: LB-904, the search box keeps a space typed after a pause

Run 2026-11-18, local dev server (`vite`, port 5404) on the QA backend, signed in, window 1440x900.
Typed with real key presses in the browser pane; values read from the input and `location.search`.

| row | address | expected | seen | result |
|---|---|---|---|---|
| screen.repository-list.search | http://localhost:5404/repository: type "birch", wait 1.5 s, type a space, wait 2 s | the box keeps "birch "; the address holds the trimmed search | box `"birch "`, address `?q=birch` | pass |
| screen.repository-list.search | same, then type "labs", wait 3 s | box "birch labs", the search finds Birch Labs | box `"birch labs"`, address `?q=birch+labs`, one row: Data Processing Addendum · Birch Labs · DPA | pass |
| screen.intake-list.search | http://localhost:5404/intake: type "hitansh", wait 1.5 s, type a space, wait 2 s | the box keeps "hitansh " | box `"hitansh "`, address `?q=hitansh` | pass |
| screen.intake-list.search | same, then type "test", wait 3 s | box "hitansh test", the search sends both words | box `"hitansh test"`, address `?q=hitansh+test`, "Nothing matches “hitansh test”" (no such request on QA) | pass |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| reload | open /repository?q=birch+labs | box from the address | n/a | box `"birch labs"` | pass |
| Escape | Escape in the Repository box | box and address empty | n/a | box `""`, address empty | pass |
| address moves on its own | /repository?q=acme then Back | box follows the address | n/a | box `""` at /repository | pass |

Console: two dev warnings from elsewhere in the app (getSnapshot cache, MUI `ownerState` prop), none from these screens' search.

Also: `tsc --noEmit -p tsconfig.app.json` 0 errors; `vitest run src/clavia/intake src/clavia/repository src/data` 136 files, 1980 passed; the two new searchSpace tests fail on main.

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/intake/IntakeListScreen.tsx | Intake → search box | screen.intake-list.search |
| app/src/clavia/repository/RepositoryListScreen.tsx | Repository → search box, Escape | screen.repository-list.search |

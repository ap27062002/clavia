---
finder: code
slice: slice.lb-1237-a-carried-clause-lands-before
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the stop test must change for clauses only: a carried section still uses `under` (the middle test) on whole section blocks, so the fix needs its own test, not a change to `under` | changing `under` would move every section carry too, which the book's section rule and its proofs were not checked against | fe:clavia/playbooks/PlaybookView.tsx "const next = [...box.querySelectorAll<HTMLElement>('.pbv-sec:not(.is-slot)')].find(under)" |
| code.2 | the slot itself is a row in the list: while carried, the clause leaves a gap (`.is-slot`) that is skipped by the query, so the rows below shift up and down as the slot moves; a bottom-edge test must not make the slot flip between two rows on every pointer move | with the middle test the slot had half a row of slack; with the bottom edge, a clause carried downward makes the row under the pointer move up past it as the slot leaves, so the slot must settle, not jitter | fe:clavia/playbooks/PlaybookView.tsx "flip.current = { sec: d.sec, before: tops(d.sec), skip: d.sec ? `s:${d.key}` : `c:${d.key}` }" |
| code.3 | sheetScroll re-runs sheetPlace as the sheet moves under a still pointer, so the new test also decides where the slot goes during auto-scroll near the edges | the bug's second form (the sheet moved under the hand) only shows with a held pointer near the top 110 or bottom 70 pixels; a browser check must hold there | fe:clavia/playbooks/PlaybookView.tsx "if (sc.scrollTop !== was) sheetPlace()" |
| code.4 | headings are stops too: with the bottom edge, a pointer anywhere on a heading means the end of the section before it, which the book says, but the old code put a clause on a heading's lower half at the start of that heading's section | a check that drops on a heading's lower half sees a change in where the clause lands, which is the book's rule, not a new behaviour | fe:clavia/playbooks/playbookOrder.ts "- a section's heading: the end of the section before it (or the start of" |
| code.5 | the index on the left has its own copy of the middle test, not changed here | a person carrying in the index can still see the old landing; a brother, not this slice (today.md o.02) | fe:clavia/playbooks/PlaybookView.tsx "return ev.clientY < r.top + r.height / 2" |

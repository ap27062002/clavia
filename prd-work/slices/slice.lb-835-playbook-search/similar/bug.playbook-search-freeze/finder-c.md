---
slice: slice.lb-835-playbook-search
bug: bug.playbook-search-freeze
finder: finder-c
angle: by step kind
kind_of_miss: a per-item DOM read interleaved with a per-item DOM write with no batching (layout thrashing), or a single state flag/click that unfolds, un-virtualizes or re-filters an entire long list at once with no size cap or debounce
---

| place | why it may be the same miss |
|---|---|
| fe:clavia/playbooks/PlaybookView.tsx:868 (`const open = !!q \|\| !idxFolded.has(g.name)`) | Same exact shape as the reported bug, same file, different fold set: the clause-index (TOC) pane's per-group fold is bypassed the instant `q` becomes truthy, forcing every group's full row list to expand in the index pane on the first search keystroke. |
| fe:clavia/playbooks/PlaybookView.tsx:1152 (`onClick={() => setClFolded(allClFolded ? new Set() : new Set(src.clauses.map((c) => c.id)))}`, the "Expand All Clauses / Collapse All Clauses" button) | One click sets the fold-state Set for every clause in the playbook at once; on a long playbook this mounts (or unmounts) every clause's editable fields and sheet layout simultaneously in one render, the same "everything moves at once" cost as the search bug, just behind an explicit button instead of a keystroke. |
| fe:clavia/playbooks/PlaybookView.tsx:853 (`onClick={() => setIdxFolded(allIdxFolded ? new Set() : new Set(groups.map((g) => g.name)))}`, the index pane's "Show All Clauses / Show Sections Only" toggle) | Same bulk-flip shape as above but for the index/TOC pane's per-section fold Set — one click unfolds every section's clause list in the index at once. |
| fe:clavia/playbooks/PlaybookView.tsx:841-843 (`const sheetGroups = sdrag ? sdrag.order : groups`, read from `sdrag` state set on every `pointermove` during a section/clause drag, e.g. lines 561, 572) | A single flag (`sdrag` non-null) switches the array the whole sheet maps over (`sheetGroups.map(...)` at ~line 1192) from the stable `groups` to a freshly reordered array computed on every pointer-move tick while dragging — i.e. a drag-and-drop mode that re-renders/re-lays-out every section and clause in the sheet on every mousemove instead of only the two items that swapped places. On a long playbook this is the "un-virtualize everything on a mode flip" pattern named in the brief. |
| fe:clavia/repository/RepositoryListScreen.tsx:435 (`onClick={() => setClosed(anyShut ? {} : Object.fromEntries(groups.map((g) => [groupKey(g), true as const])))}`, the Repository list's "Expand all / Collapse all" button) | Same bulk single-flag-flip-sets-every-row shape as the playbook fold bug, in a different screen (Repository list, grouped view): one click sets the closed/open flag for every group in the current grouping at once. Weaker match than the playbook cases because rows are server-paginated 25 at a time, so the blast radius per click is smaller, but the mechanism (one state write touching every group key via `.map()`) is identical. |

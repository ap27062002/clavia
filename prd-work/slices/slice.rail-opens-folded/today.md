---
slice: slice.rail-opens-folded
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb562
made_at: 2026-11-11T09:00:00Z
status: draft
slice_kind: bug
---

# Today: the nav rail opens wide on every module when the browser keeps no fold

The code was read on origin/main f8cdcd4b, before the LB-562 PR.

## 1. The ask
> Side panel should be minimized by default. Currently it is opening in full version when opening a module

(Atlas LB-562, Apoorva Ankit (PM), under LB-200 "Playbooks QA | Identified Issues / Enhancements". The
description is a screenshot only. "Side panel" is read as the nav rail: it is the one panel on every module
that has a minimized form (its icons, 56px) and a full one (icons and labels). The playbook's clause list
has only shown and hidden, and no right-hand panel opens by itself on entering a module.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.rail.collapse.opens-folded | rule-differs | screen.rail.collapse | with nothing kept in the browser the rail opens wide on every module; only a stored `collapsed` folds it |

Seeds given to find_touched.py: screen.rail.collapse (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.rail.collapse | screens/part-1-chat.md | changes | seed; its text said the rail opens wide where the browser keeps nothing | t.01, t.02, t.03 |
| screen.rail | screens/part-1-chat.md | reads | the rail the fold draws, on every screen in the shell | t.01 |
| feat.chat-threads.scope.the-list | part-1-chat/feature-chat-threads.md | reads | added by reader: the gap row's home feature; the rail's History list shows only when the rail is wide | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/railStore.ts | n/a | n/a | yes | the fold's store, its start value from localStorage `clavia.rail`, and the fold a screen asks for (LB-351) |
| fe:clavia/Shell.tsx | n/a | n/a | yes | draws `data-rail="collapsed"` from the store and the Collapse / Expand sidebar button |
| fe:clavia/clavia.css | n/a | n/a | yes | 56px rail when collapsed; under 720px the rail is full width either way |
| proto:src/app.js | n/a | n/a | yes | the prototype's rail opens wide when nothing is kept |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The rail starts from what the browser keeps, and reads only the word `collapsed` as folded, so a browser with nothing kept draws it wide on every module. | screen.rail.collapse | fe:clavia/railStore.ts "collapsed: readStoredRail()," | no |
| t.02 | The person's own fold or unfold is written to the browser and a fold a screen asks for is not (LB-511, LB-351). | screen.rail.collapse | fe:clavia/railStore.ts "storeRail(!s.collapsed)" | yes |
| t.03 | The prototype opens the rail wide when nothing is kept, so the old book text followed it; the PM's ticket now asks otherwise. | screen.rail.collapse | proto:src/app.js "setRail(state.rail === 'collapsed' ? 'collapsed' : 'expanded');" | no |

## 5. Bug class
Book error: screen.rail.collapse said "where the browser keeps nothing the rail opens wide", taken from the
prototype. The PM decides behaviour; the prototype only shows screens, so the default should have been a
question to the PM when LB-511 wrote the row. Brothers looked for: other screens rows whose default open or
shut state is taken from the prototype alone. The playbook clause list (`idxHidden`, open unless hidden) is
the one other; no PM ticket asks about it, so it is left as is.

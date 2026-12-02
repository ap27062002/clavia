---
slice: slice.settings-skills-search-escape
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1407
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: Escape in the skills search closes all of Settings

The code was read on origin/main (d9e2fd008), and checked on a local dev server pointed at QA, signed in as hk (the lawyer).

## 1. The ask
> With a few letters in the search, Escape closed the whole Settings window. Same for a plain lawyer.

(Atlas LB-1407, from the automated QA run of 2026-11-28, case qa.ui.settings-app.keyboard-escape-empties-the-search.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.settings.skills-search.escape-empties-the-box | rule-differs | screen.settings.skills-search | Escape with words in the box closes the Settings modal |

Seeds: screen.settings.skills-search (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.settings.skills-search | screens/part-9-settings.md | reads | seed: "Escape empties the box" | t.01, t.02 |
| screen.settings.k.keyboard | screens/part-9-settings.md | reads | Escape closes the modal; kept when the box is empty or not focused | t.02 |
| feat.settings-app.scope.skills | part-9-settings/feature-settings-app.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SkillsTab.tsx | main | main | yes | the search box's own onKeyDown empties the box on Escape and stops the event |
| fe:clavia/shared/ClaviaDialog.tsx | main | main | yes | the Settings modal listens for Escape on the window in the capture phase and closes, unless an element marked `data-own-escape` with its id is on the page |
| fe:clavia/settings/SettingsModal.tsx | main | main | yes | draws Settings in a ClaviaDialog |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The modal's window capture listener runs before the box's React handler, so Escape with words in the box closes Settings; the box never empties. | screen.settings.skills-search | fe:clavia/shared/ClaviaDialog.tsx "addEventListener('keydown', key, true)" | no |
| t.02 | Menus inside Settings already claim Escape by marking themselves `data-own-escape` with the modal's id. | screen.settings.k.keyboard | fe:clavia/settings/SkillsTab.tsx "data-own-escape={owner ?? undefined}" | yes |

## 5. Bug class
Code error: the book is right ("Escape empties the box"). Missed by the build's own test of the box, which called the
box's handler alone, never with the modal around it. Fix: while the box holds words and has the focus, it marks itself
`data-own-escape` with the modal's id, so the modal waits and the box empties; an empty box, or the focus elsewhere,
lets Escape close Settings as before.

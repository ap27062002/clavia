---
slice: slice.lb-1303-skills-search-no-match-on-empty-list
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1303-reader
made_at: 2026-11-30T14:10:00Z
status: draft
slice_kind: bug
---

# Today: a search on the Skills tab with no skills at all keeps "No skills yet"

The code was read on origin/main (010d8f8d2).

## 1. The ask
> In Settings > Skills, when a search is typed and no skill matches, show "No skills match your search" even when the person has no skills at all. Today an empty list keeps "No skills yet". "No skills yet" stays only when the search box is empty.

Atlas LB-1303, from the automated QA run of 2026-11-28, case
qa.ui.settings-app.empty-search-with-no-match, severity Normal, Type Bug, Dev Category Product, Area
Settings, Book id screen.settings.skills-search. Engineering settled the "Ask PM" prefix on Atlas on
2026-11-30 (Harshal Baban Kotti): the book already says the search shows "No skills match your search"
"when none does" and makes no exception for an empty list, so no PM answer is needed and the fix is in
app/.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.settings.skills-search.lb-1303 | rule-differs | screen.settings.skills-search | with no skills at all and words in the search box, the empty cell shows "No skills yet" instead of "No skills match your search" |

Seeds given to find_touched.py: screen.settings.skills-search, screen.settings.skills-list (the gap row's book id and the list row it sits in).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.settings.skills-search | screens/part-9-settings.md | reads | seed: "No skills match your search when none does"; kept as written, the code now follows it | t.01, t.02, t.03 |
| screen.settings.skills-list | screens/part-9-settings.md | reads | seed: "No skills yet when there are none"; kept as written, it stands only while the search box is empty | t.01, t.03 |
| feat.settings-app.scope.skills | part-9-settings/feature-settings-app.md | reads | added by reader: the gap row's home feature; it names "a search" and is not changed | n/a: the feature row is not changed |
| proof.skills-search-no-match-on-an-empty-list | proofs.md | changes | added by reader: the proof row the ticket asks for, for the empty-list-with-search case; it proves screen.settings.skills-search and is cited to the case qa.ui.settings-app.empty-search-with-no-match | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SkillsTab.tsx | n/a | n/a | yes | the Skills tab: the search box, the filter, and the empty cell that picks its line — the code this slice changes |
| fe:data/skills.ts | n/a | n/a | yes | `matchesSkill`, the one home of what the search keeps |
| fe:clavia/settings/SettingsModal.tsx | n/a | n/a | yes | added by reader: draws `SkillsTab` as the Skills tab of Settings, so nothing else reaches the changed cell |
| fe:clavia/settings/SkillsTab.search.dom.test.ts | n/a | n/a | yes | added by reader: the existing happy-dom test that drives the box the same way |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The tab reaches its empty cell whenever the filter keeps no skill, and the line it drew came from the list's own length, so with no skills at all a typed search read "No skills yet" and the search's own line never showed. | screen.settings.skills-search | fe:clavia/settings/SkillsTab.tsx ") : shown.length === 0 ? (" | no |
| t.02 | The filter keeps a skill when every typed word is in its name or description, so an empty list with a search reaches the same empty branch a search with no match does. | screen.settings.skills-search | fe:data/skills.ts "words.every((w) => hay.includes(w))" · fe:clavia/settings/SkillsTab.tsx "skills.filter((s) => matchesSkill(s, query))" | yes |
| t.03 | The box holds the typed words in its own state and the empty cell is the only place in the tab that chooses between the two lines, so the choice can follow the box instead of the list. | screen.settings.skills-list | fe:clavia/settings/SkillsTab.tsx "onChange={(e) => setQuery(e.target.value)}" | yes |
| t.04 | Settings draws this tab, and nothing else does: the changed cell is reached only through the Settings modal's Skills tab. | screen.settings.skills-search | fe:clavia/settings/SettingsModal.tsx "body: () => <SkillsTab />" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the choice of a line writes no record and no address | 0 |
| used-by | grep app/src for SkillsTab: SettingsModal.tsx alone imports it, and the two dom tests drive it | 0 |
| history | the tab writes no history row and no Activity line; only skill.create, edit and delete write | 0 |
| timer | grep SkillsTab.tsx for setTimeout/setInterval: none; the loading ring is drawn by the shared component | 0 |
| shared-code | grep app/src for "No skills yet": SkillsTab.tsx alone spells it, and the search's line is spelled only there too | 0 |
| copy | grep app/src for "No skills match your search": SkillsTab.tsx and its search dom test; nothing copies the sentence from a constant | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the choice of a line stores nothing and no other code reads it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.settings.skills-search | "filters the list as the person types, every word in any order in a skill's name or description; No skills match your search when none does" — with no exception for a list that holds no skill at all | the empty cell picks "No skills yet" whenever the list is empty, so a typed search on an empty list never shows the search's line | wrong-fact |

d.01 is a code error: the book's row is right — with words in the box, nothing matches, whatever the
list held before — and the code now follows it. Nothing the book says today is made wrong.

## 7. Already true?
Answer: no
- t.01: with no skills at all and words in the search box the cell reads "No skills yet"; the search's
  own line is unreachable on an empty list. t.02 shows the same empty branch is reached by a genuine
  no-match, which is the case the book's words already cover.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: no PM question is open (Atlas LB-1303 settled on 2026-11-30), and the choice changes no stored
data, sends nothing to anybody and deletes nothing.

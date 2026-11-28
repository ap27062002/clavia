---
slice: slice.lb-1241-skill-call-fails-says-our-words
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1241-skill-call-fails-says-our-words
made_at: 2026-11-28T14:59:12Z
status: draft
slice_kind: bug
---

# Today: A skill save or delete whose call drops shows the browser's words

The code was read on origin/main (14469c65e).

## 1. The ask
> A person whose skill delete or save drops sees the browser's own words, not a plain sentence saying the skill was not deleted or saved.

(Atlas LB-1241 and LB-1242, from the automated QA run of 2026-11-28.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:skill.delete-skill.r.a-skill-already-gone.call-drops-browser-words | rule-differs | skill.delete-skill.r.a-skill-already-gone | a delete whose call never lands shows 'Failed to fetch' in grey |
| rule-differs:skill.edit-skill.r.a-skill-that-is-gone.call-drops-browser-words | rule-differs | skill.edit-skill.r.a-skill-that-is-gone | a save whose call never lands shows 'Failed to fetch' |

Seeds: skill.delete-skill.r.a-skill-already-gone, skill.edit-skill.r.a-skill-that-is-gone (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| skill.delete-skill.r.a-skill-already-gone | part-9-settings/skill/delete-skill.md | reads | seed: a failed delete says so in red in the question; its call-fails case quotes the fallback sentence | t.01, t.02 |
| skill.edit-skill.r.a-skill-that-is-gone | part-9-settings/skill/edit-skill.md | reads | seed: a failed save says so under the editor and keeps the text | t.03 |
| skill.create-skill.r.a-failed-save-says-so | part-9-settings/skill/create-skill.md | reads | brother: Create a skill uses the same fallback sentence | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SkillsTab.tsx | main | main | yes | the editor, Create a skill and the Delete question; each catch picks its words with failureMessage |
| fe:data/callable.ts | main | main | yes | failureMessage: a payload's words, else a thrown Error's own message, else the fallback |
| fe:clavia/settings/skills.css | main | main | yes | .sk-confirm-b p sets the grey text colour |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A delete whose call never lands shows the browser's 'Failed to fetch', not the fallback. | skill.delete-skill.r.a-skill-already-gone | fe:data/callable.ts "return readable(failure.message) || fallback" | no |
| t.02 | The failure line in the Delete question is grey: .sk-confirm-b p outranks .sm-error. | skill.delete-skill.r.a-skill-already-gone | fe:clavia/settings/skills.css ".sk-confirm-b p { color: var(--sm-text-3); }" | no |
| t.03 | A save whose call never lands shows 'Failed to fetch' under SKILL.md; the text and Save are kept. | skill.edit-skill.r.a-skill-that-is-gone | fe:clavia/settings/SkillsTab.tsx "setFailed(failureMessage(e, 'The skill was not saved. Try again.'))" | no |
| t.04 | Create a skill picks its words the same way, so a dropped call shows the browser's words there too. | skill.create-skill.r.a-failed-save-says-so | fe:clavia/settings/SkillsTab.tsx "setFailed(failureMessage(e, 'The skill was not saved. Try again.'))" | no |

## 5. Bug class
Code error: the book is right. SkillsTab now shows its own sentence when the call throws the browser's TypeError (create, save, delete), and the Delete question's failure line is red. The shared failureMessage and offline handling are not changed (open PR #911 owns those). The upload line (LB-1240) is left to #911.
